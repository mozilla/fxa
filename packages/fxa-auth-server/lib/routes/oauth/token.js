/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// This file implements the OAuth "token endpoint", the core endpoint of the OAuth
// system at which clients can exchange their various types of authorization grant
// for some OAuth tokens.   There's significant complexity here because of the
// different types of grant:
//
//   * `grant_type=authorization_code` for vanilla exchange-a-code-for-a-token OAuth
//   * `grant_type=refresh_token` for refreshing a previously-granted token
//   * `grant_type=fxa-credentials` for directly granting via an FxA identity assertion
//   * `grant_type=urn:ietf:params:oauth:grant-type:token-exchange` for token exchange, e.g. refresh token for a new refresh token
//
// And because of the different types of token that can be requested:
//
//   * A short-lived `access_token`
//   * A long-lived `refresh_token`, via `access_type=offline`
//   * An OpenID Connect `id_token`, via `scope=openid`
//
// And because of the different client authentication methods:
//
//   * `client_secret`, provided in either header or request body
//   * PKCE parameters, if using `grant_type=authorization_code` with a public client
//
// So, we've tried to make it as readable as possible, but...be careful in there!

/*jshint camelcase: false*/
const crypto = require('crypto');
const { OauthError } = require('@fxa/accounts/errors');
const { AppError: AuthError } = require('@fxa/accounts/errors');
const buf = (v) => (Buffer.isBuffer(v) ? v : Buffer.from(v, 'hex'));
const hex = (v) => (Buffer.isBuffer(v) ? v.toString('hex') : v);
const Joi = require('joi');

const {
  OAUTH_SCOPE_OLD_SYNC,
  OAUTH_SCOPE_SESSION_TOKEN,
} = require('@fxa/accounts/oauth');
const { config } = require('../../../config');
const encrypt = require('@fxa/shared/crypto');
const util = require('../../oauth/util');
const oauthRouteUtils = require('../utils/oauth');
const { wasNewDeviceEmailSent } = require('../utils/new-device-email-sent');
const token = require('../../oauth/token');
const validators = require('../../oauth/validators');
const { validateRequestedGrant, generateTokens } = require('../../oauth/grant');
const verifyAssertion = require('../../oauth/assertion');
const { makeAssertionJWT } = require('../../oauth/util');
const {
  authenticateClient,
  clientAuthValidators,
} = require('../../oauth/client');
const ScopeSet = require('@fxa/accounts/oauth').scopeSetHelpers;
const OAUTH_DOCS = require('../../../docs/swagger/oauth-api').default;
const OAUTH_SERVER_DOCS =
  require('../../../docs/swagger/oauth-server-api').default;
const DESCRIPTION =
  require('../../../docs/swagger/shared/descriptions').default;
const { getClientServiceTags } = require('../../metrics/client-tags');
const { EXCHANGE_DECISION, EXCHANGE_DENY_REASON } = require('../../oauth/db');
const accountActivity = require('../../oauth/account-activity');
const { assertAccountEnabledByUid } = require('../utils/account');
const updateLastAccessTime = config.get(
  'lastAccessTimeUpdates.onOAuthTokenCreation'
);

const MAX_TTL_S = config.get('oauthServer.expiration.accessToken') / 1000;

const GRANT_AUTHORIZATION_CODE = 'authorization_code';
const GRANT_REFRESH_TOKEN = 'refresh_token';
// This is a custom grant type, so we use our standard "fxa-" prefix to avoid collisions.
// It's similar to the "Resource Owner Password Credentials" grant from [1] but uses an
// FxA identity assertion rather than directly specifying a password.
// [1] https://tools.ietf.org/html/rfc6749#section-1.3.3
const GRANT_FXA_ASSERTION = 'fxa-credentials';
// Token exchange grant type per RFC 8693
// 2.1 https://www.rfc-editor.org/rfc/rfc8693.html
const GRANT_TOKEN_EXCHANGE = 'urn:ietf:params:oauth:grant-type:token-exchange';
const SUBJECT_TOKEN_TYPE_REFRESH =
  'urn:ietf:params:oauth:token-type:refresh_token';

// For Desktop apps migrating from using the session token to a refresh token
const CREDENTIALS_REASON_MIGRATION = 'token_migration';

const ACCESS_TYPE_ONLINE = 'online';
const ACCESS_TYPE_OFFLINE = 'offline';

const DISABLED_CLIENTS = new Set(config.get('oauthServer.disabledClients'));

const TOKEN_EXCHANGE_ALLOWED_CLIENT_IDS = new Set(
  config.get('oauthServer.tokenExchange.allowedClientIds')
);

const FXA_ACCOUNT_ACTIVITY_SAMPLE_RATE = config.get(
  'oauthServer.accountActivity.sampleRate'
);
const ACCOUNT_ACTIVITY_UPDATE_AFTER_MS = config.get(
  'oauthServer.accountActivity.updateAfter'
);

// VPN-in-Desktop DAU bandaid (FXA-14159).
const vpnInDesktopDauBandaid = require('../../oauth/vpn-in-desktop-dau-bandaid');
const {
  excludeDauCacheKey,
} = require('../../oauth/desktop-sync-dau-authorization-bandaid');
const { pairingCodeCacheKey } = require('../../oauth/pairing-code');
const { MOBILE_OAUTH_NATIVE_CLIENT_IDS } = require('@fxa/accounts/oauth');
// The client and scope the bandaid targets are fixed product facts, not
// operational knobs, so they're constants rather than config: Firefox Desktop
// is the only client that mints a VPN token for every signed-in user, and the
// VPN scope is its canonical scope (a key of oauthServer.exchange.serviceScopes).
const FIREFOX_DESKTOP_CLIENT_ID = '5882386c6d801776';
const VPN_SCOPE = 'https://identity.mozilla.com/apps/vpn';
const VPN_IN_DESKTOP_DAU_POLICY = {
  clientId: FIREFOX_DESKTOP_CLIENT_ID,
  scope: VPN_SCOPE,
  rolloutRate: config.get('oauthServer.vpnInDesktopDauBandaid.rolloutRate'),
  // Convict 'duration' yields milliseconds; Redis EX wants seconds.
  cacheTtlSeconds:
    config.get('oauthServer.vpnInDesktopDauBandaid.cacheTtl') / 1000,
};

