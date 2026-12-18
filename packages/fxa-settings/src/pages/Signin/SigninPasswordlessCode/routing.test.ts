/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  PasswordlessConfirmedFacts,
  PasswordlessConfirmedRoute,
  routePasswordlessConfirmed,
} from './routing';
import {
  routeSignupCategory,
  SignupCategory,
  SignupCategoryFacts,
} from '../../../lib/auth-machine/signup';

const noSignupCategory: SignupCategoryFacts = {
  isSyncDesktopV3: false,
  isOAuth: false,
  wantsTwoStepAuthentication: false,
  isWeb: false,
  hasRedirectTo: false,
  isRedirectToValid: false,
};

const base: PasswordlessConfirmedFacts = {
  isSignup: false,
  isSync: false,
  isFirefoxNonSync: false,
  mergePromptPassed: false,
  requiresPassword: false,
  isTotpAccount: false,
  ...noSignupCategory,
};

const signupFacts: Record<string, Partial<SignupCategoryFacts>> = {
  'Sync desktop v3': { isSyncDesktopV3: true },
  'OAuth with 2FA': { isOAuth: true, wantsTwoStepAuthentication: true },
  'OAuth (Firefox non-Sync or relier)': { isOAuth: true },
  'web with valid redirectTo': {
    isWeb: true,
    hasRedirectTo: true,
    isRedirectToValid: true,
  },
  'web with invalid redirectTo': { isWeb: true, hasRedirectTo: true },
  'web with no redirectTo': { isWeb: true },
  'no known integration': {},
};

describe('routePasswordlessConfirmed', () => {
  it.each<
    [string, Partial<PasswordlessConfirmedFacts>, PasswordlessConfirmedRoute]
  >([
    ['sign-in on Sync asks for merge', { isSync: true }, 'merge-prompt'],
    [
      'sign-in on Firefox non-Sync asks for merge',
      { isFirefoxNonSync: true },
      'merge-prompt',
    ],
    [
      'signup on Sync skips the merge prompt',
      { isSignup: true, isSync: true, isSyncDesktopV3: true },
      'signup-sync-v3',
    ],
    [
      'password required with a TOTP account',
      { requiresPassword: true, isTotpAccount: true },
      'totp-code',
    ],
    [
      'password required without TOTP',
      { requiresPassword: true },
      'set-password',
    ],
    [
      'password required after the merge prompt',
      { isSync: true, mergePromptPassed: true, requiresPassword: true },
      'set-password',
    ],
    [
      'password required wins over signup',
      { isSignup: true, requiresPassword: true, isSyncDesktopV3: true },
      'set-password',
    ],
    [
      'signup on Sync desktop v3',
      { isSignup: true, ...signupFacts['Sync desktop v3'] },
      'signup-sync-v3',
    ],
    [
      'signup on OAuth with 2FA',
      { isSignup: true, ...signupFacts['OAuth with 2FA'] },
      'signup-inline-totp',
    ],
    [
      'signup on OAuth Firefox non-Sync',
      { isSignup: true, isFirefoxNonSync: true, isOAuth: true },
      'signup-oauth-resolve',
    ],
    [
      'signup on OAuth relier',
      { isSignup: true, ...signupFacts['OAuth (Firefox non-Sync or relier)'] },
      'signup-oauth-resolve',
    ],
    [
      'signup on web with valid redirectTo',
      { isSignup: true, ...signupFacts['web with valid redirectTo'] },
      'signup-web-redirect',
    ],
    [
      'signup on web with invalid redirectTo',
      { isSignup: true, ...signupFacts['web with invalid redirectTo'] },
      'signup-web-redirect-invalid',
    ],
    [
      'signup on web with no redirectTo',
      { isSignup: true, ...signupFacts['web with no redirectTo'] },
      'signup-web-settings',
    ],
    ['signup with no known integration', { isSignup: true }, 'signup-none'],
    ['plain sign-in', {}, 'signin'],
    [
      'sign-in on Sync after the merge prompt',
      { isSync: true, mergePromptPassed: true },
      'signin',
    ],
  ])('%s', (_name, facts, expected) => {
    expect(routePasswordlessConfirmed({ ...base, ...facts })).toBe(expected);
  });
});

describe('signup parity with routeSignupCategory', () => {
  it.each<[string, SignupCategory, PasswordlessConfirmedRoute]>([
    ['Sync desktop v3', 'sync-desktop-v3', 'signup-sync-v3'],
    ['OAuth with 2FA', 'oauth-totp-setup', 'signup-inline-totp'],
    [
      'OAuth (Firefox non-Sync or relier)',
      'oauth-resolve',
      'signup-oauth-resolve',
    ],
    ['web with valid redirectTo', 'web-redirect', 'signup-web-redirect'],
    [
      'web with invalid redirectTo',
      'web-redirect-invalid',
      'signup-web-redirect-invalid',
    ],
    ['web with no redirectTo', 'web-settings', 'signup-web-settings'],
    ['no known integration', 'none', 'signup-none'],
  ])('%s: %s maps to %s', (name, category, route) => {
    const facts = { ...noSignupCategory, ...signupFacts[name] };
    expect(routeSignupCategory(facts)).toBe(category);
    expect(
      routePasswordlessConfirmed({ ...base, ...facts, isSignup: true })
    ).toBe(route);
  });
});
