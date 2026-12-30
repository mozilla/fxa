/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { HEX_STRING, metricsContext, service } from './primitives';

/** POST /linked_account/login */
export const linkedAccountLoginRequestSchema = z.object({
  idToken: z
    .string()
    .max(2048)
    .regex(/^([a-zA-Z0-9\-_]+)\.([a-zA-Z0-9\-_]+)\.([a-zA-Z0-9\-_]+)$/)
    .optional(),
  provider: z.string().min(1).max(256),
  code: z.string().min(1).optional(),
  // PKCE code_verifier (RFC 7636 4.1), sent by the oidc provider's flow
  codeVerifier: z
    .string()
    .regex(/^[A-Za-z0-9\-._~]{43,128}$/)
    .optional(),
  // The iss authorization response parameter (RFC 9207), when there is one
  iss: z.string().min(1).max(2048).optional(),
  metricsContext,
  service: service.optional(),
});
export type LinkedAccountLoginRequest = z.infer<
  typeof linkedAccountLoginRequestSchema
>;

/** POST /linked_account/login */
export const linkedAccountLoginResponseSchema = z.strictObject({
  uid: z.string().regex(HEX_STRING),
  sessionToken: z.string().regex(HEX_STRING),
  providerUid: z.string().min(1),
  email: z.string().min(1),
  verificationMethod: z.string().min(1).optional(),
});
export type LinkedAccountLoginResponse = z.infer<
  typeof linkedAccountLoginResponseSchema
>;

/** POST /linked_account/unlink */
export const linkedAccountUnlinkRequestSchema = z.object({
  provider: z.string().min(1).max(256),
});
export type LinkedAccountUnlinkRequest = z.infer<
  typeof linkedAccountUnlinkRequestSchema
>;

/** POST /linked_account/unlink */
export const linkedAccountUnlinkResponseSchema = z.strictObject({
  success: z.boolean(),
});
export type LinkedAccountUnlinkResponse = z.infer<
  typeof linkedAccountUnlinkResponseSchema
>;
