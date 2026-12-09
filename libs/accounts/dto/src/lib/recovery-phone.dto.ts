/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { maskedPhoneNumber } from './primitives';

/** GET /recovery_phone */
export const recoveryPhoneGetResponseSchema = z.strictObject({
  exists: z.boolean(),
  phoneNumber: maskedPhoneNumber,
  nationalFormat: maskedPhoneNumber,
});
export type RecoveryPhoneGetResponse = z.infer<
  typeof recoveryPhoneGetResponseSchema
>;

// Port of the auth server's `validators.E164_NUMBER`.
const e164PhoneNumber = z.string().regex(/^\+[1-9]\d{1,14}$/);

const recoveryPhoneStatus = z.enum(['success', 'failure']);

/** POST /recovery_phone/create and /mfa/recovery_phone/create */
export const recoveryPhoneCreateRequestSchema = z.object({
  phoneNumber: e164PhoneNumber,
});
export type RecoveryPhoneCreateRequest = z.infer<
  typeof recoveryPhoneCreateRequestSchema
>;

/**
 * POST /recovery_phone/create and /mfa/recovery_phone/create. nationalFormat
 * is the number the client just sent, so it is not masked.
 */
export const recoveryPhoneCreateResponseSchema = z.strictObject({
  status: recoveryPhoneStatus,
  nationalFormat: z.string().nullable().optional(),
});
export type RecoveryPhoneCreateResponse = z.infer<
  typeof recoveryPhoneCreateResponseSchema
>;

/** POST /recovery_phone/confirm and /mfa/recovery_phone/confirm */
export const recoveryPhoneConfirmRequestSchema = z.object({
  code: z.string().min(6).max(8).optional(),
});
export type RecoveryPhoneConfirmRequest = z.infer<
  typeof recoveryPhoneConfirmRequestSchema
>;

/**
 * POST /recovery_phone/confirm, /mfa/recovery_phone/confirm and
 * /mfa/recovery_phone/change. The handlers return the full number the user
 * just confirmed, so these fields are not masked.
 */
export const recoveryPhoneConfirmResponseSchema = z.strictObject({
  status: recoveryPhoneStatus,
  phoneNumber: z.string().optional(),
  nationalFormat: z.string().optional(),
});
export type RecoveryPhoneConfirmResponse = z.infer<
  typeof recoveryPhoneConfirmResponseSchema
>;

/** DELETE /mfa/recovery_phone */
export const recoveryPhoneDeleteResponseSchema = z.strictObject({});
export type RecoveryPhoneDeleteResponse = z.infer<
  typeof recoveryPhoneDeleteResponseSchema
>;

/** POST /recovery_phone/reset_password/confirm. */
export const recoveryPhoneResetPasswordConfirmRequestSchema = z.object({
  code: z.string().optional(),
});
export type RecoveryPhoneResetPasswordConfirmRequest = z.infer<
  typeof recoveryPhoneResetPasswordConfirmRequestSchema
>;

/** POST /recovery_phone/signin/* and /recovery_phone/reset_password/* */
export const recoveryPhoneStatusResponseSchema = z.strictObject({
  status: recoveryPhoneStatus,
});
export type RecoveryPhoneStatusResponse = z.infer<
  typeof recoveryPhoneStatusResponseSchema
>;
