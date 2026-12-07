/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} from '@simplewebauthn/server';

import type {
  RegistrationResponseJSON,
  AuthenticationResponseJSON,
  WebAuthnCredential,
  PublicKeyCredentialCreationOptionsJSON,
  PublicKeyCredentialRequestOptionsJSON,
  AuthenticatorTransportFuture,
  AuthenticationExtensionsClientInputs,
  VerifiedRegistrationResponse,
  VerifiedAuthenticationResponse,
} from '@simplewebauthn/server';

import { uuidTransformer } from '@fxa/shared/db/mysql/core';

import { PasskeyConfig } from './passkey.config';

/**
 * Whether to request the PRF extension at sign-in. Requires a configured salt
 * (an empty PRF eval is rejected by some authenticators, FXA-13991) and honours
 * the scope; `keysRequired` only matters under the `keys-required` scope. This
 * is the single gate — the returned boolean matches the options actually built.
 */
export function shouldRequestPrfAtAuth(
  config: Pick<PasskeyConfig, 'requestPrfAtAuthentication' | 'prfSalt'>,
  keysRequired: boolean
): boolean {
  if (!config.prfSalt) {
    return false;
  }
  switch (config.requestPrfAtAuthentication) {
    case 'all':
      return true;
    case 'keys-required':
      return keysRequired;
    case 'off':
    default:
      return false;
  }
}

/**
 * A credential to exclude from a registration ceremony. When forwarded to the
 * authenticator, the browser surfaces a native "already registered" prompt
 * instead of completing the ceremony.
 */
export interface ExcludeCredential {
  /** Existing credential ID as a string. */
  id: string;
  /** Stored transports for the credential. Optional — improves UX hints. */
  transports?: AuthenticatorTransportFuture[];
}

export interface RegistrationOptionsInput {
  /** User's uid as a hex string, used as the WebAuthn userID. */
  uid: string;
  /** User's email address, used as the WebAuthn userName. */
  email: string;
  /** Challenge from ChallengeManager. */
  challenge: string;
  /**
   * Credentials already registered for this user. Forwarded to the authenticator
   * so duplicate enrolments are short-circuited at the browser level rather than
   * failing server-side on the unique constraint.
   */
  excludeCredentials?: ExcludeCredential[];
}

/**
 * Generate WebAuthn registration (attestation) options.
 *
 * @param config - PasskeyConfig instance
 * @param input  - Per-request inputs
 */
export async function generateWebauthnRegistrationOptions(
  config: PasskeyConfig,
  input: RegistrationOptionsInput
): Promise<PublicKeyCredentialCreationOptionsJSON> {
  return generateRegistrationOptions({
    // rpName is deprecated field kept for backward compatibility;
    // spec recommends using rpId as a safe default.
    rpName: config.rpId,
    rpID: config.rpId,
    userName: input.email,
    userDisplayName: input.email,
    userID: uuidTransformer.to(input.uid),
    // Challenge must be passed as a Buffer (Uint8Array) so that simplewebauthn
    // base64url-encodes the raw bytes. Passing a string causes the library to
    // UTF-8-encode the text first, producing a different base64url value than
    // what was stored in Redis — breaking challenge lookup on finish.
    challenge: Buffer.from(input.challenge, 'base64url'),
    // Match the challenge expiry rather than the 60s simplewebauthn default.
    timeout: config.challengeTimeout,
    authenticatorSelection: {
      residentKey: config.residentKey,
      // AAL2 invariant — UV always required, not configurable.
      userVerification: 'required',
      authenticatorAttachment: config.authenticatorAttachment,
    },
    excludeCredentials: input.excludeCredentials,
    // Request PRF with a static eval salt. An empty PRF eval (`prf: {}`)
    // makes Windows Hello reject the ceremony with UnknownError (FXA-13991),
    // so we only request PRF when a salt is configured and omit it entirely
    // otherwise. Feature-flagged because requesting PRF at all can regress
    // some OS/browser combinations.
    // Cast: SimpleWebAuthn's bundled type predates PRF.
    ...(config.requestPrfAtRegistration && config.prfSalt
      ? {
          extensions: {
            prf: { eval: { first: config.prfSalt } },
          } as AuthenticationExtensionsClientInputs,
        }
      : {}),
  });
}

export interface VerifyRegistrationInput {
  /** The raw registration response from the browser. */
  response: RegistrationResponseJSON;
  /** Challenge that was issued for this registration. */
  challenge: string;
}

