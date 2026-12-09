/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  rejectUnblockCodeRequestSchema,
  sendUnblockCodeRequestSchema,
  unblockCodeResponseSchema,
} from './unblock-code.dto';

describe('sendUnblockCodeRequestSchema', () => {
  it('strips unknown keys', () => {
    expect(
      sendUnblockCodeRequestSchema.parse({ email: 'user@example.com', x: 1 })
    ).toEqual({ email: 'user@example.com' });
  });
});

describe('rejectUnblockCodeRequestSchema', () => {
  const uid = 'ab'.repeat(16);

  it('accepts a uid and a base-36 code', () => {
    expect(
      rejectUnblockCodeRequestSchema.parse({ uid, unblockCode: 'ABCD1234' })
    ).toEqual({ uid, unblockCode: 'ABCD1234' });
  });

  it.each([
    { uid: 'ab'.repeat(17), unblockCode: 'ABCD1234' },
    { uid: 'abc', unblockCode: 'ABCD1234' },
    { uid, unblockCode: '' },
    { uid, unblockCode: 'ABCD-123' },
    { uid },
  ])('rejects %p', (payload) => {
    expect(rejectUnblockCodeRequestSchema.safeParse(payload).success).toBe(
      false
    );
  });
});

describe('unblockCodeResponseSchema', () => {
  it('accepts only {}', () => {
    expect(unblockCodeResponseSchema.safeParse({}).success).toBe(true);
    expect(unblockCodeResponseSchema.safeParse({ a: 1 }).success).toBe(false);
  });
});
