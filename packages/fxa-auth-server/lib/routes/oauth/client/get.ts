/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AppError } from '@fxa/accounts/errors';
import {
  oauthClientParamsSchema,
  oauthClientResponseSchema,
} from '@fxa/accounts/dto';
import { zodValidator } from '../../utils/zod';
import OAUTH_SERVER_DOCS from '../../../../docs/swagger/oauth-server-api';

export = ({ log, oauthDB }) => ({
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
