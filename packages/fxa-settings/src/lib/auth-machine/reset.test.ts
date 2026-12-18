/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { routeAfterResetComplete, routeAfterResetOtp } from './reset';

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

describe('routeAfterResetComplete', () => {
  const base = {
    usedRecoveryKey: false,
    sessionVerified: true,
    isOAuth: false,
    isSync: false,
    isFirefoxNonSync: false,
    isFirefoxMobileClient: false,
  };

  // undefined rows match the false rows: the server can omit sessionVerified.
  it.each`
    usedRecoveryKey | isFirefoxMobileClient | sessionVerified | isOAuth  | isSync   | isFirefoxNonSync | expected
    ${true}         | ${true}               | ${true}         | ${false} | ${false} | ${false}         | ${null}
    ${true}         | ${true}               | ${false}        | ${true}  | ${true}  | ${false}         | ${null}
    ${true}         | ${true}               | ${undefined}    | ${true}  | ${false} | ${true}          | ${null}
    ${true}         | ${false}              | ${false}        | ${false} | ${false} | ${false}         | ${'/signin'}
    ${true}         | ${false}              | ${false}        | ${true}  | ${true}  | ${false}         | ${'/signin'}
    ${true}         | ${false}              | ${undefined}    | ${true}  | ${false} | ${false}         | ${'/signin'}
    ${true}         | ${false}              | ${true}         | ${false} | ${false} | ${false}         | ${'/reset_password_with_recovery_key_verified'}
    ${true}         | ${false}              | ${true}         | ${true}  | ${true}  | ${false}         | ${'/reset_password_with_recovery_key_verified'}
    ${true}         | ${false}              | ${true}         | ${true}  | ${false} | ${false}         | ${'/reset_password_with_recovery_key_verified'}
    ${false}        | ${false}              | ${false}        | ${true}  | ${false} | ${false}         | ${'/signin'}
    ${false}        | ${true}               | ${false}        | ${true}  | ${true}  | ${false}         | ${'/signin'}
    ${false}        | ${false}              | ${undefined}    | ${false} | ${false} | ${false}         | ${'/signin'}
    ${false}        | ${true}               | ${undefined}    | ${true}  | ${false} | ${true}          | ${'/signin'}
    ${false}        | ${false}              | ${true}         | ${true}  | ${false} | ${false}         | ${'/reset_password_verified'}
    ${false}        | ${true}               | ${true}         | ${true}  | ${false} | ${false}         | ${'/reset_password_verified'}
    ${false}        | ${false}              | ${true}         | ${true}  | ${true}  | ${false}         | ${'/settings'}
    ${false}        | ${false}              | ${true}         | ${true}  | ${false} | ${true}          | ${'/settings'}
    ${false}        | ${true}               | ${true}         | ${true}  | ${true}  | ${false}         | ${'/settings'}
    ${false}        | ${false}              | ${true}         | ${false} | ${false} | ${false}         | ${'/settings'}
    ${false}        | ${false}              | ${true}         | ${false} | ${true}  | ${false}         | ${'/settings'}
    ${false}        | ${true}               | ${true}         | ${false} | ${false} | ${true}          | ${'/settings'}
  `(
    'usedRecoveryKey=$usedRecoveryKey, mobile=$isFirefoxMobileClient, sessionVerified=$sessionVerified, isOAuth=$isOAuth, isSync=$isSync, isFirefoxNonSync=$isFirefoxNonSync -> $expected',
    ({ expected, ...facts }) => {
      expect(routeAfterResetComplete({ ...base, ...facts })).toBe(expected);
    }
  );
});
