/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  recoveryEmailRequestSchema,
  recoveryEmailResendCodeQuerySchema,
  recoveryEmailResendCodeRequestSchema,
  recoveryEmailStatusQuerySchema,
  recoveryEmailStatusResponseSchema,
  recoveryEmailUpdateResponseSchema,
  recoveryEmailVerifyCodeRequestSchema,
  recoveryEmailsResponseSchema,
} from './recovery-email.dto';

const withEmail = (email: string) => [
  { email, isPrimary: true, verified: false },
];

describe('recoveryEmailsResponseSchema', () => {
  it.each([
    'user@example.com',
    "o'brien+tag@sub.example.co.uk",
    'user@bücher.example',
  ])('accepts %s', (email) => {
    expect(
      recoveryEmailsResponseSchema.safeParse(withEmail(email)).success
    ).toBe(true);
  });

  it('accepts an empty list', () => {
    expect(recoveryEmailsResponseSchema.safeParse([]).success).toBe(true);
  });

  it.each([
    ['no @', 'user.example.com'],
    ['two @', 'a@b@example.com'],
    ['a non-ASCII local part', 'andrée@example.com'],
    ['a domain with no dot', 'user@localhost'],
    ['a control character', 'user\u0007@example.com'],
    ['over 255 characters', `${'a'.repeat(64)}@${'b'.repeat(190)}.com`],
  ])('rejects an email with %s', (_, email) => {
    expect(
      recoveryEmailsResponseSchema.safeParse(withEmail(email)).success
    ).toBe(false);
  });

  it('rejects an undeclared key', () => {
    expect(
      recoveryEmailsResponseSchema.safeParse([
        { ...withEmail('user@example.com')[0], uid: 'x' },
      ]).success
    ).toBe(false);
  });
});

describe('recoveryEmailRequestSchema', () => {
  it('accepts an address and strips unknown keys', () => {
    expect(
      recoveryEmailRequestSchema.parse({ email: 'user@example.com', extra: 1 })
    ).toEqual({ email: 'user@example.com' });
  });
});

describe('recoveryEmailVerifyCodeRequestSchema', () => {
  const withCode = (code: unknown) => ({ email: 'user@example.com', code });

  it.each(['123456', '0'.repeat(32)])('accepts the code %s', (code) => {
    expect(recoveryEmailVerifyCodeRequestSchema.parse(withCode(code))).toEqual(
      withCode(code)
    );
  });

  it.each(['1'.repeat(33), '12a456', '', 123456, undefined])(
    'rejects the code %p',
    (code) => {
      expect(
        recoveryEmailVerifyCodeRequestSchema.safeParse(withCode(code)).success
      ).toBe(false);
    }
  );
});

describe('recoveryEmailUpdateResponseSchema', () => {
  it('accepts {}', () => {
    expect(recoveryEmailUpdateResponseSchema.parse({})).toEqual({});
  });

  it('rejects an undeclared key', () => {
    expect(
      recoveryEmailUpdateResponseSchema.safeParse({ email: 'user@example.com' })
        .success
    ).toBe(false);
  });
});

describe('recoveryEmailStatusQuerySchema', () => {
  it('strips unknown keys', () => {
    expect(
      recoveryEmailStatusQuerySchema.parse({ reason: 'push', other: '1' })
    ).toEqual({ reason: 'push' });
  });

  it.each(['', 'r'.repeat(17)])('rejects the reason %j', (reason) => {
    expect(recoveryEmailStatusQuerySchema.safeParse({ reason }).success).toBe(
      false
    );
  });
});

describe('recoveryEmailStatusResponseSchema', () => {
  const status = { email: 'user@example.com', verified: true };

  it('accepts the optional flags', () => {
    expect(
      recoveryEmailStatusResponseSchema.parse({
        ...status,
        sessionVerified: false,
        emailVerified: true,
      })
    ).toEqual({ ...status, sessionVerified: false, emailVerified: true });
  });

  it.each([
    ['an undeclared key', { ...status, uid: 'x' }],
    ['no verified flag', { email: 'user@example.com' }],
  ])('rejects %s', (_, value) => {
    expect(recoveryEmailStatusResponseSchema.safeParse(value).success).toBe(
      false
    );
  });
});

describe('recoveryEmailResendCode schemas', () => {
  it('accepts an empty object and strips unknown keys', () => {
    expect(recoveryEmailResendCodeRequestSchema.parse({ other: 1 })).toEqual(
      {}
    );
    expect(recoveryEmailResendCodeQuerySchema.parse({ other: '1' })).toEqual(
      {}
    );
  });

  it.each([{ type: 'a_b' }, { service: 's'.repeat(17) }, { resume: '' }])(
    'rejects %j',
    (value) => {
      expect(
        recoveryEmailResendCodeRequestSchema.safeParse(value).success
      ).toBe(false);
    }
  );
});
