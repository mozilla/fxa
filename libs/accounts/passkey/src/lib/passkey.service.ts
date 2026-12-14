/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Inject, Injectable, LoggerService } from '@nestjs/common';
import type {
  AuthenticationResponseJSON,
  PublicKeyCredentialRequestOptionsJSON,
} from '@simplewebauthn/server';
import { LOGGER_PROVIDER } from '@fxa/shared/log';
import { StatsD, StatsDService } from '@fxa/shared/metrics/statsd';
import * as Sentry from '@sentry/nestjs';
import type {
  AuthenticatorTransportFuture,
  PublicKeyCredentialCreationOptionsJSON,
  RegistrationResponseJSON,
} from '@simplewebauthn/server';
import { PasskeyConfig } from './passkey.config';
import { PasskeyManager } from './passkey.manager';
import {
  isMysqlDupEntry,
  NewPasskeyData,
  PasskeyRecord,
  PasskeyWithWrapState,
} from './passkey.repository';
import { PasskeyWrapEnvelope } from './passkey.wrap.repository';
import type { PasskeyWrap } from '@fxa/shared/db/mysql/account';
import {
  CreateVerificationChallengeInput,
  PasskeyChallengeManager,
} from './passkey.challenge.manager';
import {
  generateWebauthnRegistrationOptions,
  verifyWebauthnRegistrationResponse,
  RegistrationVerificationResult,
  AuthenticationVerificationResult,
  generateWebauthnAuthenticationOptions,
  verifyWebauthnAuthenticationResponse,
  RegistrationVerificationError,
  UserVerificationRequiredError,
  shouldRequestPrfAtAuth,
} from './webauthn-adapter';
import { AppError } from '@fxa/accounts/errors';

export interface AuthenticationResult {
  /** Authenticated user ID as a hex string. */
  uid: string;

  /**
   * `passkeys.credentialId` of the credential that signed this assertion, as
   * stored. The request's `id` only has to decode to the same bytes.
   */
  credentialId: string;

  /**
   * MFA scope the challenge was created with. Absent when none was asked for.
   */
  scope?: string;
}

/**
 * Outcome of an MFA step-up ceremony. `scope` is always present: a verification
 * challenge cannot be created without one.
 */
export interface PasskeyVerificationResult extends AuthenticationResult {
  scope: string;
}

export interface PasskeyDefaultNames {
  passkey: string;
  securityKey: string;
}

/**
 * Whether two base64url credential IDs name the same credential. The browser
 * may return a different but equivalent encoding of the bytes we stored.
 *
 * Both inputs must already be validated base64url: Node's decoder drops
 * characters it cannot decode rather than throwing. A constant-time compare
 * is not needed, since a credential ID is public.
 */
export function sameCredentialId(a: string, b: string): boolean {
  return Buffer.from(a, 'base64url').equals(Buffer.from(b, 'base64url'));
}

/**
 * Regex matching display-safe unicode characters (including non-BMP / emoji).
 * Rejects control characters, private-use-area, line/paragraph separators,
 * and other non-display-safe unicode.
 *
 * Mirrors the DISPLAY_SAFE_UNICODE_WITH_NON_BMP pattern used for device names
 * in auth-server
 */
const DISPLAY_SAFE_UNICODE_WITH_NON_BMP =
  /^(?:[^\u0000-\u001F\u007F\u0080-\u009F\u2028-\u2029\uE000-\uF8FF\uFFF9-\uFFFC\uFFFE-\uFFFF])*$/;

// SimpleWebAuthn error messages can echo client input.
const MAX_LOGGED_ERROR_LENGTH = 200;

