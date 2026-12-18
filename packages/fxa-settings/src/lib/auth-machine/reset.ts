/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export type ResetOtpRoute =
  | '/confirm_totp_reset_password'
  | '/account_recovery_confirm_key'
  | '/complete_reset_password';

/** Picks the page after a valid password reset OTP. An unknown key status goes to complete. */
export function routeAfterResetOtp(facts: {
  totpExists?: boolean;
  recoveryKeyExists?: boolean;
}): ResetOtpRoute {
  if (facts.totpExists && facts.recoveryKeyExists === false) {
    return '/confirm_totp_reset_password';
  }
  if (facts.recoveryKeyExists === true) {
    return '/account_recovery_confirm_key';
  }
  return '/complete_reset_password';
}

export type ResetCompleteRoute =
  | '/signin'
  | '/settings'
  | '/reset_password_verified'
  | '/reset_password_with_recovery_key_verified';

/** Picks the page after a password reset. null means do not navigate. */
export function routeAfterResetComplete(facts: {
  usedRecoveryKey: boolean;
  sessionVerified: boolean;
  isOAuth: boolean;
  isSync: boolean;
  isFirefoxNonSync: boolean;
  isFirefoxMobileClient: boolean;
}): ResetCompleteRoute | null {
  if (facts.usedRecoveryKey) {
    // Mobile closes the web view after the login message.
    if (facts.isFirefoxMobileClient) {
      return null;
    }
    return facts.sessionVerified
      ? '/reset_password_with_recovery_key_verified'
      : '/signin';
  }
  if (!facts.sessionVerified) {
    return '/signin';
  }
  if (facts.isOAuth && !(facts.isSync || facts.isFirefoxNonSync)) {
    return '/reset_password_verified';
  }
  return '/settings';
}
