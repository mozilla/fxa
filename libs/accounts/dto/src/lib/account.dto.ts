/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { passkeyResponseSchema } from './passkey.dto';
import {
  convertedBoolean,
  email,
  HEX_STRING,
  maskedPhoneNumber,
  service,
} from './primitives';

/** GET /account */
export const accountResponseSchema = z.strictObject({
  createdAt: z.number().optional(),
  passwordCreatedAt: z.number().optional(),
  metricsOptOutAt: z.number().nullable().optional(),
  hasPassword: z.boolean().optional(),
  emails: z
    .array(
      z.strictObject({
        email: z.string().min(1),
        isPrimary: z.boolean(),
        verified: z.boolean(),
      })
    )
    .optional(),
  linkedAccounts: z
    .array(
      z.strictObject({
        providerId: z.number(),
        authAt: z.number(),
        enabled: z.boolean(),
      })
    )
    .optional(),
  totp: z
    .strictObject({
      exists: z.boolean(),
      verified: z.boolean(),
    })
    .optional(),
  backupCodes: z
    .strictObject({
      hasBackupCodes: z.boolean(),
      count: z.number(),
    })
    .optional(),
  recoveryKey: z
    .strictObject({
      exists: z.boolean(),
      estimatedSyncDeviceCount: z.number().optional(),
    })
    .optional(),
  recoveryPhone: z
    .strictObject({
      exists: z.boolean(),
      phoneNumber: maskedPhoneNumber,
      nationalFormat: maskedPhoneNumber,
      available: z.boolean(),
    })
    .optional(),
  securityEvents: z
    .array(
      z.strictObject({
        name: z.string().min(1),
        createdAt: z.number(),
        verified: z.boolean(),
      })
    )
    .optional(),
  passkeys: z.array(passkeyResponseSchema).optional(),
});
export type AccountResponse = z.infer<typeof accountResponseSchema>;

/** GET /account/emails */
export const accountEmailsResponseSchema = z.strictObject({
  originalEmail: z.string().min(1),
  primaryEmail: z.string().min(1),
});
export type AccountEmailsResponse = z.infer<typeof accountEmailsResponseSchema>;

/** GET /account/profile. fxa-profile-server reads this shape. */
export const accountProfileResponseSchema = z.strictObject({
  email: z.string().min(1).optional(),
  additionalEmails: z.array(z.string().min(1)).optional(),
  locale: z.string().min(1).nullable().optional(),
  authenticationMethods: z.array(z.string().min(1)).optional(),
  authenticatorAssuranceLevel: z.number().min(0).optional(),
  // Keyed by OAuth client ID, so the keys cannot be listed.
  subscriptionsByClientId: z.record(z.string(), z.unknown()).optional(),
  profileChangedAt: z.number().min(0).optional(),
  metricsEnabled: z.boolean().optional(),
  accountLockedAt: z.number().nullable().optional(),
  accountDisabledAt: z.number().nullable().optional(),
  keysChangedAt: z.number().nullable().optional(),
});
export type AccountProfileResponse = z.infer<
  typeof accountProfileResponseSchema
>;

/** POST /account/metrics_opt */
export const accountMetricsOptRequestSchema = z.object({
  state: z.enum(['in', 'out']),
});
export type AccountMetricsOptRequest = z.infer<
  typeof accountMetricsOptRequestSchema
>;

/** POST /account/metrics_opt */
export const accountMetricsOptResponseSchema = z.strictObject({});
export type AccountMetricsOptResponse = z.infer<
  typeof accountMetricsOptResponseSchema
>;

/** POST /account/email_bounce_status. The auth server adds its email check. */
export const accountEmailBounceStatusRequestSchema = z.object({ email });
export type AccountEmailBounceStatusRequest = z.infer<
  typeof accountEmailBounceStatusRequestSchema
>;

/** POST /account/email_bounce_status */
export const accountEmailBounceStatusResponseSchema = z.strictObject({
  hasHardBounce: z.boolean(),
});
export type AccountEmailBounceStatusResponse = z.infer<
  typeof accountEmailBounceStatusResponseSchema
>;

/** GET /account/status. The route checks that uid is present. */
export const accountStatusQuerySchema = z.object({
  uid: z.string().length(32).regex(HEX_STRING).optional(),
});
export type AccountStatusQuery = z.infer<typeof accountStatusQuerySchema>;

/** POST /account/status. The auth server adds its email check. */
export const accountStatusRequestSchema = z.object({
  email,
  thirdPartyAuthStatus: convertedBoolean.default(false),
  // Joi.any(): the handler reads it as truthy or falsy.
  checkDomain: z.unknown().optional(),
  clientId: z.string().min(1).optional(),
  service: service.optional(),
});
export type AccountStatusRequest = z.input<typeof accountStatusRequestSchema>;

/** POST /account/status */
export const accountStatusResponseSchema = z.strictObject({
  exists: z.boolean(),
  hasLinkedAccount: z.boolean().optional(),
  hasPassword: z.boolean().optional(),
  hasPasskey: z.boolean().optional(),
  invalidDomain: z.boolean().optional(),
  passwordlessSupported: z.boolean().optional(),
});
export type AccountStatusResponse = z.infer<typeof accountStatusResponseSchema>;