/**
 * PasskeyService - High-level business logic for passkey (WebAuthn) operations.
 *
 * This service handles the orchestration of passkey authentication flows including:
 * - Passkey registration (attestation)
 * - Passkey authentication (assertion)
 * - Passkey management (list, rename, delete)
 * - Challenge generation and verification
 *
 * ## WebAuthn Library Integration
 *
 * This service will use a WebAuthn library (e.g., @simplewebauthn/server) for:
 * - Challenge generation and validation
 * - Cryptographic signature verification
 * - CBOR/COSE parsing (publicKey, credentialId, authenticator data)
 * - Extracting: signCount, transports, aaguid, backup flags (BE/BS)
 *
 * The library handles WebAuthn spec compliance and crypto operations.
 * This service translates between WebAuthn responses and our database model.
 *
 * ## Data Storage
 *
 * When storing passkey data from WebAuthn library responses:
 * - **AAGUID**: Store exactly as provided (including all-zeros for privacy-preserving authenticators)
 * - **transports**: Store as JSON array (use [] if not provided)
 * - **name**: Always generate a default if not provided (use "Passkey" as fallback)
 * - **backupEligible/backupState**: Extract from authenticator data flags (BE/BS bits)
 *
 */

/**
 * The wrap operations, used to namespace their StatsD counters.
 */
type WrapOperation = 'store' | 'get' | 'delete';

/**
 * Whether a wrap seals a `kB` the account has since replaced.
 *
 * Inverted so a `NaN` keysChangedAt withholds rather than serves.
 */
export function isWrapStale(createdAt: number, keysChangedAt: number): boolean {
  return !(createdAt >= keysChangedAt);
}

/**
 * Whether a stored wrap already holds exactly this envelope, which makes a
 * repeated POST idempotent rather than a conflict.
 *
 * A plain comparison is fine: every field is a public ciphertext, salt or nonce
 * the caller just supplied, so there is no secret for a timing oracle to reveal.
 */
function isSameEnvelope(
  stored: PasskeyWrap,
  envelope: PasskeyWrapEnvelope
): boolean {
  return (
    stored.kdfSalt.equals(envelope.kdfSalt) &&
    stored.keyWrapIv.equals(envelope.keyWrapIv) &&
    stored.wrappedKb.equals(envelope.wrappedKb)
  );
}

@Injectable()
export class PasskeyService {
  /**
   * Indicates service is enabled.
   */
  get enabled(): boolean {
    return this.config.enabled;
  }

  /**
   * Creates new PasskeyService
   * @param passkeyManager current passkey manager
   * @param challengeManager current pass key challenge manager
   * @param config config for passkeys
   * @param metrics metrics for emitting raw metrics
   * @param log logger for logging errors / warnings
   */
  constructor(
    private readonly passkeyManager: PasskeyManager,
    private readonly challengeManager: PasskeyChallengeManager,
    private readonly config: PasskeyConfig,
    @Inject(StatsDService) private readonly metrics: StatsD,
    @Inject(LOGGER_PROVIDER) private readonly log?: LoggerService
  ) {}

  /**
   * Generate a WebAuthn registration challenge for the attestation ceremony.
   *
   * Validates the user has not exceeded the passkey limit, then generates
   * a challenge and returns WebAuthn PublicKeyCredentialCreationOptions.
   *
   * @param uid - User ID as a hex string
   * @param email - User's display name (e.g. email) for WebAuthn options
   * @returns WebAuthn registration options to pass to the browser
   */
  async generateRegistrationChallenge(
    uid: string,
    email: string
  ): Promise<PublicKeyCredentialCreationOptionsJSON> {
    await this.passkeyManager.checkPasskeyCount(uid);

    const existingPasskeys = await this.passkeyManager.listPasskeysForUser(uid);

    const challenge =
      await this.challengeManager.generateRegistrationChallenge(uid);

    const options = await generateWebauthnRegistrationOptions(this.config, {
      uid,
      email,
      challenge,
      excludeCredentials: existingPasskeys.map((p) => ({
        id: p.credentialId,
        transports: p.transports as AuthenticatorTransportFuture[],
      })),
    });

    return options;
  }

