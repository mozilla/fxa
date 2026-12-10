/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  passwordlessCodeRequestSchema,
  passwordlessCodeResponseSchema,
  passwordlessConfirmCodeRequestSchema,
  passwordlessConfirmCodeResponseSchema,
} from './passwordless.dto';

const email = 'user@example.com';

describe('passwordlessCodeRequestSchema', () => {
  it('strips unknown keys', () => {
    expect(
      passwordlessCodeRequestSchema.parse({
        email,
        clientId: 'dcdb5ae7add825d2',
        service: 'sync',
        x: 1,
      })
    ).toEqual({ email, clientId: 'dcdb5ae7add825d2', service: 'sync' });
  });

  it.each([{}, { email, clientId: 'not-hex' }, { email, service: '' }])(
    'rejects %p',
    (payload) => {
      expect(passwordlessCodeRequestSchema.safeParse(payload).success).toBe(
        false
      );
    }
  );
});

describe('passwordlessConfirmCodeRequestSchema', () => {
  it('accepts a digit code', () => {
    expect(
      passwordlessConfirmCodeRequestSchema.parse({ email, code: '123456' })
    ).toEqual({ email, code: '123456' });
  });

  it.each([{ email }, { email, code: '' }, { email, code: '12345a' }])(
    'rejects %p',
    (payload) => {
      expect(
        passwordlessConfirmCodeRequestSchema.safeParse(payload).success
      ).toBe(false);
    }
  );
});

describe('passwordlessCodeResponseSchema', () => {
  it('accepts only {}', () => {
    expect(passwordlessCodeResponseSchema.safeParse({}).success).toBe(true);
    expect(passwordlessCodeResponseSchema.safeParse({ a: 1 }).success).toBe(
      false
    );
  });
});

describe('passwordlessConfirmCodeResponseSchema', () => {
  const body = {
    uid: 'ab'.repeat(16),
    sessionToken: 'cd'.repeat(32),
    verified: true,
    authAt: 1700000000,
    isNewAccount: false,
  };
  const totp = {
    ...body,
    verified: false,
    verificationMethod: 'totp-2fa',
    verificationReason: 'login',
  };

  it.each([body, totp])('accepts %p', (response) => {
    expect(passwordlessConfirmCodeResponseSchema.parse(response)).toEqual(
      response
    );
  });

  it.each([
    { ...body, extra: 1 },
    { ...body, verificationMethod: 'email-otp' },
    { ...body, uid: '' },
    { ...totp, isNewAccount: undefined },
  ])('rejects %p', (response) => {
    expect(
      passwordlessConfirmCodeResponseSchema.safeParse(response).success
    ).toBe(false);
  });
});
