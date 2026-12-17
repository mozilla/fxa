/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  sessionDestroyRequestSchema,
  sessionDuplicateRequestSchema,
  sessionDuplicateResponseSchema,
  sessionReauthQuerySchema,
  sessionReauthRequestSchema,
  sessionReauthResponseSchema,
  sessionStatusResponseSchema,
  sessionVerifyCodeRequestSchema,
  sessionVerifyCodeResponseSchema,
} from './session.dto';

const authPW = 'a'.repeat(64);

describe('sessionReauthQuerySchema', () => {
  it.each([
    ['true', true],
    ['FALSE', false],
    [true, true],
  ])('converts keys=%p to %p', (keys, expected) => {
    expect(sessionReauthQuerySchema.parse({ keys })).toEqual({
      keys: expected,
    });
  });

  it.each(['1', 'yes', ''])('rejects keys=%p', (keys) => {
    expect(sessionReauthQuerySchema.safeParse({ keys }).success).toBe(false);
  });
});

describe('sessionReauthRequestSchema', () => {
  it('accepts the minimum payload and strips unknown keys', () => {
    expect(
      sessionReauthRequestSchema.parse({
        email: 'user@example.com',
        authPW,
        extra: 1,
      })
    ).toEqual({ email: 'user@example.com', authPW });
  });

  it.each([
    ['a short authPW', { authPW: 'a'.repeat(63) }],
    ['a long reason', { reason: 'r'.repeat(17) }],
    ['an empty resume', { resume: '' }],
    ['an unknown verificationMethod', { verificationMethod: 'sms' }],
    ['a non-base-36 unblockCode', { unblockCode: 'ab-cd' }],
  ])('rejects %s', (_, override) => {
    expect(
      sessionReauthRequestSchema.safeParse({
        email: 'user@example.com',
        authPW,
        ...override,
      }).success
    ).toBe(false);
  });
});

describe('sessionReauthResponseSchema', () => {
  const response = {
    uid: 'ab'.repeat(16),
    authAt: 1,
    metricsEnabled: true,
    emailVerified: true,
    sessionVerified: true,
    verified: true,
  };

  it('accepts the handler output', () => {
    expect(sessionReauthResponseSchema.parse(response)).toEqual(response);
  });

  it('rejects an undeclared key', () => {
    expect(
      sessionReauthResponseSchema.safeParse({ ...response, sessionToken: 'ab' })
        .success
    ).toBe(false);
  });
});

describe('sessionVerifyCodeRequestSchema', () => {
  it('defaults scopes and newsletters, and keeps code optional', () => {
    expect(sessionVerifyCodeRequestSchema.parse({ extra: 1 })).toEqual({
      scopes: [],
      newsletters: [],
    });
  });

  it.each([{ code: '12a' }, { code: '' }, { newsletters: ['spam'] }])(
    'rejects %p',
    (payload) => {
      expect(sessionVerifyCodeRequestSchema.safeParse(payload).success).toBe(
        false
      );
    }
  );
});

describe('sessionVerifyCodeResponseSchema', () => {
  it('accepts only {}', () => {
    expect(sessionVerifyCodeResponseSchema.safeParse({}).success).toBe(true);
    expect(sessionVerifyCodeResponseSchema.safeParse({ a: 1 }).success).toBe(
      false
    );
  });
});

describe('sessionDestroyRequestSchema', () => {
  const customSessionTokenHandle = 'a'.repeat(64);

  it.each([null, undefined])('accepts a missing body (%p)', (body) => {
    expect(sessionDestroyRequestSchema.parse(body)).toBe(body);
  });

  it('keeps customSessionTokenHandle and strips unknown keys', () => {
    expect(
      sessionDestroyRequestSchema.parse({ customSessionTokenHandle, extra: 1 })
    ).toEqual({ customSessionTokenHandle });
  });

  it.each(['a'.repeat(63), 'g'.repeat(64)])(
    'rejects customSessionTokenHandle=%p',
    (bad) => {
      expect(
        sessionDestroyRequestSchema.safeParse({ customSessionTokenHandle: bad })
          .success
      ).toBe(false);
    }
  );
});

describe('sessionStatusResponseSchema', () => {
  const response = {
    state: 'verified',
    uid: 'ab'.repeat(16),
    details: {
      accountEmailVerified: true,
      sessionVerificationMethod: null,
      sessionVerified: true,
      sessionVerificationMeetsMinimumAAL: true,
      verified: true,
    },
  };

  it('accepts the handler response, with the deprecated verified', () => {
    expect(sessionStatusResponseSchema.parse(response)).toEqual(response);
  });

  it.each([
    ['no state', { state: undefined }],
    ['a non-hex uid', { uid: 'xyz' }],
    ['an unknown key', { extra: 1 }],
    ['an unknown details key', { details: { ...response.details, extra: 1 } }],
  ])('rejects %s', (_, override) => {
    expect(
      sessionStatusResponseSchema.safeParse({ ...response, ...override })
        .success
    ).toBe(false);
  });
});

describe('sessionDuplicateRequestSchema', () => {
  it('accepts the mobile payload and strips unknown keys', () => {
    expect(
      sessionDuplicateRequestSchema.parse({ reason: 'migration', extra: 1 })
    ).toEqual({ reason: 'migration' });
  });

  it.each(['', 'r'.repeat(17)])('rejects reason=%p', (reason) => {
    expect(sessionDuplicateRequestSchema.safeParse({ reason }).success).toBe(
      false
    );
  });
});

describe('sessionDuplicateResponseSchema', () => {
  const response = {
    uid: 'ab'.repeat(16),
    sessionToken: 'cd'.repeat(32),
    authAt: 1700000000,
    emailVerified: true,
    sessionVerified: false,
    verificationMethod: 'email',
    verificationReason: 'login',
    verified: false,
  };

  it('accepts the handler output', () => {
    expect(sessionDuplicateResponseSchema.parse(response)).toEqual(response);
  });

  it.each([
    ['no sessionToken', { sessionToken: undefined }],
    ['a non-hex uid', { uid: 'xyz' }],
    ['a float authAt', { authAt: 1.5 }],
    ['an unknown key', { extra: 1 }],
  ])('rejects %s', (_, override) => {
    expect(
      sessionDuplicateResponseSchema.safeParse({ ...response, ...override })
        .success
    ).toBe(false);
  });
});
