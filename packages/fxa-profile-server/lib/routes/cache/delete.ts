/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Request } from '@hapi/hapi';
export = {
  auth: {
    strategy: 'secretBearerToken',
  },
  handler: async function cacheDelete(req: Request) {
    return await req.server.methods.profileCache.drop(req.params.uid);
  },
};
