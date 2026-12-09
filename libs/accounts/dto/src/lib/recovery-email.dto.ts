/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import {
  convertedBoolean,
  email,
  HEX_STRING,
  newsletters,
  service,
} from './primitives';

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

/**
 * POST /mfa/recovery_email, /destroy, /set_primary and /secondary/resend_code.
 * The auth server adds its signup email rule for new addresses.
 */
export const recoveryEmailRequestSchema = z.object({ email });
export type RecoveryEmailRequest = z.infer<typeof recoveryEmailRequestSchema>;

/** POST /mfa/recovery_email/secondary/verify_code */
export const recoveryEmailVerifyCodeRequestSchema = z.object({
  email,
  code: z
    .string()
    .max(32)
    .regex(/^[0-9]+$/),
});
export type RecoveryEmailVerifyCodeRequest = z.infer<
  typeof recoveryEmailVerifyCodeRequestSchema
>;

/**
 * POST /mfa/recovery_email* above, /recovery_email/verify_code and
 * /recovery_email/resend_code
 */
export const recoveryEmailUpdateResponseSchema = z.strictObject({});
export type RecoveryEmailUpdateResponse = z.infer<
  typeof recoveryEmailUpdateResponseSchema
>;

const codeType = z
  .string()
  .max(32)
  .regex(/^[a-zA-Z0-9]+$/);

/** GET /recovery_email/status */
export const recoveryEmailStatusQuerySchema = z.object({
  reason: z.string().min(1).max(16).optional(),
});
export type RecoveryEmailStatusQuery = z.infer<
  typeof recoveryEmailStatusQuerySchema
>;

/** GET /recovery_email/status */
export const recoveryEmailStatusResponseSchema = z.strictObject({
  email: z.string().min(1),
  verified: z.boolean(),
  sessionVerified: z.boolean().optional(),
  emailVerified: z.boolean().optional(),
});
export type RecoveryEmailStatusResponse = z.infer<
  typeof recoveryEmailStatusResponseSchema
>;

/** POST /recovery_email/resend_code */
export const recoveryEmailResendCodeQuerySchema = z.object({
  service: service.optional(),
  type: codeType.optional(),
});
export type RecoveryEmailResendCodeQuery = z.infer<
  typeof recoveryEmailResendCodeQuerySchema
>;

/**
 * POST /recovery_email/resend_code. The auth server adds its checks for
 * `email` and `redirectTo`.
 */
export const recoveryEmailResendCodeRequestSchema = z.object({
  email: email.optional(),
  service: service.optional(),
  redirectTo: z.string().min(1).max(2048).optional(),
  resume: z.string().min(1).max(2048).optional(),
  style: z.string().min(1).optional(),
  type: codeType.optional(),
});
export type RecoveryEmailResendCodeRequest = z.infer<
  typeof recoveryEmailResendCodeRequestSchema
>;

/**
 * POST /recovery_email/verify_code. The auth server adds its check for
 * `reminder`.
 */
export const recoveryEmailVerifyRequestSchema = z.object({
  uid: z.string().max(32).regex(HEX_STRING),
  code: z.string().length(32).regex(HEX_STRING),
  service: service.optional(),
  reminder: z.string().min(1).optional(),
  type: codeType.optional(),
  style: z.string().min(1).optional(),
  // The `marketingOptIn` is safe to remove after train-167+
  marketingOptIn: convertedBoolean.optional(),
  newsletters,
});
export type RecoveryEmailVerifyRequest = z.infer<
  typeof recoveryEmailVerifyRequestSchema
>;
