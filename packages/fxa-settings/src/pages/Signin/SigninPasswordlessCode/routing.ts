/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  routeSignupCategory,
  SignupCategory,
  SignupCategoryFacts,
} from '../../../lib/auth-machine/signup';

export type PasswordlessConfirmedRoute =
  | 'merge-prompt'
  | 'totp-code'
  | 'set-password'
  | 'signup-sync-v3'
  | 'signup-inline-totp'
  | 'signup-oauth-resolve'
  | 'signup-web-redirect'
  | 'signup-web-redirect-invalid'
  | 'signup-web-settings'
  | 'signup-none'
  | 'signin';

export interface PasswordlessConfirmedFacts extends SignupCategoryFacts {
  isSignup: boolean;
  isSync: boolean;
  isFirefoxNonSync: boolean;
  /** The merge prompt ran and the user can link the account. */
  mergePromptPassed: boolean;
  requiresPassword: boolean;
  isTotpAccount: boolean;
}

const SIGNUP_ROUTE: Record<SignupCategory, PasswordlessConfirmedRoute> = {
  'sync-desktop-v3': 'signup-sync-v3',
  'oauth-totp-setup': 'signup-inline-totp',
  'oauth-resolve': 'signup-oauth-resolve',
  'web-redirect': 'signup-web-redirect',
  'web-redirect-invalid': 'signup-web-redirect-invalid',
  'web-settings': 'signup-web-settings',
  none: 'signup-none',
};

/** Picks the step after a passwordless code is confirmed. First match wins. */
export function routePasswordlessConfirmed(
  f: PasswordlessConfirmedFacts
): PasswordlessConfirmedRoute {
  // Signup already showed the merge warning on the email-first page.
  if ((f.isSync || f.isFirefoxNonSync) && !f.isSignup && !f.mergePromptPassed) {
    return 'merge-prompt';
  }
  if (f.requiresPassword) {
    return f.isTotpAccount ? 'totp-code' : 'set-password';
  }
  if (f.isSignup) {
    return SIGNUP_ROUTE[routeSignupCategory(f)];
  }
  return 'signin';
}