  /**
   * Verify a WebAuthn registration (attestation) response and store the new passkey.
   *
   * Validates the challenge, verifies the attestation, generates a passkey name,
   * and stores the credential in the database.
   *
   * @param uid - User ID as a hex string
   * @param response - Raw registration response from the browser
   * @param challenge - Challenge that was issued for this registration
   * @param defaultNames - Localized base names for the new passkey
   * @returns The newly created passkey record as stored in the database.
   * @throws {AppError} passkeyChallengeNotFound if the challenge has expired,
   *   was already consumed, or never existed.
   * @throws {AppError} passkeyRegistrationFailed (400) if attestation
   *   verification fails or the verified flag is false. Any other error is
   *   counted as unexpected and rethrown.
   */
  async createPasskeyFromRegistrationResponse(
    uid: string,
    response: RegistrationResponseJSON,
    challenge: string,
    defaultNames: PasskeyDefaultNames
  ): Promise<NewPasskeyData> {
    const storedChallenge =
      await this.challengeManager.consumeRegistrationChallenge(challenge, uid);

    if (!storedChallenge) {
      this.metrics.increment('passkey.registration.failed', {
        reason: 'challengeNotFound',
      });
      // technically, this could be because the challenge expired, was already consumed, or never existed.
      // However, we can't distinguish these cases, and in all cases the appropriate response is to reject the registration attempt.
      throw AppError.passkeyChallengeNotFound();
    }

    let result: RegistrationVerificationResult;
    try {
      result = await verifyWebauthnRegistrationResponse(this.config, {
        response,
        challenge: storedChallenge.challenge,
      });
    } catch (err: unknown) {
      if (err instanceof UserVerificationRequiredError) {
        // Expected, user-actionable outcome (e.g. a PIN-less roaming security
        // key). Not a server fault — surface a specific 4xx and skip Sentry.
        this.metrics.increment('passkey.registration.failed', {
          reason: 'userVerificationFailed',
        });
        throw AppError.passkeyUserVerificationRequired();
      }
      if (err instanceof RegistrationVerificationError) {
        // A fixed fingerprint groups every client-caused failure into one Sentry issue.
        Sentry.captureException(err, {
          fingerprint: ['passkey.registration.verificationError'],
        });
        this.log?.warn('passkey.registration.verificationError', {
          uid,
          error: err.message.slice(0, MAX_LOGGED_ERROR_LENGTH),
        });
        this.metrics.increment('passkey.registration.failed', {
          reason: 'verificationError',
        });
        throw AppError.passkeyRegistrationFailed();
      }
      this.metrics.increment('passkey.registration.failed', {
        reason: 'unexpected',
      });
      throw err;
    }

    const existingPasskeys = await this.passkeyManager.listPasskeysForUser(uid);

    const name = this.generatePasskeyName(
      result.data.transports,
      existingPasskeys,
      defaultNames
    );

    const passkeyData: NewPasskeyData = {
      name,
      createdAt: Date.now(),
      lastUsedAt: null,
      ...result.data,
    };

    await this.passkeyManager.registerPasskey(uid, passkeyData);

    this.metrics.increment('passkey.registration.success');
    this.log?.log('passkey.registered', { uid });

    return passkeyData;
  }

  /**
   * Returns all passkeys for a user, ordered by createdAt descending.
   *
   * @param uid - User ID as a hex string
   * @returns Array of passkeys belonging to the user
   */
  async listPasskeysForUser(uid: string): Promise<PasskeyWithWrapState[]> {
    const passkeys =
      await this.passkeyManager.listPasskeysWithWrapStateForUser(uid);
    this.metrics.increment('passkey.list.success');
    return passkeys;
  }

  /**
   * Returns whether the user has at least one registered passkey.
   *
   * @param uid - User ID as a hex string
   * @returns true if the user has one or more passkeys
   */
  async hasPasskey(uid: string): Promise<boolean> {
    return (await this.passkeyManager.countPasskeys(uid)) > 0;
  }

  /**
   * Returns whether the user has at least one passkey set up for passwordless
   * Sync, i.e. holding a wrap.
   *
   * @param uid - User ID as a hex string
   * @returns true if the user holds one or more wraps
   */
  async hasPasskeyWraps(uid: string): Promise<boolean> {
    return (await this.passkeyManager.countPasskeyWraps(uid)) > 0;
  }

