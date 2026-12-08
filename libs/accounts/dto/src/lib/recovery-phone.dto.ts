/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { maskedPhoneNumber } from './primitives';

/** GET /recovery_phone */
export const recoveryPhoneGetResponseSchema = z.strictObject({
  exists: z.boolean(),
  phoneNumber: maskedPhoneNumber,
  nationalFormat: maskedPhoneNumber,
});
export type RecoveryPhoneGetResponse = z.infer<
  typeof recoveryPhoneGetResponseSchema
>;
