/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import {
  convertedBoolean,
  email,
  HEX_STRING,
  metricsContext,
  newsletters,
  service,
} from './primitives';
import { unblockCode } from './unblock-code.dto';

/** Port of the auth server's `validators.verificationMethod`. */
export const verificationMethod = z.enum([
  'email',
  'email-otp',
  'email-2fa',
  'email-captcha',
  'totp-2fa',
]);

/** POST /session/reauth */
export const sessionReauthQuerySchema = z.object({
  keys: convertedBoolean.optional(),
  service: service.optional(),
  verificationMethod: verificationMethod.optional(),
});
export type SessionReauthQuery = z.infer<typeof sessionReauthQuerySchema>;

/**
 * POST /session/reauth. The auth server adds its checks for `email`,
 * `originalLoginEmail`, `redirectTo` and the `unblockCode` length.
 */
export const sessionReauthRequestSchema = z.object({
  email,
  authPW: z.string().length(64).regex(HEX_STRING),
  service: service.optional(),
  redirectTo: z.string().min(1).max(2048).optional(),
  resume: z.string().min(1).optional(),
  reason: z.string().min(1).max(16).optional(),
  unblockCode: unblockCode.optional(),
  metricsContext,
  originalLoginEmail: email.optional(),
  verificationMethod: verificationMethod.optional(),
  sendSigninVerificationEmail: convertedBoolean.optional(),
});
export type SessionReauthRequest = z.infer<typeof sessionReauthRequestSchema>;

/** POST /session/reauth */
export const sessionReauthResponseSchema = z.strictObject({
  uid: z.string().regex(HEX_STRING),
  keyFetchToken: z.string().regex(HEX_STRING).optional(),
  verificationMethod: z.string().min(1).optional(),
  verificationReason: z.string().min(1).optional(),
  emailVerified: z.boolean(),
  sessionVerified: z.boolean(),
  authAt: z.number().int().optional(),
  metricsEnabled: z.boolean(),
  /** Deprecated: emailVerified && sessionVerified. */
  verified: z.boolean(),
});
export type SessionReauthResponse = z.infer<typeof sessionReauthResponseSchema>;

/** POST /session/verify_code */
export const sessionVerifyCodeRequestSchema = z.object({
  // Joi compiled the bare DIGITS regex to an optional string.
  code: z
    .string()
    .regex(/^[0-9]+$/)
    .optional(),
  service: service.optional(),
  scopes: z
    .array(
      z
        .string()
        .max(256)
        .regex(/^[a-zA-Z0-9 _/.:-]*$/)
    )
    .default([]),
  // The `marketingOptIn` is safe to remove after train-167+
  marketingOptIn: convertedBoolean.optional(),
  newsletters,
  metricsContext,
});
export type SessionVerifyCodeRequest = z.infer<
  typeof sessionVerifyCodeRequestSchema
>;

/** POST /session/verify_code and /session/resend_code */
export const sessionVerifyCodeResponseSchema = z.strictObject({});
export type SessionVerifyCodeResponse = z.infer<
  typeof sessionVerifyCodeResponseSchema
>;

/**
 * POST /session/destroy. Firefox desktop sends no body, so the payload can be
 * null or missing.
 */
export const sessionDestroyRequestSchema = z
  .object({
    customSessionTokenHandle: z
      .string()
      .length(64)
      .regex(HEX_STRING)
      .optional()
      .describe(
        'Opaque handle (from the sessions list) of the session token to destroy.'
      ),
  })
  .nullish();
export type SessionDestroyRequest = z.infer<typeof sessionDestroyRequestSchema>;

/** GET /session/status */
export const sessionStatusResponseSchema = z.strictObject({
  state: z.string().min(1),
  uid: z.string().regex(HEX_STRING),
  details: z
    .strictObject({
      accountEmailVerified: z.boolean().optional(),
      sessionVerificationMethod: z.string().min(1).nullable().optional(),
      sessionVerified: z.boolean().optional(),
      sessionVerificationMeetsMinimumAAL: z.boolean().optional(),
      /** Deprecated: accountEmailVerified && sessionVerified. */
      verified: z.boolean().optional(),
    })
    .optional(),
});
export type SessionStatusResponse = z.infer<typeof sessionStatusResponseSchema>;

/** POST /session/duplicate. iOS and Android send `{ reason: 'migration' }`. */
export const sessionDuplicateRequestSchema = z.object({
  reason: z.string().min(1).max(16).optional(),
});
export type SessionDuplicateRequest = z.infer<
  typeof sessionDuplicateRequestSchema
>;

/**
 * POST /session/duplicate. The handler always sets `verified` and `authAt`,
 * and the iOS and Android clients require them.
 */
export const sessionDuplicateResponseSchema = z.strictObject({
  uid: z.string().regex(HEX_STRING),
  sessionToken: z.string().regex(HEX_STRING),
  authAt: z.number().int().optional(),
  emailVerified: z.boolean().optional(),
  sessionVerified: z.boolean().optional(),
  verificationMethod: z.string().min(1).nullable().optional(),
  verificationReason: z.string().min(1).nullable().optional(),
  /** Deprecated: emailVerified && sessionVerified. */
  verified: z.boolean().optional(),
});
export type SessionDuplicateResponse = z.infer<
  typeof sessionDuplicateResponseSchema
>;
