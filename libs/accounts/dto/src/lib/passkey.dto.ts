/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { convertedBoolean, metricsContext, service } from './primitives';

const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/;
const base64url = (maxLength: number) =>
  z.string().max(maxLength).regex(BASE64URL_PATTERN);

// WebAuthn L2 caps a credential ID at 1023 bytes, 1364 base64url chars.
const base64urlCredentialId = base64url(1364);
const challenge = base64url(64);

/** Shape of a passkey as returned by the passkey and `/account` routes. */
export const passkeyResponseSchema = z.strictObject({
  credentialId: base64urlCredentialId,
  name: z.string().min(1),
  createdAt: z.number(),
  lastUsedAt: z.number().nullable(),
  transports: z.array(z.string().min(1)),
  aaguid: z
    .string()
    .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i),
  backupEligible: z.boolean(),
  backupState: z.boolean(),
  prfEnabled: z.boolean(),
  // Optional: only the routes that list passkeys resolve wrap state.
  hasPasswordlessSync: z.boolean().optional(),
});
export type PasskeyResponse = z.infer<typeof passkeyResponseSchema>;

/** GET /passkeys */
export const passkeyListResponseSchema = z.array(passkeyResponseSchema);
export type PasskeyListResponse = z.infer<typeof passkeyListResponseSchema>;

/** Path params of PATCH and DELETE /passkey/{credentialId} and GET /passkey/wraps/{credentialId}. */
export const passkeyCredentialIdParamsSchema = z.object({
  credentialId: base64urlCredentialId,
});
export type PasskeyCredentialIdParams = z.infer<
  typeof passkeyCredentialIdParamsSchema
>;

/** PATCH /passkey/{credentialId} */
export const passkeyRenameRequestSchema = z.object({
  name: z.string().min(1).max(255),
});
export type PasskeyRenameRequest = z.infer<typeof passkeyRenameRequestSchema>;

/** DELETE /passkey/{credentialId} */
export const passkeyDeleteResponseSchema = z.strictObject({});
export type PasskeyDeleteResponse = z.infer<typeof passkeyDeleteResponseSchema>;

// A base64url string of exactly `bytes` decoded bytes.
const base64urlBytes = (bytes: number) =>
  z
    .string()
    .length(Math.ceil((bytes * 4) / 3))
    .regex(BASE64URL_PATTERN);

// Widths match V1_WIDTHS in @fxa/accounts/passkey.
const wrapEnvelope = {
  kdfSalt: base64urlBytes(32),
  keyWrapIv: base64urlBytes(12),
  wrappedKb: base64urlBytes(48),
};

/** GET /passkey/wraps/{credentialId} */
export const passkeyWrapGetResponseSchema = z.strictObject({
  ...wrapEnvelope,
  createdAt: z.number(),
});
export type PasskeyWrapGetResponse = z.infer<
  typeof passkeyWrapGetResponseSchema
>;

/** POST /passkey/wraps */
export const passkeyWrapCreateRequestSchema = z.object({
  credentialId: base64urlCredentialId,
  ...wrapEnvelope,
});
export type PasskeyWrapCreateRequest = z.infer<
  typeof passkeyWrapCreateRequestSchema
>;

/** POST /passkey/wraps */
export const passkeyWrapCreateResponseSchema = z.strictObject({
  created: z.boolean(),
});
export type PasskeyWrapCreateResponse = z.infer<
  typeof passkeyWrapCreateResponseSchema
>;

const hints = z.array(z.enum(['hybrid', 'security-key', 'client-device']));

