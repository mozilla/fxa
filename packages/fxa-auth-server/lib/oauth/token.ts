/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { scopeSetHelpers as ScopeSet } from '@fxa/accounts/oauth';

import { OauthError } from '@fxa/accounts/errors';
import { config } from '../../config';
import db = require('./db');
import encrypt = require('@fxa/shared/crypto');
import JWTAccessToken = require('./jwt_access_token');
import validators = require('./validators');
import { SHORT_ACCESS_TOKEN_TTL_IN_MS } from '@fxa/accounts/oauth';

/**
 * Get the tokenId stored in the DB for `accessToken`
 *
 * @throws `invalidToken` error if a JWT access token
 *   is passed and invalid.
 */
export const getTokenId = async function getTokenId(accessToken) {
  let unhashedAccessTokenId = accessToken;

  if (!validators.jwt.validate(accessToken).error) {
    unhashedAccessTokenId = await JWTAccessToken.tokenId(accessToken);
  }
  return encrypt.hash(unhashedAccessTokenId);
};

/**
 * Verify an accessToken.
 */
export const verify = async function verify(
  accessToken
): Promise<Record<string, any>> {
  // JWT tokens with lifespan < SHORT_ACCESS_TOKEN_TTL_IN_MS are not
  // stored in the db
  if (!validators.jwt.validate(accessToken).error) {
    const t = await JWTAccessToken.verify(accessToken);
    const lifespan = (t.exp - t.iat) * 1000;
    if (lifespan <= SHORT_ACCESS_TOKEN_TTL_IN_MS) {
      const info = {
        user: t.sub,
        client_id: t.client_id,
        scope: ScopeSet.fromString(t.scope),
        generation: t['fxa-generation'],
        profile_changed_at: t['fxa-profileChangedAt'],
      };
      return info;
    }
  }
  // These JWT access tokens are still database backed, continue
  // to use the database as the canonical source of info
  // until we fully migrate to JWTs.
  const token = await db.getAccessToken(await getTokenId(accessToken));
  if (!token) {
    throw OauthError.invalidToken();
  }

  // We dug ourselves a bit of a hole with token expiry,
  // and this logic is here to help us climb back out.
  // There's a huge backlog of expired tokens in the wild,
  // and if we start rejecting them all at once, then the
  // thundering herd of token updates will crush our db.
  // Instead we "grandfather" these old tokens in and
  // pretend they're still valid, while chipping away at
  // the backlog by either slowly reducing this epoch, or
  // by slowly purging older tokens from the db.
  const now = Date.now();
  // A future epoch would grandfather every already-expired token, silently
  // disabling expiry enforcement. Treat that misconfig as no grandfathering.
  const configuredEpoch = +config.get(
    'oauthServer.expiration.accessTokenExpiryEpoch'
  );
  const expiryEpoch = configuredEpoch > now ? 0 : configuredEpoch;
  const expired = +token.expiresAt < now && +token.expiresAt >= expiryEpoch;

  if (expired) {
    throw OauthError.expiredToken(token.expiresAt);
  }

  const tokenInfo: Record<string, any> = {
    user: token.userId.toString('hex'),
    client_id: token.clientId.toString('hex'),
    scope: token.scope,
  };

  if (token.profileChangedAt) {
    tokenInfo.profile_changed_at = token.profileChangedAt;
  }

  return tokenInfo;
};
