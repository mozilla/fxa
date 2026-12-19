/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import { AuthLogger, AuthRequest } from '../types';
import { ConfigType } from '../../config';
import { OAuth2Client } from 'google-auth-library';
import * as random from '../crypto/random';
import * as jose from 'jose';
import {
  Provider,
  PROVIDER,
  PROVIDER_NAME,
} from '@fxa/shared/db/mysql/legacy/models/auth/linked-account';
import THIRD_PARTY_AUTH_DOCS from '../../docs/swagger/third-party-auth-api';
import { AppError as error } from '@fxa/accounts/errors';
import {
  checkBlocklists,
  notifyAttachedServicesForAccountSession,
} from './utils/account';
import { isEmailStrict, normalizeEmail } from '@fxa/shared/email';
import { recordSecurityEvent } from './utils/security-event';
import {
  getGooglePublicKey,
  getApplePublicKey,
  isValidClientId,
  validateSecurityToken,
  normalizeGoogleSETEventType,
  googleEventHandlers,
  handleGoogleOtherEventType,
  GoogleJWTSETPayload,
  AppleJWTSETPayload,
  appleEventHandlers,
  AppleSETEvent,
} from './utils/third-party-events';
import { gleanMetrics } from '../metrics/glean';
import { VError } from 'verror';
import {
  ProfileClient,
  ProfileClientError,
  ProfileClientServiceFailureError,
} from '@fxa/profile/client';
import { StatsD } from 'hot-shots';
import { Container } from 'typedi';
import { FxaMailer } from '../senders/fxa-mailer';
import { FxaMailerFormat } from '../senders/fxa-mailer-format';
import {
  linkedAccountLoginRequestSchema,
  linkedAccountLoginResponseSchema,
  linkedAccountUnlinkRequestSchema,
  linkedAccountUnlinkResponseSchema,
} from '@fxa/accounts/dto';
import { zodValidator } from './utils/zod';
import validators from './validators';
import {
  configuredOidcAlgs,
  isAllowedOidcUrl,
  isUsableOidcDisplayName,
  OIDC_ASYMMETRIC_ALGS,
  oidcProviderUid,
  withoutUrlCredentials,
} from './utils/oidc';

// Apple uses the same URL for the audience of the client-secret JWT we send
// and for the issuer of the id_tokens we verify, but the two roles are
// distinct; name them separately so call sites read correctly.
const APPLE_AUD = 'https://appleid.apple.com';
const APPLE_ISSUER = 'https://appleid.apple.com';

type OidcProvider = {
  tokenEndpoint: string;
  jwks: ReturnType<typeof jose.createRemoteJWKSet>;
  algorithms: string[];
  // The discovery document says the authorization response has an iss
  // (RFC 9207, authorization_response_iss_parameter_supported).
  sendsIss: boolean;
};

// Requests to the OpenID Connect provider give up after this long, so a hung
// provider doesn't hold sign-ins for minutes.
const OIDC_FETCH_TIMEOUT_MS = 10_000;
// The discovery and token requests don't follow redirects. A redirect could
// leave HTTPS or the provider's origin, resending the client secret and the
// code, or serve a discovery document from a URL that was never checked.
const OIDC_FETCH_OPTIONS = { redirect: 'error' } as const;
// The discovery document is fetched again after a day.
const OIDC_DISCOVERY_MAX_AGE_MS = 24 * 60 * 60 * 1000;
// An id_token is used right after the code exchange, so an older one isn't
// accepted (OpenID Connect Core 1.0, section 3.1.3.7).
const OIDC_ID_TOKEN_MAX_AGE = '10m';
const OIDC_CLOCK_TOLERANCE = '30s';
// OpenID Connect Core 1.0, section 2: a sub is at most 255 ASCII characters
const OIDC_SUB_MAX_LENGTH = 255;

class OidcError extends Error {
  constructor(
    message: string,
    public readonly details: Record<string, unknown> = {}
  ) {
    super(message);
  }
}

// What is logged of a failed OpenID Connect sign-in: the IdP's error code,
// jose's code and claim, and the code and message of the cause fetch gives
// ("fetch failed" is the same for a redirect, a refused connection and a DNS
// failure), never the token or its claims. A URL with credentials is refused
// before any request, and the messages are scrubbed of them all the same.
function oidcErrorLog(err: any) {
  const cause = err?.cause;
  return {
    provider: 'oidc',
    message:
      typeof err?.message === 'string'
        ? withoutUrlCredentials(err.message)
        : err?.message,
    ...(err instanceof OidcError ? err.details : {}),
    ...(typeof err?.code === 'string' ? { code: err.code } : {}),
    ...(typeof err?.claim === 'string' ? { claim: err.claim } : {}),
    ...(typeof cause?.code === 'string' ? { causeCode: cause.code } : {}),
    ...(typeof cause?.message === 'string'
      ? { causeMessage: withoutUrlCredentials(cause.message) }
      : {}),
  };
}

