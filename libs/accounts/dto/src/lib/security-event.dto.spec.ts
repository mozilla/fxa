/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { securityEventsResponseSchema } from './security-event.dto';

const EVENT = {
  name: 'account.login',
  verified: true,
  createdAt: 1700000000000,
  ipAddr: '127.0.0.1',
  additionalInfo: '{"userAgent": "node"}',
};

describe('securityEventsResponseSchema', () => {
  it('accepts an event', () => {
    expect(securityEventsResponseSchema.safeParse([EVENT]).success).toBe(true);
  });

  it('accepts a null ipAddr and additionalInfo, as older rows have', () => {
    expect(
      securityEventsResponseSchema.safeParse([
        { ...EVENT, ipAddr: null, additionalInfo: null },
      ]).success
    ).toBe(true);
  });

  it.each([
    ['a numeric verified', { verified: 1 }],
    ['parsed additionalInfo', { additionalInfo: { userAgent: 'node' } }],
    ['an undeclared key', { uid: 'x' }],
  ])('rejects %s', (_, change) => {
    expect(
      securityEventsResponseSchema.safeParse([{ ...EVENT, ...change }]).success
    ).toBe(false);
  });
});
