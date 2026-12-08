/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

// Type-only for fxa-settings: fxa-profile-server validates these with Joi.

/** Profile server GET /v1/profile */
export const profileResponseSchema = z.strictObject({
  email: z.string().nullish(),
  additionalEmails: z.array(z.string()).optional(),
  uid: z.string().nullish(),
  avatar: z.string().nullish(),
  avatarDefault: z.boolean().nullish(),
  displayName: z.string().nullish(),
  locale: z.string().nullish(),
  amrValues: z.array(z.string()).nullish(),
  twoFactorAuthentication: z.boolean().nullish(),
  subscriptions: z.array(z.string()).optional(),
  metricsEnabled: z.boolean().optional(),
  sub: z.string().nullish(),
  accountDisabledAt: z.number().optional(),
  accountLockedAt: z.number().optional(),
});
export type ProfileResponse = z.infer<typeof profileResponseSchema>;

const avatarId = z
  .string()
  .regex(/^[0-9a-fA-F]+$/)
  .length(32);

/** Profile server GET /v1/avatar */
export const avatarResponseSchema = z.strictObject({
  id: avatarId.optional(),
  avatarDefault: z.boolean().optional(),
  avatar: z.string().max(256).optional(),
});
export type AvatarResponse = z.infer<typeof avatarResponseSchema>;

/** Profile server POST /v1/avatar/upload */
export const avatarUploadResponseSchema = z.strictObject({
  id: avatarId.optional(),
  url: z.string(),
});
export type AvatarUploadResponse = z.infer<typeof avatarUploadResponseSchema>;

/** Profile server POST /v1/display_name and DELETE /v1/avatar/{id} */
export const profileEmptyResponseSchema = z.strictObject({});
export type ProfileEmptyResponse = z.infer<typeof profileEmptyResponseSchema>;
