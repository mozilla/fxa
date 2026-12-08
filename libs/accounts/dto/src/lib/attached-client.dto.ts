/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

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
