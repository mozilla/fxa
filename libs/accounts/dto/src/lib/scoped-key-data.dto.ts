/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { hexToken, oauthClientId, scope, scopeSet } from './primitives';

/** POST /account/scoped-key-data */
export const scopedKeyDataRequestSchema = z.object({
  client_id: oauthClientId,
  scope: scopeSet,
  assertion: z.never().optional(),
});
export type ScopedKeyDataRequest = z.input<typeof scopedKeyDataRequestSchema>;

/** POST /account/scoped-key-data, keyed by scope. */
export const scopedKeyDataResponseSchema = z.record(
  z.string(),
  z.strictObject({
    identifier: scope,
    keyRotationSecret: hexToken,
    keyRotationTimestamp: z.number(),
  })
);
export type ScopedKeyDataResponse = z.infer<typeof scopedKeyDataResponseSchema>;
