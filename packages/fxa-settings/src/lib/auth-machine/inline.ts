/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export type InlineTotpSetupRedirect =
  | '/'
  | '/signin_totp_code'
  | '/signin_token_code'
  | null;

export interface InlineTotpSetupGuardFacts {
  isSignedIn: boolean;
  hasSigninState: boolean;
  /** undefined = TOTP status request still in flight; treated as false */
  totpVerified: boolean | undefined;
  /** undefined = session status request still in flight; no redirect yet */
  sessionVerified: boolean | undefined;
}

/** Picks where /inline_totp_setup sends the user, or null to stay. */
export function routeInlineTotpSetupGuard(
  facts: InlineTotpSetupGuardFacts
): InlineTotpSetupRedirect {
  if (!facts.isSignedIn || !facts.hasSigninState) {
    return '/';
  }
  if (facts.totpVerified) {
    return '/signin_totp_code';
  }
  if (facts.sessionVerified === false) {
    return '/signin_token_code';
  }
  return null;
}

export type InlineRecoverySetupRedirect =
  | '/inline_totp_setup'
  | '/signup'
  | '/signin_totp_code'
  | null;

export interface InlineRecoverySetupGuardFacts {
  /** 0 = the user went back from step 1 */
  currentStep: number;
  isSignedIn: boolean;
  hasEmail: boolean;
  hasTotp: boolean;
  /** undefined = TOTP status request still in flight; treated as false */
  totpVerified: boolean | undefined;
}

/** Picks where /inline_recovery_setup sends the user, or null to stay. */
export function routeInlineRecoverySetupGuard(
  facts: InlineRecoverySetupGuardFacts
): InlineRecoverySetupRedirect {
  if (facts.currentStep === 0) {
    return '/inline_totp_setup';
  }
  if (!facts.isSignedIn || !facts.hasEmail || !facts.hasTotp) {
    return '/signup';
  }
  if (facts.totpVerified) {
    return '/signin_totp_code';
  }
  return null;
}
