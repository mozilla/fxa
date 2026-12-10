/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const crypto = require('crypto');

const { OauthError } = require('@fxa/accounts/errors');
const { AppError: AuthError } = require('@fxa/accounts/errors');
const encrypt = require('@fxa/shared/crypto');
const validators = require('../../oauth/validators');
const { getTokenId } = require('../../oauth/token');
const { authenticateClient } = require('../../oauth/client');
const OAUTH_DOCS = require('../../../docs/swagger/oauth-api').default;
const {
  oauthDestroyBasicAuthRequestSchemaFor,
  oauthDestroyHeadersSchema,
  oauthDestroyRequestSchemaFor,
  oauthServerDestroyRequestSchemaFor,
  oauthServerDestroyResponseSchema,
} = require('@fxa/accounts/dto');
const { zodClientAuthPayloadValidator, zodValidator } = require('../utils/zod');
const { config } = require('../../../config');
const OAUTH_SERVER_DOCS =
  require('../../../docs/swagger/oauth-server-api').default;

// Hex lengths from config, as the Joi validators had them.
const oauthHexLengths = {
  clientId: config.get('oauthServer.unique.id') * 2,
  clientSecret: config.get('oauthServer.unique.clientSecret') * 2,
  token: config.get('oauthServer.unique.token') * 2,
};
const destroyPayloadValidator = zodClientAuthPayloadValidator(
  oauthDestroyRequestSchemaFor(oauthHexLengths),
  oauthDestroyBasicAuthRequestSchemaFor(oauthHexLengths)
);
const serverDestroyPayloadValidator = zodClientAuthPayloadValidator(
  oauthServerDestroyRequestSchemaFor(oauthHexLengths, { basicAuth: false }),
  oauthServerDestroyRequestSchemaFor(oauthHexLengths, { basicAuth: true })
);

/*jshint camelcase: false*/
module.exports = ({ log, oauthDB }) => {
  async function destroyHandler(req) {
    let tokenId;
    let getToken;
    let removeToken;

    // If client credentials were provided, validate them.
    // For legacy reasons it is possible to call this endpoint without credentials.
    let client = null;
    if (req.headers.authorization || req.payload.client_id) {
      client = await authenticateClient(req.headers, req.payload);
    }

    if (req.payload.access_token) {
      getToken = 'getAccessToken';
      removeToken = 'removeAccessToken';
      tokenId = await getTokenId(req.payload.access_token);
    } else {
      getToken = 'getRefreshToken';
      removeToken = 'removeRefreshToken';
      if (req.payload.refresh_token_id) {
        tokenId = req.payload.refresh_token_id;
      } else {
        tokenId = encrypt.hash(req.payload.refresh_token);
      }
    }

    const token = await oauthDB[getToken](tokenId);
    if (!token) {
      throw OauthError.invalidToken();
    }
    if (client && !crypto.timingSafeEqual(token.clientId, client.id)) {
      throw OauthError.invalidToken();
      // eslint-disable-next-line no-prototype-builtins
    } else if (!client && req.payload.hasOwnProperty('client_secret')) {
      // Log a warning if legacy client_secret is provided, so we can
      // measure whether it's safe to remove this behaviour.
      log.warn('destroy.unexpectedClientSecret', {
        client_id: token.clientId.toString('hex'),
      });
    }
    // Deliberately no deauthorization pass, unlike the Connected Services and
    // device disconnect paths: Firefox Desktop destroys its sync refresh token
    // here right after sign-in, so it would deauthorize a fresh grant.
    await oauthDB[removeToken](token);
    return {};
  }

  return [
    {
      method: 'POST',
      path: '/destroy',
      config: {
        ...OAUTH_SERVER_DOCS.DESTROY_POST,
        cors: { origin: 'ignore' },
        validate: {
          headers: zodValidator(oauthDestroyHeadersSchema),
          payload: serverDestroyPayloadValidator,
        },
        response: {
          schema: zodValidator(oauthServerDestroyResponseSchema),
        },
        handler: destroyHandler,
      },
    },
    {
      method: 'POST',
      path: '/oauth/destroy',
      config: {
        ...OAUTH_DOCS.OAUTH_DESTROY_POST,
        validate: {
          headers: zodValidator(oauthDestroyHeadersSchema),
          payload: destroyPayloadValidator,
        },
        response: {},
      },
      handler: async function (req) {
        // This endpoint implements the API for token revocation from RFC7009,
        // which says that if we can't find the token using the provided token_type_hint
        // then we MUST search other possible types of token as well. So really
        // token_type_hint just tells us what *order* to try different token types in.
        let tokenTypes = ['access_token', 'refresh_token'];
        if (req.payload.token_type_hint === 'refresh_token') {
          tokenTypes = ['refresh_token', 'access_token'];
        }
        const methodArgValidators = {
          access_token: validators.accessToken,
          refresh_token: validators.refreshToken,
        };

        const token = req.payload.token;
        delete req.payload.token;
        for (const tokenType of tokenTypes) {
          // Only try this method, if the token is syntactically valid for that token type.
          if (!methodArgValidators[tokenType].validate(token).error) {
            try {
              req.payload[tokenType] = token;
              return await destroyHandler(req);
            } catch (err) {
              // If that was an invalid token, try the next token type.
              // All other errors are fatal.
              // TODO: on the error refactor pass, change this
              if (err.errno === 101) {
                throw AuthError.unknownClientId();
              } else if (err.errno !== 108) {
                throw err;
              }
              delete req.payload[tokenType];
            }
          }
        }

        // If we coudn't find the token, the RFC says to silently succeed anyway.
        return {};
      },
    },
  ];
};
