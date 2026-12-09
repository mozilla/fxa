/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

/** GET /oauth/subscriptions/active */
export const activeSubscriptionsResponseSchema = z.array(
  z.strictObject({
    uid: z.string().min(1),
    subscriptionId: z.string().min(1).max(255),
    productId: z.string().min(1).max(255),
    createdAt: z.number(),
    cancelledAt: z.unknown().optional(),
  })
);
export type ActiveSubscriptionsResponse = z.infer<
  typeof activeSubscriptionsResponseSchema
>;