  /**
   * Updates the friendly name for a passkey, ensuring the passkey belongs to the user.
   * The name is trimmed before validation and storage.
   *
   * @param uid - User ID as a hex string
   * @param credentialId - Credential ID (base64url) of the passkey to rename
   * @param newName - New display name for the passkey
   * @throws {AppError} (passkeyInvalidName) - when name is empty, whitespace-only, or exceeds 255 chars
   * @throws {AppError} (passkeyNotFound) - when passkey does not exist or does not belong to the user
   */
  async renamePasskey(
    uid: string,
    credentialId: string,
    newName: string
  ): Promise<PasskeyRecord> {
    const trimmed = newName.trim();
    if (
      !trimmed ||
      trimmed.length > 255 ||
      !DISPLAY_SAFE_UNICODE_WITH_NON_BMP.test(trimmed)
    ) {
      throw AppError.passkeyInvalidName();
    }
    let updated = false;
    try {
      updated = await this.passkeyManager.renamePasskey(
        uid,
        credentialId,
        trimmed
      );
    } catch (err: unknown) {
      Sentry.captureException(err);
      this.metrics.increment('passkey.rename.failed', {
        reason: 'dbError',
      });
      throw AppError.passkeyRenameFailed();
    }
    if (!updated) {
      this.metrics.increment('passkey.rename.failed', {
        reason: 'notFound',
      });
      throw AppError.passkeyNotFound();
    }

    const passkey =
      await this.passkeyManager.findPasskeyByCredentialId(credentialId);
    if (!passkey) {
      this.metrics.increment('passkey.rename.failed', {
        reason: 'notFound',
      });
      throw AppError.passkeyNotFound();
    }

    this.metrics.increment('passkey.rename.success');
    this.log?.log('passkey.renamed', { uid });

    return passkey;
  }

  /**
   * Deletes a passkey, ensuring the passkey belongs to the user.
   *
   * @param uid - User ID as a hex string
   * @param credentialId - Credential ID (base64url) of the passkey to delete
   * @throws {AppError} (passkeyNotFound) - when passkey does not exist or does not belong to the user
   * @throws {AppError} (passkeyDeleteFailed) - when a database error occurs during deletion
   */
  async deletePasskey(uid: string, credentialId: string): Promise<void> {
    let deleted = false;
    try {
      deleted = await this.passkeyManager.deletePasskey(uid, credentialId);
    } catch (err: unknown) {
      Sentry.captureException(err);
      this.metrics.increment('passkey.delete.failed', {
        reason: 'dbError',
      });
      throw AppError.passkeyDeleteFailed();
    }
    if (!deleted) {
      this.metrics.increment('passkey.delete.failed', {
        reason: 'notFound',
      });
      throw AppError.passkeyNotFound();
    }

    this.metrics.increment('passkey.delete.success');
    this.log?.log('passkey.deleted', { uid });
  }

  /**
   * Generate a unique auto-name for a newly registered passkey.
   *
   * Determines a base name from the authenticator metadata, then appends
   * a numeric suffix if the name already exists for this user
   * (e.g., "Passkey", "Passkey 2", "Passkey 3").
   */
  private generatePasskeyName(
    transports: string[],
    existingPasskeys: PasskeyRecord[],
    defaultNames: PasskeyDefaultNames
  ): string {
    const baseName = this.getBasePasskeyName(transports, defaultNames);
    return this.deduplicatePasskeyName(baseName, existingPasskeys);
  }

  private getBasePasskeyName(
    transports: string[],
    defaultNames: PasskeyDefaultNames
  ): string {
    const isPlatformOrPhone = transports.some((t) =>
      ['internal', 'hybrid', 'cable'].includes(t)
    );
    const isRoaming = transports.some((t) =>
      ['usb', 'nfc', 'ble', 'smart-card'].includes(t)
    );
    return !isPlatformOrPhone && isRoaming
      ? defaultNames.securityKey
      : defaultNames.passkey;
  }

  private deduplicatePasskeyName(
    baseName: string,
    existingPasskeys: PasskeyRecord[]
  ): string {
    const existingNames = existingPasskeys.map((p) => p.name).filter(Boolean);

    if (!existingNames.includes(baseName)) return baseName;

    // Find the highest existing suffix for this base name.
    // Always increment past it — never reuse a gap left by a rename.
    let maxSuffix = 1;
    const prefix = `${baseName} `;
    for (const name of existingNames) {
      if (name.startsWith(prefix)) {
        const num = parseInt(name.slice(prefix.length), 10);
        if (!isNaN(num) && num > maxSuffix) {
          maxSuffix = num;
        }
      }
    }

    return `${baseName} ${maxSuffix + 1}`;
  }

