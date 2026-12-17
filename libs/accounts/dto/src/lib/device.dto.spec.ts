/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  deviceCommandsQuerySchema,
  deviceCommandsResponseSchema,
  deviceDestroyRequestSchema,
  deviceInvokeCommandRequestSchema,
  deviceListItemSchema,
  deviceRequestSchema,
  deviceResponseSchema,
  devicesNotifyRequestSchema,
  devicesQuerySchema,
  pushCallback,
} from './device.dto';

const DEVICE_ID = 'a'.repeat(32);
const PUSH_URL = 'https://updates.push.services.mozilla.com/wpush/v2/gAAAA';
const OPEN_URI = 'https://identity.mozilla.com/cmd/open-uri';

describe('pushCallback', () => {
  it.each([
    '',
    PUSH_URL,
    'https://updates.push.services.mozilla.com:443/wpush/v1/abc',
    'https://updates.push.services.mozilla.com/a%20b?x=1&y=2#frag',
    'https://updates.push.services.mozilla.com/a!$&()*+,;=:@b%',
  ])('accepts %j', (value) => {
    expect(pushCallback.safeParse(value).success).toBe(true);
  });

  it.each([
    'http://updates.push.services.mozilla.com/',
    'HTTPS://updates.push.services.mozilla.com/',
    'https://UPDATES.push.services.mozilla.com/',
    'https://updates.push.services.mozilla.com/a b',
    'https://updates.push.services.mozilla.com/a|b',
    'https://updates.push.services.mozilla.com/a[b]',
    'https://updates.push.services.mozilla.com/a#b#c',
    'https://updates.push.services.mozilla.com/./a',
    'https://updates.push.services.mozilla.com/é',
    `https://a.com/${'x'.repeat(250)}`,
  ])('rejects %j', (value) => {
    expect(pushCallback.safeParse(value).success).toBe(false);
  });
});

describe('deviceRequestSchema', () => {
  it('strips unknown keys', () => {
    expect(
      deviceRequestSchema.parse({ name: 'n', type: 'desktop', x: 1 })
    ).toEqual({ name: 'n', type: 'desktop' });
  });

  it.each([
    ['a null name', { name: null }],
    ['an empty name', { name: '' }],
    ['a control character in the name', { name: 'a\u0001' }],
    ['a type over 16 characters', { type: 'x'.repeat(17) }],
    ['a non-hex id', { id: 'g'.repeat(32) }],
    ['a partial push key set', { pushPublicKey: 'a', pushAuthKey: 'b' }],
    ['a non-empty capabilities array', { capabilities: ['x'] }],
    ['a long command bundle', { availableCommands: { a: 'x'.repeat(2049) } }],
    [
      'an empty command bundle',
      {
        availableCommands: { 'https://identity.mozilla.com/cmd/open-uri': '' },
      },
    ],
  ])('rejects %s', (_, value) => {
    expect(deviceRequestSchema.safeParse(value).success).toBe(false);
  });

  it('accepts a full push key set and an empty capabilities array', () => {
    const value = {
      name: 'my device \u{1F353}',
      pushCallback: PUSH_URL,
      pushPublicKey: 'BCp93zru09_hab2Bg37LpTNG__Pw6eMPEP2hrQpwuytoj3h4chXpGc',
      pushAuthKey: 'w3b14Zjc-Afj2SDOLOyong',
      capabilities: [],
    };
    expect(deviceRequestSchema.parse(value)).toEqual(value);
  });

  // Joi with stripUnknown drops these names; JSON.parse makes __proto__ an own key.
  it('drops blocked command names instead of failing', () => {
    const availableCommands = JSON.parse(
      `{"__proto__": 1, "constructor": "b", "prototype": "c", "bad name": "d", "constructor2": "e", "${OPEN_URI}": "f"}`
    );
    const { availableCommands: parsed } = deviceRequestSchema.parse({
      availableCommands,
    });
    expect(Object.getOwnPropertyNames(parsed)).toEqual([
      'constructor2',
      OPEN_URI,
    ]);
  });
});

describe('deviceResponseSchema', () => {
  it('rejects pushEndpointExpired as a string', () => {
    expect(
      deviceResponseSchema.safeParse({
        id: DEVICE_ID,
        pushEndpointExpired: 'true',
      }).success
    ).toBe(false);
  });

  it('rejects a blocked command name', () => {
    expect(
      deviceResponseSchema.safeParse({
        id: DEVICE_ID,
        availableCommands: { constructor: 'x' },
      }).success
    ).toBe(false);
  });
});

