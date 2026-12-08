/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  attachedClientDestroyRequestSchema,
  attachedClientDestroyResponseSchema,
} from './attached-client.dto';

const CLIENT_ID = 'a'.repeat(16);
const DEVICE_ID = 'b'.repeat(32);
const REFRESH_TOKEN_ID = 'c'.repeat(64);

describe('attachedClientDestroyRequestSchema', () => {
  const issuePaths = (value: unknown) =>
    attachedClientDestroyRequestSchema
      .safeParse(value)
      .error?.issues.map((issue) => issue.path);

  it.each([
    { clientId: CLIENT_ID },
    { deviceId: DEVICE_ID, reason: 'lost' },
    { sessionTokenHandle: 'abcd' },
    { clientId: CLIENT_ID, refreshTokenId: REFRESH_TOKEN_ID },
    { clientId: null },
    { refreshTokenId: null, clientId: null },
  ])('accepts %j', (value) => {
    expect(attachedClientDestroyRequestSchema.parse(value)).toEqual(value);
  });

  it('strips unknown keys', () => {
    expect(
      attachedClientDestroyRequestSchema.parse({ clientId: CLIENT_ID, x: 1 })
    ).toEqual({ clientId: CLIENT_ID });
  });

  it.each([
    ['no identifier', { reason: 'lost' }, [[]]],
    [
      'refreshTokenId without clientId',
      { refreshTokenId: REFRESH_TOKEN_ID },
      [['clientId']],
    ],
    ['short clientId', { clientId: 'abcd' }, [['clientId']]],
    [
      'non-hex handle',
      { sessionTokenHandle: 'xyz1' },
      [['sessionTokenHandle']],
    ],
    ['unknown reason', { clientId: CLIENT_ID, reason: 'bored' }, [['reason']]],
  ])('rejects %s', (_, value, paths) => {
    expect(issuePaths(value)).toEqual(paths);
  });
});

describe('attachedClientDestroyResponseSchema', () => {
  it('accepts an empty object and rejects any key', () => {
    expect(attachedClientDestroyResponseSchema.safeParse({}).success).toBe(
      true
    );
    expect(
      attachedClientDestroyResponseSchema.safeParse({ x: 1 }).success
    ).toBe(false);
  });
});
