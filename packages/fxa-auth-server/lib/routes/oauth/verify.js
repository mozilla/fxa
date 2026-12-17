/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const {
  oauthVerifyRequestSchemaFor,
  oauthVerifyResponseSchema,
} = require('@fxa/accounts/dto');
const { config } = require('../../../config');
const token = require('../../oauth/token');
const { zodValidator } = require('../utils/zod');
const OAUTH_SERVER_DOCS =
  require('../../../docs/swagger/oauth-server-api').default;

module.exports = ({ log, glean }) => ({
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
