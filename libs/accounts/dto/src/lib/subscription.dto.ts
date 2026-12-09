/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

/** GET /oauth/subscriptions/active */
export const activeSubscriptionsResponseSchema = z.array(
  z.strictObject({
    uid: z.string(),
    subscriptionId: z.string().max(255),
    productId: z.string().max(255),
    createdAt: z.number(),
    cancelledAt: z.unknown().optional(),
  })
);
export type ActiveSubscriptionsResponse = z.infer<
  typeof activeSubscriptionsResponseSchema
>;
