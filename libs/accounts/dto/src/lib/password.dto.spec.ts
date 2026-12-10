/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  mfaPasswordChangeRequestSchema,
  passwordChangeFinishRequestSchema,
  passwordChangeQuerySchema,
  passwordChangeStartRequestSchema,
  passwordCreateRequestSchema,
  passwordForgotSendOtpQuerySchema,
  passwordForgotSendOtpRequestSchema,
  passwordForgotVerifyCodeRequestSchema,
  passwordForgotVerifyCodeResponseSchema,
  passwordForgotVerifyOtpRequestSchema,
  passwordForgotVerifyOtpResponseSchema,
} from './password.dto';

const hex64 = 'a'.repeat(64);
const clientSalt =
  'identity.mozilla.com/picl/v1/quickStretchV2:' + 'b'.repeat(32);
const v2 = { authPWVersion2: hex64, wrapKbVersion2: hex64, clientSalt };

describe('passwordChangeQuerySchema', () => {
  it.each([
    ['true', true],
    ['FALSE', false],
    [true, true],
  ])('converts keys=%p to %p', (keys, expected) => {
    expect(passwordChangeQuerySchema.parse({ keys })).toEqual({
      keys: expected,
    });
  });

  it.each(['1', 'yes', ''])('rejects keys=%p', (keys) => {
    expect(passwordChangeQuerySchema.safeParse({ keys }).success).toBe(false);
  });
});

describe('passwordChangeStartRequestSchema', () => {
  it('strips unknown keys', () => {
    expect(
      passwordChangeStartRequestSchema.parse({
        email: 'user@example.com',
        oldAuthPW: hex64,
        extra: 1,
      })
    ).toEqual({ email: 'user@example.com', oldAuthPW: hex64 });
  });

  it.each([{ email: 'user@example.com' }, { oldAuthPW: hex64 }])(
    'rejects %j',
    (payload) => {
      expect(passwordChangeStartRequestSchema.safeParse(payload).success).toBe(
        false
      );
    }
  );
});

describe('passwordChangeFinishRequestSchema', () => {
  const base = { authPW: hex64, sessionToken: hex64 };

  it.each([base, { ...base, ...v2 }, { ...base, ...v2, wrapKb: hex64 }])(
    'accepts %j',
    (payload) => {
      expect(passwordChangeFinishRequestSchema.parse(payload)).toEqual(payload);
    }
  );

  it.each([
    ['only part of the v2 keys', { ...base, authPWVersion2: hex64 }],
    ['no sessionToken', { authPW: hex64 }],
    ['a short sessionToken', { ...base, sessionToken: 'a'.repeat(62) }],
    ['a bad clientSalt', { ...base, ...v2, clientSalt: 'quickStretchV2:' }],
  ])('rejects %s', (_, payload) => {
    expect(passwordChangeFinishRequestSchema.safeParse(payload).success).toBe(
      false
    );
  });
});

describe('mfaPasswordChangeRequestSchema', () => {
  const base = { oldAuthPW: hex64, authPW: hex64 };

  it('accepts a payload without email', () => {
    expect(mfaPasswordChangeRequestSchema.parse({ ...base, ...v2 })).toEqual({
      ...base,
      ...v2,
    });
  });

  it.each([
    ['no oldAuthPW', { authPW: hex64 }],
    ['only part of the v2 keys', { ...base, clientSalt }],
  ])('rejects %s', (_, payload) => {
    expect(mfaPasswordChangeRequestSchema.safeParse(payload).success).toBe(
      false
    );
  });
});

describe('passwordForgotSendOtp schemas', () => {
  it('converts keys in the query', () => {
    expect(
      passwordForgotSendOtpQuerySchema.parse({ service: 'sync', keys: 'true' })
    ).toEqual({ service: 'sync', keys: true });
  });

  it.each([{ service: '' }, { service: 'a'.repeat(17) }, { service: 'a b' }])(
    'rejects the query %j',
    (query) => {
      expect(passwordForgotSendOtpQuerySchema.safeParse(query).success).toBe(
        false
      );
    }
  );

  it('requires email in the payload', () => {
    expect(
      passwordForgotSendOtpRequestSchema.safeParse({ service: 'sync' }).success
    ).toBe(false);
  });
});

describe('passwordForgotVerifyOtpRequestSchema', () => {
  it.each([
    { email: 'user@example.com' },
    { email: 'user@example.com', code: '12345678' },
  ])('accepts %j', (payload) => {
    expect(passwordForgotVerifyOtpRequestSchema.parse(payload)).toEqual(
      payload
    );
  });

  it.each(['', '12ab'])('rejects code=%p', (code) => {
    expect(
      passwordForgotVerifyOtpRequestSchema.safeParse({
        email: 'user@example.com',
        code,
      }).success
    ).toBe(false);
  });
});

describe('passwordForgotVerifyOtpResponseSchema', () => {
  const reply = {
    code: '12345678',
    emailToHashWith: 'user@example.com',
    token: hex64,
    uid: 'c'.repeat(32),
  };

  it('accepts the reply with and without the passkey flags', () => {
    expect(passwordForgotVerifyOtpResponseSchema.parse(reply)).toEqual(reply);
    const withFlags = { ...reply, hasPasskey: true, hasPasskeyWraps: false };
    expect(passwordForgotVerifyOtpResponseSchema.parse(withFlags)).toEqual(
      withFlags
    );
  });

  it.each([
    ['an unknown key', { ...reply, extra: 1 }],
    ['an empty token', { ...reply, token: '' }],
  ])('rejects %s', (_, value) => {
    expect(passwordForgotVerifyOtpResponseSchema.safeParse(value).success).toBe(
      false
    );
  });
});

describe('passwordForgotVerifyCode schemas', () => {
  const code = 'd'.repeat(32);

  it('converts the ignored flags', () => {
    expect(
      passwordForgotVerifyCodeRequestSchema.parse({
        code,
        accountResetWithRecoveryKey: 'false',
        includeRecoveryKeyPrompt: true,
      })
    ).toEqual({
      code,
      accountResetWithRecoveryKey: false,
      includeRecoveryKeyPrompt: true,
    });
  });

  it.each([{}, { code: 'd'.repeat(31) }, { code: 'z'.repeat(32) }])(
    'rejects %j',
    (payload) => {
      expect(
        passwordForgotVerifyCodeRequestSchema.safeParse(payload).success
      ).toBe(false);
    }
  );

  it('keeps the response strict', () => {
    expect(
      passwordForgotVerifyCodeResponseSchema.safeParse({
        accountResetToken: hex64,
        extra: 1,
      }).success
    ).toBe(false);
  });
});

describe('passwordCreateRequestSchema', () => {
  it.each([{ authPW: hex64 }, { authPW: hex64, wrapKb: hex64, ...v2 }])(
    'accepts %j',
    (payload) => {
      expect(passwordCreateRequestSchema.parse(payload)).toEqual(payload);
    }
  );

  it.each([
    ['v2 keys without wrapKb', { authPW: hex64, ...v2 }],
    ['wrapKb alone', { authPW: hex64, wrapKb: hex64 }],
    ['no authPW', {}],
  ])('rejects %s', (_, payload) => {
    expect(passwordCreateRequestSchema.safeParse(payload).success).toBe(false);
  });
});