  /**
   * Generate WebAuthn authentication (assertion) options.
   *
   * @param options.uid - Optional user ID. When provided, restricts
   *   authentication to the user's registered credentials (known-user flow).
   * @param options.keysRequired - Whether this sign-in is a keys-required
   *   (Sync) flow, used to decide whether to request PRF under the
   *   `keys-required` scope. Defaults to false.
   * @returns WebAuthn authentication options
   */
  async generateAuthenticationChallenge(
    options: { uid?: string; keysRequired?: boolean; scope?: string } = {}
  ): Promise<PublicKeyCredentialRequestOptionsJSON> {
    const { uid, keysRequired = false, scope } = options;
    const challenge =
      await this.challengeManager.generateAuthenticationChallenge(scope);

    let allowCredentials: string[] = [];
    if (uid) {
      const passkeys = await this.passkeyManager.listPasskeysForUser(uid);
      allowCredentials = passkeys.map((p) => p.credentialId);
    }

    const requestPrf = shouldRequestPrfAtAuth(this.config, keysRequired);
    if (requestPrf) {
      this.metrics.increment('passkey.authentication.prf.requested');
    }

    return await generateWebauthnAuthenticationOptions(this.config, {
      challenge,
      allowCredentials,
      requestPrf,
    });
  }

  /**
   * Generate WebAuthn assertion options for an MFA step-up on a session that
   * is already signed in.
   *
   * PRF is never requested. This ceremony only attests that the user is present
   * with a registered passkey; a caller that needs PRF output already has it
   * from the sign-in assertion.
   *
   * @param input.uid - Hex-encoded uid of the signed-in user.
   * @param input.scope - MFA scope the token minted at finish will carry.
   * @param input.credentialId - Pins the ceremony to one of the user's
   *   passkeys. When omitted, any of them may answer.
   * @returns WebAuthn authentication options
   * @throws {AppError} passkeyNotFound if the user has no passkeys, or if
   *   `credentialId` is not one of them.
   */
  async generateVerificationChallenge({
    uid,
    scope,
    credentialId,
  }: CreateVerificationChallengeInput): Promise<PublicKeyCredentialRequestOptionsJSON> {
    const owned = (await this.passkeyManager.listPasskeysForUser(uid)).map(
      (p) => p.credentialId
    );

    // Narrow to the stored encoding of the requested credential, so the value
    // committed to the challenge is the one `passkeys.credentialId` holds.
    const allowCredentials = credentialId
      ? owned.filter((id) => sameCredentialId(id, credentialId))
      : owned;

    if (allowCredentials.length === 0) {
      this.metrics.increment('passkey.verification.failed', {
        reason: 'passkeyNotFound',
      });
      throw AppError.passkeyNotFound();
    }

    const challenge = await this.challengeManager.generateVerificationChallenge(
      {
        uid,
        scope,
        ...(credentialId && { credentialId: allowCredentials[0] }),
      }
    );

    return await generateWebauthnAuthenticationOptions(this.config, {
      challenge,
      allowCredentials,
      requestPrf: false,
    });
  }

  /**
   * Verify the assertion for an MFA step-up ceremony.
   *
   * @param response - The raw authentication response from the browser.
   * @param challenge - The challenge that was issued for this step-up.
   * @param uid - Hex-encoded uid of the signed-in session.
   * @returns The scope the challenge was created with, and the credential that
   *   signed the assertion.
   * @throws {AppError} passkeyNotFound if the credential is not registered.
   * @throws {AppError} passkeyChallengeNotFound if the challenge is unknown or expired.
   * @throws {AppError} passkeyAuthenticationFailed if assertion verification fails,
   *   the passkey belongs to another account, or the ceremony was pinned to a
   *   different credential.
   */
  async verifyVerificationResponse(
    response: AuthenticationResponseJSON,
    challenge: string,
    uid: string
  ): Promise<PasskeyVerificationResult> {
    const result = await this.verifyAssertion('verification', {
      response,
      challenge,
      expectedUid: uid,
    });

    const { scope } = result;
    if (!scope) {
      // Unreachable through the public API — a verification challenge is always
      // created with a scope — so a record without one is corrupt, not a
      // caller mistake.
      this.metrics.increment('passkey.verification.failed', {
        reason: 'missingScope',
      });
      throw AppError.passkeyAuthenticationFailed();
    }

    return { ...result, scope };
  }

