/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  recoveryKeyCreateRequestSchema,
  recoveryKeyExistsRequestSchema,
  recoveryKeyExistsResponseSchema,
  recoveryKeyGetResponseSchema,
  recoveryKeyHintRequestSchema,
  recoveryKeyParamsSchema,
  recoveryKeyUpdateResponseSchema,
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

describe('recoveryKeyCreateRequestSchema', () => {
  const recoveryKeyId = 'ab'.repeat(16);
  const recoveryData = 'encrypted.data';

  it('defaults enabled to true and replaceKey to false', () => {
    expect(
      recoveryKeyCreateRequestSchema.parse({ recoveryKeyId, recoveryData })
    ).toEqual({
      recoveryKeyId,
      recoveryData,
      enabled: true,
      replaceKey: false,
    });
  });

  it('converts string booleans and strips unknown keys', () => {
    expect(
      recoveryKeyCreateRequestSchema.parse({
        recoveryData,
        enabled: 'false',
        replaceKey: 'TRUE',
        extra: 1,
      })
    ).toEqual({ recoveryData, enabled: false, replaceKey: true });
  });

  it.each([
    ['a missing recoveryData', { recoveryKeyId }],
    ['an empty recoveryData', { recoveryData: '' }],
    ['a recoveryData over 1024 characters', { recoveryData: 'a'.repeat(1025) }],
    ['a non-hex recoveryKeyId', { recoveryKeyId: 'zz', recoveryData }],
    [
      'a recoveryKeyId over 32 characters',
      { recoveryKeyId: 'ab'.repeat(17), recoveryData },
    ],
    ['a non-boolean replaceKey', { recoveryData, replaceKey: 'yes' }],
  ])('rejects %s', (_, payload) => {
    expect(recoveryKeyCreateRequestSchema.safeParse(payload).success).toBe(
      false
    );
  });
});

describe('recoveryKeyParamsSchema', () => {
  it('accepts a hex id and rejects a non-hex id', () => {
    expect(
      recoveryKeyParamsSchema.safeParse({ recoveryKeyId: 'ab' }).success
    ).toBe(true);
    expect(
      recoveryKeyParamsSchema.safeParse({ recoveryKeyId: 'a' }).success
    ).toBe(false);
  });
});

describe('recoveryKeyGetResponseSchema', () => {
  it('accepts recoveryData', () => {
    expect(recoveryKeyGetResponseSchema.parse({ recoveryData: 'x' })).toEqual({
      recoveryData: 'x',
    });
  });

  it('accepts a legacy null recoveryData', () => {
    expect(recoveryKeyGetResponseSchema.parse({ recoveryData: null })).toEqual({
      recoveryData: null,
    });
  });

  it('rejects an extra property', () => {
    expect(
      recoveryKeyGetResponseSchema.safeParse({ recoveryData: 'x', uid: 'y' })
        .success
    ).toBe(false);
  });
});

describe('recoveryKeyHintRequestSchema', () => {
  it.each([{}, { hint: 'in the drawer' }, { hint: 'a'.repeat(255) }])(
    'accepts %j',
    (payload) => {
      expect(recoveryKeyHintRequestSchema.safeParse(payload).success).toBe(
        true
      );
    }
  );

  it.each(['', 'a'.repeat(256), 'bad\u0007hint'])('rejects %p', (hint) => {
    expect(recoveryKeyHintRequestSchema.safeParse({ hint }).success).toBe(
      false
    );
  });
});

describe('recoveryKeyUpdateResponseSchema', () => {
  it('accepts {} and rejects an extra property', () => {
    expect(recoveryKeyUpdateResponseSchema.safeParse({}).success).toBe(true);
    expect(
      recoveryKeyUpdateResponseSchema.safeParse({ ok: true }).success
    ).toBe(false);
  });
});
