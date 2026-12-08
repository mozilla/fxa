/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { mfaOtpRequestResponseSchema } from './mfa.dto';

describe('mfa OTP response schemas', () => {
  it.each(['success', 'failure'])('accepts status %s', (status) => {
    expect(mfaOtpRequestResponseSchema.safeParse({ status }).success).toBe(
      true
    );
  });

  it('rejects an unknown status', () => {
    expect(
      mfaOtpRequestResponseSchema.safeParse({ status: 'ok' }).success
    ).toBe(false);
  });
});
