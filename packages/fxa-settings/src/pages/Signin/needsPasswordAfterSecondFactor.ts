/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export function needsPasswordAfterSecondFactor(facts: {
  isPasswordlessOtpSignin: boolean;
  isSignInWithThirdPartyAuth: boolean;
  requiresPasswordForLogin: boolean;
}): 'third_party_auth' | 'otp' | null {
  if (!facts.requiresPasswordForLogin) return null;
  if (facts.isSignInWithThirdPartyAuth) return 'third_party_auth';
  return facts.isPasswordlessOtpSignin ? 'otp' : null;
}
