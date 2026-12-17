/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  recoveryCodesExistsResponseSchema,
  recoveryCodesRequestSchema,
  recoveryCodesResponseSchema,
  recoveryCodesSetResponseSchema,
  sessionVerifyRecoveryCodeRequestSchema,
  sessionVerifyRecoveryCodeResponseSchema,
} from './recovery-codes.dto';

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

describe('recoveryCodesRequestSchema', () => {
  const schema = recoveryCodesRequestSchema(2);
  const issuePaths = (value: unknown) =>
    schema.safeParse(value).error?.issues.map((issue) => issue.path);

  it('accepts valid codes and strips unknown keys', () => {
    expect(
      schema.parse({ recoveryCodes: ['123456789A', 'abcdefgh'], extra: 1 })
    ).toEqual({ recoveryCodes: ['123456789A', 'abcdefgh'] });
  });

  it.each([
    ['missing list', {}, [['recoveryCodes']]],
    ['empty list', { recoveryCodes: [] }, [['recoveryCodes']]],
    [
      'too many codes',
      { recoveryCodes: ['aaaaaaaa', 'bbbbbbbb', 'cccccccc'] },
      [['recoveryCodes']],
    ],
    [
      'duplicate codes',
      { recoveryCodes: ['aaaaaaaa', 'aaaaaaaa'] },
      [['recoveryCodes']],
    ],
    ['short code', { recoveryCodes: ['1234567'] }, [['recoveryCodes', 0]]],
    ['long code', { recoveryCodes: ['a'.repeat(21)] }, [['recoveryCodes', 0]]],
    [
      'non BASE_36 code',
      { recoveryCodes: ['12345678-'] },
      [['recoveryCodes', 0]],
    ],
  ])('rejects a %s', (_, value, paths) => {
    expect(issuePaths(value)).toEqual(paths);
  });
});

describe('recoveryCodesResponseSchema', () => {
  it('accepts a list of codes', () => {
    const value = { recoveryCodes: ['123456789A'] };
    expect(recoveryCodesResponseSchema(8).parse(value)).toEqual(value);
  });

  it('rejects an extra property', () => {
    const result = recoveryCodesResponseSchema(8).safeParse({
      recoveryCodes: ['123456789A'],
      uid: 'leak',
    });
    expect(result.success).toBe(false);
  });
});

describe('recoveryCodesSetResponseSchema', () => {
  it.each([{ success: true }, {}])('accepts %j', (value) => {
    expect(recoveryCodesSetResponseSchema.parse(value)).toEqual(value);
  });

  it('rejects a string success', () => {
    expect(
      recoveryCodesSetResponseSchema.safeParse({ success: 'true' }).success
    ).toBe(false);
  });
});

describe('sessionVerifyRecoveryCodeRequestSchema', () => {
  it.each([{ code: '123456789A' }, {}])('accepts %j', (value) => {
    expect(sessionVerifyRecoveryCodeRequestSchema.parse(value)).toEqual(value);
  });

  it.each(['1234567', 'a'.repeat(21), '12345678-', 12345678])(
    'rejects the code %p',
    (code) => {
      expect(
        sessionVerifyRecoveryCodeRequestSchema.safeParse({ code }).success
      ).toBe(false);
    }
  );
});

describe('sessionVerifyRecoveryCodeResponseSchema', () => {
  it.each([{ remaining: 0 }, {}])('accepts %j', (value) => {
    expect(sessionVerifyRecoveryCodeResponseSchema.parse(value)).toEqual(value);
  });

  it('rejects an extra property', () => {
    expect(
      sessionVerifyRecoveryCodeResponseSchema.safeParse({
        remaining: 1,
        codes: ['leak'],
      }).success
    ).toBe(false);
  });
});
