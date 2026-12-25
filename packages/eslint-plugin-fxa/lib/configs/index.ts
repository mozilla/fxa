/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import client from './client.ts';
import defaultConfig from './default.ts';
import react from './react.ts';
import recommended from './recommended.ts';
import server from './server.ts';

export default {
  client,
  default: defaultConfig,
  react,
  recommended,
  server,
};
