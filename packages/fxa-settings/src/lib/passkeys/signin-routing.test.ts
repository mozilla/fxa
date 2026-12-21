/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  passkeyPasswordRoute,
  routePasskeyAssertion,
  type PasskeyAssertionFacts,
} from './signin-routing';

const facts = (
  overrides: Partial<PasskeyAssertionFacts>
): PasskeyAssertionFacts => ({
  keysRequired: true,
  wrapMaterialRequested: true,
  verified: true,
  hasPassword: true,
  surface: 'signin',
  ...overrides,
});

const fallback = {
  kind: 'password-fallback',
  to: '/signin_passkey_fallback',
  state: { passkeySurface: 'signin', passkeyFallbackCause: undefined },
};
const setPassword = {
  kind: 'set-password',
  to: '/post_verify/set_password',
  state: { passkeySurface: 'signin', passwordCreationReason: 'passkey' },
};

describe('routePasskeyAssertion', () => {
  it.each([
    // P4: no keys needed, whatever the other facts are.
    ['P4 keys not required', { keysRequired: false }, { kind: 'sign-in' }],
    [
      'P4 keys not required, passwordless, unverified',
      {
        keysRequired: false,
        wrapMaterialRequested: false,
        verified: false,
        hasPassword: false,
      },
      { kind: 'sign-in' },
    ],
    // P5: wrap requested on a verified session of an account with a password.
    ['P5 wrap requested, verified, has password', {}, { kind: 'try-wrap' }],
    // P6: otherwise, the password page.
    [
      'P6 wrap not requested, has password',
      { wrapMaterialRequested: false },
      fallback,
    ],
    [
      'P6 wrap requested, unverified, has password',
      { verified: false },
      fallback,
    ],
    ['P6 wrap requested, passwordless', { hasPassword: false }, setPassword],
    [
      'P6 wrap not requested, passwordless',
      { wrapMaterialRequested: false, hasPassword: false },
      setPassword,
    ],
  ] as const)('%s', (_name, overrides, expected) => {
    expect(routePasskeyAssertion(facts(overrides))).toStrictEqual(expected);
  });

  it('puts the metrics surface in the state', () => {
    expect(
      routePasskeyAssertion(
        facts({ wrapMaterialRequested: false, surface: 'emailfirst' })
      )
    ).toStrictEqual({
      ...fallback,
      state: { passkeySurface: 'emailfirst', passkeyFallbackCause: undefined },
    });
  });
});

describe('passkeyPasswordRoute', () => {
  it('carries the wrap fallback cause for an account with a password', () => {
    expect(passkeyPasswordRoute(facts({}), 'unwrap_failed')).toStrictEqual({
      ...fallback,
      state: {
        passkeySurface: 'signin',
        passkeyFallbackCause: 'unwrap_failed',
      },
    });
  });

  it('drops the cause for a passwordless account', () => {
    expect(
      passkeyPasswordRoute(facts({ hasPassword: false }), 'no_wrap')
    ).toStrictEqual(setPassword);
  });
});
