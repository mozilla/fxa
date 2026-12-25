/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  idTokenVerifyRequestSchema,
  idTokenVerifyResponseSchema,
} from '@fxa/accounts/dto';
import JWTIdToken = require('../../oauth/jwt_id_token');
import { zodValidator } from '../utils/zod';
import MISC_DOCS from '../../../docs/swagger/misc-api';

export = () => ({
  method: 'POST',
  path: '/oauth/id-token-verify',
  config: {
    ...MISC_DOCS.OAUTH_ID_TOKEN_VERIFY_POST,
    cors: { origin: 'ignore' },
    validate: {
      payload: zodValidator(idTokenVerifyRequestSchema),
    },
    response: {
      schema: zodValidator(idTokenVerifyResponseSchema),
    },
  },
  handler: async function (request) {
    const claims = await JWTIdToken.verify(
      request.payload.id_token,
      request.payload.client_id,
      request.payload.expiry_grace_period
    );
    return claims;
  },
});
