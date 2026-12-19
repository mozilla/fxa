/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  buildAalUpgradeNavigation,
  routeSettingsAccess,
  SettingsAccessDecision,
  SettingsAccessFacts,
} from './session';

const THROWS = 'throws' as const;

type Row = [
  string,
  Omit<SettingsAccessFacts, 'readEmailVerified'>,
  boolean | undefined | typeof THROWS,
  SettingsAccessDecision,
  number,
];

const facts = (
  overrides: Partial<Omit<SettingsAccessFacts, 'readEmailVerified'>>
) => ({
  loading: false,
  error: 'none' as const,
  signingOut: false,
  sessionVerified: true,
  sessionVerificationMeetsAAL: true,
  ...overrides,
});

const rows: Row[] = [
  ['1 loading', facts({ loading: true }), true, { kind: 'pending' }, 0],
  [
    '2 session status in flight',
    facts({ sessionVerified: undefined }),
    true,
    { kind: 'pending' },
    0,
  ],
  [
    '3 invalid token',
    facts({ error: 'invalid-token' }),
    true,
    { kind: 'redirect', to: '/signin', reason: 'invalid-token' },
    0,
  ],
  [
    '4 invalid token while signing out',
    facts({ error: 'invalid-token', signingOut: true }),
    true,
    { kind: 'signing-out' },
    0,
  ],
  ['5 other error', facts({ error: 'other' }), true, { kind: 'error' }, 0],
  [
    '6 account read throws',
    facts({}),
    THROWS,
    { kind: 'redirect', to: '/', reason: 'account-unavailable' },
    1,
  ],
  [
    '7 email unverified',
    facts({}),
    false,
    { kind: 'redirect', to: '/', reason: 'unverified' },
    1,
  ],
  [
    '8 session unverified',
    facts({ sessionVerified: false }),
    undefined,
    { kind: 'redirect', to: '/', reason: 'unverified' },
    1,
  ],
  [
    '9 AAL not met',
    facts({ sessionVerificationMeetsAAL: false }),
    true,
    { kind: 'redirect', to: '/signin_totp_code', reason: 'aal-upgrade' },
    1,
  ],
  ['10 AAL met', facts({}), true, { kind: 'allow' }, 1],
  // Row 11: an undefined AAL (the server omitted the field) allows access.
  [
    '11 AAL undefined',
    facts({ sessionVerificationMeetsAAL: undefined }),
    undefined,
    { kind: 'allow' },
    1,
  ],
];

describe('routeSettingsAccess', () => {
  it.each(rows)('row %s', (_row, input, emailVerified, expected, readCount) => {
    const readEmailVerified = jest.fn(() => {
      if (emailVerified === THROWS) {
        throw new Error('Account data not loaded from localStorage');
      }
      return emailVerified;
    });

    expect(routeSettingsAccess({ ...input, readEmailVerified })).toEqual(
      expected
    );
    expect(readEmailVerified).toHaveBeenCalledTimes(readCount);
  });
});

describe('buildAalUpgradeNavigation', () => {
  it('sends the stored account to the TOTP step-up as an AAL upgrade', () => {
    const stored = {
      email: 'user@example.com',
      sessionToken: 'session-token',
      uid: 'abc123',
      verified: true,
      lastLogin: 1_700_000_000_000,
    };

    expect(buildAalUpgradeNavigation(stored)).toEqual({
      to: '/signin_totp_code',
      options: {
        state: {
          email: 'user@example.com',
          sessionToken: 'session-token',
          uid: 'abc123',
          verified: true,
          isSessionAALUpgrade: true,
        },
      },
    });
  });
});
