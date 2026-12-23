/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { ConfigService } from '@nestjs/config';
import { STUB_NO_RELAY_UID, StubRelayProvider } from './relay.provider';

const MOCK_UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';

const build = (env: string) =>
  new StubRelayProvider({ get: () => env } as unknown as ConfigService);

describe('StubRelayProvider', () => {
  it.each(['production', 'stage', 'test'])(
    'refuses to return fixture data in %s',
    async (env) => {
      await expect(build(env).getRelayAccount(MOCK_UID)).rejects.toThrow(
        'development only'
      );
    }
  );

  it('returns fixture details in development', async () => {
    await expect(
      build('development').getRelayAccount(MOCK_UID)
    ).resolves.toMatchObject({ state: 'active', tier: 'phone' });
  });

  it('returns no account for the no-Relay uid in development', async () => {
    await expect(
      build('development').getRelayAccount(STUB_NO_RELAY_UID)
    ).resolves.toBeNull();
  });
});
