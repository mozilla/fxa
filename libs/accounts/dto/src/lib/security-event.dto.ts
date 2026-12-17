/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

/** GET /securityEvents */
export const securityEventsResponseSchema = z.array(
  z.strictObject({
    name: z.string().min(1),
    verified: z.boolean(),
    createdAt: z.number(),
    ipAddr: z.string().nullable(),
    // The JSON column, as the MySQL driver returns it: a string.
    additionalInfo: z.string().nullable(),
  })
);
export type SecurityEventsResponse = z.infer<
  typeof securityEventsResponseSchema
>;