export interface VerifiedRegistrationData {
  /** Credential ID as a base64url string, forwarded unchanged from SimpleWebAuthn. */
  credentialId: string;
  publicKey: Buffer;
  signCount: number;
  /**
   * Browser-reported transports, stored as-is. Not a closed set — the spec
   * directs RPs to accept and store values they don't recognize:
   * https://www.w3.org/TR/webauthn-3/#dom-authenticatorattestationresponse-gettransports
   */
  transports: string[];
  /** aaguid as a hyphenated-UUID string, forwarded unchanged from SimpleWebAuthn. */
  aaguid: string;
  backupEligible: boolean;
  backupState: boolean;
  prfEnabled: boolean;
}

export type RegistrationVerificationResult =
  | { verified: false; data?: never }
  | { verified: true; data: VerifiedRegistrationData };

/**
 * Extract the PRF `enabled` flag from the browser's client extension results.
 */
export function extractPrfEnabled(extensions: unknown): boolean {
  return (
    (extensions as { prf?: { enabled?: unknown } } | undefined)?.prf
      ?.enabled === true
  );
}

/**
 * Thrown when the authenticator completed a WebAuthn ceremony without performing
 * user verification (the UV flag was not set) — e.g. a roaming security key with
 * no PIN or biometric. Callers can surface a clear, actionable error and skip
 * Sentry noise for this expected outcome, distinct from genuinely unexpected
 * verification failures.
 */
export class UserVerificationRequiredError extends Error {
  constructor() {
    super('User verification was not performed by the authenticator');
    this.name = 'UserVerificationRequiredError';
  }
}

/** SimpleWebAuthn rejected a registration response for a reason other than UV. */
export class RegistrationVerificationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RegistrationVerificationError';
  }
}

/**
 * SimpleWebAuthn throws a generic `Error` (it exposes no error code) when UV was
 * required but the authenticator did not verify the user. "user could not be
 * verified" is the invariant phrase shared by both the registration
 * ("...was required...") and authentication ("...required...") messages, so
 * matching on it isolates this one expected case from all other library throws.
 * The adapter UV specs exercise the real library, so a wording change on a
 * SimpleWebAuthn upgrade fails CI rather than silently regressing UV → 500.
 */
function isUserVerificationError(err: unknown): boolean {
  return (
    err instanceof Error && /user could not be verified/i.test(err.message)
  );
}

/**
 * Verify a WebAuthn registration (attestation) response.
 *
 * @param config - PasskeyConfig instance
 * @param input  - Per-request inputs
 * @returns a discriminated union indicating verification success or failure;
 * `data` contains extracted credential info on success.
 * @throws {UserVerificationRequiredError} when the authenticator did not perform
 *   user verification (UV flag unset).
 * @throws {RegistrationVerificationError} when the library rejects the response
 *   for any other reason. See source code for possible errors: https://github.com/MasterKale/SimpleWebAuthn/blob/320757144749c742e58ab3bb181087f9fbcac074/packages/server/src/registration/verifyRegistrationResponse.ts
 */
export async function verifyWebauthnRegistrationResponse(
  config: PasskeyConfig,
  input: VerifyRegistrationInput
): Promise<RegistrationVerificationResult> {
  let result: VerifiedRegistrationResponse;
  try {
    result = await verifyRegistrationResponse({
      response: input.response,
      expectedChallenge: input.challenge,
      expectedOrigin: config.allowedOrigins,
      expectedRPID: config.rpId,
      // Library defaults this to false; UV must be enforced for the AAL2 claim.
      requireUserVerification: true,
    });
  } catch (err: unknown) {
    if (isUserVerificationError(err)) {
      throw new UserVerificationRequiredError();
    }
    throw new RegistrationVerificationError(
      err instanceof Error ? err.message : String(err)
    );
  }

  const { verified, registrationInfo } = result;

  if (!verified) {
    return { verified: false };
  }

  const { credential, aaguid, credentialDeviceType, credentialBackedUp } =
    registrationInfo;

  return {
    verified: true,
    data: {
      credentialId: credential.id,
      publicKey: Buffer.from(credential.publicKey),
      signCount: credential.counter,
      transports: credential.transports ?? [],
      aaguid,
      backupEligible: credentialDeviceType === 'multiDevice',
      backupState: credentialBackedUp,
      prfEnabled: extractPrfEnabled(input.response.clientExtensionResults),
    },
  };
}

/**
 * Per-request inputs for generating WebAuthn authentication options.
 * `rpID` is supplied by PasskeyConfig; `userVerification` is always 'required'.
 */
