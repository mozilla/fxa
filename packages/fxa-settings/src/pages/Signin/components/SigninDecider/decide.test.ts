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
  supportsKeysOptionalLogin: false,
  isSignedIntoFirefox: false,
  isFirefoxMobileClient: false,
  wantsKeysIfPasswordEntered: false,
  requiresKeys: false,
  redirectRpRequiresKeys: false,
  oauthWantsLogin: false,
};

const nativeService = { wantsKeysIfPasswordEntered: true };
const nativeSync = { requiresKeys: true };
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
      'native service, keys optional',
      { ...nativeService, ...cached, supportsKeysOptionalLogin: true },
      'cached',
    ],
    [
      'native service, keys not optional, not signed into Firefox',
      { ...nativeService, ...cached },
      'password',
    ],
    [
      'mobile service signed into Firefox, keys not optional',
      {
        ...nativeService,
        ...cached,
        isFirefoxMobileClient: true,
        isSignedIntoFirefox: true,
      },
      'cached',
    ],
    [
      'mobile service not signed into Firefox',
      { ...nativeService, ...cached, isFirefoxMobileClient: true },
      'password',
    ],
    [
      'desktop service signed into Firefox, keys not optional',
      { ...nativeService, ...cached, isSignedIntoFirefox: true },
      'password',
    ],
    [
      'Sync wants keys, account has a password',
      { ...nativeSync, ...cached },
      'password',
    ],
    [
      'Sync wants keys, linked account has no password',
      { ...nativeSync, ...cached, hasPassword: false, hasLinkedAccount: true },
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
      'requiresKeys forces the password',
      { ...cached, requiresKeys: true },
      'password',
    ],
    [
      'no password with a cached session gives cached even when keys are required',
      { ...cached, requiresKeys: true, hasPassword: false },
      'cached',
    ],
    [
      'a redirect RP that requires keys forces the password',
      { ...cached, redirectRpRequiresKeys: true },
      'password',
    ],
    [
      'keys optional gives cached even with OAuth prompt=login',
      { ...cached, supportsKeysOptionalLogin: true, oauthWantsLogin: true },
      'cached',
    ],
    [
      'keys optional gives cached even when keys are required',
      { ...cached, supportsKeysOptionalLogin: true, requiresKeys: true },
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
