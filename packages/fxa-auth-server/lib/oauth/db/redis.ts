/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { config } from '../../../config';
import redis = require('../../redis');
import { ConnectedServicesCache } from '@fxa/accounts/connected-services';
import { AuthLogger } from '../../types';
import { Container } from 'typedi';

// These are used only in type declarations.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import AccessToken = require('./accessToken');

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import RefreshTokenMetadata = require('./refreshTokenMetadata');

function resolveLogger(): any {
  if (Container.has(AuthLogger)) return Container.get(AuthLogger);
}

// We store both access token and refresh token data in redis, separated
// into two namespaces by using the "key prefix" feature of our  redis library.
// Unfortunately, the key prefix is a connection-level setting, meaning that
// we need to use a separate connection for each type of data.
//
// This is a little wrapper class to present the separate access-token and
// refresh-token connections as a single conceptual "oauth redis db", in order
// to keep the calling code a bit simpler.

class OAuthRedis extends ConnectedServicesCache {
  declare protected readonly redisAccessTokens: any;
  declare protected readonly redisRefreshTokens: any;

  constructor() {
    super(
      redis({
        ...config.get('redis.accessTokens'),

        // TOOD: Once validated, rely values present in redis.accessTokens instead.
        enabled: true,
        maxttl: config.get('oauthServer.expiration.accessToken'),
      }),
      redis(config.get('redis.refreshTokens')),
      undefined,
      resolveLogger()
    );
  }

  /**
   *
   * @param {AccessToken} token
   */
  setAccessToken(token) {
    return this.redisAccessTokens.setAccessToken(token);
  }

  /**
   *
   * @param {Buffer | string} id
   * @returns {Promise<boolean>} done
   */
  async removeAccessToken(id) {
    return this.redisAccessTokens.removeAccessToken(id);
  }

  /**
   *
   * @param {Buffer | string} uid
   */
  removeAccessTokensForPublicClients(uid) {
    return this.redisAccessTokens.removeAccessTokensForPublicClients(uid);
  }

  /**
   *
   * @param {Buffer | string} uid
   * @param {Buffer | string} clientId
   */
  removeAccessTokensForUserAndClient(uid, clientId) {
    return this.redisAccessTokens.removeAccessTokensForUserAndClient(
      uid,
      clientId
    );
  }

  /**
   *
   * @param {Buffer | string} uid
   */
  removeAccessTokensForUser(uid) {
    return this.redisAccessTokens.removeAccessTokensForUser(uid);
  }

  /**
   * @param {Buffer | string} uid
   * @param {Buffer | string} tokenId
   * @param {RefreshTokenMetadata} token
   */
  setRefreshToken(uid, tokenId, token) {
    if (!this.redisRefreshTokens) {
      return null;
    }
    return this.redisRefreshTokens.setRefreshToken(uid, tokenId, token);
  }

  /**
   *
   * @param {Buffer | string} uid
   * @param {Buffer | string} token
   * @returns {Promise<boolean>} done
   */
  async removeRefreshToken(uid, token) {
    if (!this.redisRefreshTokens) {
      return null;
    }
    return this.redisRefreshTokens.removeRefreshToken(uid, token);
  }

  /**
   *
   * @param {Buffer | string} uid
   */
  removeRefreshTokensForUser(uid) {
    if (!this.redisRefreshTokens) {
      return null;
    }
    return this.redisRefreshTokens.removeRefreshTokensForUser(uid);
  }
}

export = () => {
  return new OAuthRedis();
};
