/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { metricsContext, service } from './primitives';

const totpCode = z
  .string()
  .max(32)
  .regex(/^[0-9]+$/)
  .describe('The TOTP code to check');

/** GET /totp/exists */
export const totpExistsResponseSchema = z.strictObject({
  exists: z.boolean(),
  verified: z.boolean(),
});
export type TotpExistsResponse = z.infer<typeof totpExistsResponseSchema>;

/** POST /mfa/totp/create and /mfa/totp/replace/start */
export const totpCreateRequestSchema = z.object({ metricsContext });
export type TotpCreateRequest = z.infer<typeof totpCreateRequestSchema>;

/** POST /mfa/totp/create and /mfa/totp/replace/start */
export const totpCreateResponseSchema = z.strictObject({
  qrCodeUrl: z.string().min(1),
  secret: z.string().min(1),
});
export type TotpCreateResponse = z.infer<typeof totpCreateResponseSchema>;

/** POST /mfa/totp/setup/verify */
export const totpSetupVerifyRequestSchema = z.object({
  code: totpCode,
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

/** POST /mfa/totp/setup/verify, /mfa/totp/setup/complete and /session/verify/totp */
export const totpSetupResponseSchema = z.strictObject({
  success: z.boolean(),
});
export type TotpSetupResponse = z.infer<typeof totpSetupResponseSchema>;

/** POST /mfa/totp/destroy */
export const totpDestroyResponseSchema = z.strictObject({});
export type TotpDestroyResponse = z.infer<typeof totpDestroyResponseSchema>;

/** POST /totp/verify and /mfa/totp/replace/confirm */
export const totpVerifyRequestSchema = z.object({ code: totpCode });
export type TotpVerifyRequest = z.infer<typeof totpVerifyRequestSchema>;

/** POST /totp/verify and /mfa/totp/replace/confirm. Joi has no .required() on success. */
export const totpVerifyResponseSchema = z.strictObject({
  success: z.boolean().optional(),
});
export type TotpVerifyResponse = z.infer<typeof totpVerifyResponseSchema>;

/** POST /session/verify/totp */
export const sessionVerifyTotpRequestSchema = z.object({
  code: totpCode,
  service: service.optional(),
  metricsContext,
});
export type SessionVerifyTotpRequest = z.infer<
  typeof sessionVerifyTotpRequestSchema
>;
