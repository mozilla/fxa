/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { digits } from './primitives';

// The allowed actions and code length come from server config.
const action = (actions: readonly string[]) =>
  z.string().refine((value) => actions.includes(value));

/** POST /mfa/otp/request */
export const mfaOtpRequestSchema = (actions: readonly string[]) =>
  z.object({ action: action(actions) });
export type MfaOtpRequest = { action: string };

/** POST /mfa/otp/verify. `code` is optional in the Joi schema it replaces. */
export const mfaOtpVerifyRequestSchema = (
  actions: readonly string[],
  codeLength: number
) =>
  z.object({
    code: digits.length(codeLength).optional(),
    action: action(actions),
  });
export type MfaOtpVerifyRequest = { code?: string; action: string };

/** Response of POST /mfa/otp/verify */
export const mfaOtpVerifyResponseSchema = z.strictObject({
  accessToken: z.string(),
});
export type MfaOtpVerifyResponse = z.infer<typeof mfaOtpVerifyResponseSchema>;

/** Response of POST /mfa/otp/request. Not validated by the server. */
export type MfaOtpRequestResponse = { status: 'success' | 'failure' };
