/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { email, HEX_STRING, metricsContext } from './primitives';

/** The auth server adds the configured code length. */
export const unblockCode = z
  .string()
  .min(1)
  .regex(/^[a-zA-Z0-9]*$/);

/** POST /account/login/send_unblock_code */
export const sendUnblockCodeRequestSchema = z.object({ email, metricsContext });
export type SendUnblockCodeRequest = z.infer<
  typeof sendUnblockCodeRequestSchema
>;

/** POST /account/login/reject_unblock_code */
export const rejectUnblockCodeRequestSchema = z.object({
  uid: z.string().max(32).regex(HEX_STRING),
  unblockCode,
});
export type RejectUnblockCodeRequest = z.infer<
  typeof rejectUnblockCodeRequestSchema
>;

/** POST /account/login/send_unblock_code and /reject_unblock_code */
export const unblockCodeResponseSchema = z.strictObject({});
export type UnblockCodeResponse = z.infer<typeof unblockCodeResponseSchema>;
