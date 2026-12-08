/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { passkeyResponseSchema } from './passkey.dto';
import { maskedPhoneNumber } from './primitives';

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