/** POST /passkey/registration/start */
export const passkeyRegistrationStartResponseSchema = z.strictObject({
  rp: z.strictObject({
    id: z.string().min(1).optional(),
    name: z.string().min(1),
  }),
  user: z.strictObject({
    id: z.string().min(1),
    name: z.string().min(1),
    displayName: z.string().min(1),
  }),
  challenge: z.string().min(1),
  pubKeyCredParams: z.array(
    z.strictObject({ alg: z.number(), type: z.literal('public-key') })
  ),
  timeout: z.number().optional(),
  excludeCredentials: z
    .array(
      z.strictObject({
        id: z.string().min(1),
        type: z.literal('public-key'),
        // Any string: stored transports come from the browser, which may
        // report values outside the spec's enum.
        transports: z.array(z.string().min(1)).optional(),
      })
    )
    .optional(),
  authenticatorSelection: z
    .strictObject({
      authenticatorAttachment: z
        .enum(['cross-platform', 'platform'])
        .optional(),
      requireResidentKey: z.boolean().optional(),
      residentKey: z.enum(['discouraged', 'preferred', 'required']).optional(),
      userVerification: z.literal('required'),
    })
    .optional(),
  hints: hints.optional(),
  attestation: z.enum(['direct', 'enterprise', 'indirect', 'none']).optional(),
  attestationFormats: z
    .array(
      z.enum([
        'fido-u2f',
        'packed',
        'android-safetynet',
        'android-key',
        'tpm',
        'apple',
        'none',
      ])
    )
    .optional(),
  extensions: z
    .strictObject({
      appid: z.string().min(1).optional(),
      credProps: z.boolean().optional(),
      hmacCreateSecret: z.boolean().optional(),
      minPinLength: z.boolean().optional(),
      prf: z
        .strictObject({
          eval: z
            .strictObject({
              first: z.string().min(1),
              second: z.string().min(1).optional(),
            })
            .optional(),
        })
        .optional(),
    })
    .optional(),
});
export type PasskeyRegistrationStartResponse = z.infer<
  typeof passkeyRegistrationStartResponseSchema
>;

/** POST /passkey/registration/finish. The byte ceilings bound what reaches SimpleWebAuthn. */
export const passkeyRegistrationFinishRequestSchema = z.object({
  response: z.object({
    id: base64urlCredentialId,
    rawId: base64urlCredentialId.optional(),
    type: z.literal('public-key'),
    response: z.looseObject({
      clientDataJSON: base64url(2048),
      attestationObject: base64url(32768),
      authenticatorData: base64url(16384).optional(),
      publicKey: base64url(1024).optional(),
    }),
    authenticatorAttachment: z.string().min(1).optional(),
    // Not loose, so `prf.results` is stripped: the PRF output is the
    // client-side kB wrapping key and must never reach request.payload, which
    // lib/sentry.js attaches to events.
    clientExtensionResults: z
      .object({
        prf: z.object({ enabled: convertedBoolean.optional() }).optional(),
      })
      .optional(),
  }),
  challenge,
});
export type PasskeyRegistrationFinishRequest = z.infer<
  typeof passkeyRegistrationFinishRequestSchema
>;

/** The browser's `AuthenticationResponseJSON`, as both assertion ceremonies receive it. */
const assertionResponse = z.object({
  id: base64urlCredentialId,
  rawId: base64urlCredentialId.optional(),
  type: z.literal('public-key'),
  response: z.object({
    clientDataJSON: base64url(2048),
    authenticatorData: base64url(16384),
    signature: base64url(1024),
    userHandle: base64url(128).optional(),
  }),
});

// Credential descriptors and extensions carry browser-defined keys
// (`transports`, `prf`), so a strict object would reject them.
const anyKeys = z.record(z.string(), z.unknown());

const assertionOptions = {
  challenge: z.string().min(1),
  timeout: z.number().optional(),
  userVerification: z.literal('required'),
  rpId: z.string().min(1).optional(),
  hints: hints.optional(),
  extensions: anyKeys.optional(),
};

/** POST /passkey/authentication/start */
export const passkeyAuthenticationStartRequestSchema = z.object({
  // Hint for the keys-required PRF scope; omitted = not keys-required.
  keysRequired: convertedBoolean.optional(),
});
export type PasskeyAuthenticationStartRequest = z.infer<
  typeof passkeyAuthenticationStartRequestSchema
>;

/** POST /passkey/authentication/start */
export const passkeyAuthenticationStartResponseSchema = z.strictObject({
  ...assertionOptions,
  allowCredentials: z.array(anyKeys).optional(),
});
export type PasskeyAuthenticationStartResponse = z.infer<
  typeof passkeyAuthenticationStartResponseSchema
>;

