/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { recoveryCodesExistsResponseSchema } from './recovery-codes.dto';

describe('recoveryCodesExistsResponseSchema', () => {
  it.each([{ hasBackupCodes: true, count: 8 }, {}])('accepts %j', (value) => {
    expect(recoveryCodesExistsResponseSchema.parse(value)).toEqual(value);
  });

  it.each([
    ['hasBackupCodes', { hasBackupCodes: 'true' }],
    ['count', { count: '8' }],
  ])('rejects a wrong type for %s', (field, value) => {
    const result = recoveryCodesExistsResponseSchema.safeParse(value);
    expect(result.error?.issues.map((issue) => issue.path)).toEqual([[field]]);
  });

  it('rejects an extra property', () => {
    const result = recoveryCodesExistsResponseSchema.safeParse({
      count: 8,
      codes: ['leak'],
    });
    expect(result.success).toBe(false);
  });
});
