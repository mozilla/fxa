/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { e164PhoneNumber, maskedPhoneNumber } from './primitives';

/** POST /recovery_phone/create, /mfa/recovery_phone/create */
export const recoveryPhoneCreateRequestSchema = z.object({
  phoneNumber: e164PhoneNumber,
});
export type RecoveryPhoneCreateRequest = z.input<
  typeof recoveryPhoneCreateRequestSchema
>;

/**
 * POST /recovery_phone/confirm, /mfa/recovery_phone/confirm,
 * /recovery_phone/signin/confirm. `code` is optional in the Joi schema these
 * replace.
 */
export const recoveryPhoneCodeRequestSchema = z.object({
  code: z.string().min(6).max(8).optional(),
});
export type RecoveryPhoneCodeRequest = z.input<
  typeof recoveryPhoneCodeRequestSchema
>;

/** GET /recovery_phone */
export const recoveryPhoneGetResponseSchema = z.strictObject({
  exists: z.boolean(),
  phoneNumber: maskedPhoneNumber,
  nationalFormat: maskedPhoneNumber,
});
export type RecoveryPhoneGetResponse = z.infer<
  typeof recoveryPhoneGetResponseSchema
>;

// The responses below are not validated by the server; the handlers in
// fxa-auth-server/lib/routes/recovery-phone.ts return these shapes.

export type RecoveryPhoneStatus = 'success' | 'failure';

/** Response of POST /recovery_phone/create, /mfa/recovery_phone/create */
export type RecoveryPhoneCreateResponse = {
  status: RecoveryPhoneStatus;
  nationalFormat?: string | null;
};

/**
 * Response of POST /recovery_phone/confirm, /mfa/recovery_phone/confirm and
 * /mfa/recovery_phone/change. `phoneNumber` is the full, unmasked number.
 */
export type RecoveryPhoneConfirmResponse = {
  status: RecoveryPhoneStatus;
  phoneNumber?: string;
  nationalFormat?: string | null;
};

/** Response of the send_code and signin/reset_password confirm routes. */
export type RecoveryPhoneStatusResponse = { status: RecoveryPhoneStatus };

/** Body of POST /mfa/recovery_phone/change and /recovery_phone/reset_password/confirm. Not validated by the server. */
export type RecoveryPhoneUnvalidatedCodeRequest = { code: string };
