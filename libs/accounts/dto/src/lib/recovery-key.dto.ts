/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { displaySafeUnicode, hexString } from './primitives';

const recoveryKeyId = hexString.max(32);

/** POST /recoveryKey, /mfa/recoveryKey */
export const createRecoveryKeyRequestSchema = z.object({
  recoveryKeyId: recoveryKeyId.optional(),
  // The Joi pattern is unanchored: one letter, digit or dot anywhere passes.
  recoveryData: z
    .string()
    .regex(/[a-zA-Z0-9.]/)
    .max(1024),
  // Deprecated, ignored: keys are always created enabled.
  enabled: z.boolean().default(true),
  replaceKey: z.boolean().default(false),
});
export type CreateRecoveryKeyRequest = z.input<
  typeof createRecoveryKeyRequestSchema
>;

/** Params of GET /recoveryKey/{recoveryKeyId} */
export const recoveryKeyParamsSchema = z.object({
  recoveryKeyId: recoveryKeyId.optional(),
});

/** Response of GET /recoveryKey/{recoveryKeyId}. Not validated by the server. */
export type RecoveryKeyDataResponse = { recoveryData: string };

/** Body of POST /recoveryKey/exists. Legacy clients post { email }. */
export const recoveryKeyExistsRequestSchema = z
  .object({})
  .nullable()
  .optional();

/** POST /recoveryKey/exists */
export const recoveryKeyExistsResponseSchema = z.strictObject({
  exists: z.boolean(),
  hint: z.string().nullable().optional(),
  estimatedSyncDeviceCount: z.number(),
});
export type RecoveryKeyExistsResponse = z.infer<
  typeof recoveryKeyExistsResponseSchema
>;

/** POST /recoveryKey/hint */
export const recoveryKeyHintRequestSchema = z.object({
  hint: displaySafeUnicode.max(255).optional(),
});
export type RecoveryKeyHintRequest = z.input<
  typeof recoveryKeyHintRequestSchema
>;
