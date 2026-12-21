/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  SigninView,
  SigninViewFacts,
  decideSigninView,
  passwordlessSigninPath,
} from './decide';

const base: SigninViewFacts = {
  hasCachedSession: false,
  hasPassword: true,
  hasLinkedAccount: false,
  passwordlessSupported: false,
  skipPasswordlessRedirect: false,
  wantsKeys: false,
  oauthWantsLogin: false,
};

const wantsKeys = { wantsKeys: true };
const cached = { hasCachedSession: true };
const passwordless = {
  hasPassword: false,
  hasLinkedAccount: false,
  passwordlessSupported: true,
};

describe('decideSigninView', () => {
  // Mirrors index.test.tsx.
  const componentCases: [string, Partial<SigninViewFacts>, SigninView][] = [
    [
      'native service that does not want keys, e.g. keys optional or Android signed into Firefox',
      cached,
      'cached',
    ],
    [
      'wants keys (Sync, or a service asking for oldsync), account has a password',
      { ...wantsKeys, ...cached },
      'password',
    ],
    [
      'wants keys, linked account has no password',
      { ...wantsKeys, ...cached, hasPassword: false, hasLinkedAccount: true },
      'cached',
    ],
    [
      'passwordless, no linked account, no session',
      passwordless,
      'redirect-passwordless',
    ],
    [
      'passwordless with a cached session',
      { ...passwordless, ...cached },
      'cached',
    ],
    [
      'passwordless with skipPasswordlessRedirect',
      { ...passwordless, skipPasswordlessRedirect: true },
      'password',
    ],
    // SESSION_EXPIRED cases: the view before submit, then after hasCachedSession flips.
    ['Web with a cached session', cached, 'cached'],
    ['Web after the session expires', {}, 'password'],
    [
      'linked account, no password, with a cached session',
      { ...cached, hasPassword: false, hasLinkedAccount: true },
      'cached',
    ],
    [
      'linked account, no password, after the session expires',
      { hasPassword: false, hasLinkedAccount: true },
      'alternative-auth',
    ],
  ];

  const addedCases: [string, Partial<SigninViewFacts>, SigninView][] = [
    [
      'OAuth prompt=login forces the password for an account with a password',
      { ...cached, oauthWantsLogin: true },
      'password',
    ],
    [
      'no password with a cached session gives cached even when keys are required',
      { ...cached, wantsKeys: true, hasPassword: false },
      'cached',
    ],
  ];

  it.each([...componentCases, ...addedCases])(
    '%s gives %s',
    (_, facts, view) => {
      expect(decideSigninView({ ...base, ...facts })).toBe(view);
    }
  );
});

describe('passwordlessSigninPath', () => {
  it.each([
    ['/signin', '/signin_passwordless_code'],
    ['/oauth/signin', '/oauth/signin_passwordless_code'],
    ['/', '/signin_passwordless_code'],
  ])('%s gives %s', (pathname, path) => {
    expect(passwordlessSigninPath(pathname)).toBe(path);
  });
});
