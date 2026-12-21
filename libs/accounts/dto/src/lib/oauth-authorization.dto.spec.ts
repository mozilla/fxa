/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { oauthAuthorizationRequestSchema } from './oauth-authorization.dto';

const CLIENT_ID = '5882386c6d801776';

describe('oauthAuthorizationRequestSchema', () => {
  it('rejects a request without scope, even with service', () => {
    const result = oauthAuthorizationRequestSchema.safeParse({
      client_id: CLIENT_ID,
      state: 'state',
      service: 'vpn',
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues.map((issue) => issue.path)).toEqual([
      ['scope'],
    ]);
  });

  it('accepts a request with scope', () => {
    const result = oauthAuthorizationRequestSchema.safeParse({
      client_id: CLIENT_ID,
      state: 'state',
      scope: 'profile',
    });

    expect(result.success).toBe(true);
  });
});