export class LinkedAccountHandler {
  private googleAuthClient?: OAuth2Client;
  private otpUtils: any;
  private goooglePublicKey: any;
  private applePublicKey: any;
  private oidcProvider?: { promise: Promise<OidcProvider>; fetchedAt: number };

  constructor(
    private log: AuthLogger,
    private db: any,
    private config: ConfigType,
    private mailer: any,
    private fxaMailer: FxaMailer,
    private profile: ProfileClient,
    private statsd: StatsD,
    private glean: ReturnType<typeof gleanMetrics>
  ) {
    if (config.googleAuthConfig && config.googleAuthConfig.clientId) {
      this.googleAuthClient = new OAuth2Client(
        config.googleAuthConfig.clientId
      );
    }
    this.otpUtils = require('./utils/otp').default(db, statsd);
    // Safe only if no one can get an address marked verified at the provider
    // without proving they own it; its user admins always can.
    if (config.oidcAuthConfig?.enabled) {
      log.warn('linked_account.oidc_links_by_email', {
        provider: 'oidc',
        message:
          'New links are made by the email the provider says is verified: anyone who can get an address marked verified there, its user admins included, can sign in to the Mozilla account with that address',
      });
    }
  }

  // Logs why an oidc sign-in was refused; returns the error to throw.
  private oidcRefusal(message: string) {
    this.log.error('linked_account.code_exchange_error', {
      provider: 'oidc',
      message,
    });
    return error.thirdPartyAccountError();
  }

  // The endpoints of the self-hosted OpenID Connect provider: the configured
  // ones, the others from the issuer's discovery document. Fetched again after
  // a day; a failure is retried on the next sign-in.
  getOidcProvider(): Promise<OidcProvider> {
    const now = Date.now();
    if (
      this.oidcProvider &&
      now - this.oidcProvider.fetchedAt < OIDC_DISCOVERY_MAX_AGE_MS
    ) {
      return this.oidcProvider.promise;
    }
    const { issuer, tokenEndpoint, jwksUri, idTokenSigningAlgs } =
      this.config.oidcAuthConfig;
    const promise = (async () => {
      let metadata: Record<string, any> = {};
      if (!tokenEndpoint || !jwksUri) {
        try {
          if (!isAllowedOidcUrl(issuer, this.config.env)) {
            throw new OidcError(
              'OIDC issuer is not an https URL without credentials'
            );
          }
          const res = await fetch(
            `${issuer.replace(/\/$/, '')}/.well-known/openid-configuration`,
            {
              ...OIDC_FETCH_OPTIONS,
              signal: AbortSignal.timeout(OIDC_FETCH_TIMEOUT_MS),
            }
          );
          if (!res.ok) {
            throw new OidcError('OIDC discovery failed', {
              status: res.status,
            });
          }
          metadata = await res.json();
          // OpenID Connect Discovery 1.0, section 4.3
          if (metadata.issuer !== issuer) {
            throw new OidcError('OIDC discovery names another issuer');
          }
          // The code is only bound to the browser if the provider checks the
          // PKCE challenge. Not refused: some providers leave the field out.
          const methods = metadata.code_challenge_methods_supported;
          if (Array.isArray(methods) && !methods.includes('S256')) {
            this.log.warn('linked_account.oidc_pkce_s256_not_offered', {
              provider: 'oidc',
            });
          }
        } catch (err) {
          this.log.error(
            'linked_account.oidc_discovery_error',
            oidcErrorLog(err)
          );
          throw err;
        }
      }
      const endpoints = {
        token_endpoint: tokenEndpoint || metadata.token_endpoint,
        jwks_uri: jwksUri || metadata.jwks_uri,
      };
      for (const [name, url] of Object.entries(endpoints)) {
        if (
          typeof url !== 'string' ||
          !isAllowedOidcUrl(url, this.config.env)
        ) {
          throw new OidcError(
            `OIDC ${name} is not an https URL without credentials`
          );
        }
      }
      const configuredAlgs = configuredOidcAlgs(idTokenSigningAlgs);
      const offered: unknown = configuredAlgs.length
        ? configuredAlgs
        : (metadata.id_token_signing_alg_values_supported ?? ['RS256']);
      const algorithms = OIDC_ASYMMETRIC_ALGS.filter(
        (alg) => Array.isArray(offered) && offered.includes(alg)
      );
      if (!algorithms.length) {
        throw new OidcError('OIDC provider offers no asymmetric id_token alg');
      }
      return {
        tokenEndpoint: endpoints.token_endpoint,
        // jose's own JWKS request has a 5 second timeout (under jose 5 it
        // covers the request until the response headers, not the body)
        jwks: jose.createRemoteJWKSet(new URL(endpoints.jwks_uri)),
        algorithms,
        sendsIss:
          metadata.authorization_response_iss_parameter_supported === true,
      };
    })();
    this.oidcProvider = { promise, fetchedAt: now };
    promise.catch(() => {
      if (this.oidcProvider?.promise === promise) {
        this.oidcProvider = undefined;
      }
    });
    return promise;
  }

