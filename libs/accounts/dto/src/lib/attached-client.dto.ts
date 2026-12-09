/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { convertedNumber } from './primitives';

const hexString = z.string().regex(/^(?:[a-fA-F0-9]{2})+$/);

// Values of the Sync disconnect survey in Settings > Connected Services.
const DISCONNECT_REASONS = [
  'suspicious',
  'lost',
  'old',
  'duplicate',
  'no',
  'no-reason',
] as const;

const IDENTIFIERS = [
  'clientId',
  'sessionTokenHandle',
  'refreshTokenId',
  'deviceId',
] as const;

/** POST /account/attached_client/destroy */
export const attachedClientDestroyRequestSchema = z
  .object({
    clientId: hexString.length(16).nullable().optional(),
    sessionTokenHandle: hexString.nullable().optional(),
    refreshTokenId: hexString.length(64).nullable().optional(),
    deviceId: hexString.length(32).nullable().optional(),
    reason: z.enum(DISCONNECT_REASONS).optional(),
  })
  // A null identifier counts as present; only undefined is absent.
  .superRefine((value, ctx) => {
    if (IDENTIFIERS.every((key) => value[key] === undefined)) {
      ctx.addIssue({ code: 'custom', path: [], message: 'missing identifier' });
    }
    if (value.refreshTokenId !== undefined && value.clientId === undefined) {
      ctx.addIssue({
        code: 'custom',
        path: ['clientId'],
        message: 'missing peer',
      });
    }
  });
export type AttachedClientDestroyRequest = z.input<
  typeof attachedClientDestroyRequestSchema
>;

/** POST /account/attached_client/destroy */
export const attachedClientDestroyResponseSchema = z.strictObject({});
export type AttachedClientDestroyResponse = z.infer<
  typeof attachedClientDestroyResponseSchema
>;

/** GET /account/attached_clients */
export const attachedClientsQuerySchema = z.object({
  filterIdleDevicesTimestamp: convertedNumber(z.number())
    .optional()
    .describe(
      'Filter device list to only show devices active since UTC timestamp.'
    ),
});

// Same set as VALID_SCOPE_VALUE in @fxa/accounts/oauth, plus ''.
const storedScope = z
  .string()
  .max(256)
  .regex(/^[\x21\x23-\x5B\x5D-\x7E]*$/);
const timestamp = z.number().min(0);
// Empty strings are not valid location values.
const locationField = z.string().min(1).nullable().optional();

/** GET /account/attached_clients */
export const attachedClientsResponseSchema = z.array(
  z.strictObject({
    clientId: hexString.nullable(),
    deviceId: hexString.length(32).nullable(),
    sessionTokenHandle: hexString.nullable(),
    refreshTokenId: hexString.nullable(),
    isCurrentSession: z.boolean(),
    // True when the device registered send-tab, which needs the Sync key; not proof it syncs.
    isSyncCapable: z.boolean(),
    deviceType: z.string().min(1).max(16).nullable(),
    name: z.string().max(255).nullable(),
    createdTime: timestamp.nullable(),
    createdTimeFormatted: z.string().optional(),
    lastAccessTime: timestamp.nullable(),
    lastAccessTimeFormatted: z.string().optional(),
    approximateLastAccessTime: timestamp.optional(),
    approximateLastAccessTimeFormatted: z.string().optional(),
    scope: z.array(storedScope).nullable(),
    location: z
      .strictObject({
        city: locationField,
        country: locationField,
        state: locationField,
        stateCode: locationField,
      })
      .optional(),
    userAgent: z.string().max(255),
    os: z.string().max(255).nullable().optional(),
  })
);
export type AttachedClientsResponse = z.infer<
  typeof attachedClientsResponseSchema
>;
export type AttachedClient = AttachedClientsResponse[number];
