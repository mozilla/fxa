/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as isA from 'joi';
import { Container } from 'typedi';
import { PasskeyDefaultNames, PasskeyService } from '@fxa/accounts/passkey';
import { MOBILE_OAUTH_NATIVE_CLIENT_IDS } from '@fxa/accounts/oauth';
import {
  AuthClientInfoService,
  AuthRequest,
  SessionTokenAuthCredential,
} from '../types';
import { signMfaToken } from './utils/mfa-token';
import { recordSecurityEvent } from './utils/security-event';
import { markNewDeviceEmailSent } from './utils/new-device-email-sent';
import { Redis } from 'ioredis';
import { notifyAttachedServicesForAccountSession } from './utils/account';
import { schema as METRICS_CONTEXT_SCHEMA } from '../metrics/context';
import { ConfigType } from '../../config';
import {
  isPasskeyFeatureEnabled,
  isPasskeyRegistrationEnabled,
  isPasskeyAuthenticationEnabled,
} from '../passkey-utils';
import { GleanMetricsType } from '../metrics/glean';
import PASSKEYS_API_DOCS from '../../docs/swagger/passkeys-api';
import validators from './validators';
import {
  passkeyCredentialIdParamsSchema,
  passkeyDeleteResponseSchema,
  passkeyListResponseSchema,
  passkeyRenameRequestSchema,
  passkeyResponseSchema as passkeyResponseDto,
} from '@fxa/accounts/dto';
import { zodValidator } from './utils/zod';
import {
  RegistrationResponseJSON,
  AuthenticationResponseJSON,
} from '@simplewebauthn/server';
import { FxaMailer } from '../senders/fxa-mailer';
import { FxaMailerFormat } from '../senders/fxa-mailer-format';
import { OAuthClientInfoServiceName } from '../senders/oauth_client_info';
import { reportSentryError } from '../sentry';
import Localizer from '../l10n';
import NodeRendererBindings from '../senders/renderer/bindings-node';

// Without these, malformed base64url values throw inside SimpleWebAuthn /
// `base64urlToBuffer` and Hapi surfaces a 500. Route-boundary validation
// turns probes into 400s and keeps them out of Sentry. CredentialId max
// matches the WebAuthn L2 ceiling (1023 bytes → 1364 base64url chars),
// aligning with `passkeys.credentialId VARBINARY(1023)`.
const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/;
export const base64urlString = (maxLen: number) =>
  isA.string().max(maxLen).regex(BASE64URL_PATTERN);
export const base64urlCredentialId = () => base64urlString(1364);
const base64urlChallenge = () => base64urlString(64);

/**
 * The browser's `AuthenticationResponseJSON`, as both assertion ceremonies
 * receive it. The byte ceilings bound what reaches SimpleWebAuthn.
 */
const assertionResponseSchema = () =>
  isA.object({
    id: base64urlCredentialId().required(),
    rawId: base64urlCredentialId().optional(),
    type: isA.string().valid('public-key').required(),
    response: isA
      .object({
        clientDataJSON: base64urlString(2048).required(),
        authenticatorData: base64urlString(16384).required(),
        signature: base64urlString(1024).required(),
        userHandle: base64urlString(128).optional(),
      })
      .required(),
  });

// Mirrors `AAGUID_RE` in libs/accounts/passkey, which rejects the same
// values at the DB boundary.
const AAGUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Shape of a passkey as returned by the passkey and `/account` routes. */
export const passkeyResponseSchema = isA.object({
  credentialId: base64urlCredentialId().required(),
  name: isA.string().required(),
  createdAt: isA.number().required(),
  lastUsedAt: isA.number().allow(null).required(),
  transports: isA.array().items(isA.string()).required(),
  aaguid: isA.string().regex(AAGUID_PATTERN).required(),
  backupEligible: isA.boolean().required(),
  backupState: isA.boolean().required(),
  prfEnabled: isA.boolean().required(),
  // Optional: only the routes that list passkeys resolve wrap state.
  hasPasswordlessSync: isA.boolean().optional(),
});

/** Subset of the Customs service used by passkey routes. */
export interface Customs {
  /**
   * Enforces rate-limiting for an authenticated action.
   * Throws an AppError if the user or IP is throttled.
   */
  checkAuthenticated: (
    req: AuthRequest,
    uid: string,
    email: string,
    action: string
  ) => Promise<void>;
  /**
   * Enforces rate-limiting by IP address only (no uid/email required).
   * Used for unauthenticated endpoints where the caller is not yet identified.
   */
  checkIpOnly: (req: AuthRequest, action: string) => Promise<void>;
}

