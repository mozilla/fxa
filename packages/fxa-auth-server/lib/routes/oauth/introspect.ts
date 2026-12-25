/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/*jshint camelcase: false*/
import { OauthError } from '@fxa/accounts/errors';
import {
  DEFAULT_OAUTH_HEX_LENGTHS,
  oauthIntrospectRequestSchema,
  oauthIntrospectResponseSchemaFor,
} from '@fxa/accounts/dto';
import { getTokenId } from '../../oauth/token';
import generateSub = require('../../oauth/jwt_sub');
import { zodValidator } from '../utils/zod';
import { config } from '../../../config';
import OAUTH_SERVER_DOCS from '../../../docs/swagger/oauth-server-api';

const responseSchema = oauthIntrospectResponseSchemaFor({
  ...DEFAULT_OAUTH_HEX_LENGTHS,
  clientId: config.get('oauthServer.unique.id') * 2,
});

// The "token introspection" endpoint, per https://tools.ietf.org/html/rfc7662

export = ({ oauthDB, customs }) => ({
  method: 'POST',
  path: '/introspect',
  config: {
    ...OAUTH_SERVER_DOCS.INTROSPECT_POST,
    cors: { origin: 'ignore' },
    validate: {
      payload: zodValidator(oauthIntrospectRequestSchema),
    },
    response: {
      schema: zodValidator(responseSchema),
    },
    handler: async function introspectEndpoint(req) {
      await customs.checkIpOnly(req, 'oauthIntrospect');

      const tokenTypeHint = req.payload.token_type_hint;
      let token;
      let tokenType;
      let tokenId;

      try {
        // getTokenId will fail if an invalid JWT is passed in.
        tokenId = await getTokenId(req.payload.token);
      } catch (err) {
        return {
          active: false,
        };
      }
      if (tokenTypeHint === 'access_token' || !tokenTypeHint) {
        token = await oauthDB.getAccessToken(tokenId);
        if (token) {
          tokenType = 'access_token';
        }
      }
      if (tokenTypeHint === 'refresh_token' || (!tokenTypeHint && !token)) {
        token = await oauthDB.getRefreshToken(tokenId);
        if (token) {
          tokenType = 'refresh_token';
          const client = await oauthDB.getClient(token.clientId);
          // at this time we only support this endpoint for public clients
          // in the future other clients should be able to use it
          // by providing client_secret in the Authentication header
          if (!client || !client.publicClient) {
            throw OauthError.notPublicClient(token.clientId);
          }
        }
      }
      const response: Record<string, any> = {
        active: !!token,
      };

      if (token) {
        if (token.expiresAt) {
          response.active = +token.expiresAt > Date.now();
        }
        if (!response.active) {
          return { active: false };
        }

        Object.assign(response, {
          scope: token.scope.toString(),
          client_id: token.clientId.toString('hex'),
          token_type: tokenType,
          iat: token.createdAt.getTime(),
          sub: await generateSub(token.userId, token.clientId),
          jti: tokenId.toString('hex'),
        });

        if (token.expiresAt) {
          response.exp = token.expiresAt.getTime();
        }

        if (token.lastUsedAt) {
          response['fxa-lastUsedAt'] = token.lastUsedAt.getTime();
        }

        // RFC 9470 §6.2: report the session's authentication level and event on
        // access tokens. These are persisted only on access tokens, so a refresh
        // token never surfaces them — that is what keeps elevation from surviving
        // a token refresh. `auth_time` is seconds since epoch (as sourced from the
        // grant's authAt), matching the token response's `auth_at`. This is
        // intentionally a different unit from `iat`/`exp` above, which this
        // endpoint has long emitted in milliseconds (`.getTime()`); changing
        // those would break RPs that parse them as ms, so they are left as-is.
        if (tokenType === 'access_token') {
          if (token.aal) {
            response.acr = 'AAL' + token.aal;
          }
          if (token.authAt) {
            response.auth_time = token.authAt;
          }
          if (token.amr) {
            response.amr = token.amr;
          }
        }
      }

      return response;
    },
  },
});
