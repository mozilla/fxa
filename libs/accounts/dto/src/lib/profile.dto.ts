/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

// profile-server does not validate with these yet: it runs plain Node and
// cannot load this lib. A profile-server test keeps its Joi keys in sync.

// profile-server ids are lowercase hex only (fxa-profile-server/lib/validate.js).
const avatarId = z
  .string()
  .regex(/^(?:[0-9a-f]{2})+$/)
  .length(32);

// Fields depend on the token scopes, so every field is optional.
/** GET /v1/profile */
export const profileResponseSchema = z.strictObject({
  email: z.string().nullable().optional(),
  additionalEmails: z.array(z.string()).optional(),
  uid: z.string().nullable().optional(),
  avatar: z.string().nullable().optional(),
  avatarDefault: z.boolean().nullable().optional(),
  displayName: z.string().nullable().optional(),
  locale: z.string().nullable().optional(),
  amrValues: z.array(z.string()).nullable().optional(),
  twoFactorAuthentication: z.boolean().nullable().optional(),
  subscriptions: z.array(z.string()).optional(),
  metricsEnabled: z.boolean().optional(),
  sub: z.string().nullable().optional(),
  accountDisabledAt: z.number().optional(),
  accountLockedAt: z.number().optional(),
});
export type ProfileResponse = z.infer<typeof profileResponseSchema>;

/** GET /v1/avatar */
export const avatarResponseSchema = z.strictObject({
  id: avatarId.optional(),
  avatarDefault: z.boolean().optional(),
  avatar: z.string().max(256).optional(),
});
export type AvatarResponse = z.infer<typeof avatarResponseSchema>;

/** POST /v1/avatar/upload */
export const avatarUploadResponseSchema = z.strictObject({
  id: avatarId.optional(),
  url: z.string(),
});
export type AvatarUploadResponse = z.infer<typeof avatarUploadResponseSchema>;

/** POST /v1/display_name */
export const displayNameRequestSchema = z.object({
  displayName: z
    .string()
    .max(256)
    .regex(
      /^(?:[^\u0000-\u001F\u007F\u0080-\u009F\u2028-\u2029\uE000-\uF8FF\uFFF9-\uFFFC\uFFFE-\uFFFF])*$/
    ),
});
export type DisplayNameRequest = z.infer<typeof displayNameRequestSchema>;
