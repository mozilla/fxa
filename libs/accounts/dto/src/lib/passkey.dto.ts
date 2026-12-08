/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/;

// WebAuthn L2 caps a credential ID at 1023 bytes, 1364 base64url chars.
const base64urlCredentialId = z.string().max(1364).regex(BASE64URL_PATTERN);

/** Shape of a passkey as returned by the passkey and `/account` routes. */
export const passkeyResponseSchema = z.strictObject({
  credentialId: base64urlCredentialId,
  name: z.string().min(1),
  createdAt: z.number(),
  lastUsedAt: z.number().nullable(),
  transports: z.array(z.string().min(1)),
  aaguid: z
    .string()
    .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i),
  backupEligible: z.boolean(),
  backupState: z.boolean(),
  prfEnabled: z.boolean(),
  // Optional: only the routes that list passkeys resolve wrap state.
  hasPasswordlessSync: z.boolean().optional(),
});
export type PasskeyResponse = z.infer<typeof passkeyResponseSchema>;

/** GET /passkeys */
export const passkeyListResponseSchema = z.array(passkeyResponseSchema);
export type PasskeyListResponse = z.infer<typeof passkeyListResponseSchema>;

/** Path params of PATCH and DELETE /passkey/{credentialId} and GET /passkey/wraps/{credentialId}. */
export const passkeyCredentialIdParamsSchema = z.object({
  credentialId: base64urlCredentialId,
});
export type PasskeyCredentialIdParams = z.infer<
  typeof passkeyCredentialIdParamsSchema
>;

/** PATCH /passkey/{credentialId} */
export const passkeyRenameRequestSchema = z.object({
  name: z.string().min(1).max(255),
});
export type PasskeyRenameRequest = z.infer<typeof passkeyRenameRequestSchema>;

/** DELETE /passkey/{credentialId} */
export const passkeyDeleteResponseSchema = z.strictObject({});
export type PasskeyDeleteResponse = z.infer<typeof passkeyDeleteResponseSchema>;

// A base64url string of exactly `bytes` decoded bytes.
const base64urlBytes = (bytes: number) =>
  z
    .string()
    .length(Math.ceil((bytes * 4) / 3))
    .regex(BASE64URL_PATTERN);

/** GET /passkey/wraps/{credentialId}. Widths match V1_WIDTHS in @fxa/accounts/passkey. */
export const passkeyWrapGetResponseSchema = z.strictObject({
  kdfSalt: base64urlBytes(32),
  keyWrapIv: base64urlBytes(12),
  wrappedKb: base64urlBytes(48),
  createdAt: z.number(),
});
export type PasskeyWrapGetResponse = z.infer<
  typeof passkeyWrapGetResponseSchema
>;