  /**
   * Verify a WebAuthn authentication response.
   *
   * @param response - The raw authentication response from the browser.
   * @param challenge - The challenge that was issued for this authentication.
   * @param expectedUid - Optional expected user ID. When provided, verifies that
   * the authenticating passkey belongs to this user.
   * @param prfSupported - Whether the browser returned a PRF output at `get()`;
   * when true, rolls `prfEnabled` forward false→true.
   * @returns Authentication result containing the uid of the authenticated user.
   * @throws {AppError} passkeyNotFound if the credential is not registered.
   * @throws {AppError} passkeyChallengeExpired if the challenge is invalid or expired.
   * @throws {AppError} passkeyAuthenticationFailed if assertion verification fails
   * or `expectedUid` does not match the passkey owner.
   */
  async verifyAuthenticationResponse(
    response: AuthenticationResponseJSON,
    challenge: string,
    expectedUid?: string,
    prfSupported?: boolean
  ): Promise<AuthenticationResult> {
    return this.verifyAssertion('authentication', {
      response,
      challenge,
      expectedUid,
      prfSupported,
    });
  }

  /**
   * Verifies an assertion for either ceremony that produces one.
   *
   * The ceremony type selects the challenge namespace, so a sign-in challenge
   * cannot be spent on a step-up or the reverse, and it namespaces the StatsD
   * counters.
   */
  private async verifyAssertion(
    type: 'authentication' | 'verification',
    {
      response,
      challenge,
      expectedUid,
      prfSupported,
    }: {
      response: AuthenticationResponseJSON;
      challenge: string;
      expectedUid?: string;
      prfSupported?: boolean;
    }
  ): Promise<AuthenticationResult> {
    const failed = `passkey.${type}.failed`;
    const credentialId = response.id;

    // Consumed first so a failed attempt, even with an unknown credential,
    // cannot leave the challenge live for a retry.
    const storedChallenge =
      type === 'verification'
        ? await this.challengeManager.consumeVerificationChallenge(
            challenge,
            // verifyVerificationResponse always passes the session uid.
            expectedUid as string
          )
        : await this.challengeManager.consumeAuthenticationChallenge(challenge);
    if (!storedChallenge) {
      this.metrics.increment(failed, {
        reason: 'challengeNotFound',
      });
      this.log?.warn('passkey.challengeNotFound', { credentialId, type });
      throw AppError.passkeyChallengeNotFound();
    }

    const passkey =
      await this.passkeyManager.findPasskeyByCredentialId(credentialId);
    if (!passkey) {
      this.metrics.increment(failed, {
        reason: 'passkeyNotFound',
      });
      throw AppError.passkeyNotFound();
    }

    const uid = passkey.uid.toString('hex');
    if (expectedUid && uid !== expectedUid) {
      this.metrics.increment(failed, {
        reason: 'uidMismatch',
      });
      throw AppError.passkeyAuthenticationFailed();
    }

    // `allowCredentials` already narrowed the browser's prompt, but the finish
    // payload is the client's, so the pin is re-checked here.
    if (
      storedChallenge.credentialId &&
      !sameCredentialId(storedChallenge.credentialId, credentialId)
    ) {
      this.metrics.increment(failed, {
        reason: 'credentialIdMismatch',
      });
      throw AppError.passkeyAuthenticationFailed();
    }

    let result: AuthenticationVerificationResult;
    try {
      result = await verifyWebauthnAuthenticationResponse(this.config, {
        response,
        challenge: storedChallenge.challenge,
        credentialId,
        publicKey: passkey.publicKey,
        signCount: passkey.signCount,
      });
    } catch (err: unknown) {
      if (err instanceof UserVerificationRequiredError) {
        // Authenticator did not perform UV. Keep the generic 401 (no distinct
        // errno — avoids leaking credential-capability details on sign-in), but
        // tag the metric so this cause is separable from other failures.
        this.metrics.increment(failed, {
          reason: 'userVerificationFailed',
        });
        throw AppError.passkeyAuthenticationFailed();
      }
      // simplewebauthn throws when signCount decrements
      if (err instanceof Error && /^Response counter value/.test(err.message)) {
        this.log?.warn('passkey.signCount.rollback', {
          uid,
          credentialId,
          oldCount: passkey.signCount,
          error: err.message,
        });
        this.metrics.increment('passkey.signCount.rollback');
      }
      this.metrics.increment(failed, {
        reason: 'verificationError',
      });
      throw AppError.passkeyAuthenticationFailed();
    }

    if (!result.verified) {
      this.metrics.increment(failed, {
        reason: 'notVerified',
      });
      throw AppError.passkeyAuthenticationFailed();
    }

    const { newSignCount, backupState } = result.data;

    const updated = await this.passkeyManager.updatePasskeyAfterAuth(
      uid,
      credentialId,
      newSignCount,
      backupState
    );
    if (!updated) {
      this.log?.error('passkey.updateAfterAuth.failed', {
        uid,
        credentialId,
        newSignCount,
      });
      this.metrics.increment(failed, {
        reason: 'updateFailed',
      });
      throw AppError.passkeyAuthenticationFailed();
    }

    this.metrics.increment(`passkey.${type}.success`);
    this.log?.log('passkey.authenticated', { uid, type });

    // Best-effort roll-forward of newly detected PRF capability; a failure must
    // never fail a verified sign-in. The guard skips a write when already set.
    if (prfSupported && !passkey.prfEnabled) {
      try {
        const applied = await this.passkeyManager.setPasskeyPrfEnabled(
          uid,
          credentialId
        );
        this.metrics.increment(
          applied
            ? 'passkey.authentication.prf.update_applied'
            : 'passkey.authentication.prf.update_noop'
        );
      } catch (err) {
        Sentry.captureException(err);
        this.metrics.increment('passkey.authentication.prf.update_failed', {
          reason: 'dbError',
        });
      }
    }

    return {
      uid,
      credentialId: passkey.credentialId,
      scope: storedChallenge.scope,
    };
  }

