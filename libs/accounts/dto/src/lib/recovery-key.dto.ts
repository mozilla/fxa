/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import {
  convertedBoolean,
  DISPLAY_SAFE_UNICODE,
  HEX_STRING,
} from './primitives';

const recoveryKeyId = z.string().max(32).regex(HEX_STRING);

/** POST /recoveryKey/exists. Legacy clients post { email }; z.object strips it. */
export const recoveryKeyExistsRequestSchema = z
  .object({})
  .nullable()
  .optional();
export type RecoveryKeyExistsRequest = z.infer<
  typeof recoveryKeyExistsRequestSchema
>;

/** POST /recoveryKey/exists */
export const recoveryKeyExistsResponseSchema = z.strictObject({
  exists: z.boolean(),
  hint: z.string().nullable().optional(),
  estimatedSyncDeviceCount: z.number().optional(),
});
export type RecoveryKeyExistsResponse = z.infer<
  typeof recoveryKeyExistsResponseSchema
>;

/** POST /recoveryKey and /mfa/recoveryKey */
export const recoveryKeyCreateRequestSchema = z.object({
  recoveryKeyId: recoveryKeyId.optional(),
  recoveryData: z
    .string()
    .max(1024)
    .regex(/[a-zA-Z0-9.]/),
  // Deprecated, ignored: keys are always created enabled.
  enabled: convertedBoolean.default(true),
  replaceKey: convertedBoolean.default(false),
});
export type RecoveryKeyCreateRequest = z.infer<
  typeof recoveryKeyCreateRequestSchema
>;

/** GET /recoveryKey/{recoveryKeyId} */
export const recoveryKeyParamsSchema = z.object({
  recoveryKeyId: recoveryKeyId.optional(),
});
export type RecoveryKeyParams = z.infer<typeof recoveryKeyParamsSchema>;

/** GET /recoveryKey/{recoveryKeyId} */
export const recoveryKeyGetResponseSchema = z.strictObject({
  // The column is nullable, and the route returns legacy null rows as is.
  recoveryData: z.string().nullable(),
});
export type RecoveryKeyGetResponse = z.infer<
  typeof recoveryKeyGetResponseSchema
>;

/** POST /recoveryKey/hint */
export const recoveryKeyHintRequestSchema = z.object({
  // min(1): Joi strings reject ''.
  hint: z.string().min(1).max(255).regex(DISPLAY_SAFE_UNICODE).optional(),
});
export type RecoveryKeyHintRequest = z.infer<
  typeof recoveryKeyHintRequestSchema
>;

/** POST /recoveryKey, /mfa/recoveryKey and /recoveryKey/hint, DELETE /mfa/recoveryKey */
export const recoveryKeyUpdateResponseSchema = z.strictObject({});
export type RecoveryKeyUpdateResponse = z.infer<
  typeof recoveryKeyUpdateResponseSchema
>;
