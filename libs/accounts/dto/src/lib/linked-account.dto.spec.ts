/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  linkedAccountUnlinkRequestSchema,
  linkedAccountUnlinkResponseSchema,
} from './linked-account.dto';

describe('linkedAccountUnlinkRequestSchema', () => {
  it.each(['google', 'apple', 'other', 'a'.repeat(256)])(
    'accepts provider %s',
    (provider) => {
      expect(
        linkedAccountUnlinkRequestSchema.parse({ provider, extra: 1 })
      ).toEqual({ provider });
    }
  );

  it.each([
    {},
    { provider: '' },
    { provider: 'a'.repeat(257) },
    { provider: 2 },
  ])('rejects %j', (value) => {
    expect(linkedAccountUnlinkRequestSchema.safeParse(value).success).toBe(
      false
    );
  });
});

describe('linkedAccountUnlinkResponseSchema', () => {
  it.each([
    [{ success: true }, true],
    [{}, false],
    [{ success: 'yes' }, false],
    [{ success: true, extra: 1 }, false],
  ])('%j is valid: %s', (value, valid) => {
    expect(linkedAccountUnlinkResponseSchema.safeParse(value).success).toBe(
      valid
    );
  });
});
