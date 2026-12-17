/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

/** POST /mfa/otp/request. `actions` is config.mfa.actions. */
export const mfaOtpRequestRequestSchema = (actions: readonly string[]) =>
  z.object({ action: z.enum(actions) });
export type MfaOtpRequestRequest = z.infer<
  ReturnType<typeof mfaOtpRequestRequestSchema>
>;

/** POST /mfa/otp/request */
export const mfaOtpRequestResponseSchema = z.strictObject({
  status: z.enum(['success', 'failure']),
});
export type MfaOtpRequestResponse = z.infer<typeof mfaOtpRequestResponseSchema>;

/** POST /mfa/otp/verify. `digits` is config.mfa.otp.digits. */
export const mfaOtpVerifyRequestSchema = (
  actions: readonly string[],
  digits: number
) =>
  z.object({
    code: z
      .string()
      .length(digits)
      .regex(/^[0-9]+$/)
      .optional(),
    action: z.enum(actions),
  });
export type MfaOtpVerifyRequest = z.infer<
  ReturnType<typeof mfaOtpVerifyRequestSchema>
>;

/** POST /mfa/otp/verify */
export const mfaOtpVerifyResponseSchema = z.strictObject({
  accessToken: z.string().min(1),
});
export type MfaOtpVerifyResponse = z.infer<typeof mfaOtpVerifyResponseSchema>;
