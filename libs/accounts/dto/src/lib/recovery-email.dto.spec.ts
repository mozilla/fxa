/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { recoveryEmailsResponseSchema } from './recovery-email.dto';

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
