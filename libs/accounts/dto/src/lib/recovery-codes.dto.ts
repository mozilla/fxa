/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

/** GET /recoveryCodes/exists */
export const recoveryCodesExistsResponseSchema = z.strictObject({
  hasBackupCodes: z.boolean().optional(),
  count: z.number().optional(),
});
export type RecoveryCodesExistsResponse = z.infer<
  typeof recoveryCodesExistsResponseSchema
>;

// Port of the auth server's `validators.recoveryCode()` with BASE_36.
const recoveryCode = z
  .string()
  .regex(/^[a-zA-Z0-9]*$/)
  .min(8)
  .max(20);

// maxCount is the auth server's recoveryCodes.count config.
const recoveryCodeList = (maxCount: number) =>
  z
    .array(recoveryCode)
    .min(1)
    .max(maxCount)
    .refine((codes) => new Set(codes).size === codes.length);

/** POST and PUT /recoveryCodes and /mfa/recoveryCodes */
export const recoveryCodesRequestSchema = (maxCount: number) =>
  z.object({ recoveryCodes: recoveryCodeList(maxCount) });
export type RecoveryCodesRequest = z.infer<
  ReturnType<typeof recoveryCodesRequestSchema>
>;

/** GET /recoveryCodes */
export const recoveryCodesResponseSchema = (maxCount: number) =>
  z.strictObject({ recoveryCodes: recoveryCodeList(maxCount) });
export type RecoveryCodesResponse = z.infer<
  ReturnType<typeof recoveryCodesResponseSchema>
>;

/** POST and PUT /recoveryCodes and /mfa/recoveryCodes */
export const recoveryCodesSetResponseSchema = z.strictObject({
  success: z.boolean().optional(),
});
export type RecoveryCodesSetResponse = z.infer<
  typeof recoveryCodesSetResponseSchema
>;

/** POST /session/verify/recoveryCode and /totp/verify/recoveryCode. Joi has no .required() on code. */
export const sessionVerifyRecoveryCodeRequestSchema = z.object({
  code: recoveryCode.optional(),
});
export type SessionVerifyRecoveryCodeRequest = z.infer<
  typeof sessionVerifyRecoveryCodeRequestSchema
>;

/** POST /session/verify/recoveryCode and /totp/verify/recoveryCode */
export const sessionVerifyRecoveryCodeResponseSchema = z.strictObject({
  remaining: z.number().optional(),
});
export type SessionVerifyRecoveryCodeResponse = z.infer<
  typeof sessionVerifyRecoveryCodeResponseSchema
>;