/** POST /passkey/authentication/finish */
export const passkeyAuthenticationFinishRequestSchema = z.object({
  response: assertionResponse,
  challenge,
  service: service.optional(),
  // When true, this login still needs Sync-scoped keys obtained via a
  // follow-up step, so the server defers login notifications and metrics.
  keysRequired: convertedBoolean,
  // Whether the browser returned a PRF output at get(); rolls prfEnabled
  // forward. Never the PRF output itself.
  prfSupported: convertedBoolean.optional(),
  metricsContext,
});
export type PasskeyAuthenticationFinishRequest = z.infer<
  typeof passkeyAuthenticationFinishRequestSchema
>;

/** POST /passkey/authentication/finish */
export const passkeyAuthenticationFinishResponseSchema = z.strictObject({
  uid: z.string().min(1),
  sessionToken: z.string().min(1),
  verified: z.boolean(),
  hasPassword: z.boolean(),
  // Opens the wrap routes for the credential that signed.
  mfaToken: z.string().min(1),
});
export type PasskeyAuthenticationFinishResponse = z.infer<
  typeof passkeyAuthenticationFinishResponseSchema
>;

/** POST /passkey/verification/start */
export const passkeyVerificationStartRequestSchema = z.object({
  // Pins the ceremony to one passkey. Omitted, any of the account's passkeys
  // may answer.
  credentialId: base64urlCredentialId.optional(),
});
export type PasskeyVerificationStartRequest = z.infer<
  typeof passkeyVerificationStartRequestSchema
>;

/** POST /passkey/verification/start */
export const passkeyVerificationStartResponseSchema = z.strictObject({
  ...assertionOptions,
  allowCredentials: z.array(anyKeys),
});
export type PasskeyVerificationStartResponse = z.infer<
  typeof passkeyVerificationStartResponseSchema
>;

/** POST /passkey/verification/finish */
export const passkeyVerificationFinishRequestSchema = z.object({
  response: assertionResponse,
  challenge,
});
export type PasskeyVerificationFinishRequest = z.infer<
  typeof passkeyVerificationFinishRequestSchema
>;

/** POST /passkey/verification/finish */
export const passkeyVerificationFinishResponseSchema = z.strictObject({
  mfaToken: z.string().min(1),
});
export type PasskeyVerificationFinishResponse = z.infer<
  typeof passkeyVerificationFinishResponseSchema
>;

// The WebAuthn JSON that fxa-auth-client and the browser exchange. The
// response schemas above accept any keys where these types are precise.

type Base64URLString = string;

export interface PublicKeyCredentialDescriptorJSON {
  id: Base64URLString;
  type: 'public-key';
  transports?: string[];
}

interface PrfEvalInput {
  first: Base64URLString;
  second?: Base64URLString;
}

export interface AuthenticationExtensionsJSON {
  prf?: {
    eval?: PrfEvalInput;
    evalByCredential?: Record<string, PrfEvalInput>;
  };
  [key: string]: unknown;
}

/** What POST /passkey/authentication/start and /passkey/verification/start return. */
export type PublicKeyCredentialRequestOptionsJSON = Omit<
  PasskeyAuthenticationStartResponse,
  'allowCredentials' | 'extensions'
> & {
  allowCredentials?: PublicKeyCredentialDescriptorJSON[];
  extensions?: AuthenticationExtensionsJSON;
};

interface AuthenticatorAttestationResponseJSON {
  clientDataJSON: Base64URLString;
  attestationObject: Base64URLString;
  transports?: string[];
}

interface AuthenticatorAssertionResponseJSON {
  clientDataJSON: Base64URLString;
  authenticatorData: Base64URLString;
  signature: Base64URLString;
  userHandle?: Base64URLString;
}

/** The credential the browser creates or returns, as the passkey routes receive it. */
export interface PublicKeyCredentialJSON {
  id: Base64URLString;
  rawId: Base64URLString;
  type: 'public-key';
  authenticatorAttachment?: string;
  response:
    | AuthenticatorAttestationResponseJSON
    | AuthenticatorAssertionResponseJSON;
  clientExtensionResults: Record<string, unknown>;
}
