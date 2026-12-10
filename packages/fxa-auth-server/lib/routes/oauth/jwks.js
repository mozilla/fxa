/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const { oauthJwksResponseSchema } = require('@fxa/accounts/dto');
const { PUBLIC_KEYS } = require('../../oauth/keys');
const { zodValidator } = require('../utils/zod');
const OAUTH_SERVER_DOCS =
  require('../../../docs/swagger/oauth-server-api').default;

module.exports = () => ({
  method: 'GET',
  path: '/jwks',
  config: {
    ...OAUTH_SERVER_DOCS.JWKS_GET,
    cors: { origin: 'ignore' },
    cache: {
      privacy: 'public',
      expiresIn: 10000,
    },
    response: {
      schema: zodValidator(oauthJwksResponseSchema),
    },
    handler: async function jwks() {
      return { keys: PUBLIC_KEYS };
    },
  },
});
