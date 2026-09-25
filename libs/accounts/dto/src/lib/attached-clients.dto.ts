/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { convertedNumber, hexString } from './primitives';

const deviceLocation = z.strictObject({
  city: z.string().nullable().optional(),
  country: z.string().nullable().optional(),
  state: z.string().nullable().optional(),
  stateCode: z.string().nullable().optional(),
});

// Firefox iOS requires deviceType, isCurrentSession and userAgent; desktop
// reads clientId and lastAccessTime.
export const attachedClientSchema = z.strictObject({
  clientId: hexString.nullable(),
  deviceId: hexString.length(32).nullable(),
  sessionTokenId: hexString.nullable(),
  refreshTokenId: hexString.nullable(),
  isCurrentSession: z.boolean(),
  deviceType: z.string().max(16).nullable(),
  name: z.string().max(255).nullable(),
  createdTime: z.number().min(0).nullable(),
  createdTimeFormatted: z.string().optional(),
  lastAccessTime: z.number().min(0).nullable(),
  lastAccessTimeFormatted: z.string().optional(),
  approximateLastAccessTime: z.number().min(0).optional(),
  approximateLastAccessTimeFormatted: z.string().optional(),
  scope: z
    .array(
      z
        .string()
        .max(256)
        .regex(/^[a-zA-Z0-9 _/.:-]*$/)
    )
    .nullable(),
  location: deviceLocation.optional(),
  userAgent: z.string().max(255),
  os: z.string().max(255).nullable().optional(),
});
export type AttachedClient = z.infer<typeof attachedClientSchema>;

/** GET /account/attached_clients */
export const attachedClientsResponseSchema = z.array(attachedClientSchema);
export type AttachedClientsResponse = z.infer<
  typeof attachedClientsResponseSchema
>;

/** GET /account/attached_clients query */
export const attachedClientsQuerySchema = z.object({
  filterIdleDevicesTimestamp: convertedNumber(z.number())
    .optional()
    .describe(
      'Filter device list to only show devices active since UTC timestamp.'
    ),
});
export type AttachedClientsQuery = z.infer<typeof attachedClientsQuerySchema>;
