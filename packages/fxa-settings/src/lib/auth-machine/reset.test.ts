/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { routeAfterResetOtp } from './reset';

describe('routeAfterResetOtp', () => {
  it.each`
    totpExists   | recoveryKeyExists | expected
    ${true}      | ${false}          | ${'/confirm_totp_reset_password'}
    ${true}      | ${true}           | ${'/account_recovery_confirm_key'}
    ${true}      | ${undefined}      | ${'/complete_reset_password'}
    ${false}     | ${false}          | ${'/complete_reset_password'}
    ${false}     | ${true}           | ${'/account_recovery_confirm_key'}
    ${false}     | ${undefined}      | ${'/complete_reset_password'}
    ${undefined} | ${false}          | ${'/complete_reset_password'}
    ${undefined} | ${true}           | ${'/account_recovery_confirm_key'}
    ${undefined} | ${undefined}      | ${'/complete_reset_password'}
  `(
    'totpExists=$totpExists, recoveryKeyExists=$recoveryKeyExists -> $expected',
    ({ totpExists, recoveryKeyExists, expected }) => {
      expect(routeAfterResetOtp({ totpExists, recoveryKeyExists })).toBe(
        expected
      );
    }
  );
});
