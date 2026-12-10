/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { shouldOfferSyncOnPasskeyCreate } from './should-offer-sync-on-passkey-create';

const flags = {
  passkeysEnabled: true,
  passkeyAuthenticationEnabled: true,
  passkeyPasswordlessSyncEnabled: true,
  passkeyCreateSyncOfferEnabled: true,
};
const base = {
  config: { featureFlags: flags },
  hasPassword: true,
  prfEnabled: true,
  prfEval: { first: 'c2FsdA' },
};

describe('shouldOfferSyncOnPasskeyCreate', () => {
  it('offers when all conditions are true', () => {
    expect(shouldOfferSyncOnPasskeyCreate(base)).toBe(true);
  });

  it.each([
    [
      'the offer flag is off',
      {
        config: {
          featureFlags: { ...flags, passkeyCreateSyncOfferEnabled: false },
        },
      },
    ],
    [
      'passwordless sync is off',
      {
        config: {
          featureFlags: { ...flags, passkeyPasswordlessSyncEnabled: false },
        },
      },
    ],
    ['the account has no password', { hasPassword: false }],
    ['registration reports no PRF', { prfEnabled: false }],
    ['the options carried no PRF salt', { prfEval: undefined }],
  ])('does not offer when %s', (_name, override) => {
    expect(shouldOfferSyncOnPasskeyCreate({ ...base, ...override })).toBe(
      false
    );
  });
});
