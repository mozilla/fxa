/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { hexString } from './primitives';

/** GET /session/status */
export const sessionStatusResponseSchema = z.strictObject({
  state: z.enum(['verified', 'unverified']),
  uid: hexString,
  details: z.strictObject({
    accountEmailVerified: z.boolean(),
    sessionVerificationMethod: z.string().nullable(),
    sessionVerified: z.boolean(),
    sessionVerificationMeetsMinimumAAL: z.boolean(),
    /** @deprecated Use `accountEmailVerified && sessionVerified`. */
    verified: z.boolean(),
  }),
});
export type SessionStatusResponse = z.infer<typeof sessionStatusResponseSchema>;