  // Verifies an id_token of the OpenID Connect provider: signature, issuer,
  // audience, exp, iat and sub (OpenID Connect Core 1.0, section 3.1.3.7).
  async verifyOidcIdToken(
    rawIdToken: unknown,
    { jwks, algorithms }: OidcProvider
  ) {
    const { issuer, clientId } = this.config.oidcAuthConfig;
    if (typeof rawIdToken !== 'string') {
      throw new OidcError('OIDC token response has no id_token');
    }
    const { payload } = await jose.jwtVerify(rawIdToken, jwks, {
      issuer,
      audience: clientId,
      algorithms,
      requiredClaims: ['sub', 'exp', 'iat'],
      maxTokenAge: OIDC_ID_TOKEN_MAX_AGE,
      clockTolerance: OIDC_CLOCK_TOLERANCE,
    });
    if (typeof payload.sub !== 'string' || !payload.sub) {
      throw new OidcError('OIDC id_token sub is not a string');
    }
    // Refused rather than stored: "alice " is another user than "alice" to
    // the provider, but not to people reading it or to a PAD SPACE column.
    if (payload.sub !== payload.sub.trim()) {
      throw new OidcError('OIDC id_token sub has surrounding whitespace');
    }
    // azp names the client the token is for. It must be this client when
    // there are several audiences, and when it is present at all.
    const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (
      (audiences.length > 1 || payload.azp !== undefined) &&
      payload.azp !== clientId
    ) {
      throw new OidcError('OIDC id_token azp is not this client');
    }
    return payload;
  }

  // As generated tokens expire after 6 months (180 days) per Apple documentation,
  // generate JWT for client secret on each request instead
  async generateAppleClientSecret(
    clientId: string,
    keyId: string,
    privateKey: string,
    teamId: string
  ) {
    const ecPrivateKey = await jose.importPKCS8(privateKey, 'ES256');

    const jwt = await new jose.SignJWT({})
      .setProtectedHeader({ alg: 'ES256', kid: keyId })
      .setIssuedAt()
      .setIssuer(teamId)
      .setAudience(APPLE_AUD)
      .setExpirationTime('1m')
      .setSubject(clientId)
      .sign(ecPrivateKey);

    return jwt;
  }

  async handleAppleSET(request: AuthRequest) {
    this.statsd.increment('handleAppleSET.received');

    // Apple does not set the JWT header, instead they pass it as
    // in a payload object.
    const { payload: token } = request.payload as any;

    try {
      if (!this.applePublicKey) {
        this.applePublicKey = await getApplePublicKey(token, this.statsd);
      }
    } catch (error) {
      this.statsd.increment('handleAppleSET.publicKeyError');
      throw error;
    }

    try {
      const jwtPayload = (await validateSecurityToken(
        token,
        this.config.appleAuthConfig.securityEventsClientIds,
        this.applePublicKey.pem,
        APPLE_ISSUER,
        this.statsd
      )) as AppleJWTSETPayload;

      if (!jwtPayload) {
        this.statsd.increment('handleAppleSET.validationError');
        return {};
      }

      const { events } = jwtPayload;
      const parsedEventData: AppleSETEvent = JSON.parse(events);

      this.statsd.increment('handleAppleSET.decoded');

      const eventType = parsedEventData.type;

      try {
        if (appleEventHandlers[eventType as keyof typeof appleEventHandlers]) {
          this.statsd.increment(`handleAppleSET.processing.${eventType}`);
          this.log.debug('handleAppleSET.processing', {
            eventType,
          });
          await appleEventHandlers[
            eventType as keyof typeof appleEventHandlers
          ](parsedEventData, this.log, this.db, this.statsd);
          this.statsd.increment(`handleAppleSET.processed.${eventType}`);
          this.log.debug(`handleAppleSET.processed`, {
            eventType,
          });
        } else {
          this.statsd.increment(`handleAppleSET.unknownEventType.${eventType}`);
        }
      } catch (eventError) {
        this.statsd.increment(`handleAppleSET.eventHandler.error.${eventType}`);
        // Continue processing instead of failing the entire webhook
      }
    } catch (err) {
      this.statsd.increment('handleAppleSET.validationError');
      throw err;
    }

    return {};
  }