/** Subset of the database used by passkey routes. */
export interface DB {
  /** Fetches the account record for the given UID. */
  account(uid: string): Promise<{
    uid: string;
    email: string;
    emailCode: string;
    emailVerified: boolean;
    verifierSetAt: number;
    keysChangedAt: number;
    locale?: string;
    primaryEmail: { email: string; emailCode: string; isVerified: boolean };
    emails: Array<{ email: string; isPrimary: boolean; isVerified: boolean }>;
  }>;
  sessions(uid: string): Promise<unknown[]>;
  /** Creates a passkey session token, pre-verified as AAL2 at creation time. */
  createPasskeyVerifiedSessionToken(options: {
    uid: string;
    email: string;
    emailCode: string;
    emailVerified: boolean;
    verifierSetAt: number;
    uaBrowser?: string;
    uaBrowserVersion?: string;
    uaOS?: string;
    uaOSVersion?: string;
    uaDeviceType?: string;
    uaFormFactor?: string;
  }): Promise<{ id: string; data: string }>;
  /** Records a security event in the audit log. */
  securityEvent: (arg: any) => Promise<void>;
}

/**
 * The one MFA action a passkey ceremony may mint. Signed as
 * `mfa:passkey:wraps`, it opens only the wrap routes; the email OTP cannot
 * mint it because it is not in `config.mfa.actions`.
 */
export const PASSKEY_WRAPS_SCOPE = 'passkey:wraps';

/**
 * Route handler class that encapsulates the WebAuthn registration flow
 * and passkey management operations.
 *
 * Each method corresponds to one HTTP endpoint and is responsible for:
 * - Feature-flag gating
 * - Rate-limit enforcement via Customs
 * - Delegating business logic to {@link PasskeyService}
 * - Recording security audit events
 */
export class PasskeyHandler {
  private readonly localizer = new Localizer(new NodeRendererBindings());

  constructor(
    private readonly service: PasskeyService,
    private readonly db: DB,
    private readonly customs: Customs,
    private readonly log: any,
    private readonly fxaMailer: FxaMailer,
    private readonly statsd: any,
    private readonly glean: GleanMetricsType,
    private readonly mailer: any,
    private readonly oauthClientInfoService: AuthClientInfoService,
    private readonly config: ConfigType,
    private readonly authServerCacheRedis?: Redis
  ) {}

  /**
   * Handles `POST /passkey/registration/start`.
   *
   * Verifies the service is enabled, enforces rate-limiting, and delegates to
   * {@link PasskeyService.generateRegistrationChallenge} to produce
   * `PublicKeyCredentialCreationOptions` for the browser.
   *
   * @param request - Authenticated Hapi request with a valid MFA JWT.
   * @returns WebAuthn registration options to pass to `navigator.credentials.create`.
   */
  async registrationStart(request: AuthRequest) {
    const { uid } = request.auth.credentials as {
      uid: string;
    };

    const account = await this.db.account(uid);
    const email = account.primaryEmail.email;

    await this.customs.checkAuthenticated(
      request,
      uid,
      email,
      'passkeyRegisterStart'
    );

    const options = await this.service.generateRegistrationChallenge(
      uid,
      email
    );

    return options;
  }

  /**
   * Handles `POST /passkey/registration/finish`.
   *
   * Verifies the service is enabled, enforces rate-limiting, and delegates to
   * {@link PasskeyService.createPasskeyFromRegistrationResponse} to verify the
   * attestation and persist the new credential. Records a security event for
   * both success and failure outcomes.
   *
   * @param request - Authenticated Hapi request containing `response` and
   *   `challenge` in the payload.
   * @returns A subset of the new passkey record: `credentialId`, `name`,
   *   `createdAt`, `lastUsedAt`, and `transports`.
   */
  async registrationFinish(request: AuthRequest) {
    const { uid } = request.auth.credentials as {
      uid: string;
    };

    const account = await this.db.account(uid);
    await this.customs.checkAuthenticated(
      request,
      uid,
      account.primaryEmail.email,
      'passkeyRegisterFinish'
    );

    const { response, challenge } = request.payload as {
      response: RegistrationResponseJSON;
      challenge: string;
    };

    try {
      const passkey = await this.service.createPasskeyFromRegistrationResponse(
        uid,
        response,
        challenge,
        await this.getDefaultPasskeyNames(request)
      );

      await recordSecurityEvent('account.passkey.registration_success', {
        db: this.db,
        request,
      });

      this.glean.passkey.createComplete(request);

      try {
        await this.fxaMailer.sendPostAddPasskeyEmail({
          ...FxaMailerFormat.account({ ...account, uid }),
          ...(await FxaMailerFormat.metricsContext(request)),
          ...FxaMailerFormat.localTime(request),
          ...FxaMailerFormat.location(request),
          ...FxaMailerFormat.device(request),
          ...FxaMailerFormat.sync(false),
          showSyncPasswordNote: account.verifierSetAt > 0,
        });
      } catch (err) {
        this.log.error('passkeys.registrationFinish.sendEmail', { err });
        reportSentryError(err, request);
      }

      const {
        credentialId,
        name,
        createdAt,
        lastUsedAt,
        transports,
        aaguid,
        backupEligible,
        backupState,
        prfEnabled,
      } = passkey;

      return {
        credentialId,
        name,
        createdAt,
        lastUsedAt,
        transports,
        aaguid,
        backupEligible,
        backupState,
        prfEnabled,
      };
    } catch (err) {
      await recordSecurityEvent('account.passkey.registration_failure', {
        db: this.db,
        request,
      });

      throw err;
    }
  }

