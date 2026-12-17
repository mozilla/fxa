/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { clientIdHex, email, metricsContext, service } from './primitives';

/**
 * POST /account/passwordless/send_code and /resend_code. The auth server adds
 * its `email` check.
 */
export const passwordlessCodeRequestSchema = z.object({
  email,
  clientId: clientIdHex.optional(),
  service: service.optional(),
  metricsContext,
});
export type PasswordlessCodeRequest = z.input<
  typeof passwordlessCodeRequestSchema
>;

/** POST /account/passwordless/send_code and /resend_code */
export const passwordlessCodeResponseSchema = z.strictObject({});
export type PasswordlessCodeResponse = z.infer<
  typeof passwordlessCodeResponseSchema
>;

/**
 * POST /account/passwordless/confirm_code. The auth server adds its `email`
 * check and the `code` length from config.
 */
export const passwordlessConfirmCodeRequestSchema =
  passwordlessCodeRequestSchema.extend({
    code: z.string().regex(/^[0-9]+$/),
  });
export type PasswordlessConfirmCodeRequest = z.input<
  typeof passwordlessConfirmCodeRequestSchema
>;

/** POST /account/passwordless/confirm_code */
export const passwordlessConfirmCodeResponseSchema = z.strictObject({
  uid: z.string().min(1),
  sessionToken: z.string().min(1),
  verified: z.boolean(),
  authAt: z.number(),
  isNewAccount: z.boolean(),
  verificationMethod: z.literal('totp-2fa').optional(),
  verificationReason: z.literal('login').optional(),
});
export type PasswordlessConfirmCodeResponse = z.infer<
  typeof passwordlessConfirmCodeResponseSchema
>;
