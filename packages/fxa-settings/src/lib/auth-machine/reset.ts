/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AuthUiErrors } from '../auth-errors/auth-errors';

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

export type RecoveryChoiceAction =
  | 'redirect-reset'
  | 'backup-codes'
  | 'auto-send-phone'
  | 'none';

/** Picks the reset recovery-choice navigation. First match wins. */
export function decideRecoveryChoice(facts: {
  hasToken: boolean;
  /** undefined means no fetch error. */
  dataFetchErrno?: number;
  loading: boolean;
  hasPhone: boolean;
  autoSendAttempted: boolean;
  numBackupCodes: number;
}): RecoveryChoiceAction {
  if (!facts.hasToken) {
    return 'redirect-reset';
  }
  if (facts.dataFetchErrno === AuthUiErrors.INVALID_TOKEN.errno) {
    return 'redirect-reset';
  }
  if (facts.dataFetchErrno !== undefined) {
    return 'backup-codes';
  }
  if (facts.loading) {
    return 'none';
  }
  if (!facts.hasPhone) {
    return 'backup-codes';
  }
  if (!facts.autoSendAttempted && facts.numBackupCodes === 0) {
    return 'auto-send-phone';
  }
  return 'none';
}
