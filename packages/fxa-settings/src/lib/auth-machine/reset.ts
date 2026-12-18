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
