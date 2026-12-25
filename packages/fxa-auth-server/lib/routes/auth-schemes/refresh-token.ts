/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AppError } from '@fxa/accounts/errors';
import joi = require('joi');
import validators = require('../validators');
const { BEARER_AUTH_REGEX } = validators;
import { OAUTH_SCOPE_OLD_SYNC } from '@fxa/accounts/oauth';
import encrypt = require('@fxa/shared/crypto');
import oauthDB = require('../../oauth/db');
import client = require('../../oauth/client');
import { scopeSetHelpers as ScopeSet } from '@fxa/accounts/oauth';

const OLD_SYNC_SCOPE = ScopeSet.fromArray([OAUTH_SCOPE_OLD_SYNC]);

export = function schemeRefreshTokenScheme(config, db) {
  // A refresh token may manage devices if it carries the Sync (oldsync) scope
  // or its client_id is allowlisted. The allowlist covers Firefox sign-ins
  // without Sync, which have no oldsync scope to match on.
  const deviceManagementClientIds = new Set(
    (config?.oauth?.deviceManagementClientIds || []).map((id) =>
      id.toLowerCase()
    )
  );

  return function schemeRefreshToken(server, options) {
    return {
      async authenticate(request, h) {
        if (config.oauth.deviceAccessEnabled === false) {
          throw AppError.featureNotEnabled();
        }

        const bearerMatch = BEARER_AUTH_REGEX.exec(
          request.headers.authorization
        );
        const bearerMatchErr =
          AppError.invalidRequestParameter('authorization');
        const bearerToken = bearerMatch && bearerMatch[1];
        if (bearerToken) {
          joi.attempt(bearerMatch[1], validators.refreshToken, bearerMatchErr);
        } else {
          throw bearerMatchErr;
        }

        const tokenId = encrypt.hash(bearerToken);
        const refreshToken = await oauthDB.getRefreshToken(tokenId);
        if (!refreshToken) {
          return h.unauthenticated(AppError.invalidToken());
        }
        const clientIdHex = refreshToken.clientId.toString('hex').toLowerCase();
        const hasOldSyncScope = refreshToken.scope.intersects(OLD_SYNC_SCOPE);
        if (!deviceManagementClientIds.has(clientIdHex) && !hasOldSyncScope) {
          return h.unauthenticated(AppError.invalidToken());
        }

        const { ua = {} } = request.app;

        const credentials: Record<string, any> = {
          uid: refreshToken.userId.toString('hex'),
          emailVerified: true,
          tokenVerified: true,
          refreshTokenId: tokenId.toString('hex'),
          uaBrowser: ua.browser,
          uaBrowserVersion: ua.browserVersion,
          uaOS: ua.os,
          uaOSVersion: ua.osVersion,
          uaDeviceType: ua.deviceType,
          uaFormFactor: ua.formFactor,
        };

        credentials.client = await client.getClientById(refreshToken.clientId);
        if (!credentials.client || !credentials.client.publicClient) {
          return h.unauthenticated(AppError.notPublicClient());
        }
        const device = await db.deviceFromRefreshTokenId(
          credentials.uid,
          credentials.refreshTokenId
        );

        if (device) {
          credentials.deviceId = device.id;
          credentials.deviceName = device.name;
          credentials.deviceType = device.type;
          credentials.deviceCreatedAt = device.createdAt;
          credentials.deviceCallbackURL = device.callbackURL;
          credentials.deviceCallbackPublicKey = device.callbackPublicKey;
          credentials.deviceCallbackAuthKey = device.callbackAuthKey;
          credentials.deviceCallbackIsExpired = device.callbackIsExpired;
          credentials.deviceAvailableCommands = device.availableCommands;
        }

        return h.authenticated({
          credentials: credentials,
        });
      },
    };
  };
};