  private async getDefaultPasskeyNames(
    request: AuthRequest
  ): Promise<PasskeyDefaultNames> {
    const strings = await this.localizer.localizeStrings(request.app.locale, [
      { id: 'passkey-default-name', message: 'Passkey' },
      { id: 'passkey-default-name-security-key', message: 'Security key' },
    ]);
    return {
      passkey: strings['passkey-default-name'],
      securityKey: strings['passkey-default-name-security-key'],
    };
  }

  /**
   * Handles `GET /passkeys`.
   *
   * Lists all passkeys registered for the authenticated user.
   *
   * @param request - Authenticated Hapi request with a valid session token.
   * @returns Array of passkey metadata objects.
   */
  async listPasskeys(request: AuthRequest) {
    const { uid } = request.auth.credentials as { uid: string };

    const account = await this.db.account(uid);
    await this.customs.checkAuthenticated(
      request,
      uid,
      account.primaryEmail.email,
      'passkeysList'
    );

    const passkeys = await this.service.listPasskeysForUser(uid);

    // omit publicKey and signCount
    return passkeys.map(
      ({
        credentialId,
        name,
        createdAt,
        lastUsedAt,
        transports,
        aaguid,
        backupEligible,
        backupState,
        prfEnabled,
        hasPasswordlessSync,
      }) => ({
        credentialId,
        name,
        createdAt,
        lastUsedAt,
        transports,
        aaguid,
        backupEligible,
        backupState,
        prfEnabled,
        hasPasswordlessSync,
      })
    );
  }

  /**
   * Handles `DELETE /passkey/:credentialId`.
   *
   * Deletes the passkey with `credentialId`.
   *
   * @param request - Authenticated Hapi request with a valid MFA JWT.
   */
  async deletePasskey(request: AuthRequest) {
    const { uid } = request.auth.credentials as { uid: string };
    const { credentialId } = request.params as {
      credentialId: string;
    };

    const account = await this.db.account(uid);
    await this.customs.checkAuthenticated(
      request,
      uid,
      account.primaryEmail.email,
      'passkeyDelete'
    );

    await this.service.deletePasskey(uid, credentialId);

    await recordSecurityEvent('account.passkey.removed', {
      db: this.db,
      request,
    });

    this.glean.passkey.deleteSuccess(request);

    try {
      await this.fxaMailer.sendPostRemovePasskeyEmail({
        ...FxaMailerFormat.account({ ...account, uid }),
        ...(await FxaMailerFormat.metricsContext(request)),
        ...FxaMailerFormat.localTime(request),
        ...FxaMailerFormat.location(request),
        ...FxaMailerFormat.device(request),
        ...FxaMailerFormat.sync(false),
      });
    } catch (err) {
      this.log.error('passkeys.deletePasskey.sendEmail', { err });
      reportSentryError(err, request);
    }

    return {};
  }

  /**
   * Handles `PATCH /passkey/:credentialId`.
   *
   * @param request - Hapi request authenticated with a verified session token.
   * @returns Updated passkey metadata object.
   */
  async renamePasskey(request: AuthRequest) {
    const { uid } = request.auth.credentials as { uid: string };
    const { credentialId } = request.params as {
      credentialId: string;
    };
    const { name } = request.payload as { name: string };

    const account = await this.db.account(uid);
    await this.customs.checkAuthenticated(
      request,
      uid,
      account.primaryEmail.email,
      'passkeysRename'
    );

    const passkey = await this.service.renamePasskey(uid, credentialId, name);

    this.glean.passkey.renameSuccess(request);

    return {
      credentialId: passkey.credentialId,
      name: passkey.name,
      createdAt: passkey.createdAt,
      lastUsedAt: passkey.lastUsedAt,
      transports: passkey.transports,
      aaguid: passkey.aaguid,
      backupEligible: passkey.backupEligible,
      backupState: passkey.backupState,
      prfEnabled: passkey.prfEnabled,
    };
  }

  /**
   * Handles `POST /passkey/verification/start`.
   *
   * Begins an MFA step-up on the caller's session: generates an assertion
   * challenge for the wraps scope, optionally pinned to one of the caller's
   * passkeys. No PRF is requested — this ceremony only proves presence.
   *
   * @param request - Session-authenticated Hapi request carrying an optional
   *   `credentialId` in the payload.
   * @returns WebAuthn authentication options to pass to `navigator.credentials.get`.
   */
  async verificationStart(request: AuthRequest) {
    const { uid } = request.auth.credentials as SessionTokenAuthCredential;

    const account = await this.db.account(uid);
    await this.customs.checkAuthenticated(
      request,
      uid,
      account.primaryEmail.email,
      'passkeyVerificationStart'
    );

    const { credentialId } = (request.payload ?? {}) as {
      credentialId?: string;
    };

    const options = await this.service.generateVerificationChallenge({
      uid,
      scope: PASSKEY_WRAPS_SCOPE,
      credentialId,
    });

    this.glean.passkey.verificationStarted(request);

    return options;
  }

