/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { hexString } from './primitives';

/**
 * GET /account/status. Firefox desktop wipes local account data when
 * `exists` is not truthy, so it must always be present.
 */
export const accountStatusResponseSchema = z.strictObject({
  exists: z.boolean(),
  // Sent only for a session token request.
  locale: z.string().nullable().optional(),
  hasPassword: z.boolean().optional(),
});
export type AccountStatusResponse = z.infer<typeof accountStatusResponseSchema>;

/** GET /account/status query. Required when there is no session token. */
export const accountStatusQuerySchema = z.object({
  uid: hexString.length(32).optional(),
});
export type AccountStatusQuery = z.infer<typeof accountStatusQuerySchema>;
