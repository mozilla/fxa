/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { metricsContextSchema } from './metrics-context.dto';
import { BASE_36, digits, service } from './primitives';

const RECOVERY_CODE_SANE_MAX_LENGTH = 20;
const totpCode = digits.max(32);

/** GET /totp/exists */
export const totpExistsResponseSchema = z.strictObject({
  exists: z.boolean(),
  // fxa-settings reads this to show 2FA state.
  verified: z.boolean(),
});
export type TotpExistsResponse = z.infer<typeof totpExistsResponseSchema>;

/** POST /totp/create, /mfa/totp/create, /mfa/totp/replace/start, /totp/setup/complete */
export const totpMetricsRequestSchema = z.object({
  metricsContext: metricsContextSchema.optional(),
});
export type TotpMetricsRequest = z.input<typeof totpMetricsRequestSchema>;

/** Response of POST /totp/create, /mfa/totp/create, /mfa/totp/replace/start */
export const totpSecretResponseSchema = z.strictObject({
  qrCodeUrl: z.string(),
  secret: z.string(),
});
export type TotpSecretResponse = z.infer<typeof totpSecretResponseSchema>;

/** POST /totp/setup/verify, /mfa/totp/setup/verify */
export const totpSetupVerifyRequestSchema = z.object({
  code: totpCode,
  metricsContext: metricsContextSchema.optional(),
});
export type TotpSetupVerifyRequest = z.input<
  typeof totpSetupVerifyRequestSchema
>;

/** POST /mfa/totp/setup/complete */
export const totpSetupCompleteRequestSchema = z.object({
  service: service.optional(),
  metricsContext: metricsContextSchema.optional(),
});
export type TotpSetupCompleteRequest = z.input<
  typeof totpSetupCompleteRequestSchema
>;

/** POST /totp/verify, /mfa/totp/replace/confirm */
export const totpCodeRequestSchema = z.object({ code: totpCode });
export type TotpCodeRequest = z.input<typeof totpCodeRequestSchema>;

/** POST /session/verify/totp */
export const sessionVerifyTotpRequestSchema = z.object({
  code: totpCode,
  service: service.optional(),
  metricsContext: metricsContextSchema.optional(),
});
export type SessionVerifyTotpRequest = z.input<
  typeof sessionVerifyTotpRequestSchema
>;

/**
 * POST /totp/verify/recoveryCode, /session/verify/recoveryCode. `code` is
 * optional in the Joi schema these replace.
 */
export const recoveryCodeRequestSchema = z.object({
  code: z
    .string()
    .regex(BASE_36)
    .min(8)
    .max(RECOVERY_CODE_SANE_MAX_LENGTH)
    .optional(),
});
export type RecoveryCodeRequest = z.input<typeof recoveryCodeRequestSchema>;

/** Response of POST /totp/verify/recoveryCode, /session/verify/recoveryCode */
export const recoveryCodeRemainingResponseSchema = z.strictObject({
  remaining: z.number(),
});
export type RecoveryCodeRemainingResponse = z.infer<
  typeof recoveryCodeRemainingResponseSchema
>;
