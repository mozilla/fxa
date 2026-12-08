/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { metricsContext, service } from './primitives';

/** GET /totp/exists */
export const totpExistsResponseSchema = z.strictObject({
  exists: z.boolean(),
  verified: z.boolean(),
});
export type TotpExistsResponse = z.infer<typeof totpExistsResponseSchema>;

/** POST /mfa/totp/create */
export const totpCreateRequestSchema = z.object({ metricsContext });
export type TotpCreateRequest = z.infer<typeof totpCreateRequestSchema>;

/** POST /mfa/totp/create */
export const totpCreateResponseSchema = z.strictObject({
  qrCodeUrl: z.string().min(1),
  secret: z.string().min(1),
});
export type TotpCreateResponse = z.infer<typeof totpCreateResponseSchema>;

/** POST /mfa/totp/setup/verify */
export const totpSetupVerifyRequestSchema = z.object({
  code: z
    .string()
    .max(32)
    .regex(/^[0-9]+$/)
    .describe('The TOTP code to check'),
  metricsContext,
});
export type TotpSetupVerifyRequest = z.infer<
  typeof totpSetupVerifyRequestSchema
>;

/** POST /mfa/totp/setup/complete */
export const totpSetupCompleteRequestSchema = z.object({
  service: service.optional(),
  metricsContext,
});
export type TotpSetupCompleteRequest = z.infer<
  typeof totpSetupCompleteRequestSchema
>;

/** POST /mfa/totp/setup/verify and /mfa/totp/setup/complete */
export const totpSetupResponseSchema = z.strictObject({
  success: z.boolean(),
});
export type TotpSetupResponse = z.infer<typeof totpSetupResponseSchema>;

/** POST /mfa/totp/destroy */
export const totpDestroyResponseSchema = z.strictObject({});
export type TotpDestroyResponse = z.infer<typeof totpDestroyResponseSchema>;