export interface AuthenticationOptionsInput {
  /** Challenge from ChallengeManager. */
  challenge: string;
  /**
   * Credential IDs (base64url) to restrict authentication to.
   * Pass the user's stored credential IDs for known-user flows.
   * Pass an empty array for usernameless/discoverable flows.
   */
  allowCredentials: string[];
  /** When true (and a `prfSalt` is configured), request the PRF extension. */
  requestPrf?: boolean;
}

/**
 * Generate WebAuthn authentication (assertion) options.
 *
 * @param config - PasskeyConfig instance
 * @param input  - Per-request inputs
 */
export async function generateWebauthnAuthenticationOptions(
  config: PasskeyConfig,
  input: AuthenticationOptionsInput
): Promise<PublicKeyCredentialRequestOptionsJSON> {
  return generateAuthenticationOptions({
    rpID: config.rpId,
    // AAL2 invariant — UV always required, not configurable.
    userVerification: 'required',
    // See comment in generateRegistrationOptions — same base64url roundtrip fix.
    challenge: Buffer.from(input.challenge, 'base64url'),
    allowCredentials:
      input.allowCredentials.length > 0
        ? input.allowCredentials.map((id) => ({ id }))
        : undefined,
    // `eval` (single salt) fits the discoverable flow; an allow-listed ceremony
    // could use `evalByCredential`. Gated on a salt like registration — an empty
    // eval breaks Windows Hello (FXA-13991). Cast: bundled type predates PRF.
    ...(input.requestPrf && config.prfSalt
      ? {
          extensions: {
            prf: { eval: { first: config.prfSalt } },
          } as AuthenticationExtensionsClientInputs,
        }
      : {}),
  });
}

export interface VerifyAuthenticationInput {
  /** The raw authentication response from the browser. */
  response: AuthenticationResponseJSON;
  /** Challenge that was issued for this authentication. */
  challenge: string;
  /** Credential ID as a base64url string. */
  credentialId: string;
  publicKey: Buffer;
  signCount: number;
}

/**
 * Extracted data from a successful authentication verification.
 * Use `newSignCount` and `backupState` to update the stored passkey record.
 */
export interface VerifiedAuthenticationData {
  /** New sign count after successful authentication. */
  newSignCount: number;
  /** Current backup state of the credential. */
  backupState: boolean;
}

export type AuthenticationVerificationResult =
  | { verified: false; data?: never }
  | { verified: true; data: VerifiedAuthenticationData };

/**
 * Verify a WebAuthn authentication (assertion) response.
 *
 * NOTE: the wrapped library function follows the spec strictly and throws an
 * `Error` when signCount is non-zero and non-incrementing. This might reject
 * existing authenticators following older spec versions where incrementing
 * signCount was optional. Caller should catch and handle potential errors from
 * the library, in addition to checking the `verified` boolean in the result.
 * We should log signCount errors, to decide whether to relax this requirement
 * in the future for better compatibility (by custom implementations or switching
 * to a different library).
 *
 * @param config - PasskeyConfig instance
 * @param input  - Per-request inputs
 * @returns a discriminated union indicating verification success or failure;
 * `data` contains extracted new signCount and backupState on success.
 * @throws wrapped library function throws `Error` on invalid input.
 * See source code for possible errors: https://github.com/MasterKale/SimpleWebAuthn/blob/320757144749c742e58ab3bb181087f9fbcac074/packages/server/src/authentication/verifyAuthenticationResponse.ts
 */
export async function verifyWebauthnAuthenticationResponse(
  config: PasskeyConfig,
  input: VerifyAuthenticationInput
): Promise<AuthenticationVerificationResult> {
  const credential: WebAuthnCredential = {
    id: input.credentialId,
    publicKey: input.publicKey,
    counter: input.signCount,
  };

  let result: VerifiedAuthenticationResponse;
  try {
    result = await verifyAuthenticationResponse({
      response: input.response,
      expectedChallenge: input.challenge,
      expectedOrigin: config.allowedOrigins,
      expectedRPID: config.rpId,
      credential,
      // Library defaults this to false; UV must be enforced for the AAL2 claim.
      requireUserVerification: true,
    });
  } catch (err: unknown) {
    if (isUserVerificationError(err)) {
      throw new UserVerificationRequiredError();
    }
    throw err;
  }

  const { verified, authenticationInfo } = result;

  if (!verified) {
    return { verified: false };
  }

  return {
    verified: true,
    data: {
      newSignCount: authenticationInfo.newCounter,
      backupState: authenticationInfo.credentialBackedUp,
    },
  };
}
