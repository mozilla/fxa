/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { syncDataDestroyResponseSchema } from './sync-data.dto';

describe('syncDataDestroyResponseSchema', () => {
  it.each([
    [{ deleted: true }, true],
    [{ deleted: false }, true],
    [{}, false],
    [{ deleted: 'true' }, false],
    [{ deleted: true, extra: 1 }, false],
  ])('%j is valid: %s', (value, valid) => {
    expect(syncDataDestroyResponseSchema.safeParse(value).success).toBe(valid);
  });
});