  /**
   * Handles `POST /passkey/verification/finish`.
   *
   * Completes the step-up by verifying the assertion and minting an
   * `mfa:passkey:wraps` token bound to the caller's session and to the
   * credential that signed.
   *
   * @param request - Session-authenticated Hapi request carrying `response`
   *   and `challenge` in the payload.
   * @returns The scoped MFA token.
   */
  async verificationFinish(
    request: AuthRequest
  ): Promise<{ mfaToken: string }> {
    const { uid, id: sessionTokenId } = request.auth
      .credentials as SessionTokenAuthCredential;

    const account = await this.db.account(uid);
    await this.customs.checkAuthenticated(
      request,
      uid,
      account.primaryEmail.email,
      'passkeyVerificationFinish'
    );

    const { response, challenge } = request.payload as {
      response: AuthenticationResponseJSON;
      challenge: string;
    };

    let assertedCredentialId: string;
    try {
      ({ credentialId: assertedCredentialId } =
        await this.service.verifyVerificationResponse(
          response,
          challenge,
          uid
        ));
    } catch (err) {
      await recordSecurityEvent('account.passkey.verification_failure', {
        db: this.db,
        request,
        account: { uid },
      });
      // Add a failure signal. This can be useful to ban clearly bad actors.
      await this.customs.checkAuthenticated(
        request,
        uid,
        account.primaryEmail.email,
        'passkeyVerificationFinishFailed'
      );
      throw err;
    }

    await recordSecurityEvent('account.passkey.verification_success', {
      db: this.db,
      request,
      account: { uid },
    });

    this.glean.passkey.verificationSuccess(request);

    return {
      mfaToken: signMfaToken(this.config, {
        uid,
        scope: PASSKEY_WRAPS_SCOPE,
        sessionTokenId,
        credentialId: assertedCredentialId,
      }),
    };
  }

  /**
   * Handles `POST /passkey/authentication/start`.
   *
   * Initiates the WebAuthn authentication (assertion) ceremony by generating
   * a challenge and returning `PublicKeyCredentialRequestOptions` for the
   * browser. No email or uid is accepted in the request body — discoverable
   * credentials only.
   *
   * @param request - Unauthenticated Hapi request. An optional `keysRequired`
   *   flag in the payload lets the server decide, under the `keys-required`
   *   PRF scope, whether to request the PRF extension in the returned options.
   * @returns WebAuthn authentication options to pass to `navigator.credentials.get`.
   */
  async authenticationStart(request: AuthRequest) {
    await this.customs.checkIpOnly(request, 'passkeyAuthStart');

    const { keysRequired } = (request.payload ?? {}) as {
      keysRequired?: boolean;
    };

    const options = await this.service.generateAuthenticationChallenge({
      keysRequired,
      scope: PASSKEY_WRAPS_SCOPE,
    });

    this.glean.passkey.authenticationStarted(request);

    return options;
  }

  /**
   * Handles `POST /passkey/authentication/finish`.
   *
   * Completes the WebAuthn authentication ceremony by verifying the assertion
   * response, creating an AAL2 session token, and returning the session along
   * with flags the UI needs to drive the post-login flow.
   *
   * @param request - Unauthenticated Hapi request containing `response`,
   *   `challenge`, and optional `service` / `keysRequired` / `prfSupported` in
   *   the payload.
   * @returns Session token, uid, `verified`, and `hasPassword`.
   */
  async authenticationFinish(request: AuthRequest) {
    await this.customs.checkIpOnly(request, 'passkeyAuthFinish');

    const {
      response,
      challenge,
      service,
      keysRequired,
      prfSupported,
      metricsContext,
    } = request.payload as {
      response: AuthenticationResponseJSON;
      challenge: string;
      service?: string;
      keysRequired: boolean;
      prfSupported?: boolean;
      metricsContext?: { clientId?: string };
    };

    let uid: string;
    let assertedCredentialId: string;
    try {
      ({ uid, credentialId: assertedCredentialId } =
        await this.service.verifyAuthenticationResponse(
          response,
          challenge,
          undefined,
          prfSupported
        ));
    } catch (err) {
      await recordSecurityEvent('account.passkey.authentication_failure', {
        db: this.db,
        request,
      });
      // Add a failure signal. This can be useful to ban clearly bad actors.
      await this.customs.checkIpOnly(request, 'passkeyAuthFinishFailed');
      throw err;
    }

    // Assertion verified; fired before token/session work so failures in
    // that step are distinguishable from a failed ceremony.
    this.glean.passkey.authenticationVerificationSuccess(request);

    const account = await this.db.account(uid);

    const sessionToken = await this.createPasskeySessionToken(
      { ...account, uid },
      request
    );

    // Later steps of a keys-required sign-in (password creation, key fetch) send
    // no metrics context of their own, so stash it against the new session token
    // to keep them on the same flow. An OAuth step that completes the flow
    // reads its signal from this stash, so set it first.
    const completion = passkeySigninCompletion(
      service,
      keysRequired,
      metricsContext
    );
    if (completion.stashedSignal) {
      request.setMetricsFlowCompleteSignal(
        completion.stashedSignal,
        'login',
        'passkey'
      );
    }
    await request.stashMetricsContext(sessionToken);
    this.statsd.increment('passkeys.signin.completion_armed', {
      step: completion.step,
      platform: completion.platform,
    });

    await recordSecurityEvent('account.passkey.authentication_success', {
      db: this.db,
      request,
      account: { uid },
    });

    // The client owns keysRequired; it depends on the browser's keys-optional
    // capability.
    await this.sendPostSigninNotifications(
      request,
      account,
      service,
      keysRequired,
      completion,
      sessionToken.id
    );

    const hasPassword = account.verifierSetAt > 0;

    // Minted here rather than at /start, where there is no session yet to bind
    // the claims to.
    const mfaToken = signMfaToken(this.config, {
      uid,
      scope: PASSKEY_WRAPS_SCOPE,
      sessionTokenId: sessionToken.id,
      credentialId: assertedCredentialId,
    });

    return {
      uid,
      sessionToken: sessionToken.data,
      verified: true,
      hasPassword,
      mfaToken,
    };
  }

