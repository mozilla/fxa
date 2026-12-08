/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

/** POST /recoveryKey/exists. Legacy clients post { email }; z.object strips it. */
export const recoveryKeyExistsRequestSchema = z
  .object({})
  .nullable()
  .optional();
export type RecoveryKeyExistsRequest = z.infer<
  typeof recoveryKeyExistsRequestSchema
>;

/** POST /recoveryKey/exists */
export const recoveryKeyExistsResponseSchema = z.strictObject({
  exists: z.boolean(),
  hint: z.string().nullable().optional(),
  estimatedSyncDeviceCount: z.number().optional(),
});
export type RecoveryKeyExistsResponse = z.infer<
  typeof recoveryKeyExistsResponseSchema
>;
