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
  wantsKeysIfPasswordEntered: boolean;
  requiresKeys: boolean;
  /** Redirect-based RPs (OAuthWeb) that request scoped keys always need a password for key
   * derivation. In practice today, we don't have RPs that need this, but we do support it. */
  redirectRpRequiresKeys: boolean;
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
    wantsKeysIfPasswordEntered,
    requiresKeys,
    redirectRpRequiresKeys,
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

  // Relay browser service login launched in Firefox desktop 135, and the "keys optional"
  // capability (Sync decoupling) launched in Fx desktop 147, meaning all Relay service users
  // in those Fx versions require a password.
  // This also covers Mobile until Sync is decoupled except for the authorization state below.
  const syncNotDecoupledRequiresPassword =
    !supportsKeysOptionalLogin && wantsKeysIfPasswordEntered;

  // In Firefox Android 153, Sync is not decoupled, but we need to show cached sign-in
  // for signed-in users (e.g., signed into Sync) that are authorizing VPN.
  const isMobileAuthorizationFlow =
    syncNotDecoupledRequiresPassword &&
    isSignedIntoFirefox &&
    isFirefoxMobileClient;

  const passwordNeeded =
    !hasCachedSession ||
    requiresKeys ||
    syncNotDecoupledRequiresPassword ||
    redirectRpRequiresKeys ||
    oauthWantsLogin;

  // Do we have a session token, and can we defer the key fetch because sync is decoupled?
  const keysOptional = hasCachedSession && supportsKeysOptionalLogin;

  // Determine whether to show the cached view (no password input). Keys always
  // require a password for derivation, but we can skip it when:
  // - The user is already signed into Firefox (authorization flow) AND the
  //   service doesn't require keys (Sync always requires them), OR
  // - The browser supports "keys optional" (Sync decoupled from other services)
  //
  // Passwordless users always see cached sign-in and are redirected to set a
  // password after signing in, if a password is required (e.g. for Sync).
  if (
    hasCachedSession &&
    (isMobileAuthorizationFlow ||
      !hasPassword ||
      !passwordNeeded ||
      keysOptional)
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
