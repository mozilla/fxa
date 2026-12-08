/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { email } from './primitives';

/** GET /recovery_emails */
export const recoveryEmailsResponseSchema = z.array(
  z.strictObject({
    verified: z.boolean(),
    isPrimary: z.boolean(),
    email,
  })
);
export type RecoveryEmailsResponse = z.infer<
  typeof recoveryEmailsResponseSchema
>;
