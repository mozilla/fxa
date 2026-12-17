/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  attachedClientDestroyRequestSchema,
  attachedClientDestroyResponseSchema,
  attachedClientsQuerySchema,
  attachedClientsResponseSchema,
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

describe('attachedClientsQuerySchema', () => {
  it('converts a string timestamp and strips unknown keys', () => {
    expect(
      attachedClientsQuerySchema.parse({
        filterIdleDevicesTimestamp: '1700000000000',
        extra: 'x',
      })
    ).toEqual({ filterIdleDevicesTimestamp: 1700000000000 });
  });

  it('rejects a timestamp that is not a number', () => {
    expect(
      attachedClientsQuerySchema.safeParse({
        filterIdleDevicesTimestamp: 'abc',
      }).success
    ).toBe(false);
  });
});

describe('attachedClientsResponseSchema', () => {
  // The two clients of attached_clients_tests.in.spec.ts.
  const fixture = [
    {
      clientId: null,
      deviceId: 'a'.repeat(32),
      sessionTokenHandle: 'b'.repeat(64),
      refreshTokenId: null,
      isCurrentSession: true,
      isSyncCapable: false,
      deviceType: 'mobile',
      name: 'test device \ud83c\udf53\ud83d\udd25\u5728\ud834\udf06',
      createdTime: 1700000000000,
      createdTimeFormatted: 'a few seconds ago',
      lastAccessTime: 1700000000000,
      lastAccessTimeFormatted: 'a few seconds ago',
      approximateLastAccessTime: 1700000000000,
      approximateLastAccessTimeFormatted: 'a few seconds ago',
      scope: null,
      location: {},
      userAgent: 'Firefox 120',
      os: null,
    },
    {
      clientId: '3c49430b43dfba77',
      deviceId: null,
      sessionTokenHandle: null,
      refreshTokenId: 'c'.repeat(64),
      isCurrentSession: false,
      isSyncCapable: false,
      deviceType: null,
      name: 'Android Components Reference Browser',
      createdTime: 1700000000000,
      createdTimeFormatted: 'a few seconds ago',
      lastAccessTime: 1700000000000,
      lastAccessTimeFormatted: 'a few seconds ago',
      scope: ['profile', 'https://identity.mozilla.com/apps/oldsync'],
      userAgent: '',
      os: null,
    },
  ];

  it('accepts the integration test clients as they are', () => {
    expect(attachedClientsResponseSchema.parse(fixture)).toEqual(fixture);
  });

  it('rejects an unknown key at each depth', () => {
    expect(
      attachedClientsResponseSchema.safeParse([
        { ...fixture[0], sessionTokenId: 'd'.repeat(64) },
      ]).success
    ).toBe(false);
    expect(
      attachedClientsResponseSchema.safeParse([
        { ...fixture[0], location: { zip: '1' } },
      ]).success
    ).toBe(false);
  });
});