  async sendPostSigninNotifications(
    request: AuthRequest,
    account: {
      uid: string;
      email: string;
      emails: any[];
      primaryEmail: { email: string };
      locale?: string;
    },
    service: string | undefined,
    keysRequired: boolean,
    completion: ReturnType<typeof passkeySigninCompletion>,
    sessionTokenId: string
  ) {
    // The new-device-login email is always sent; when keys are still required
    // we drop the service so the subject stays generic — keys aren't retrieved
    // yet, so service framing would be premature.
    const emailService = keysRequired ? undefined : service;
    try {
      const clientInfo = await this.oauthClientInfoService.fetch(emailService);
      await this.fxaMailer.sendNewDeviceLoginEmail({
        ...FxaMailerFormat.account(account),
        ...FxaMailerFormat.device(request),
        ...FxaMailerFormat.localTime(request),
        ...FxaMailerFormat.location(request),
        ...(await FxaMailerFormat.metricsContext(request)),
        ...FxaMailerFormat.sync(false),
        clientName: clientInfo.name,
        showBannerWarning: false,
      });
      await markNewDeviceEmailSent(
        this.authServerCacheRedis,
        this.log,
        sessionTokenId
      );
    } catch (err) {
      this.log.error(
        'passkeys.authenticationFinish.sendNewDeviceLoginEmail.error',
        { error: err }
      );
    }

    try {
      const deviceCount = (await this.db.sessions(account.uid)).length;
      await notifyAttachedServicesForAccountSession({
        log: this.log,
        request,
        account: {
          uid: account.uid,
          primaryEmail: account.primaryEmail,
          locale: account.locale,
        },
        service,
        deviceCount,
        isNewAccount: false,
        emailVerified: true,
        profileChanged: false,
      });
    } catch (err) {
      this.log.trace(
        'passkeys.authenticationFinish.notifyAttachedServices.error',
        { error: err }
      );
    }

    try {
      if (completion.emitLogin) {
        if (!completion.stashedSignal) {
          // Signal before emitting: emitMetricsEvent only recognises the flow
          // as complete (and so records login.complete) if the signal is
          // already set.
          request.setMetricsFlowCompleteSignal(
            'account.login',
            'login',
            'passkey'
          );
        }
        await request.emitMetricsEvent('account.login', { uid: account.uid });
      }
    } catch (err) {
      this.log.error('passkeys.authenticationFinish.loginMetrics.error', {
        error: err,
      });
    }

    try {
      if (completion.recordLogin) {
        await recordSecurityEvent('account.login', {
          db: this.db,
          request,
          account: { uid: account.uid },
          method: 'passkey',
        });
      }
    } catch (err) {
      this.log.error('passkeys.authenticationFinish.securityEvent.error', {
        error: err,
      });
    }
  }

  /**
   * Creates a passkey-verified session token for the authenticated account.
   *
   * No `tokenVerificationId` is set — the passkey assertion is itself AAL2, so
   * no follow-up email challenge is needed. The token is written in a single
   * MySQL INSERT with `verificationMethod = 5` (passkey) and `verifiedAt`
   * pre-stamped, so no AAL1 window exists. The token's AMR becomes
   * `{pwd, webauthn}` → AAL2.
   */
  async createPasskeySessionToken(
    account: {
      uid: string;
      verifierSetAt: number;
      primaryEmail: { email: string; emailCode: string; isVerified: boolean };
    },
    request: AuthRequest
  ) {
    // Seed the token's email fields from the current primary (email, code, and
    // verified state together), matching the login path — not the immutable
    // signup address on `account.email`.
    const sessionToken = await this.db.createPasskeyVerifiedSessionToken({
      uid: account.uid,
      email: account.primaryEmail.email,
      emailCode: account.primaryEmail.emailCode,
      emailVerified: account.primaryEmail.isVerified,
      verifierSetAt: account.verifierSetAt,
      uaBrowser: request.app.ua.browser,
      uaBrowserVersion: request.app.ua.browserVersion,
      uaOS: request.app.ua.os,
      uaOSVersion: request.app.ua.osVersion,
      uaDeviceType: request.app.ua.deviceType,
      uaFormFactor: request.app.ua.formFactor,
    });

    this.statsd.increment('passkeys.createSessionToken.success');
    return sessionToken;
  }
}

