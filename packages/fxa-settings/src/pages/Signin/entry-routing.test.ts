/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/*
 * Known divergences from Index, kept on purpose. The rows below pin the
 * Signin side; the Index side is documented here, not asserted:
 * - New-account passwordless checks isFirefoxNonSync(); Index checks !isSync().
 * - The signup path takes the /oauth prefix from the URL; Index uses the integration type.
 * - The new-account passwordless path is never OAuth-prefixed.
 * - The code page sends the first code; Index sends it before it navigates.
 * - The code page gets clientId, which PasswordlessLocationState does not declare.
 * - SigninDecider checks hasCachedSession for an existing passwordless account;
 *   Index checks the stored sessionToken.
 */

import {
  AccountStatusFetchFacts,
  AccountStatusRoute,
  AccountStatusRouteFacts,
  SigninGuard,
  SigninGuardFacts,
  needsAccountStatusFetch,
  routeAccountStatus,
  signinGuard,
} from './entry-routing';

const email = 'user@example.com';

describe('needsAccountStatusFetch (S4)', () => {
  const cases: [string, AccountStatusFetchFacts, boolean][] = [
    ['hasLinkedAccount unknown', { hasPassword: true }, true],
    ['hasPassword unknown', { hasLinkedAccount: false }, true],
    [
      'no password, passwordlessSupported unknown',
      { hasLinkedAccount: false, hasPassword: false },
      true,
    ],
    [
      'no password, passwordlessSupported unknown, skipPasswordlessRedirect',
      {
        hasLinkedAccount: false,
        hasPassword: false,
        skipPasswordlessRedirect: true,
      },
      false,
    ],
    [
      'no password, passwordlessSupported known',
      {
        hasLinkedAccount: false,
        hasPassword: false,
        passwordlessSupported: false,
      },
      false,
    ],
    ['everything known', { hasLinkedAccount: false, hasPassword: true }, false],
  ];

  it.each(cases)('%s', (_, facts, expected) => {
    expect(needsAccountStatusFetch(facts)).toBe(expected);
  });
});

describe('routeAccountStatus (S5-S9)', () => {
  const base: AccountStatusRouteFacts = {
    email,
    status: { exists: false, passwordlessSupported: true },
    isValidEmail: true,
    passwordlessFlagEnabled: true,
    isFirefoxNonSync: true,
    pathname: '/signin',
    clientId: 'abc123',
  };
  const passwordlessCode: AccountStatusRoute = {
    to: '/signin_passwordless_code',
    state: { email, isSignup: true, clientId: 'abc123' },
  };
  const signup: AccountStatusRoute = {
    to: '/signup',
    state: { email, emailStatusChecked: true },
  };

  const cases: [
    string,
    Partial<AccountStatusRouteFacts>,
    AccountStatusRoute | null,
  ][] = [
    [
      'S5 new account, not an email',
      { isValidEmail: false },
      { to: '/', state: { prefillEmail: email, emailRequired: true } },
    ],
    ['S6 new account, passwordless', {}, passwordlessCode],
    [
      'S6 path has no OAuth prefix on an /oauth URL',
      { pathname: '/oauth/signin' },
      passwordlessCode,
    ],
    [
      'S6 forcePasswordless=true without the flag',
      { passwordlessFlagEnabled: false, forcePasswordless: true },
      passwordlessCode,
    ],
    [
      'S7 forcePasswordless=false with the flag',
      { forcePasswordless: false },
      signup,
    ],
    ['S7 flag off', { passwordlessFlagEnabled: false }, signup],
    [
      'S7 server does not support passwordless',
      { status: { exists: false, passwordlessSupported: false } },
      signup,
    ],
    [
      'S7 not Firefox non-Sync (e.g. Sync)',
      { isFirefoxNonSync: false },
      signup,
    ],
    [
      'S7 signup prefix follows the /oauth URL',
      { isFirefoxNonSync: false, pathname: '/oauth/signin' },
      { to: '/oauth/signup', state: { email, emailStatusChecked: true } },
    ],
    [
      'S8 existing account stays',
      { status: { exists: true, passwordlessSupported: true } },
      null,
    ],
    [
      'S8 existing account stays even when the email is not valid',
      { status: { exists: true }, isValidEmail: false },
      null,
    ],
  ];

  it.each(cases)('%s', (_, overrides, expected) => {
    expect(routeAccountStatus({ ...base, ...overrides })).toEqual(expected);
  });

  it('S9 routes to index with prefillEmail when the status call threw', () => {
    expect(routeAccountStatus({ email, status: 'error' })).toEqual({
      to: '/',
      state: { prefillEmail: email },
    });
  });
});

describe('signinGuard (S2, S3, S11)', () => {
  const base: SigninGuardFacts = {
    hasEmail: true,
    hasValidationError: false,
    hasLinkedAccount: false,
    hasPassword: true,
    sessionValidationComplete: true,
    isUnsupportedContext: false,
  };

  const cases: [string, Partial<SigninGuardFacts>, SigninGuard][] = [
    ['S2/S3 no email', { hasEmail: false }, 'index'],
    ['S2/S3 query validation error', { hasValidationError: true }, 'index'],
    [
      'S2/S3 validation error wins over an unknown status',
      { hasValidationError: true, hasLinkedAccount: undefined },
      'index',
    ],
    [
      'S2/S3 no email wins over an unsupported context',
      { hasEmail: false, isUnsupportedContext: true },
      'index',
    ],
    ['hasLinkedAccount unknown', { hasLinkedAccount: undefined }, 'loading'],
    ['hasPassword unknown', { hasPassword: undefined }, 'loading'],
    [
      'session validation pending',
      { sessionValidationComplete: false },
      'loading',
    ],
    [
      'S11 waits for the status before update-firefox',
      { hasPassword: undefined, isUnsupportedContext: true },
      'loading',
    ],
    [
      'S11 unsupported context',
      { isUnsupportedContext: true },
      'update-firefox',
    ],
    ['everything known', {}, 'render'],
  ];

  it.each(cases)('%s', (_, overrides, expected) => {
    expect(signinGuard({ ...base, ...overrides })).toBe(expected);
  });
});
