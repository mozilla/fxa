/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

/** POST /account/sync_data/destroy */
export const syncDataDestroyResponseSchema = z.strictObject({
  deleted: z.boolean(),
});
export type SyncDataDestroyResponse = z.infer<
  typeof syncDataDestroyResponseSchema
>;