/**
 * Registers all passkey-related Hapi routes.
 *
 * Retrieves the {@link PasskeyService} from the TypeDI container and wires it
 * into a {@link PasskeyHandler}.  Throws at startup if the service is not
 * registered, rather than failing silently at request time.
 *
 * @param customs - Customs service for rate-limiting.
 * @param db - Database client (minimal interface used by these routes).
 * @param config - Full application configuration.
 * @param statsd - StatsD client for metrics.
 * @param glean - Glean metrics instance.
 * @param log - Logger instance.
 * @returns An array of Hapi route configuration objects.
 */
export const passkeyRoutes = (
  customs: Customs,
  db: DB,
  config: ConfigType,
  statsd: any,
  glean: GleanMetricsType,
  log: any,
  mailer: any,
  authServerCacheRedis?: Redis
) => {
  // Passkey route flag hierarchy:
  //   passkeys.enabled (master switch)  — gates management routes (list/delete/rename)
  //   + registrationEnabled             — gates registration routes
  //   + authenticationEnabled           — gates authentication routes
  const passkeysEnabledCheck = () => isPasskeyFeatureEnabled(config);
  const registrationEnabledCheck = () => isPasskeyRegistrationEnabled(config);
  const authenticationEnabledCheck = () =>
    isPasskeyAuthenticationEnabled(config);

  const service = Container.get(PasskeyService);
  if (!service) {
    throw new Error(
      'Could not register passkey routes. PasskeyService not registered with DI.'
    );
  }
  const fxaMailer = Container.get(FxaMailer);
  const oauthClientInfoService = Container.get<AuthClientInfoService>(
    OAuthClientInfoServiceName
  );
  const handler = new PasskeyHandler(
    service,
    db,
    customs,
    log,
    fxaMailer,
    statsd,
    glean,
    mailer,
    oauthClientInfoService,
    config,
    authServerCacheRedis
  );

  // Enable CORS credentials only when using explicit origins (not wildcard, per CORS spec)
  const enableCredentials = config.corsOrigin && config.corsOrigin[0] !== '*';

  return [
    {
      method: 'POST',
      path: '/passkey/registration/start',
      options: {
        ...PASSKEYS_API_DOCS.PASSKEY_REGISTRATION_START_POST,
        pre: [{ method: registrationEnabledCheck }],
        auth: {
          strategy: 'mfa',
          scope: ['mfa:passkey'],
          payload: false,
        },
        response: {
          schema: isA.object({
            rp: isA
              .object({
                id: isA.string().optional(),
                name: isA.string().required(),
              })
              .required(),
            user: isA
              .object({
                id: isA.string().required(),
                name: isA.string().required(),
                displayName: isA.string().required(),
              })
              .required(),
            challenge: isA.string().required(),
            pubKeyCredParams: isA
              .array()
              .items(
                isA.object({
                  alg: isA.number().required(),
                  type: isA.string().valid('public-key').required(),
                })
              )
              .required(),
            timeout: isA.number().optional(),
            excludeCredentials: isA
              .array()
              .items(
                isA.object({
                  id: isA.string().required(),
                  type: isA.string().valid('public-key').required(),
                  // Any string: stored transports come from the browser, which
                  // may report values outside the spec's enum.
                  // https://www.w3.org/TR/webauthn-3/#enum-transport
                  transports: isA.array().items(isA.string()).optional(),
                })
              )
              .optional(),
            authenticatorSelection: isA
              .object({
                authenticatorAttachment: isA
                  .string()
                  .valid('cross-platform', 'platform')
                  .optional(),
                requireResidentKey: isA.boolean().optional(),
                residentKey: isA
                  .string()
                  .valid('discouraged', 'preferred', 'required')
                  .optional(),
                userVerification: isA.string().valid('required').required(),
              })
              .optional(),
            hints: isA
              .array()
              .items(
                isA.string().valid('hybrid', 'security-key', 'client-device')
              )
              .optional(),
            attestation: isA
              .string()
              .valid('direct', 'enterprise', 'indirect', 'none')
              .optional(),
            attestationFormats: isA
              .array()
              .items(
                isA
                  .string()
                  .valid(
                    'fido-u2f',
                    'packed',
                    'android-safetynet',
                    'android-key',
                    'tpm',
                    'apple',
                    'none'
                  )
              )
              .optional(),
            extensions: isA
              .object({
                appid: isA.string().optional(),
                credProps: isA.boolean().optional(),
                hmacCreateSecret: isA.boolean().optional(),
                minPinLength: isA.boolean().optional(),
                prf: isA
                  .object({
                    eval: isA
                      .object({
                        first: isA.string().required(),
                        second: isA.string().optional(),
                      })
                      .optional(),
                  })
                  .optional(),
              })
              .optional(),
          }),
        },
      },
      handler: async function (request: AuthRequest) {
        log.begin('passkey.registration.start', request);
        const result = await handler.registrationStart(request);
        return result;
      },
    },
    {
      method: 'POST',
      path: '/passkey/registration/finish',
      options: {
        ...PASSKEYS_API_DOCS.PASSKEY_REGISTRATION_FINISH_POST,
        pre: [{ method: registrationEnabledCheck }],
        auth: {
          strategy: 'mfa',
          scope: ['mfa:passkey'],
          payload: false,
        },
        validate: {
          payload: isA.object({
            response: isA
              .object({
                id: base64urlCredentialId().required(),
                rawId: base64urlCredentialId().optional(),
                type: isA.string().valid('public-key').required(),
                response: isA
                  .object({
                    clientDataJSON: base64urlString(2048).required(),
                    attestationObject: base64urlString(32768).required(),
                    authenticatorData: base64urlString(16384).optional(),
                    publicKey: base64urlString(1024).optional(),
                  })
                  .unknown(true)
                  .required(),
                authenticatorAttachment: isA.string().optional(),
                // Enumerated rather than `.unknown(true)` so the global
                // `stripUnknown` drops `prf.results`: the PRF output is the
                // client-side kB wrapping key and must never reach
                // request.payload, which lib/sentry.js attaches to events.
                clientExtensionResults: isA
                  .object({
                    prf: isA
                      .object({ enabled: isA.boolean().optional() })
                      .optional(),
                  })
                  .optional(),
              })
              .required(),
            challenge: base64urlChallenge().required(),
          }),
        },
        response: {
          schema: passkeyResponseSchema,
        },
      },
      handler: async function (request: AuthRequest) {
        log.begin('passkey.registration.finish', request);
        const result = await handler.registrationFinish(request);
        return result;
      },
    },
    {
      method: 'GET',
      path: '/passkeys',
      options: {
        ...PASSKEYS_API_DOCS.PASSKEYS_GET,
        pre: [{ method: passkeysEnabledCheck }],
        auth: {
          strategies: ['verifiedSessionTokenBearer', 'verifiedSessionToken'],
          payload: false,
        },
        response: {
          schema: zodValidator(passkeyListResponseSchema),
        },
      },
      handler: function (request: AuthRequest) {
        log.begin('passkey.list', request);
        return handler.listPasskeys(request);
      },
    },
    {
      method: 'DELETE',
      path: '/passkey/{credentialId}',
      options: {
        ...PASSKEYS_API_DOCS.PASSKEY_CREDENTIAL_DELETE,
        pre: [{ method: passkeysEnabledCheck }],
        auth: {
          strategy: 'mfa',
          scope: ['mfa:passkey'],
          payload: false,
        },
        validate: {
          params: zodValidator(passkeyCredentialIdParamsSchema),
        },
        response: {
          schema: zodValidator(passkeyDeleteResponseSchema),
        },
      },
      handler: function (request: AuthRequest) {
        log.begin('passkey.delete', request);
        return handler.deletePasskey(request);
      },
    },
    {
      method: 'POST',
      path: '/passkey/authentication/start',
      options: {
        ...PASSKEYS_API_DOCS.PASSKEY_AUTHENTICATION_START_POST,
        ...(enableCredentials && {
          cors: {
            credentials: true,
          },
        }),
        pre: [{ method: authenticationEnabledCheck }],
        auth: false,
        validate: {
          payload: isA.object({
            // Hint for the keys-required PRF scope; omitted = not keys-required.
            keysRequired: isA.boolean().optional(),
          }),
        },
        response: {
          schema: isA.object({
            challenge: isA.string().required(),
            allowCredentials: isA.array().items(isA.object()).optional(),
            timeout: isA.number().optional(),
            userVerification: isA.string().valid('required').required(),
            rpId: isA.string().optional(),
            hints: isA
              .array()
              .items(
                isA.string().valid('hybrid', 'security-key', 'client-device')
              )
              .optional(),
            extensions: isA.object().optional(),
          }),
        },
      },
      handler: async function (request: AuthRequest) {
        log.begin('passkey.authentication.start', request);
        return handler.authenticationStart(request);
      },
    },
    {
      method: 'POST',
      path: '/passkey/authentication/finish',
      options: {
        ...PASSKEYS_API_DOCS.PASSKEY_AUTHENTICATION_FINISH_POST,
        ...(enableCredentials && {
          cors: {
            credentials: true,
          },
        }),
        pre: [{ method: authenticationEnabledCheck }],
        auth: false,
        validate: {
          payload: isA.object({
            response: assertionResponseSchema().required(),
            challenge: base64urlChallenge().required(),
            service: validators.service.optional(),
            // When true, this login still needs Sync-scoped keys obtained via a
            // follow-up step, so the server defers login notifications/metrics.
            keysRequired: isA.boolean().required(),
            // Whether the browser returned a PRF output at get(); rolls
            // prfEnabled forward. Never the PRF output itself.
            prfSupported: isA.boolean().optional(),
            metricsContext: METRICS_CONTEXT_SCHEMA,
          }),
        },
        response: {
          schema: isA.object({
            uid: isA.string().required(),
            sessionToken: isA.string().required(),
            verified: isA.boolean().required(),
            hasPassword: isA.boolean().required(),
            // Opens the wrap routes for the credential that signed.
            mfaToken: isA.string().required(),
          }),
        },
      },
      handler: async function (request: AuthRequest) {
        log.begin('passkey.authentication.finish', request);
        return handler.authenticationFinish(request);
      },
    },
    {
      method: 'POST',
      path: '/passkey/verification/start',
      options: {
        ...PASSKEYS_API_DOCS.PASSKEY_VERIFICATION_START_POST,
        pre: [{ method: passkeysEnabledCheck }],
        auth: {
          strategies: ['verifiedSessionTokenBearer', 'verifiedSessionToken'],
          payload: false,
        },
        validate: {
          payload: isA.object({
            // Pins the ceremony to one passkey. Omitted, any of the account's
            // passkeys may answer.
            credentialId: base64urlCredentialId().optional(),
          }),
        },
        response: {
          schema: isA.object({
            challenge: isA.string().required(),
            allowCredentials: isA.array().items(isA.object()).required(),
            timeout: isA.number().optional(),
            userVerification: isA.string().valid('required').required(),
            rpId: isA.string().optional(),
            hints: isA
              .array()
              .items(
                isA.string().valid('hybrid', 'security-key', 'client-device')
              )
              .optional(),
            // SimpleWebAuthn always emits the key, undefined when no PRF was
            // requested. Joi treats a present-but-undefined key as unknown.
            extensions: isA.object().optional(),
          }),
        },
      },
      handler: async function (request: AuthRequest) {
        log.begin('passkey.verification.start', request);
        return handler.verificationStart(request);
      },
    },
    {
      method: 'POST',
      path: '/passkey/verification/finish',
      options: {
        ...PASSKEYS_API_DOCS.PASSKEY_VERIFICATION_FINISH_POST,
        pre: [{ method: passkeysEnabledCheck }],
        auth: {
          strategies: ['verifiedSessionTokenBearer', 'verifiedSessionToken'],
          payload: false,
        },
        validate: {
          payload: isA.object({
            response: assertionResponseSchema().required(),
            challenge: base64urlChallenge().required(),
          }),
        },
        response: {
          schema: isA.object({
            mfaToken: isA.string().required(),
          }),
        },
      },
      handler: async function (request: AuthRequest) {
        log.begin('passkey.verification.finish', request);
        return handler.verificationFinish(request);
      },
    },
    {
      method: 'PATCH',
      path: '/passkey/{credentialId}',
      options: {
        ...PASSKEYS_API_DOCS.PASSKEY_CREDENTIAL_PATCH,
        pre: [{ method: passkeysEnabledCheck }],
        auth: {
          strategies: ['verifiedSessionTokenBearer', 'verifiedSessionToken'],
          payload: false,
        },
        validate: {
          params: zodValidator(passkeyCredentialIdParamsSchema),
          payload: zodValidator(passkeyRenameRequestSchema),
        },
        response: {
          schema: zodValidator(passkeyResponseDto),
        },
      },
      handler: function (request: AuthRequest) {
        log.begin('passkey.rename', request);
        return handler.renamePasskey(request);
      },
    },
  ];
};