  /**
   * Store a wrap envelope for a credential.
   *
   * Idempotent: an identical payload is a no-op reported as `unchanged`, so the
   * route answers 200 without emitting an event. A different payload is a
   * conflict and nothing is replaced, unless the stored wrap predates
   * `keysChangedAt`: it seals a `kB` the account no longer has and can never
   * open again, so it is replaced.
   *
   * Does not gate on `passkeys.prfEnabled`. That column is written best-effort
   * after an assertion, so a stale `false` would reject a legitimate upgrade.
   * The route that saw the ceremony is the one that can check it.
   *
   * @param keysChangedAt - When the account's `kB` last changed; a stored wrap
   *   older than this is replaced rather than defended
   * @returns `created` when a row was inserted, `replaced` when it took the
   *   place of a stale wrap, `invalidated` when it removed a stale wrap but a
   *   concurrent identical request inserted the row, `unchanged` when one
   *   already matched
   */
  async storePasskeyWrap(
    uid: string,
    credentialId: string,
    envelope: PasskeyWrapEnvelope,
    now: number,
    keysChangedAt: number
  ): Promise<'created' | 'replaced' | 'invalidated' | 'unchanged'> {
    await this.requireOwnedPasskey(uid, credentialId, 'store');

    const existing = await this.passkeyManager.findPasskeyWrap(
      uid,
      credentialId
    );
    let replacedStale = false;
    if (existing) {
      if (isSameEnvelope(existing, envelope)) {
        this.metrics.increment('passkey.wrap.store.unchanged');
        return 'unchanged';
      }
      // Without a usable keysChangedAt nothing can be judged stale, so the
      // stored wrap is defended rather than replaced.
      if (!Number.isFinite(keysChangedAt)) {
        throw this.wrapFailure(
          'store',
          'conflict',
          AppError.passkeyWrapConflict()
        );
      }
      // The delete carries the staleness test, so it only ever removes a wrap
      // sealing a `kB` the account has replaced. A live wrap survives and the
      // insert below hits the primary key, which is the conflict.
      replacedStale = await this.passkeyManager.deletePasskeyWrap(
        uid,
        credentialId,
        keysChangedAt
      );
    }

    try {
      await this.passkeyManager.createPasskeyWrap(
        uid,
        { credentialId, ...envelope },
        now
      );
    } catch (err: unknown) {
      if (!isMysqlDupEntry(err)) {
        throw err;
      }

      // Two requests can both read no wrap before either commits, and the loser
      // lands here. Re-read so an identical payload still reports `unchanged`,
      // or `invalidated` if our delete removed a stale wrap. The winner
      // reports the insert.
      const winner = await this.passkeyManager.findPasskeyWrap(
        uid,
        credentialId
      );
      if (winner && isSameEnvelope(winner, envelope)) {
        if (replacedStale) {
          this.metrics.increment('passkey.wrap.store.replaced_stale');
          return 'invalidated';
        }
        this.metrics.increment('passkey.wrap.store.unchanged');
        return 'unchanged';
      }

      throw this.wrapFailure(
        'store',
        'conflict',
        AppError.passkeyWrapConflict()
      );
    }

    if (replacedStale) {
      this.metrics.increment('passkey.wrap.store.replaced_stale');
    }
    this.metrics.increment('passkey.wrap.store.success');
    this.log?.log('passkey.wrap.stored', { uid });

    return replacedStale ? 'replaced' : 'created';
  }

