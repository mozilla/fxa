/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const { AppError } = require('@fxa/accounts/errors');
const {
  oauthClientParamsSchema,
  oauthClientResponseSchema,
} = require('@fxa/accounts/dto');
const { zodValidator } = require('../../utils/zod');
const OAUTH_SERVER_DOCS =
  require('../../../../docs/swagger/oauth-server-api').default;

module.exports = ({ log, oauthDB }) => ({
  method: 'GET',
  path: '/client/{client_id}',
  config: {
    ...OAUTH_SERVER_DOCS.CLIENT_CLIENTID_GET,
    cors: { origin: 'ignore' },
    validate: {
      params: zodValidator(oauthClientParamsSchema),
    },
    response: {
      schema: zodValidator(oauthClientResponseSchema),
    },
    handler: async function requestInfoEndpoint(req) {
      const params = req.params;

      return oauthDB
        .getClient(Buffer.from(params.client_id, 'hex'))
        .then(function (client) {
          if (!client) {
            log.debug('notFound', { id: params.client_id });
            throw AppError.unknownClientId(params.client_id);
          } else {
            return {
              id: client.id.toString('hex'),
              name: client.name,
              trusted: client.trusted,
              image_uri: client.imageUri,
              redirect_uri: client.redirectUri,
            };
          }
        });
    },
  },
});
