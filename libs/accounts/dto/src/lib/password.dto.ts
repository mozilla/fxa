/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import {
  convertedBoolean,
  email,
  HEX_STRING,
  metricsContext,
  service,
} from './primitives';

const hex64 = z.string().length(64).regex(HEX_STRING);
// Port of the auth server's VX_REGEX (lib/routes/utils/client-key-stretch.ts).
const clientSalt = z
  .string()
  .regex(/^identity\.mozilla\.com\/picl\/v1\/quickStretch(?:V2)?:/);

// Port of Joi .and(...keys): all of the keys, or none of them.
const allOrNone =
  <K extends string>(...keys: K[]) =>
  (value: Partial<Record<K, unknown>>) =>
    keys.every((key) => value[key] === undefined) ||
    keys.every((key) => value[key] !== undefined);

const newPasswordFields = {
  authPW: hex64,
  authPWVersion2: hex64.optional(),
  wrapKb: hex64.optional(),
  wrapKbVersion2: hex64.optional(),
  clientSalt: clientSalt.optional(),
};

/** POST /password/change/finish and /mfa/password/change */
export const passwordChangeQuerySchema = z.object({
  keys: convertedBoolean.optional(),
});
export type PasswordChangeQuery = z.infer<typeof passwordChangeQuerySchema>;

/** POST /password/change/start. The auth server adds its `email` check. */
export const passwordChangeStartRequestSchema = z.object({
  email,
  oldAuthPW: hex64,
});
export type PasswordChangeStartRequest = z.infer<
  typeof passwordChangeStartRequestSchema
>;

/** POST /password/change/finish */
export const passwordChangeFinishRequestSchema = z
  .object({ ...newPasswordFields, sessionToken: hex64 })
  .refine(allOrNone('authPWVersion2', 'wrapKbVersion2', 'clientSalt'));
export type PasswordChangeFinishRequest = z.infer<
  typeof passwordChangeFinishRequestSchema
>;

/** POST /mfa/password/change. The auth server adds its `email` check. */
export const mfaPasswordChangeRequestSchema = z
  .object({ ...newPasswordFields, email: email.optional(), oldAuthPW: hex64 })
  .refine(allOrNone('authPWVersion2', 'wrapKbVersion2', 'clientSalt'));
export type MfaPasswordChangeRequest = z.infer<
  typeof mfaPasswordChangeRequestSchema
>;

/** POST /password/forgot/send_otp */
export const passwordForgotSendOtpQuerySchema = z.object({
  service: service.optional(),
  keys: convertedBoolean.optional(),
});
export type PasswordForgotSendOtpQuery = z.infer<
  typeof passwordForgotSendOtpQuerySchema
>;

/** POST /password/forgot/send_otp. The auth server adds its `email` check. */
export const passwordForgotSendOtpRequestSchema = z.object({
  email,
  service: service.optional(),
  metricsContext,
});
export type PasswordForgotSendOtpRequest = z.infer<
  typeof passwordForgotSendOtpRequestSchema
>;

/**
 * POST /password/forgot/verify_otp. The auth server adds its `email` check
 * and the `code` length from config.
 */
export const passwordForgotVerifyOtpRequestSchema = z.object({
  email,
  code: z
    .string()
    .regex(/^[0-9]+$/)
    .optional(),
  metricsContext,
});
export type PasswordForgotVerifyOtpRequest = z.infer<
  typeof passwordForgotVerifyOtpRequestSchema
>;

/** POST /password/forgot/verify_otp */
export const passwordForgotVerifyOtpResponseSchema = z.strictObject({
  code: z.string().min(1),
  emailToHashWith: z.string().min(1),
  token: z.string().min(1),
  uid: z.string().min(1),
  hasPasskey: z.boolean().optional(),
  hasPasskeyWraps: z.boolean().optional(),
});
export type PasswordForgotVerifyOtpResponse = z.infer<
  typeof passwordForgotVerifyOtpResponseSchema
>;

/** POST /password/forgot/verify_code */
export const passwordForgotVerifyCodeRequestSchema = z.object({
  code: z.string().length(32).regex(HEX_STRING),
  // Ignored: legacy reset email flags.
  accountResetWithRecoveryKey: convertedBoolean.optional(),
  includeRecoveryKeyPrompt: convertedBoolean.optional(),
});
export type PasswordForgotVerifyCodeRequest = z.infer<
  typeof passwordForgotVerifyCodeRequestSchema
>;

/** POST /password/forgot/verify_code */
export const passwordForgotVerifyCodeResponseSchema = z.strictObject({
  accountResetToken: z.string().min(1).optional(),
});
export type PasswordForgotVerifyCodeResponse = z.infer<
  typeof passwordForgotVerifyCodeResponseSchema
>;

/** POST /password/create and /mfa/password/create */
export const passwordCreateRequestSchema = z
  .object(newPasswordFields)
  .refine(
    allOrNone('authPWVersion2', 'wrapKb', 'wrapKbVersion2', 'clientSalt')
  );
export type PasswordCreateRequest = z.infer<typeof passwordCreateRequestSchema>;
