/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import asyncCryptoRandom from './async-crypto-random.ts';
import authClientDtoTypes from './auth-client-dto-types.ts';
import authServerZodRoutes from './auth-server-zod-routes.ts';
import noExclusiveTests from './no-exclusive-tests.ts';
import noNewBuffer from './no-new-buffer.ts';
import noRawServerFetch from './no-raw-server-fetch.ts';
import noTestSlow from './no-test-slow.ts';

export default {
  'async-crypto-random': asyncCryptoRandom,
  'auth-client-dto-types': authClientDtoTypes,
  'auth-server-zod-routes': authServerZodRoutes,
  'no-exclusive-tests': noExclusiveTests,
  'no-new-buffer': noNewBuffer,
  'no-raw-server-fetch': noRawServerFetch,
  'no-test-slow': noTestSlow,
};
