/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export type SigninView =
  | 'redirect-passwordless'
  | 'cached'
  | 'alternative-auth'
  | 'password';

export interface SigninViewFacts {
  /** False after SigninCached reports SESSION_EXPIRED, even with a sessionToken. */
  hasCachedSession: boolean;
  hasPassword: boolean;
  hasLinkedAccount: boolean;
  passwordlessSupported: boolean;
  /** Breaks the redirect loop back to passwordless (e.g. on TOTP_REQUIRED). */
  skipPasswordlessRedirect: boolean;
  supportsKeysOptionalLogin: boolean;
  isSignedIntoFirefox: boolean;
  isFirefoxMobileClient: boolean;
  isFirefoxNonSync: boolean;
  /** Scoped keys (Sync today) need a password for derivation for Firefox (OAuthNative).
   * Redirect-based RPs (OAuthWeb) are supported here too, but today we don't have
   * redirect RPs that need this. */
  wantsKeys: boolean;
  /** An OAuth RP that sent prompt=login. */
  oauthWantsLogin: boolean;
}

export function decideSigninView(facts: SigninViewFacts): SigninView {
  const {
    hasCachedSession,
    hasPassword,
    hasLinkedAccount,
    passwordlessSupported,
    skipPasswordlessRedirect,
    supportsKeysOptionalLogin,
    isSignedIntoFirefox,
    isFirefoxMobileClient,
    isFirefoxNonSync,
    wantsKeys,
    oauthWantsLogin,
  } = facts;

  // Passwordless + no-linked-account + no-cached-session has no valid path
  // through any of the three signin views. Gating on hasCachedSession also
  // routes SESSION_EXPIRED to OTP instead of a password input they can't fill.
  if (
    passwordlessSupported &&
    !hasPassword &&
    !hasLinkedAccount &&
    !hasCachedSession &&
    !skipPasswordlessRedirect
  ) {
    return 'redirect-passwordless';
  }

  // In Firefox Android 153, Sync is not decoupled, but we need to show cached sign-in
  // for signed-in users (e.g., signed into Sync) that are authorizing VPN.
  const isMobileAuthorizationFlow =
    wantsKeys &&
    isFirefoxNonSync &&
    !supportsKeysOptionalLogin &&
    isSignedIntoFirefox &&
    isFirefoxMobileClient;

  // Relay browser service login launched in Firefox desktop 135, and the "keys optional"
  // capability (Sync decoupling) launched in Fx desktop 147, meaning all Relay service users
  // in those Fx versions require a password. Those versions keep the Sync scope, so
  // wantsKeys is true.
  // This also covers Mobile until Sync is decoupled except for the authorization state below.
  const passwordNeeded = !hasCachedSession || wantsKeys || oauthWantsLogin;

  // Determine whether to show the cached view (no password input). Keys always
  // require a password for derivation, but we can skip it when:
  // - The user is already signed into Firefox (authorization flow) AND the
  //   service doesn't require keys (Sync always requires them), OR
  // - The browser supports "keys optional" (Sync decoupled from other services),
  //   which drops the Sync scope, so wantsKeys is false.
  //
  // Passwordless users always see cached sign-in and are redirected to set a
  // password after signing in, if a password is required (e.g. for Sync).
  if (
    hasCachedSession &&
    (isMobileAuthorizationFlow || !hasPassword || !passwordNeeded)
  ) {
    return 'cached';
  }

  // If keys are required, users will be taken to "Set password" after signing in.
  if (hasLinkedAccount && !hasPassword) {
    return 'alternative-auth';
  }

  return 'password';
}

export function passwordlessSigninPath(pathname: string): string {
  return pathname.startsWith('/oauth')
    ? '/oauth/signin_passwordless_code'
    : '/signin_passwordless_code';
}
