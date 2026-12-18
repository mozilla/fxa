/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { needsPasswordAfterSecondFactor } from './needsPasswordAfterSecondFactor';

describe('needsPasswordAfterSecondFactor', () => {
  it.each([
    { otp: false, thirdParty: false, requiresPassword: false, expected: null },
    { otp: false, thirdParty: false, requiresPassword: true, expected: null },
    { otp: true, thirdParty: false, requiresPassword: false, expected: null },
    { otp: true, thirdParty: false, requiresPassword: true, expected: 'otp' },
    { otp: false, thirdParty: true, requiresPassword: false, expected: null },
    {
      otp: false,
      thirdParty: true,
      requiresPassword: true,
      expected: 'third_party_auth',
    },
    { otp: true, thirdParty: true, requiresPassword: false, expected: null },
    {
      otp: true,
      thirdParty: true,
      requiresPassword: true,
      expected: 'third_party_auth',
    },
  ])(
    'returns $expected for otp=$otp, thirdParty=$thirdParty, requiresPassword=$requiresPassword',
    ({ otp, thirdParty, requiresPassword, expected }) => {
      expect(
        needsPasswordAfterSecondFactor({
          isPasswordlessOtpSignin: otp,
          isSignInWithThirdPartyAuth: thirdParty,
          requiresPasswordForLogin: requiresPassword,
        })
      ).toBe(expected);
    }
  );
});