export default passkeyRoutes;

/**
 * Plans how a passkey sign-in reaches login.complete, which emitMetricsEvent
 * records when the emitted event matches the flow's signal. `step` is the
 * request that emits it:
 *
 * - oauth_token: /oauth/token emits the stashed account.signed (desktop Sync).
 * - oauth_authorization: /oauth/authorization emits the stashed account.login
 *   once the client sends keys (keys-required mobile Sync).
 * - reauth: the password step at /session/reauth sets its own signal and
 *   records the login.
 * - finish: passkey finish sets account.login and emits it.
 *
 * `emitLogin` and `recordLogin` say whether passkey finish emits the
 * account.login metric and records its security event. For oauth_token that
 * metric doesn't match the stashed signal, so it doesn't complete the flow.
 */
export function passkeySigninCompletion(
  service: string | undefined,
  keysRequired: boolean,
  metricsContext: { clientId?: string } | undefined
): {
  platform: 'mobile' | 'other';
  stashedSignal?: 'account.signed' | 'account.login';
  step: 'oauth_token' | 'oauth_authorization' | 'reauth' | 'finish';
  emitLogin: boolean;
  recordLogin: boolean;
} {
  // Desktop v3 sends no client id, so it counts as desktop.
  const platform = MOBILE_OAUTH_NATIVE_CLIENT_IDS.has(
    metricsContext?.clientId?.toLowerCase() ?? ''
  )
    ? 'mobile'
    : 'other';
  // Without a metrics context nothing is stashed, so Sync falls back to the
  // non-Sync path and reauth records the login.
  const isSync = service === 'sync' && !!metricsContext;

  if (isSync && platform === 'other') {
    return {
      platform,
      stashedSignal: 'account.signed',
      step: 'oauth_token',
      emitLogin: true,
      recordLogin: true,
    };
  }
  if (isSync && keysRequired) {
    // Mobile's token request has no session token to restore the stash from.
    return {
      platform,
      stashedSignal: 'account.login',
      step: 'oauth_authorization',
      emitLogin: false,
      recordLogin: true,
    };
  }
  if (keysRequired) {
    return {
      platform,
      step: 'reauth',
      emitLogin: false,
      recordLogin: false,
    };
  }
  return { platform, step: 'finish', emitLogin: true, recordLogin: true };
}
