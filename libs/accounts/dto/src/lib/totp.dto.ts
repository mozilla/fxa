/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

/** GET /totp/exists */
export const totpExistsResponseSchema = z.strictObject({
  exists: z.boolean(),
  verified: z.boolean(),
});
export type TotpExistsResponse = z.infer<typeof totpExistsResponseSchema>;