  async handleGoogleSET(request: AuthRequest) {
    this.statsd.increment('handleGoogleSET.received');

    const tokenBuffer = request.payload as ArrayBuffer;
    const token = tokenBuffer.toString();

    try {
      if (!this.goooglePublicKey) {
        this.goooglePublicKey = await getGooglePublicKey(token, this.statsd);
      }
    } catch (error) {
      this.statsd.increment('handleGoogleSET.publicKeyError');
      throw error;
    }

    try {
      // We should ignore events from other clients.
      if (!isValidClientId(token, this.config.googleAuthConfig.clientId)) {
        this.statsd.increment('handleGoogleSET.mismatchClientId');
        this.log.debug('handleGoogleSET.mismatchClientId', {
          clientId: this.config.googleAuthConfig.clientId,
        });
        return {};
      }

      const jwtPayload = (await validateSecurityToken(
        token,
        this.config.googleAuthConfig.securityEventsClientIds,
        this.goooglePublicKey.pem,
        this.goooglePublicKey.issuer,
        this.statsd
      )) as GoogleJWTSETPayload;

      if (!jwtPayload) {
        this.statsd.increment('handleGoogleSET.validationError');
        return {};
      }

      this.statsd.increment('handleGoogleSET.decoded');

      // Process each event type
      for (const eventType in jwtPayload.events) {
        const normalizedEventType = normalizeGoogleSETEventType(eventType);
        this.statsd.increment(
          `handleGoogleSET.processing.${normalizedEventType}`
        );
        this.log.debug('handleGoogleSET.processing', {
          eventType,
        });

        try {
          if (
            googleEventHandlers[eventType as keyof typeof googleEventHandlers]
          ) {
            await googleEventHandlers[
              eventType as keyof typeof googleEventHandlers
            ](jwtPayload.events[eventType], this.log, this.db, this.statsd);
            this.statsd.increment(
              `handleGoogleSET.processed.${normalizedEventType}`
            );
            this.log.debug('handleGoogleSET.processed', {
              eventType,
            });
          } else {
            // Log that an unknown event type was received and ignore it
            handleGoogleOtherEventType(eventType, this.log);
            this.statsd.increment(
              `handleGoogleSET.unknownEventType.${normalizedEventType}`
            );
          }
        } catch (eventError) {
          this.statsd.increment(
            `handleGoogleSET.eventHandler.error.${normalizedEventType}`
          );
          // Continue processing other events instead of failing the entire webhook
        }
      }
    } catch (err) {
      this.statsd.increment('handleGoogleSET.validationError');
      throw err;
    }

    return {};
  }