describe('query schemas', () => {
  it('converts an index string and defaults limit to 100', () => {
    expect(deviceCommandsQuerySchema.parse({ index: '3' })).toEqual({
      index: 3,
      limit: 100,
    });
  });

  it('converts a limit string with spaces, as Joi does', () => {
    expect(deviceCommandsQuerySchema.parse({ limit: ' 5 ' })).toEqual({
      limit: 5,
    });
  });

  it.each([{ limit: '101' }, { limit: '-1' }, { index: '' }])(
    'rejects %j',
    (value) => {
      expect(deviceCommandsQuerySchema.safeParse(value).success).toBe(false);
    }
  );

  it('converts filterIdleDevicesTimestamp', () => {
    expect(
      devicesQuerySchema.parse({ filterIdleDevicesTimestamp: '1700000000000' })
    ).toEqual({ filterIdleDevicesTimestamp: 1700000000000 });
  });
});

describe('deviceCommandsResponseSchema', () => {
  it('keeps the fields the Rust client reads', () => {
    const value = {
      index: 4,
      last: true,
      messages: [
        {
          index: 4,
          data: { command: 'c', payload: { a: 1 }, sender: DEVICE_ID },
        },
      ],
    };
    expect(deviceCommandsResponseSchema.parse(value)).toEqual(value);
  });

  it('rejects last without messages', () => {
    expect(
      deviceCommandsResponseSchema.safeParse({ index: 1, last: true }).success
    ).toBe(false);
  });
});

describe('deviceInvokeCommandRequestSchema', () => {
  const base = { target: DEVICE_ID, command: 'c', payload: {} };

  it('converts a ttl string', () => {
    expect(
      deviceInvokeCommandRequestSchema.parse({ ...base, ttl: '5' })
    ).toEqual({ ...base, ttl: 5 });
  });

  it.each([
    { ...base, command: '' },
    { ...base, payload: [] },
    { ...base, ttl: 1.5 },
    { ...base, ttl: 10000001 },
  ])('rejects %j', (value) => {
    expect(deviceInvokeCommandRequestSchema.safeParse(value).success).toBe(
      false
    );
  });
});

describe('devicesNotifyRequestSchema', () => {
  const excluded = [DEVICE_ID];

  it('keeps excluded when to is all', () => {
    expect(
      devicesNotifyRequestSchema.parse({ to: 'all', payload: {}, excluded })
    ).toEqual({ to: 'all', payload: {}, excluded });
  });

  it('strips excluded when to is a device list', () => {
    expect(
      devicesNotifyRequestSchema.parse({ to: excluded, payload: {}, excluded })
    ).toEqual({ to: excluded, payload: {} });
  });

  it.each([
    { to: 'some', payload: {} },
    { to: 'all' },
    { to: 'all', payload: {}, _endpointAction: 'x' },
    { to: [DEVICE_ID], payload: {}, TTL: -1 },
  ])('rejects %j', (value) => {
    expect(devicesNotifyRequestSchema.safeParse(value).success).toBe(false);
  });
});

describe('deviceListItemSchema', () => {
  const device = {
    id: DEVICE_ID,
    isCurrentDevice: true,
    lastAccessTime: null,
    location: { city: null, country: 'United States' },
    name: '',
    type: 'desktop',
    pushEndpointExpired: false,
  };

  it('keeps the fields the Rust client reads', () => {
    expect(deviceListItemSchema.parse(device)).toEqual(device);
  });

  it.each([
    { ...device, isCurrentDevice: undefined },
    { ...device, extra: 1 },
    { ...device, location: { city: '' } },
    { ...device, pushPublicKey: 'a' },
  ])('rejects %j', (value) => {
    expect(deviceListItemSchema.safeParse(value).success).toBe(false);
  });
});

describe('deviceDestroyRequestSchema', () => {
  it('strips unknown keys', () => {
    expect(deviceDestroyRequestSchema.parse({ id: DEVICE_ID, x: 1 })).toEqual({
      id: DEVICE_ID,
    });
  });

  it('rejects a request with no id', () => {
    expect(deviceDestroyRequestSchema.safeParse({}).success).toBe(false);
  });
});
