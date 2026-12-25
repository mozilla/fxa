/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  oauthVerifyRequestSchemaFor,
  oauthVerifyResponseSchema,
} from '@fxa/accounts/dto';
import { config } from '../../../config';
import token = require('../../oauth/token');
import { zodValidator } from '../utils/zod';
import OAUTH_SERVER_DOCS from '../../../docs/swagger/oauth-server-api';

export = ({ log, glean }) => ({
  method: 'POST',
  path: '/verify',
  config: {
    ...OAUTH_SERVER_DOCS.VERIFY_POST,
    cors: { origin: 'ignore' },
    validate: {
      payload: zodValidator(
        oauthVerifyRequestSchemaFor({
          token: config.get('oauthServer.unique.token') * 2,
        })
      ),
    },
    response: {
      schema: zodValidator(oauthVerifyResponseSchema),
    },
    handler: async function verify(req) {
      const info = await token.verify(req.payload.token);
      info.scope = info.scope.getScopeValues();
      log.debug('verify.success', {
        client_id: info.client_id,
        scope: info.scope,
      });
      req.emitMetricsEvent('verify.success', {
        service: info.client_id,
        uid: info.user,
      });
      glean.oauth.tokenChecked(req, {
        uid: info.user,
        oauthClientId: info.client_id,
        scopes: info.scope,
      });
      return info;
    },
  },
});
