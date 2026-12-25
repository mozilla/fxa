/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Request } from '@hapi/hapi';
export = {
  auth: {
    strategy: 'oauth',
    scope: ['profile:uid'],
  },
  handler: async function email(req: Request) {
    return {
      uid: req.auth.credentials.user,
    };
  },
};
