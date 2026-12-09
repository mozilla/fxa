/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { passkeyResponseSchema } from './passkey.dto';
import {
  convertedBoolean,
  email,
  HEX_STRING,
  hexOfLength,
  maskedPhoneNumber,
  metricsContext,
  service,
} from './primitives';
import {
  sessionReauthQuerySchema,
  sessionReauthRequestSchema,
  sessionReauthResponseSchema,
  verificationMethod,
} from './session.dto';

const hexString = z.string().regex(HEX_STRING);
const hex64 = hexOfLength(64);
// Same as VX_REGEX in the auth server's lib/routes/utils/client-key-stretch.ts.
const clientSalt = z
  .string()
  .regex(
    /^identity\.mozilla\.com\/picl\/v1\/quickStretch:|^identity\.mozilla\.com\/picl\/v1\/quickStretchV2:/
  );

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

/** POST /account/create */
export const accountCreateQuerySchema = z.object({
  keys: convertedBoolean.optional(),
  service: service.optional(),
});
export type AccountCreateQuery = z.infer<typeof accountCreateQuerySchema>;

/**
 * POST /account/create. The auth server adds its checks for `email` and
 * `redirectTo`.
 */
export const accountCreateRequestSchema = z
  .object({
    email,
    authPW: hex64,
    authPWVersion2: hex64.optional(),
    wrapKb: hex64.optional(),
    wrapKbVersion2: hex64.optional(),
    clientSalt: clientSalt.optional(),
    service: service.optional(),
    redirectTo: z.string().min(1).max(2048).optional(),
    resume: z.string().min(1).max(2048).optional(),
    metricsContext,
    style: z.string().min(1).optional(),
    verificationMethod: verificationMethod.optional(),
  })
  // The v2 key set comes all together or not at all.
  .refine((v) => {
    const sent = [v.authPWVersion2, v.wrapKb, v.wrapKbVersion2, v.clientSalt];
    return sent.every((x) => x === undefined) || !sent.includes(undefined);
  });
export type AccountCreateRequest = z.infer<typeof accountCreateRequestSchema>;

/** POST /account/create */
export const accountCreateResponseSchema = z.strictObject({
  uid: hexString,
  sessionToken: hexString,
  keyFetchToken: hexString.optional(),
  keyFetchTokenVersion2: hexString.optional(),
  authAt: z.number().int().optional(),
  verificationMethod: verificationMethod.optional(),
});
export type AccountCreateResponse = z.infer<typeof accountCreateResponseSchema>;

/** POST /account/login. Same keys as POST /session/reauth. */
export const accountLoginQuerySchema = sessionReauthQuerySchema;
export type AccountLoginQuery = z.infer<typeof accountLoginQuerySchema>;

/** POST /account/login. Same keys as POST /session/reauth. */
export const accountLoginRequestSchema = sessionReauthRequestSchema;
export type AccountLoginRequest = z.infer<typeof accountLoginRequestSchema>;

/** POST /account/login */
export const accountLoginResponseSchema = sessionReauthResponseSchema.extend({
  sessionToken: hexString,
  keyFetchTokenVersion2: hexString.optional(),
});
export type AccountLoginResponse = z.infer<typeof accountLoginResponseSchema>;

/** GET /account/keys. Firefox desktop checks the bundle HMAC. */
export const accountKeysResponseSchema = z.strictObject({
  bundle: hexString.optional(),
});
export type AccountKeysResponse = z.infer<typeof accountKeysResponseSchema>;

/** POST /account/reset */
export const accountResetQuerySchema = z.object({
  keys: convertedBoolean.optional(),
});
export type AccountResetQuery = z.infer<typeof accountResetQuerySchema>;

/** POST /account/reset */
export const accountResetRequestSchema = z
  .object({
    authPW: hex64,
    authPWVersion2: hex64.optional(),
    wrapKb: hex64.optional(),
    wrapKbVersion2: hex64.optional(),
    clientSalt: clientSalt.optional(),
    recoveryKeyId: z.string().max(32).regex(HEX_STRING).optional(),
    sessionToken: convertedBoolean.optional(),
    isFirefoxMobileClient: convertedBoolean.optional(),
    includeRecoveryKeyPrompt: convertedBoolean.optional(),
  })
  // A v2 reset needs the whole v2 key set. A v1 reset sends wrapKb only with
  // a recovery key, and a recovery key only with wrapKb.
  .refine((v) =>
    v.authPWVersion2
      ? !!(v.wrapKb && v.wrapKbVersion2 && v.clientSalt)
      : !v.recoveryKeyId === !v.wrapKb
  );
export type AccountResetRequest = z.infer<typeof accountResetRequestSchema>;

/** POST /account/destroy. The auth server adds its email checks. */
export const accountDestroyRequestSchema = z.object({
  email,
  authPW: hex64,
  originalLoginEmail: email.optional(),
});
export type AccountDestroyRequest = z.infer<typeof accountDestroyRequestSchema>;
