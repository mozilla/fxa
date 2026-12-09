/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { activeSubscriptionsResponseSchema } from './subscription.dto';

const active = {
  uid: 'a1b2c3',
  subscriptionId: 'sub_active',
  productId: 'prod_123',
  createdAt: 1582765012000,
  cancelledAt: null,
};
const cancelled = {
  ...active,
  subscriptionId: 'sub_cancelled',
  cancelledAt: 1582765099000,
};

describe('activeSubscriptionsResponseSchema', () => {
  it('accepts one active and one cancelled subscription', () => {
    expect(
      activeSubscriptionsResponseSchema.safeParse([active, cancelled]).success
    ).toBe(true);
  });

  it('accepts an item without cancelledAt', () => {
    const item = {
      uid: active.uid,
      subscriptionId: active.subscriptionId,
      productId: active.productId,
      createdAt: active.createdAt,
    };
    expect(activeSubscriptionsResponseSchema.safeParse([item]).success).toBe(
      true
    );
  });

  it('accepts a non-number cancelledAt', () => {
    expect(
      activeSubscriptionsResponseSchema.safeParse([
        { ...active, cancelledAt: 'yesterday' },
      ]).success
    ).toBe(true);
  });

  it.each(['uid', 'subscriptionId', 'productId'])(
    'rejects an empty %s',
    (key) => {
      expect(
        activeSubscriptionsResponseSchema.safeParse([{ ...active, [key]: '' }])
          .success
      ).toBe(false);
    }
  );

  it('rejects an item with an extra key', () => {
    expect(
      activeSubscriptionsResponseSchema.safeParse([{ ...active, foo: 1 }])
        .success
    ).toBe(false);
  });
});
