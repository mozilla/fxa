/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  recoveryKeyExistsRequestSchema,
  recoveryKeyExistsResponseSchema,
} from './recovery-key.dto';

describe('recoveryKeyExistsRequestSchema', () => {
  it.each([undefined, null, {}])('accepts %p', (payload) => {
    expect(recoveryKeyExistsRequestSchema.safeParse(payload).success).toBe(
      true
    );
  });

  it('strips the email a legacy client still sends', () => {
    expect(
      recoveryKeyExistsRequestSchema.parse({ email: 'user@example.com' })
    ).toEqual({});
  });

  it('rejects a payload that is not an object', () => {
    expect(recoveryKeyExistsRequestSchema.safeParse('x').success).toBe(false);
  });
});

describe('recoveryKeyExistsResponseSchema', () => {
  it.each([
    { exists: true, hint: 'in the drawer', estimatedSyncDeviceCount: 2 },
    { exists: true, hint: null },
    { exists: false },
  ])('accepts %j', (value) => {
    expect(recoveryKeyExistsResponseSchema.parse(value)).toEqual(value);
  });

  it('rejects a missing exists', () => {
    const result = recoveryKeyExistsResponseSchema.safeParse({ hint: null });
    expect(result.error?.issues.map((issue) => issue.path)).toEqual([
      ['exists'],
    ]);
  });

  it('rejects an extra property', () => {
    const result = recoveryKeyExistsResponseSchema.safeParse({
      exists: true,
      recoveryData: 'leak',
    });
    expect(result.success).toBe(false);
  });
});