// These scopes are used to request a one-off exchange of claims or credentials,
// but they don't make sense to use on an ongoing basis via refresh tokens.
const SCOPES_TO_EXCLUDE_FROM_REFRESH_TOKEN_GRANTS = ScopeSet.fromArray([
  'openid',
  'https://identity.mozilla.com/tokens/session',
]);

const PAYLOAD_SCHEMA = Joi.object({
  client_id: clientAuthValidators.clientId.description(DESCRIPTION.clientId),

  // The client_secret can be specified in Authorization header or request body,
  // but not both.  In the code flow it is exclusive with `code_verifier`, and
  // in the refresh and fxa-credentials flows it's optional because of public clients.
  client_secret: clientAuthValidators.clientSecret
    .when('code_verifier', {
      is: Joi.string().required(),
      then: Joi.forbidden(),
    })
    .when('grant_type', {
      is: GRANT_REFRESH_TOKEN,
      then: Joi.optional(),
    })
    .when('grant_type', {
      is: GRANT_FXA_ASSERTION,
      then: Joi.optional(),
    })
    .when('grant_type', {
      is: GRANT_TOKEN_EXCHANGE,
      then: Joi.forbidden(),
    })
    .description(DESCRIPTION.clientSecret),

  redirect_uri: validators.redirectUri
    .optional()
    .when('grant_type', {
      is: GRANT_AUTHORIZATION_CODE,
      otherwise: Joi.forbidden(),
    })
    .description(DESCRIPTION.redirectUri),

  grant_type: Joi.string()
    .valid(
      GRANT_AUTHORIZATION_CODE,
      GRANT_REFRESH_TOKEN,
      GRANT_FXA_ASSERTION,
      GRANT_TOKEN_EXCHANGE
    )
    .default(GRANT_AUTHORIZATION_CODE)
    .optional()
    .description(DESCRIPTION.grantTypeOauth),

  ttl: Joi.number()
    .positive()
    .default(MAX_TTL_S)
    .optional()
    .description(DESCRIPTION.ttlOauth),

  scope: Joi.alternatives()
    .conditional('grant_type', {
      is: GRANT_REFRESH_TOKEN,
      then: validators.scope.optional(),
    })
    .conditional('grant_type', {
      is: GRANT_FXA_ASSERTION,
      then: validators.scope.required(),
    })
    .conditional('grant_type', {
      is: GRANT_TOKEN_EXCHANGE,
      then: validators.scope.required(),
      otherwise: Joi.forbidden(),
    })
    .description(DESCRIPTION.scope),

  access_type: Joi.string()
    .valid(ACCESS_TYPE_OFFLINE, ACCESS_TYPE_ONLINE)
    .default(ACCESS_TYPE_ONLINE)
    .optional()
    .when('grant_type', {
      is: GRANT_FXA_ASSERTION,
      otherwise: Joi.forbidden(),
    })
    .description(DESCRIPTION.accessType),

  code: Joi.string()
    .length(config.get('oauthServer.unique.code') * 2)
    .regex(validators.HEX_STRING)
    .required()
    .when('grant_type', {
      is: GRANT_AUTHORIZATION_CODE,
      otherwise: Joi.forbidden(),
    })
    .description(DESCRIPTION.codeOauth),

  code_verifier: validators.codeVerifier
    .when('code', {
      is: Joi.string().required(),
      otherwise: Joi.forbidden(),
    })
    .description(DESCRIPTION.codeVerifier),

  refresh_token: validators.token
    .required()
    .when('grant_type', {
      is: GRANT_REFRESH_TOKEN,
      otherwise: Joi.forbidden(),
    })
    .description(DESCRIPTION.refreshToken),

  assertion: validators.assertion
    .required()
    .when('grant_type', {
      is: GRANT_FXA_ASSERTION,
      otherwise: Joi.forbidden(),
    })
    .description(DESCRIPTION.assertion),

  // Token exchange fields (RFC 8693)
  subject_token: validators.token
    .when('grant_type', {
      is: GRANT_TOKEN_EXCHANGE,
      then: Joi.required(),
      otherwise: Joi.forbidden(),
    })
    .description(DESCRIPTION.subjectToken),

  subject_token_type: Joi.string()
    .valid(SUBJECT_TOKEN_TYPE_REFRESH)
    .when('grant_type', {
      is: GRANT_TOKEN_EXCHANGE,
      then: Joi.required(),
      otherwise: Joi.forbidden(),
    })
    .description(DESCRIPTION.subjectTokenType),

  ppid_seed: validators.ppidSeed.optional().description(DESCRIPTION.ppidSeed),

  resource: validators.resourceUrl.optional().description(DESCRIPTION.resource),
});

