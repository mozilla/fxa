/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { hashOtpCode } from '@fxa/shared/otp';
import { RECOVERY_PHONE_REDIS_PREFIX } from '@fxa/accounts/recovery-phone';

/**
 * Redis holds only the HMAC of an SMS code, and Twilio test credentials send
 * no SMS. With the known local hash key, tests find the code by trying each one.
 */
function findRecoveryPhoneCode(hashKey, uid, codeHash, digits = 6) {
  const key = `${RECOVERY_PHONE_REDIS_PREFIX}:${uid}`;
  digits = Math.max(digits, 6);
  for (let i = 0; i < 10 ** digits; i++) {
    const code = String(i).padStart(digits, '0');
    if (hashOtpCode(hashKey, key, code) === codeHash) {
      return code;
    }
  }
  return undefined;
}

export { findRecoveryPhoneCode };
