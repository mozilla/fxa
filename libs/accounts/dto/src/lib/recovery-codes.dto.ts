/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { BASE_36 } from './primitives';

const RECOVERY_CODE_SANE_MAX_LENGTH = 20;

// The code count comes from server config, so the server builds the schema.
function recoveryCodesShape(count: number) {
  return {
    recoveryCodes: z
      .array(
        z.string().regex(BASE_36).min(8).max(RECOVERY_CODE_SANE_MAX_LENGTH)
      )
      .min(1)
      .max(count)
      .superRefine((codes, ctx) => {
        codes.forEach((code, index) => {
          if (codes.indexOf(code) !== index) {
            ctx.addIssue({ code: 'custom', path: [index], message: 'dup' });
          }
        });
      }),
  };
}

/** Body of POST and PUT /recoveryCodes and /mfa/recoveryCodes. */
export const recoveryCodesRequestSchema = (count: number) =>
  z.object(recoveryCodesShape(count));
export type RecoveryCodesRequest = z.input<
  ReturnType<typeof recoveryCodesRequestSchema>
>;

/** Response of GET /recoveryCodes. */
export const recoveryCodesResponseSchemaFor = (count: number) =>
  z.strictObject(recoveryCodesShape(count));
export type RecoveryCodesResponse = z.infer<
  ReturnType<typeof recoveryCodesResponseSchemaFor>
>;

/** GET /recoveryCodes/exists */
export const recoveryCodesExistsResponseSchema = z.strictObject({
  hasBackupCodes: z.boolean(),
  count: z.number(),
});
export type RecoveryCodesExistsResponse = z.infer<
  typeof recoveryCodesExistsResponseSchema
>;