  async loginOrCreateAccount(request: AuthRequest) {
    const requestPayload = request.payload as any;

    const provider = requestPayload.provider as Provider;
    const providerId = PROVIDER[provider];
    const service = requestPayload.service;

    // Currently, FxA supports creating a linked account via the oauth authorization flow
    // This flow returns an `id_token` which is used create/get FxA account.
    let idToken: any;
    const code = requestPayload.code;

    const { deviceId, flowId, flowBeginTime } =
      await request.app.metricsContext;

    switch (provider) {
      case 'google': {
        if (!this.googleAuthClient) {
          throw error.thirdPartyAccountError();
        }

        const { clientId, clientSecret, redirectUri } =
          this.config.googleAuthConfig;
        let rawIdToken;
        if (code) {
          const data = {
            code,
            client_id: clientId,
            client_secret: clientSecret,
            redirect_uri: redirectUri,
            grant_type: 'authorization_code',
          };

          try {
            const res = await fetch(
              this.config.googleAuthConfig.tokenEndpoint,
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
              }
            );
            if (!res.ok) {
              throw new Error(
                `Google token endpoint responded with ${res.status}`
              );
            }
            const tokenResponse = await res.json();
            // We currently only use the `id_token` after completing the
            // authorization code exchange. In the future we could store a
            // refresh token to do other things like revoking sessions.
            //
            // See https://developers.google.com/identity/protocols/oauth2/openid-connect#exchangecode
            rawIdToken = tokenResponse['id_token'];

            const { issuer, jwksUri } = this.config.googleAuthConfig;
            if (jwksUri) {
              // Local mock IdP. Production leaves jwksUri empty and verifies
              // against Google's published certs below.
              const { payload } = await jose.jwtVerify(
                rawIdToken,
                jose.createRemoteJWKSet(new URL(jwksUri)),
                { issuer, audience: clientId }
              );
              idToken = payload;
            } else {
              const verifiedToken = await this.googleAuthClient.verifyIdToken({
                idToken: rawIdToken,
                audience: clientId,
              });

              idToken = verifiedToken.getPayload();
            }
          } catch (err) {
            this.log.error('linked_account.code_exchange_error', err);
            throw error.thirdPartyAccountError();
          }
        }
        break;
      }
      case 'apple': {
        const { clientId, keyId, privateKey, teamId, issuer, jwksUri } =
          this.config.appleAuthConfig;

        if (!clientId || (!jwksUri && (!keyId || !privateKey || !teamId))) {
          throw error.thirdPartyAccountError();
        }

        let rawIdToken;
        // The local mock IdP ignores the client secret, so the dev stack does
        // not need an Apple signing key.
        const clientSecret = jwksUri
          ? 'local-mock'
          : await this.generateAppleClientSecret(
              clientId,
              keyId,
              privateKey,
              teamId
            );
        const code = requestPayload.code;
        if (code) {
          const data = {
            code,
            client_id: clientId,
            client_secret: clientSecret,
            grant_type: 'authorization_code',
          };

          try {
            const res = await fetch(this.config.appleAuthConfig.tokenEndpoint, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
              },
              body: new URLSearchParams(data).toString(),
            });
            if (!res.ok) {
              throw new Error(
                `Apple token endpoint responded with ${res.status}`
              );
            }
            const tokenResponse = await res.json();
            rawIdToken = tokenResponse['id_token'];

            if (jwksUri) {
              // Local mock IdP. Production leaves jwksUri empty and verifies
              // against Apple's published keys below.
              const { payload } = await jose.jwtVerify(
                rawIdToken,
                jose.createRemoteJWKSet(new URL(jwksUri)),
                { issuer, audience: clientId }
              );
              idToken = payload;
            } else {
              // Verify the id_token signature against Apple's published keys
              // instead of trusting an unverified decode. Reuses the same JWKS
              // fetch + verify helpers as the Apple SET webhook handler.
              const applePublicKey = await getApplePublicKey(
                rawIdToken,
                this.statsd
              );
              idToken = await validateSecurityToken(
                rawIdToken,
                [clientId],
                applePublicKey.pem,
                APPLE_ISSUER,
                this.statsd
              );
            }
          } catch (err) {
            this.log.error('linked_account.code_exchange_error', err);
            throw error.thirdPartyAccountError();
          }
        }
        break;
      }
      case 'oidc': {
        const { enabled, issuer, clientId, clientSecret, redirectUri } =
          this.config.oidcAuthConfig;
        if (!enabled || !issuer || !clientId) {
          throw error.thirdPartyAccountError();
        }

        if (code) {
          // PKCE (RFC 7636): only the browser that started the flow has the
          // verifier. RFC 9207: an iss in the authorization response has to
          // name the configured issuer, and has to be there when discovery
          // says the provider sends one (checked below).
          const { codeVerifier, iss } = requestPayload;
          if (!codeVerifier || (iss !== undefined && iss !== issuer)) {
            throw this.oidcRefusal(
              codeVerifier
                ? 'OIDC authorization response names another issuer'
                : 'OIDC code without a PKCE code_verifier'
            );
          }
          try {
            const oidcProvider = await this.getOidcProvider();
            // RFC 9207, section 2.4
            if (oidcProvider.sendsIss && iss === undefined) {
              throw new OidcError('OIDC authorization response has no iss');
            }
            // RFC 6749 4.1.3: form-encoded, client_secret_post (or no secret
            // for a public client)
            const res = await fetch(oidcProvider.tokenEndpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: new URLSearchParams({
                code,
                client_id: clientId,
                ...(clientSecret ? { client_secret: clientSecret } : {}),
                redirect_uri: redirectUri,
                grant_type: 'authorization_code',
                code_verifier: codeVerifier,
              }).toString(),
              ...OIDC_FETCH_OPTIONS,
              signal: AbortSignal.timeout(OIDC_FETCH_TIMEOUT_MS),
            });
            const tokenResponse = await res.json().catch(() => ({}));
            if (!res.ok) {
              // RFC 6749 5.2: the error code, not its description
              throw new OidcError('OIDC token endpoint refused the code', {
                status: res.status,
                ...(typeof tokenResponse?.error === 'string'
                  ? { error: tokenResponse.error }
                  : {}),
              });
            }
            idToken = await this.verifyOidcIdToken(
              tokenResponse?.id_token,
              oidcProvider
            );
          } catch (err) {
            this.log.error(
              'linked_account.code_exchange_error',
              oidcErrorLog(err)
            );
            throw error.thirdPartyAccountError();
          }
        }
        break;
      }
    }

    if (!idToken) {
      throw error.thirdPartyAccountError();
    }

    const userid =
      provider === 'oidc'
        ? oidcProviderUid(this.config.oidcAuthConfig.issuer, idToken.sub)
        : idToken.sub;
    if (provider === 'oidc' && idToken.sub.length > OIDC_SUB_MAX_LENGTH) {
      throw this.oidcRefusal('OIDC id_token sub is too long');
    }
    const email = idToken.email;
    let name = idToken.name;
    if (provider === 'oidc') {
      // An OpenID Connect provider's email claim is whatever its user record
      // holds. It is used only as is, and only if the sign-in routes'
      // validators.zodEmail accepts it: a padded one wouldn't match the
      // account at that address. A new account also needs signup's
      // isEmailStrict, checked below. A missing email is fine for an existing
      // link, which is found by issuer and sub; a malformed one is refused
      // even then.
      if (
        email !== undefined &&
        (typeof email !== 'string' ||
          email !== email.trim() ||
          !validators.zodEmail.safeParse(email).success)
      ) {
        throw this.oidcRefusal('OIDC id_token email is not a valid address');
      }
      // A name the profile server would refuse is treated as absent, so
      // that it can't fail the sign-in after the link is made.
      if (!isUsableOidcDisplayName(name)) {
        name = undefined;
      }
    }

    let accountRecord;
    // Tracks which of the three third-party auth paths we took so the
    // SNS notification block after the if/else can emit the right events.
    let linkedAccountFlow:
      | 'new-link-existing-account'
      | 'new-account'
      | 'existing-linked-account'
      | undefined;
    const linkedAccountRecord = await this.db.getLinkedAccount(
      userid,
      provider
    );
    // The lookup goes through the id column's case-insensitive collation.
    // The oidc id is lowercase hex, so only an exact match is this user's link.
    if (
      provider === 'oidc' &&
      linkedAccountRecord &&
      linkedAccountRecord.id !== userid
    ) {
      throw this.oidcRefusal('OIDC linked account id is not an exact match');
    }

    if (!linkedAccountRecord) {
      // Something has gone wrong! We shouldn't hit a case where we have an unlinked without
      // an email set in the idToken. Failing hard and fast. Logging more info
      if (!email) {
        this.log.error('linked_account.no_email_in_id_token', {
          provider,
          userid,
          name,
        });
        throw error.thirdPartyAccountError();
      }

      // The IdP must have verified mailbox ownership before we auto-link or
      // create an account by email, otherwise an unverified third-party
      // identity could take over an existing FxA account at that address.
      // Apple sends email_verified as the string "true"; Google as a boolean.
      const emailVerified =
        idToken.email_verified === true || idToken.email_verified === 'true';
      if (!emailVerified) {
        this.statsd.increment('linked_account.email_not_verified');
        this.log.error('linked_account.email_not_verified', {
          provider,
          userid,
        });
        throw error.thirdPartyAccountError();
      }

      try {
        // This is a new third party account linking an existing FxA account
        accountRecord = await this.db.accountRecord(email);
        await this.db.createLinkedAccount(accountRecord.uid, userid, provider);

        if (name) {
          await this.updateProfileDisplayName(accountRecord.uid, name);
        }

        await this.fxaMailer.sendPostAddLinkedAccountEmail({
          ...FxaMailerFormat.account(accountRecord),
          ...(await FxaMailerFormat.metricsContext(request)),
          ...FxaMailerFormat.localTime(request),
          ...FxaMailerFormat.location(request),
          ...FxaMailerFormat.device(request),
          ...FxaMailerFormat.sync(service),
          providerName:
            (provider === 'oidc' && this.config.oidcAuthConfig.name?.trim()) ||
            PROVIDER_NAME[provider],
        });
        request.setMetricsFlowCompleteSignal('account.login', 'login');
        switch (provider) {
          case 'google':
            await this.glean.thirdPartyAuth.googleLoginComplete(request, {
              reason: 'linking',
            });
            break;
          case 'apple':
            await this.glean.thirdPartyAuth.appleLoginComplete(request, {
              reason: 'linking',
            });
            break;
        }
        await request.emitMetricsEvent('account.login', {
          uid: accountRecord.uid,
          deviceId,
          flowId,
          flowBeginTime,
          service,
        });
        linkedAccountFlow = 'new-link-existing-account';
      } catch (err) {
        this.log.trace(
          'Account.login.sendPostAddLinkedAccountNotification.error',
          {
            error: err,
          }
        );

        if (err.errno !== error.ERRNO.ACCOUNT_UNKNOWN) {
          throw err;
        }
        // This is a new user creating a new FxA account, we
        // create the FxA account with random password and mark email
        // verified.
        // A new account's address passes the same checks as at signup
        // (/account/create adds isEmailStrict). Some existing accounts don't,
        // so it isn't required above.
        if (provider === 'oidc' && !isEmailStrict(email)) {
          throw this.oidcRefusal(
            'OIDC id_token email is not valid for a new account'
          );
        }
        // Block creation on a blocklisted email/domain, as other signup paths do.
        await checkBlocklists(normalizeEmail(email), this.log, this.statsd);

        const emailCode = await random.hex(16);
        const authSalt = await random.hex(32);
        const [kA, wrapWrapKb, wrapWrapKbVersion2] = await random.hex(
          32,
          32,
          32
        );
        accountRecord = await this.db.createAccount({
          uid: await random.hex(16),
          createdAt: Date.now(),
          email,
          emailCode,
          emailVerified: true,
          kA,
          wrapWrapKb,
          wrapWrapKbVersion2,
          authSalt,
          // This will be set with a real value when the users sets an account password.
          clientSalt: undefined,
          verifierVersion: this.config.verifierVersion,
          verifyHash: Buffer.alloc(32).toString('hex'),
          verifyHashVersion2: Buffer.alloc(32).toString('hex'),
          verifierSetAt: 0,
          locale: request.app.acceptLanguage,
        });
        await this.db.createLinkedAccount(accountRecord.uid, userid, provider);

        if (name) {
          await this.updateProfileDisplayName(accountRecord.uid, name);
        }
        // Currently, we treat accounts created from a linked account as a new
        // registration and emit the correspond event. Note that depending on
        // where might not be a top of funnel for this completion event.
        request.setMetricsFlowCompleteSignal(
          'account.verified',
          'registration'
        );
        switch (provider) {
          case 'google':
            await this.glean.thirdPartyAuth.googleRegComplete(request);
            break;
          case 'apple':
            await this.glean.thirdPartyAuth.appleRegComplete(request);
            break;
        }
        await request.emitMetricsEvent('account.verified', {
          uid: accountRecord.uid,
          deviceId,
          flowId,
          flowBeginTime,
          service,
        });
        this.glean.registration.complete(request, {
          uid: accountRecord.uid,
          reason: provider,
        });
        linkedAccountFlow = 'new-account';
      }
    } else {
      // This is an existing user and existing FxA user
      accountRecord = await this.db.account(linkedAccountRecord.uid);
      if (service === 'sync') {
        request.setMetricsFlowCompleteSignal('account.signed', 'login');
      } else {
        request.setMetricsFlowCompleteSignal('account.login', 'login');
      }
      await request.emitMetricsEvent('account.login', {
        uid: accountRecord.uid,
        deviceId,
        flowId,
        flowBeginTime,
        service,
      });
      switch (provider) {
        case 'google':
          await this.glean.thirdPartyAuth.googleLoginComplete(request);
          break;
        case 'apple':
          await this.glean.thirdPartyAuth.appleLoginComplete(request);
          break;
      }
      this.glean.login.complete(request, {
        uid: accountRecord.uid,
        reason: provider,
      });
      linkedAccountFlow = 'existing-linked-account';
    }

    let verificationMethod,
      mustVerifySession = false,
      tokenVerificationId = undefined;
    const hasTotpToken = await this.otpUtils.hasTotpToken(accountRecord);
    if (hasTotpToken) {
      mustVerifySession = true;
      tokenVerificationId = await random.hex(16);
      verificationMethod = 'totp-2fa';
    }

    const sessionTokenOptions = {
      uid: accountRecord.uid,
      email: accountRecord.primaryEmail.email,
      emailCode: accountRecord.primaryEmail.emailCode,
      emailVerified: accountRecord.primaryEmail.isVerified,
      verifierSetAt: accountRecord.verifierSetAt,
      mustVerify: mustVerifySession,
      tokenVerificationId,
      uaBrowser: request.app.ua.browser,
      uaBrowserVersion: request.app.ua.browserVersion,
      uaOS: request.app.ua.os,
      uaOSVersion: request.app.ua.osVersion,
      uaDeviceType: request.app.ua.deviceType,
      uaFormFactor: request.app.ua.formFactor,
      providerId,
    };

    const sessionToken = await this.db.createSessionToken(sessionTokenOptions);

    await recordSecurityEvent('account.login', {
      db: this.db,
      request,
      account: { uid: accountRecord.uid },
      tokenId: sessionToken.id,
      method: 'passwordless.thirdParty',
    });

    // Mirror the SNS notifications that AccountHandler.createAccount
    // fires. Placed after createSessionToken so db.sessions already
    // includes the new session. A new third-party link on an existing
    // account counts as a profile change (the link was added).
    const isNewAccount = linkedAccountFlow === 'new-account';
    const deviceCount = isNewAccount
      ? 1
      : (await this.db.sessions(accountRecord.uid)).length;
    await notifyAttachedServicesForAccountSession({
      log: this.log,
      request,
      account: {
        uid: accountRecord.uid,
        primaryEmail: accountRecord.primaryEmail,
        locale: accountRecord.locale,
      },
      service,
      deviceCount,
      isNewAccount,
      emailVerified: true,
      profileChanged: linkedAccountFlow === 'new-link-existing-account',
    });

    return {
      uid: sessionToken.uid,
      sessionToken: sessionToken.data,
      providerUid: userid,
      email: accountRecord.primaryEmail.email,
      ...(verificationMethod ? { verificationMethod } : {}),
    };
  }

  async unlinkAccount(request: AuthRequest) {
    const provider = (request.payload as any).provider.toLowerCase();
    // A deployment with only its own OpenID Connect provider has no Google client
    if (!this.googleAuthClient && provider !== 'oidc') {
      throw error.thirdPartyAccountError();
    }
    const sessionToken = request.auth && request.auth.credentials;
    const uid = sessionToken.uid;

    const hasTotpToken = await this.otpUtils.hasTotpToken({ uid });

    // Ensure that the session has the correct assurance level before unlinking
    if (
      sessionToken &&
      hasTotpToken &&
      (sessionToken.tokenVerificationId ||
        (sessionToken.authenticatorAssuranceLevel as number) <= 1)
    ) {
      throw error.unverifiedSession();
    }

    // TODO: here we'll also delete any session tokens created via a google login
    await this.db.deleteLinkedAccount(uid, provider);
    return {
      success: true,
    };
  }

  async updateProfileDisplayName(uid: string, name: string) {
    try {
      await this.profile.updateDisplayName(uid, name);
    } catch (profileError) {
      // Handle errors from ProfileClient the same way errors were handled
      // previously, when ProfileClient was part of the auth server.
      if (profileError instanceof ProfileClientServiceFailureError) {
        const info = VError.info(profileError);
        throw error.backendServiceFailure(
          info.serviceName,
          info.method.toUpperCase(),
          { method: info.method.toUpperCase(), path: info.path },
          profileError.cause()
        );
      } else if (profileError instanceof ProfileClientError) {
        throw profileError.cause();
      } else {
        throw profileError;
      }
    }
  }
}

