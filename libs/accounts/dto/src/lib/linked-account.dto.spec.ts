/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  linkedAccountLoginRequestSchema,
  linkedAccountLoginResponseSchema,
  linkedAccountUnlinkRequestSchema,
  linkedAccountUnlinkResponseSchema,
} from './linked-account.dto';

describe('linkedAccountUnlinkRequestSchema', () => {
  it.each(['google', 'apple', 'other', 'a'.repeat(256)])(
    'accepts provider %s',
    (provider) => {
      expect(
        linkedAccountUnlinkRequestSchema.parse({ provider, extra: 1 })
      ).toEqual({ provider });
    }
  );

  it.each([
    {},
    { provider: '' },
    { provider: 'a'.repeat(257) },
    { provider: 2 },
  ])('rejects %j', (value) => {
    expect(linkedAccountUnlinkRequestSchema.safeParse(value).success).toBe(
      false
    );
  });
});

describe('linkedAccountUnlinkResponseSchema', () => {
  it.each([
    [{ success: true }, true],
    [{}, false],
    [{ success: 'yes' }, false],
    [{ success: true, extra: 1 }, false],
  ])('%j is valid: %s', (value, valid) => {
    expect(linkedAccountUnlinkResponseSchema.safeParse(value).success).toBe(
      valid
    );
  });
});

describe('linkedAccountLoginRequestSchema', () => {
  it.each([
    { provider: 'google', code: '123' },
    { provider: 'apple', idToken: 'a-b.c_d.e' },
    {
      provider: 'oidc',
      code: '123',
      codeVerifier: 'a'.repeat(43),
      iss: 'https://sso.example.org/realms/fxa',
    },
    { provider: 'oidc', code: '123', codeVerifier: '-._~Az09'.repeat(16) },
  ])('accepts %j', (value) => {
    expect(linkedAccountLoginRequestSchema.parse(value)).toEqual(value);
  });

  it('strips an unknown key', () => {
    expect(
      linkedAccountLoginRequestSchema.parse({
        provider: 'google',
        code: '123',
        extra: 1,
      })
    ).toEqual({ provider: 'google', code: '123' });
  });

  it.each([
    {},
    { provider: 'google', idToken: 'nope' },
    { provider: 'oidc', code: '123', codeVerifier: 'a'.repeat(42) },
    { provider: 'oidc', code: '123', codeVerifier: 'a'.repeat(129) },
    { provider: 'oidc', code: '123', codeVerifier: `${'a'.repeat(42)}+` },
    { provider: 'oidc', code: '123', iss: '' },
  ])('rejects %j', (v) => {
    expect(linkedAccountLoginRequestSchema.safeParse(v).success).toBe(false);
  });
});

describe('linkedAccountLoginResponseSchema', () => {
  const body = {
    uid: 'ab',
    sessionToken: 'cd',
    providerUid: '1',
    email: 'user@example.com',
  };

  it.each([
    [body, true],
    [{ ...body, verificationMethod: 'email-otp' }, true],
    [{ ...body, extra: 1 }, false],
    [{ ...body, email: undefined }, false],
  ])('%j is valid: %s', (value, valid) => {
    expect(linkedAccountLoginResponseSchema.safeParse(value).success).toBe(
      valid
    );
  });
});
