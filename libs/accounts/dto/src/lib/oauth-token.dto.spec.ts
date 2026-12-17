/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { oauthTokenRequestSchema } from './oauth-token.dto';

const CLIENT_ID = '5882386c6d801776';

describe('oauthTokenRequestSchema', () => {
  it('defaults a payload with no grant_type and no code to fxa-credentials', () => {
    const value = oauthTokenRequestSchema.parse({ client_id: CLIENT_ID });
    expect(value).toMatchObject({
      grant_type: 'fxa-credentials',
      access_type: 'online',
      exclude_dau: false,
    });
  });

  it('defaults a payload with a code to authorization_code with ppid_seed 0', () => {
    const value = oauthTokenRequestSchema.parse({
      client_id: CLIENT_ID,
      code: 'b'.repeat(64),
      code_verifier: 'v'.repeat(43),
    });
    expect(value).toMatchObject({
      grant_type: 'authorization_code',
      ppid_seed: 0,
    });
  });

  it('converts a form-encoded ttl string to a number', () => {
    const value = oauthTokenRequestSchema.parse({
      client_id: CLIENT_ID,
      ttl: '3600',
    });
    expect(value).toMatchObject({ ttl: 3600 });
  });

  it('gives the handler the scope as a ScopeSet', () => {
    const value = oauthTokenRequestSchema.parse({
      client_id: CLIENT_ID,
      scope: 'openid profile',
    });
    expect('scope' in value && value.scope?.getScopeValues()).toEqual([
      'openid',
      'profile',
    ]);
  });

  it.each([256, 512])('accepts a scope of %i characters', (length) => {
    const result = oauthTokenRequestSchema.safeParse({
      client_id: CLIENT_ID,
      scope: 'a'.repeat(length),
    });
    expect(result.success).toBe(true);
  });

  it('rejects a scope of 513 characters', () => {
    const result = oauthTokenRequestSchema.safeParse({
      client_id: CLIENT_ID,
      scope: 'a'.repeat(513),
    });
    expect(result.success).toBe(false);
  });
});
