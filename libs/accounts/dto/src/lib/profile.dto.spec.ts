/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  avatarResponseSchema,
  avatarUploadResponseSchema,
  profileResponseSchema,
} from './profile.dto';

describe('profileResponseSchema', () => {
  it('accepts a full profile server response', () => {
    const profile = {
      email: 'user@example.com',
      additionalEmails: [],
      uid: 'f'.repeat(32),
      avatar: 'https://example.com/a.png',
      avatarDefault: false,
      displayName: null,
      locale: 'en-US',
      amrValues: ['pwd', 'email'],
      twoFactorAuthentication: false,
      subscriptions: [],
      metricsEnabled: true,
      sub: 'f'.repeat(32),
    };
    expect(profileResponseSchema.parse(profile)).toEqual(profile);
  });

  it('rejects a field that the profile server does not send', () => {
    expect(profileResponseSchema.safeParse({ secret: 'x' }).success).toBe(
      false
    );
  });
});

describe('avatarResponseSchema', () => {
  it('accepts the default avatar', () => {
    const avatar = {
      id: '0'.repeat(32),
      avatarDefault: true,
      avatar: 'https://example.com/default.png',
    };
    expect(avatarResponseSchema.parse(avatar)).toEqual(avatar);
  });

  it('rejects an id that is not 32 hex characters', () => {
    expect(avatarResponseSchema.safeParse({ id: 'abc' }).success).toBe(false);
  });
});

describe('avatarUploadResponseSchema', () => {
  it('requires the url', () => {
    expect(
      avatarUploadResponseSchema.safeParse({ id: 'a'.repeat(32) }).success
    ).toBe(false);
  });
});