module.exports = ({
  log,
  oauthDB,
  db,
  mailer,
  devices,
  statsd,
  glean,
  authServerCacheRedis,
  customs,
}) => {
  async function validateGrantParameters(client, params) {
    let requestedGrant;
    switch (params.grant_type) {
      case GRANT_AUTHORIZATION_CODE:
        requestedGrant = await validateAuthorizationCodeGrant(client, params);
        break;
      case GRANT_REFRESH_TOKEN:
        requestedGrant = await validateRefreshTokenGrant(client, params);
        break;
      case GRANT_FXA_ASSERTION:
        requestedGrant = await validateAssertionGrant(client, params);
        break;
      case GRANT_TOKEN_EXCHANGE:
        requestedGrant = await validateTokenExchangeGrant(params);
        break;
      default:
        // Joi validation means this should never happen.
        throw Error('unreachable');
    }
    // Token exchange gets client info from the subject_token, not from client auth
    if (client) {
      requestedGrant.name = client.name;
      requestedGrant.canGrant = client.canGrant;
      requestedGrant.publicClient = client.publicClient;
    }
    requestedGrant.grantType = params.grant_type;
    requestedGrant.ppidSeed = params.ppid_seed;
    requestedGrant.resource = params.resource;
    requestedGrant.ttl = Math.min(params.ttl, MAX_TTL_S);
    // When true, the `access_token.created` Glean event is tagged with
    // `exclude_dau` so this token creation is excluded from the DAU signal (the
    // event still fires). Set either by the client, or by the
    // authorization_code grant carrying the server-side decision (FXA-14263).
    requestedGrant.excludeDau =
      params.exclude_dau === true || requestedGrant.excludeDau === true;
    return requestedGrant;
  }

  async function validateAuthorizationCodeGrant(client, params) {
    const code = params.code;
    // PKCE should only be used by public clients, and we can check this
    // before even looking up the code in the db.
    let pkceHashValue;
    if (params.code_verifier) {
      if (!client.publicClient) {
        log.debug('client.notPublicClient', { id: client.id });
        throw OauthError.notPublicClient(client.id);
      }
      pkceHashValue = pkceHash(params.code_verifier);
    }
    // Does the code actually exist?
    const codeObj = await oauthDB.getCode(buf(code));
    if (!codeObj) {
      log.debug('code.notFound', { code: code });
      throw OauthError.unknownCode(code);
    }
    // Does it belong to this client?
    if (!crypto.timingSafeEqual(codeObj.clientId, client.id)) {
      log.debug('code.mismatch', {
        client: hex(client.id),
        code: hex(codeObj.code),
      });
      throw OauthError.mismatchCode(code, client.id);
    }
    // Has it expired?
    // The + is because loldatemath; without it, it does string concat.
    const expiresAt =
      +codeObj.createdAt + config.get('oauthServer.expiration.code');
    if (Date.now() > expiresAt) {
      log.debug('code.expired', { code: code });
      throw OauthError.expiredCode(code, expiresAt);
    }
    // If it used PKCE...
    if (codeObj.codeChallenge) {
      // Was it using the one variant that we support?
      // We should never have written such data, but double-checking in case we add
      // other methods in future but forget to update the code here.
      if (codeObj.codeChallengeMethod !== 'S256') {
        throw OauthError.mismatchCodeChallenge(pkceHashValue);
      }
      // Did they provide a challenge verifier at all?
      if (!pkceHashValue) {
        throw OauthError.missingPkceParameters();
      }
      // Did they provide the *correct* challenge verifier?
      if (
        !crypto.timingSafeEqual(
          Buffer.from(codeObj.codeChallenge),
          Buffer.from(pkceHashValue)
        )
      ) {
        throw OauthError.mismatchCodeChallenge(pkceHashValue);
      }
    }
    // Is a very confused client is attempting to use PCKE to claim a code
    // that wasn't actually created using PKCE?
    if (params.code_verifier && !codeObj.codeChallenge) {
      throw OauthError.mismatchCodeChallenge(pkceHashValue);
    }
    // Looks legit! Codes are one-time-use, so remove it from the db.
    await oauthDB.removeCode(buf(code));
    // Pick up the exclude-DAU decision left by /oauth/authorization (FXA-14263).
    // Absent key means "count it", so a Redis failure degrades to today's
    // behaviour. No delete needed: the key expires with the code, which is
    // itself one-time-use. Constant checks first — only a Desktop code carrying
    // the Sync scope can have a flag, so everything else skips Redis.
    if (
      authServerCacheRedis &&
      hex(codeObj.clientId) === FIREFOX_DESKTOP_CLIENT_ID &&
      codeObj.scope?.contains(OAUTH_SCOPE_OLD_SYNC)
    ) {
      try {
        const cached = await authServerCacheRedis.get(
          excludeDauCacheKey(encrypt.hash(code).toString('hex'))
        );
        if (cached === '1') {
          codeObj.excludeDau = true;
        }
      } catch (err) {
        statsd?.increment('oauth.excludeDau.readFailed');
        log.warn('oauth.excludeDau.readFailed', { err: err?.message });
      }
    }
    // Pick up the pairing verdict left by /oauth/authorization. Only a mobile
    // client's code can carry one, so everything else skips Redis. Absent key
    // or a Redis failure means "not a pairing", which only under-counts.
    if (
      authServerCacheRedis &&
      MOBILE_OAUTH_NATIVE_CLIENT_IDS.has(hex(codeObj.clientId))
    ) {
      try {
        const cached = await authServerCacheRedis.get(
          pairingCodeCacheKey(encrypt.hash(code).toString('hex'))
        );
        codeObj.pairing = cached === '1';
      } catch (err) {
        statsd?.increment('oauth.pairing.read_failed');
        log.warn('oauth.pairing.read_failed', { err: err?.message });
      }
    }
    return codeObj;
  }

  async function validateRefreshTokenGrant(client, params) {
    // Does the refresh token actually exist?
    const tokObj = await oauthDB.getRefreshToken(
      encrypt.hash(params.refresh_token)
    );
    if (!tokObj) {
      log.debug('refresh_token.notFound', {
        refresh_token: params.refresh_token,
      });
      throw OauthError.invalidToken();
    }
    // Does it belong to this client?
    if (!crypto.timingSafeEqual(tokObj.clientId, client.id)) {
      log.debug('refresh_token.mismatch', {
        client: hex(client.id),
        code: tokObj.clientId,
      });
      throw OauthError.invalidToken();
    }
    // Scope should default to those previously requested,
    // but can be further limited or increased on request.
    if (params.scope) {
      // Untrusted clients can not request *extra* scopes using this grant.
      // However, we do allow trusted clients to request additional scopes in the
      // clients allowedScopes property
      if (!tokObj.scope.contains(params.scope)) {
        const added = params.scope.difference(tokObj.scope);
        const addedScopes = added.getScopeValues();
        const allowedScopes = ScopeSet.fromArray(
          client.allowedScopes ? client.allowedScopes.split(' ') : []
        ).union(tokObj.scope);
        if (!client.trusted || !allowedScopes.contains(params.scope)) {
          log.debug('refresh_token.invalidScopes', {
            allowed: tokObj.scope,
            requested: params.scope,
          });
          throw OauthError.invalidScopes(addedScopes);
        }
        // Keyed scopes need a verified session, which this grant cannot check.
        // Check implicants too, since a keyed parent grants its sub-scopes.
        const keyedImplicants = [];
        for (const scope of added.getImplicantValues()) {
          if ((await oauthDB.getScope(scope))?.hasScopedKeys) {
            keyedImplicants.push(scope);
          }
        }
        const keyedScopes = added.filtered(keyedImplicants).getScopeValues();
        if (keyedScopes.length) {
          log.debug('refresh_token.keyedScopeExpansion', {
            clientId: hex(client.id),
            scopes: keyedScopes,
          });
          throw OauthError.invalidScopes(keyedScopes);
        }
      }
      tokObj.scope = params.scope;
    }
    // Some scopes represent a one-off exchange of claims or credentials and
    // don't make sense to use with a refresh token. Exclude them.
    tokObj.scope = tokObj.scope.difference(
      SCOPES_TO_EXCLUDE_FROM_REFRESH_TOKEN_GRANTS
    );
    // An additional sanity-check that we don't accidentally grant refresh tokens
    // from other refresh tokens.  There should be no way to trigger this in practice.
    if (tokObj.offline) {
      throw OauthError.invalidRequestParameter();
    }
    return tokObj;
  }

  async function validateAssertionGrant(client, params) {
    // Is the client allowed to do direct grants?
    if (!client.canGrant) {
      log.warn('grantType.notAllowed', {
        id: hex(client.id),
        grant_type: 'fxa-credentials',
      });
      throw OauthError.invalidGrantType();
    }
    // There's no reason a non-public client should ever be allowed
    // to do direct grants, check that as well for extra safety.
    if (!client.publicClient) {
      throw OauthError.notPublicClient(client.id);
    }
    // Did it provide a valid identity assertion?
    const claims = await verifyAssertion(params.assertion);
    // Is the client allowed to have all the scopes etc in the requested grant?
    return await validateRequestedGrant(claims, client, params);
  }

  /**
   * Validate a token exchange grant (RFC 8693).
   * Allows exchanging a token for a new token with additional scopes.
   *
   * For now, this is only used for Mobile Relay to request a new refresh token
   * for already signed in users that have previously authorized the Relay scope.
   * This check happens on their side, and for now we will grant the request.
   * See FXA-12925
   */
  async function validateTokenExchangeGrant(params) {
    const subjectToken = await oauthDB.getRefreshToken(
      encrypt.hash(params.subject_token)
    );
    if (!subjectToken) {
      log.debug('token_exchange.subject_token.notFound');
      throw OauthError.invalidToken();
    }

    // Verify token belongs to an allowed Firefox client
    const originalClientId = hex(subjectToken.clientId);
    if (!TOKEN_EXCHANGE_ALLOWED_CLIENT_IDS.has(originalClientId)) {
      log.debug('token_exchange.unauthorized_client', {
        clientId: originalClientId,
      });
      throw OauthError.unauthorizedTokenExchangeClient(originalClientId);
    }

    // Authorize scope-by-scope. The decision matrix lives in
    // OauthDB.hasConsentForExchange, which resolves scope to service via
    // the oauthServer.exchange.serviceScopes config map and applies the
    // deny/bypass policy flags before consulting accountAuthorizations.
    const requestedScope = params.scope;
    const requestedValues =
      typeof requestedScope === 'string'
        ? requestedScope.split(/\s+/).filter(Boolean)
        : requestedScope.getScopeValues();

    function recordOutcome(service, outcome) {
      statsd.increment('oauth.token_exchange.resolution', { service, outcome });
    }

    // Lazily loaded for fall-through scopes; null until first use, then a
    // ScopeSet of the subject_token's client.allowedScopes.
    let subjectClientAllowedScopes = null;
    async function getSubjectClientAllowedScopes() {
      if (subjectClientAllowedScopes === null) {
        const subjectClient = await oauthDB.getClient(subjectToken.clientId);
        subjectClientAllowedScopes = ScopeSet.fromString(
          subjectClient?.allowedScopes || ''
        );
      }
      return subjectClientAllowedScopes;
    }

    // Dedupe metric/log emissions when several scopes share a service.
    // 'legacy' is a synthetic service tag for the fall-through arm and is
    // tracked here too so a multi-scope legacy exchange does not inflate
    // the metric.
    const seenServices = new Set();
    for (const value of requestedValues) {
      const decision = await oauthDB.hasConsentForExchange(
        subjectToken.userId,
        value
      );
      if (decision.result === EXCHANGE_DECISION.FALL_THROUGH) {
        // Unmapped scope: defer to the subject_token client's allowedScopes
        // so callers can't silently inflate a token's scope beyond what the
        // issuing client was ever granted.
        const allowed = await getSubjectClientAllowedScopes();
        if (!allowed.contains(value)) {
          log.debug('token_exchange.fall_through_denied', { scope: value });
          recordOutcome('legacy', 'rejected_not_in_allowed_scopes');
          throw OauthError.forbidden();
        }
        if (!seenServices.has('legacy')) {
          seenServices.add('legacy');
          recordOutcome('legacy', 'granted_fall_through');
        }
        continue;
      }

      switch (decision.result) {
        case EXCHANGE_DECISION.ALLOWED:
          if (!seenServices.has(decision.service)) {
            seenServices.add(decision.service);
            recordOutcome(decision.service, 'granted');
          }
          break;
        case EXCHANGE_DECISION.BYPASS:
          // Bypass is transitional and Relay-only: mobile Relay clients
          // check connected services before calling token-exchange, which
          // gives us enough confidence to skip the consent row. Remove
          // this path once application-services ships a 4xx handler.
          if (!seenServices.has(decision.service)) {
            seenServices.add(decision.service);
            log.info('token_exchange.relay_bypass', {
              service: decision.service,
            });
            recordOutcome(decision.service, 'granted_relay_bypass');
          }
          break;
        case EXCHANGE_DECISION.DENIED: {
          const outcome =
            decision.reason === EXCHANGE_DENY_REASON.SILENT_DISALLOWED
              ? 'rejected_silent_disallowed'
              : 'rejected_no_consent';
          log.debug('token_exchange.denied', {
            service: decision.service,
            reason: decision.reason,
            scope: value,
          });
          recordOutcome(decision.service, outcome);
          throw OauthError.forbidden();
        }
        default:
          // Fail closed on any unknown decision shape so a future variant
          // cannot silently grant the exchange. Not deduped: every unknown
          // shape must surface.
          log.error('token_exchange.unknown_decision', { decision });
          recordOutcome(
            decision.service || 'unknown',
            'rejected_unknown_decision'
          );
          throw OauthError.forbidden();
      }
    }

    //  Original scope plus requested scope, e.g. Sync + Relay
    const combinedScope = subjectToken.scope.union(requestedScope);
    if (combinedScope.toString().length > validators.MAX_SCOPE_LENGTH) {
      throw OauthError.invalidScopes(requestedValues.join(' '));
    }

    // Look up the device associated with the old refresh token so we can
    // link the new refresh token to the same device record
    const existingDevice = await db.deviceFromRefreshTokenId(
      hex(subjectToken.userId),
      hex(subjectToken.tokenId)
    );

    return {
      userId: subjectToken.userId,
      clientId: subjectToken.clientId,
      scope: combinedScope,
      offline: true,
      authAt: Math.floor(Date.now() / 1000),
      profileChangedAt: subjectToken.profileChangedAt,
      originalRefreshTokenId: subjectToken.tokenId, // for revocation after new token generation
      existingDeviceId: existingDevice ? existingDevice.id : undefined, // to link new token to existing device
    };
  }

  /**
   * Generate a PKCE code_challenge
   * See https://tools.ietf.org/html/rfc7636#section-4.6 for details
   */
  function pkceHash(input) {
    return util.base64URLEncode(
      crypto.createHash('sha256').update(input).digest()
    );
  }

  async function tokenHandler(req) {
    var params = req.payload;

    // Token exchange doesn't require client authentication since the
    // subject_token is already bound to an allowed client.
    let client = null;
    if (params.grant_type === GRANT_TOKEN_EXCHANGE) {
      // A successful exchange revokes the subject token, so a repeat with the
      // same token is a retry of a rejection. Must stay ahead of the db reads.
      await customs.checkToken(
        req,
        'tokenExchange',
        hex(encrypt.hash(params.subject_token))
      );
    } else {
      client = await authenticateClient(req.headers, params);
      // Refuse to generate new access tokens for disabled clients that are already
      // connected to the account. We allow disabled clients to claim existing authorization
      // codes, because otherwise we risk erroring out halfway through an app login flow
      // and presenting a very confusing user experience. The /authorization endpoint refuses
      // to create new codes for disabled clients.
      if (
        DISABLED_CLIENTS.has(hex(client.id)) &&
        params.grant_type !== GRANT_AUTHORIZATION_CODE
      ) {
        throw OauthError.disabledClient(hex(client.id));
      }
    }
    const grant = await validateGrantParameters(client, params);

    await assertAccountEnabledByUid(db, hex(grant.userId));

    const tokens = await generateTokens(grant);

    // For token exchange, revoke the original refresh token after successful generation
    if (
      params.grant_type === GRANT_TOKEN_EXCHANGE &&
      grant.originalRefreshTokenId
    ) {
      try {
        await oauthDB.removeRefreshToken({
          tokenId: grant.originalRefreshTokenId,
        });
        log.info('token_exchange.original_token_revoked', {
          userId: hex(grant.userId),
          clientId: hex(grant.clientId),
        });
      } catch (err) {
        // Log but don't fail the request if revocation fails
        log.warn('token_exchange.revocation_failed', {
          userId: hex(grant.userId),
          clientId: hex(grant.clientId),
          error: err.message,
        });
      }
    }

    const uid = hex(grant.userId);
    const oauthClientId = hex(grant.clientId);

    req.emitMetricsEvent('token.created', {
      service: oauthClientId,
      uid,
    });
    const reason = params.reason
      ? `${params.grant_type}:${params.reason}`
      : params.grant_type;
    const scopes = grant.scope?.toString() || '';

    // VPN-in-Desktop DAU bandaid (FXA-14159): Firefox Desktop mints a VPN token
    // for every signed-in user via fxa-credentials. When the user hasn't
    // actually authorized VPN for this client, tag the event `exclude_dau` so
    // the DAU rollup filters it. The token is still granted. Don't override a
    // client-supplied exclude_dau=true.
    if (params.grant_type === GRANT_FXA_ASSERTION && !grant.excludeDau) {
      const exclude = await vpnInDesktopDauBandaid.shouldExcludeFromDau(
        { oauthDB, redis: authServerCacheRedis, statsd, log },
        {
          uid,
          clientId: oauthClientId,
          scopeSet: grant.scope,
          policy: VPN_IN_DESKTOP_DAU_POLICY,
        }
      );
      if (exclude) {
        grant.excludeDau = true;
      }
    }

    // This maps to the `access_token.created` Glean event which always fires here
    // because an access token is always created. `exclude_dau` tags the
    // event so the DAU signal can exclude token creations that we know don't
    // represent active use of the service.
    glean.oauth.tokenCreated(req, {
      uid,
      oauthClientId,
      reason,
      scopes,
      excludeDau: grant.excludeDau,
    });

    if (tokens.keys_jwe) {
      const serviceTags = getClientServiceTags(req);
      statsd.increment('oauth.rp.keys-jwe', {
        clientId: oauthClientId,
        ...(serviceTags.service && { service: serviceTags.service }),
      });
    }

    // The phone redeeming its code is the last step of a device pairing.
    if (grant.pairing) {
      statsd.increment('oauth.pairing.completed', { clientId: oauthClientId });
    }

    // Per-(userId, clientId, scope) liveness signal. Sample-gated by
    // FXA_ACCOUNT_ACTIVITY_SAMPLE_RATE (default 0) so the writer can be
    // ramped per environment. One accountActivity row is written per resolved
    // scope; scopes missing from the scopes table are reported to Sentry.
    // Fire-and-forget: errors are caught inside recordActivity and never block
    // the response.
    if (Math.random() < FXA_ACCOUNT_ACTIVITY_SAMPLE_RATE) {
      accountActivity.recordActivity(
        { oauthDB, statsd, log },
        {
          userId: grant.userId,
          clientId: grant.clientId,
          scopeSet: grant.scope,
          throttleMs: ACCOUNT_ACTIVITY_UPDATE_AFTER_MS,
          grantType: params.grant_type,
        }
      );
    }

    // Include grant properties needed by the /oauth/token handler for newTokenNotification.
    // These are internal properties that get stripped before returning to the client.
    tokens._clientId = oauthClientId;
    tokens._uid = uid;
    if (grant.sessionTokenId) {
      tokens._sessionTokenId = hex(grant.sessionTokenId);
    }
    if (grant.existingDeviceId) {
      tokens._existingDeviceId = grant.existingDeviceId;
    }

    return tokens;
  }

  return [
    {
      method: 'POST',
      path: '/token',
      config: {
        ...OAUTH_SERVER_DOCS.TOKEN_POST,
        cors: { origin: 'ignore' },
        validate: {
          headers: clientAuthValidators.headers,
          // stripUnknown is used to allow various oauth2 libraries to be used
          // with FxA OAuth. Sometimes, they will send other parameters that
          // we don't use, such as `response_type`, or something else. Instead
          // of giving an error here, we can just ignore them.
          payload: PAYLOAD_SCHEMA.options({ stripUnknown: true }),
        },
        response: {
          schema: Joi.object().keys({
            access_token: validators.accessToken
              .required()
              .description(DESCRIPTION.accessToken),
            refresh_token: validators.token.description(
              DESCRIPTION.refreshTokenOauth
            ),
            id_token: validators.assertion.description(DESCRIPTION.idToken),
            session_token_id: validators.sessionTokenId.optional(),
            scope: validators.responseScope
              .required()
              .description(DESCRIPTION.scope),
            token_type: Joi.string()
              .valid('bearer')
              .required()
              .description(DESCRIPTION.tokenType),
            expires_in: Joi.number()
              .max(MAX_TTL_S)
              .required()
              .description(DESCRIPTION.expiresIn),
            auth_at: Joi.number().description(DESCRIPTION.authAt),
            keys_jwe: validators.jwe
              .optional()
              .description(DESCRIPTION.keysJweOauth),
          }),
        },
        handler: async (req) => {
          const result = await tokenHandler(req);
          // Strip internal properties that are only used by /oauth/token handler
          delete result._clientId;
          delete result._existingDeviceId;
          delete result._uid;
          delete result._sessionTokenId;
          return result;
        },
      },
    },
    {
      method: 'POST',
      path: '/oauth/token',
      config: {
        ...OAUTH_DOCS.OAUTH_TOKEN_POST,
        auth: {
          // XXX TODO: To be able to fully replace the /token route from oauth-server,
          // this route must also be able to accept 'client_secret' as Basic Auth in header.
          mode: 'optional',
          strategies: ['sessionTokenBearer', 'sessionToken'],
        },
        validate: {
          // Note: the use of 'alternatives' here means that `grant_type` will default to
          // `authorization_code` if a `code` parameter is provided, or `fxa-credentials`
          // otherwise. This is intended behaviour.
          payload: Joi.alternatives().try(
            // authorization code
            Joi.object({
              grant_type: Joi.string()
                .valid('authorization_code')
                .default('authorization_code')
                .description(DESCRIPTION.grantType),
              client_id: validators.clientId.description(DESCRIPTION.clientId),
              client_secret: validators.clientSecret
                .optional()
                .description(DESCRIPTION.clientSecret),
              code: validators.authorizationCode.required(),
              code_verifier: validators.pkceCodeVerifier.optional(),
              redirect_uri: validators.url().optional(),
              // Note: the max allowed TTL is currently configured in oauth-server config,
              // making it hard to know what limit to set here.
              ttl: Joi.number()
                .positive()
                .optional()
                .description(DESCRIPTION.ttlValidate),
              ppid_seed: validators.ppidSeed
                .optional()
                .description(DESCRIPTION.ppidSeed),
              resource: validators.resourceUrl
                .optional()
                .description(DESCRIPTION.resource),
              exclude_dau: Joi.boolean()
                .optional()
                .default(false)
                .description(DESCRIPTION.excludeDau),
            }).xor('client_secret', 'code_verifier'),
            // refresh token
            Joi.object({
              grant_type: Joi.string().valid('refresh_token').required(),
              client_id: validators.clientId,
              client_secret: validators.clientSecret.optional(),
              refresh_token: validators.refreshToken.required(),
              scope: validators.scope.optional(),
              // Note: the max allowed TTL is currently configured in oauth-server config,
              // making it hard to know what limit to set here.
              ttl: Joi.number().positive().optional(),
              ppid_seed: validators.ppidSeed.optional(),
              resource: validators.resourceUrl.optional(),
            }),
            // credentials
            Joi.object({
              grant_type: Joi.string()
                .valid('fxa-credentials')
                .default('fxa-credentials'),
              client_id: validators.clientId,
              scope: validators.scope.optional(),
              access_type: Joi.string()
                .valid('online', 'offline')
                .default('online'),
              exclude_dau: Joi.boolean()
                .optional()
                .default(false)
                .description(DESCRIPTION.excludeDau),
              // Note: the max allowed TTL is currently configured in oauth-server config,
              // making it hard to know what limit to set here.
              ttl: Joi.number().positive().optional(),
              resource: validators.resourceUrl.optional(),
              assertion: Joi.forbidden(),
              // 'token_migration' indicates a silent migration from session token to
              // refresh token for an already-authenticated user (e.g., for Relay/Sync).
              // This skips the new token notification email.
              reason: Joi.string()
                .valid(CREDENTIALS_REASON_MIGRATION)
                .optional(),
            }),
            // token exchange (RFC 8693)
            Joi.object({
              grant_type: Joi.string().valid(GRANT_TOKEN_EXCHANGE).required(),
              subject_token: validators.refreshToken.required(),
              subject_token_type: Joi.string()
                .valid(SUBJECT_TOKEN_TYPE_REFRESH)
                .required(),
              scope: validators.scope.required(),
            })
          ),
        },
        response: {
          schema: Joi.alternatives().try(
            // authorization code
            Joi.object({
              access_token: validators.accessToken
                .required()
                .description(DESCRIPTION.accessToken),
              refresh_token: validators.refreshToken
                .optional()
                .description(DESCRIPTION.refreshToken),
              id_token: validators.assertion
                .optional()
                .description(DESCRIPTION.idToken),
              session_token: validators.sessionToken.optional(),
              scope: validators.responseScope
                .required()
                .description(DESCRIPTION.scope),
              token_type: Joi.string()
                .valid('bearer')
                .required()
                .description(DESCRIPTION.tokenType),
              expires_in: Joi.number()
                .required()
                .description(DESCRIPTION.expiresIn),
              auth_at: Joi.number().required().description(DESCRIPTION.authAt),
              keys_jwe: validators.jwe.optional(),
            }),
            // refresh token
            Joi.object({
              access_token: validators.accessToken.required(),
              id_token: validators.assertion.optional(),
              scope: validators.responseScope.required(),
              token_type: Joi.string().valid('bearer').required(),
              expires_in: Joi.number().required(),
            }),
            // credentials
            Joi.object({
              access_token: validators.accessToken.required(),
              refresh_token: validators.refreshToken.optional(),
              id_token: validators.assertion.optional(),
              scope: validators.responseScope.required(),
              auth_at: Joi.number().required(),
              token_type: Joi.string().valid('bearer').required(),
              expires_in: Joi.number().required(),
            }),
            // token exchange
            // Does not require client_id because the client is identified from the subject_token
            Joi.object({
              access_token: validators.accessToken.required(),
              refresh_token: validators.refreshToken.required(),
              scope: validators.responseScope.required(),
              token_type: Joi.string().valid('bearer').required(),
              expires_in: Joi.number().required(),
            })
          ),
        },
      },
      handler: async function (req) {
        const sessionToken = req.auth.credentials;
        delete req.headers.authorization;
        let grant;
        switch (req.payload.grant_type) {
          case 'authorization_code':
          case 'refresh_token':
            try {
              grant = await tokenHandler(req);
            } catch (err) {
              // TODO auth/oauth error reconciliation
              if (err.errno === 108) {
                throw AuthError.invalidToken();
              }
              throw err;
            }
            break;
          case 'fxa-credentials':
            if (!sessionToken) {
              throw AuthError.invalidToken();
            }
            req.payload.assertion = await makeAssertionJWT(
              config.getProperties(),
              sessionToken
            );
            grant = await tokenHandler(req);
            break;
          case GRANT_TOKEN_EXCHANGE:
            try {
              grant = await tokenHandler(req);
            } catch (err) {
              // TODO auth/oauth error reconciliation
              if (err.errno === 108) {
                throw AuthError.invalidToken();
              }
              throw err;
            }
            break;
          default:
            throw AuthError.internalValidationError();
        }

        const scopeSet = ScopeSet.fromString(grant.scope);

        // Captured before the internal props are stripped below. Preferred uid
        // source for grant flows without a session token (e.g. authorization_code,
        // token-exchange), avoiding a redundant access-token verification.
        const grantUid = grant._uid;

        // Token exchange doesn't provide a session token, and token migration
        // doesn't need a new session token created, so skip those blocks for both.
        const isRefreshTokenUpgrade =
          req.payload.grant_type === GRANT_TOKEN_EXCHANGE &&
          req.payload.subject_token_type === SUBJECT_TOKEN_TYPE_REFRESH;
        const isTokenMigration =
          req.payload.grant_type === GRANT_FXA_ASSERTION &&
          req.payload.reason === CREDENTIALS_REASON_MIGRATION;
        const isSilentUpgrade = isRefreshTokenUpgrade || isTokenMigration;

        if (scopeSet.contains(OAUTH_SCOPE_SESSION_TOKEN) && !isSilentUpgrade) {
          // the OAUTH_SCOPE_SESSION_TOKEN allows the client to create a new session token.
          // the sessionTokens live in the auth-server db, we create them here after the oauth-server has validated the request.
          let origSessionToken;
          try {
            origSessionToken = await db.sessionToken(grant.session_token_id);
          } catch (e) {
            throw AuthError.invalidToken('Session token not found');
          }

          const newTokenData = await origSessionToken.copyTokenState();

          // Update UA info based on the requesting device.
          const { ua } = req.app;
          const newUAInfo = {
            uaBrowser: ua.browser,
            uaBrowserVersion: ua.browserVersion,
            uaOS: ua.os,
            uaOSVersion: ua.osVersion,
            uaDeviceType: ua.deviceType,
            uaFormFactor: ua.formFactor,
          };

          const sessionTokenOptions = {
            ...newTokenData,
            ...newUAInfo,
          };

          const newSessionToken =
            await db.createSessionToken(sessionTokenOptions);
          // the new session token information is later
          // used in 'newTokenNotification' to attach it to device records
          grant.session_token_id = newSessionToken.id;
          grant.session_token = newSessionToken.data;
        }

        // If a refresh token has been provisioned as part of the flow,
        // link it to the device record and optionally notify the user.
        // For token exchange and token migration, skip the email notification
        // since these are for already-authenticated users.
        //
        // Device association:
        // - Token exchange: We look up the device from the old refresh token
        //   (grant._existingDeviceId) since there's no session token auth.
        // - Token migration: The session token auth already includes deviceId
        //   via the SessionWithDevice stored procedure, so it's available in
        //   request.auth.credentials.deviceId. skipEmail is a fallback for
        //   sessions without an associated device.
        if (grant.refresh_token) {
          // A sign-in flow that already emailed about this session leaves a
          // marker; honour it so the Sync connect doesn't email twice.
          const alreadyEmailed =
            scopeSet.contains(OAUTH_SCOPE_OLD_SYNC) &&
            (await wasNewDeviceEmailSent(
              authServerCacheRedis,
              log,
              grant._sessionTokenId
            ));
          await oauthRouteUtils.newTokenNotification(
            db,
            mailer,
            devices,
            req,
            grant,
            {
              skipEmail: isSilentUpgrade || alreadyEmailed,
              existingDeviceId: grant._existingDeviceId,
              clientId: grant._clientId,
              uid: grantUid,
            }
          );
        }

        if (updateLastAccessTime && sessionToken) {
          sessionToken.lastAccessTime = Date.now();
          await db.touchSessionToken(sessionToken, {}, true);
        }

        // Strip internal properties before returning to client
        delete grant._clientId;
        delete grant._existingDeviceId;
        delete grant._uid;
        delete grant._sessionTokenId;
        delete grant.session_token_id;

        // attempt to record metrics, but swallow the error if one is thrown.
        try {
          // Some grant flows (e.g. authorization_code, token-exchange) have no
          // session token, so fall back to the uid carried on the grant. As a
          // last resort (should not happen — an access token is always minted),
          // recover it by verifying the access token.
          let uid = (sessionToken && sessionToken.uid) || grantUid;
          if (!uid) {
            uid = (await token.verify(grant.access_token)).user;
          }

          await req.emitMetricsEvent('oauth.token.created', {
            grantType: req.payload.grant_type,
            uid,
            clientId: req.payload.client_id,
            service: req.payload.client_id,
          });

          // We emit the `account.signed`
          // event to signal to the flow it has been completed (see flowCompleteSignal).
          // A "fxa_activity - cert_signed" event will be emitted since
          // "account.signed" is mapped to it.  And cert_signed is used in a
          // rollup to generate the "fxa_activity - active" event in Amplitude
          // (ref: https://bugzilla.mozilla.org/show_bug.cgi?id=1632635), where
          // we need the 'service' event property to distinguish between sync
          // and browser.
          if (
            scopeSet.contains(OAUTH_SCOPE_OLD_SYNC) &&
            // Desktop requests a profile scope token before adding the device
            // to the account. To ensure we record accurate device counts, only
            // emit this event if the request is for an oldsync scope, not a
            // profile scope. See #6578 for details on the order of API calls
            // made by both desktop and fenix.
            !scopeSet.contains('profile')
          ) {
            // For desktop, the 'service' parameter for this event gets
            // special-cased to 'sync' so that it matches its pre-oauth
            // `/certificate/sign` event. (Note: `/certificate/sign` is now removed.)
            // ref: https://github.com/mozilla/fxa/pull/6581#issuecomment-702248031
            // Otherwise, for mobile browsers, just use the existing client ID
            // to service name mapping used in the metrics code (see the
            // OAUTH_CLIENT_IDS config value). #5143
            const service = config
              .get('oauth.oldSyncClientIds')
              .includes(req.payload.client_id)
              ? 'sync'
              : req.payload.client_id;
            await req.emitMetricsEvent('account.signed', {
              uid: uid,
              device_id: sessionToken.deviceId,
              service,
            });
          }
        } catch (ex) {}

        return grant;
      },
    },
  ];
};