export const linkedAccountRoutes = (
  log: AuthLogger,
  db: any,
  config: ConfigType,
  mailer: any,
  profile: ProfileClient,
  statsd: any,
  glean: ReturnType<typeof gleanMetrics>
) => {
  const fxaMailer = Container.get(FxaMailer);

  const handler = new LinkedAccountHandler(
    log,
    db,
    config,
    mailer,
    fxaMailer,
    profile,
    statsd,
    glean
  );

  return [
    {
      method: 'POST',
      path: '/linked_account/login',
      options: {
        ...THIRD_PARTY_AUTH_DOCS.LINKED_ACCOUNT_LOGIN_POST,
        validate: {
          payload: zodValidator(linkedAccountLoginRequestSchema),
        },
        response: {
          schema: zodValidator(linkedAccountLoginResponseSchema),
        },
      },
      handler: async (request: AuthRequest) =>
        handler.loginOrCreateAccount(request),
    },
    {
      method: 'POST',
      path: '/linked_account/unlink',
      options: {
        ...THIRD_PARTY_AUTH_DOCS.LINKED_ACCOUNT_UNLINK_POST,
        auth: {
          strategies: ['verifiedSessionTokenBearer', 'verifiedSessionToken'],
        },
        validate: {
          payload: zodValidator(linkedAccountUnlinkRequestSchema),
        },
        response: {
          schema: zodValidator(linkedAccountUnlinkResponseSchema),
        },
      },
      handler: (request: AuthRequest) => handler.unlinkAccount(request),
    },
    {
      method: 'POST',
      path: '/linked_account/webhook/google_event_receiver',
      options: {
        payload: {
          // Security events use the content type application/secevent+jwt,
          // It isn't clearly documented, but the payload is a JWT buffer.
          parse: 'gunzip',
          allow: 'application/secevent+jwt',
        },
      },
      handler: async (request: AuthRequest) => handler.handleGoogleSET(request),
    },
    {
      method: 'POST',
      path: '/linked_account/webhook/apple_event_receiver',
      handler: async (request: AuthRequest) => handler.handleAppleSET(request),
    },
  ];
};

export default {
  linkedAccountRoutes,
  LinkedAccountHandler,
};
