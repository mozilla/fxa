/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  sessionVerifyTotpRequestSchema,
  totpVerifyRequestSchema,
  totpVerifyResponseSchema,
} from './totp.dto';

describe('TOTP verify schemas', () => {
  it.each([{}, { code: '' }, { code: '12a456' }, { code: '1'.repeat(33) }])(
    'rejects the request %j',
    (payload) => {
      expect(totpVerifyRequestSchema.safeParse(payload).success).toBe(false);
    }
  );

  it('strips an undeclared request key', () => {
    expect(
      sessionVerifyTotpRequestSchema.parse({ code: '123456', foo: 'x' })
    ).toEqual({ code: '123456' });
  });

  it.each([{}, { success: true }])('accepts the response %j', (response) => {
    expect(totpVerifyResponseSchema.safeParse(response).success).toBe(true);
  });

  it('rejects an undeclared response key', () => {
    expect(
      totpVerifyResponseSchema.safeParse({ success: true, foo: 1 }).success
    ).toBe(false);
  });
});
