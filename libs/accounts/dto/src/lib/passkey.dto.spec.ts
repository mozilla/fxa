/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  passkeyCredentialIdParamsSchema,
  passkeyDeleteResponseSchema,
  passkeyListResponseSchema,
  passkeyRenameRequestSchema,
  passkeyWrapGetResponseSchema,
} from './passkey.dto';

const PASSKEY = {
  credentialId: 'A_z-09Aa',
  name: 'Work laptop',
  createdAt: 1700000000000,
  lastUsedAt: null,
  transports: ['internal'],
  aaguid: 'adce0002-35bc-c60a-648b-0b25f1f05503',
  backupEligible: true,
  backupState: true,
  prfEnabled: false,
  hasPasswordlessSync: false,
};

const bytes = (n: number) => Buffer.alloc(n, 1).toString('base64url');
const WRAP = {
  kdfSalt: bytes(32),
  keyWrapIv: bytes(12),
  wrappedKb: bytes(48),
  createdAt: 1700000000000,
};

describe('passkeyListResponseSchema', () => {
  it.each([[[]], [[PASSKEY]]])('accepts %j', (value) => {
    expect(passkeyListResponseSchema.parse(value)).toEqual(value);
  });

  it('rejects an extra property on an item', () => {
    const result = passkeyListResponseSchema.safeParse([
      { ...PASSKEY, publicKey: 'leak' },
    ]);
    expect(result.error?.issues.map((issue) => issue.path)).toEqual([[0]]);
  });
});

describe('passkeyCredentialIdParamsSchema', () => {
  it('accepts a base64url credentialId', () => {
    expect(
      passkeyCredentialIdParamsSchema.parse({ credentialId: 'A_z-09Aa' })
    ).toEqual({ credentialId: 'A_z-09Aa' });
  });

  it.each(['', 'has/slash', 'a'.repeat(1365)])('rejects %p', (credentialId) => {
    expect(
      passkeyCredentialIdParamsSchema.safeParse({ credentialId }).success
    ).toBe(false);
  });
});

describe('passkeyRenameRequestSchema', () => {
  it.each(['a', 'a'.repeat(255)])('accepts a name of %p', (name) => {
    expect(passkeyRenameRequestSchema.parse({ name })).toEqual({ name });
  });

  it.each(['', 'a'.repeat(256), undefined])('rejects a name of %p', (name) => {
    expect(passkeyRenameRequestSchema.safeParse({ name }).success).toBe(false);
  });

  it('strips an unknown key', () => {
    expect(passkeyRenameRequestSchema.parse({ name: 'a', extra: 1 })).toEqual({
      name: 'a',
    });
  });
});

describe('passkeyDeleteResponseSchema', () => {
  it('accepts an empty object', () => {
    expect(passkeyDeleteResponseSchema.parse({})).toEqual({});
  });

  it('rejects an extra property', () => {
    expect(passkeyDeleteResponseSchema.safeParse({ ok: true }).success).toBe(
      false
    );
  });
});

describe('passkeyWrapGetResponseSchema', () => {
  it('accepts a stored envelope', () => {
    expect(passkeyWrapGetResponseSchema.parse(WRAP)).toEqual(WRAP);
  });

  it.each([
    ['a short kdfSalt', { kdfSalt: bytes(31) }],
    ['a long keyWrapIv', { keyWrapIv: bytes(13) }],
    [
      'standard base64',
      { wrappedKb: Buffer.alloc(48, 0xff).toString('base64') },
    ],
    ['a missing createdAt', { createdAt: undefined }],
    ['an extra property', { extra: 1 }],
  ])('rejects %s', (_name, override) => {
    expect(
      passkeyWrapGetResponseSchema.safeParse({ ...WRAP, ...override }).success
    ).toBe(false);
  });
});
