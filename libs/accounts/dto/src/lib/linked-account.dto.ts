/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

/** POST /linked_account/unlink */
export const linkedAccountUnlinkRequestSchema = z.object({
  provider: z.string().min(1).max(256),
});
export type LinkedAccountUnlinkRequest = z.infer<
  typeof linkedAccountUnlinkRequestSchema
>;

/** POST /linked_account/unlink */
export const linkedAccountUnlinkResponseSchema = z.strictObject({
  success: z.boolean(),
});
export type LinkedAccountUnlinkResponse = z.infer<
  typeof linkedAccountUnlinkResponseSchema
>;
