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

/** POST /mfa/recovery_email* above, and /recovery_email/verify_code */
export const recoveryEmailUpdateResponseSchema = z.strictObject({});
export type RecoveryEmailUpdateResponse = z.infer<
  typeof recoveryEmailUpdateResponseSchema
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
  type: z
    .string()
    .max(32)
    .regex(/^[a-zA-Z0-9]+$/)
    .optional(),
  style: z.string().min(1).optional(),
  // The `marketingOptIn` is safe to remove after train-167+
  marketingOptIn: convertedBoolean.optional(),
  newsletters,
});
export type RecoveryEmailVerifyRequest = z.infer<
  typeof recoveryEmailVerifyRequestSchema
>;