  /**
   * Fetch the wrap envelope for a credential.
   *
   * A missing passkey and a missing wrap are different conditions with the same
   * 404, so they carry different errnos.
   */
  async getPasskeyWrap(
    uid: string,
    credentialId: string
  ): Promise<PasskeyWrap> {
    await this.requireOwnedPasskey(uid, credentialId, 'get');

    const wrap = await this.passkeyManager.findPasskeyWrap(uid, credentialId);
    if (!wrap) {
      throw this.wrapFailure(
        'get',
        'wrapNotFound',
        AppError.passkeyWrapNotFound()
      );
    }

    this.metrics.increment('passkey.wrap.get.success');
    return wrap;
  }

  /**
   * Delete the wrap envelope for a credential, leaving the passkey registered.
   *
   * Idempotent: a credential with no wrap answers `false` rather than throwing.
   * A missing passkey still throws, being a different account state rather
   * than a delete that already happened.
   *
   * @returns true when a wrap was deleted, false when the credential had none
   */
  async deletePasskeyWrap(uid: string, credentialId: string): Promise<boolean> {
    await this.requireOwnedPasskey(uid, credentialId, 'delete');

    const deleted = await this.passkeyManager.deletePasskeyWrap(
      uid,
      credentialId
    );

    if (!deleted) {
      this.metrics.increment('passkey.wrap.delete.unchanged');
      return false;
    }

    this.metrics.increment('passkey.wrap.delete.success');
    this.log?.log('passkey.wrap.deleted', { uid });

    return true;
  }

  /** Increments the wrap failure counter and returns the error to throw. */
  private wrapFailure(
    operation: WrapOperation,
    reason: string,
    error: AppError
  ): AppError {
    this.metrics.increment(`passkey.wrap.${operation}.failed`, { reason });
    return error;
  }

  /**
   * Load a passkey the account owns, or throw.
   *
   * Scoped by uid in SQL, so a credential that does not exist and one owned by
   * someone else are the same answer.
   */
  private async requireOwnedPasskey(
    uid: string,
    credentialId: string,
    operation: WrapOperation
  ): Promise<PasskeyRecord> {
    const passkey = await this.passkeyManager.findPasskeyByUidAndCredentialId(
      uid,
      credentialId
    );

    if (!passkey) {
      throw this.wrapFailure(operation, 'notFound', AppError.passkeyNotFound());
    }

    return passkey;
  }
}
