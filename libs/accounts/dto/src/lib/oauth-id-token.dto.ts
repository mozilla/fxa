/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { convertedNumber } from './primitives';

/** POST /oauth/id-token-verify */
export const idTokenVerifyRequestSchema = z.object({
  client_id: z.string().min(1),
  id_token: z.string().min(1),
  expiry_grace_period: convertedNumber(z.number()).default(0),
});
export type IdTokenVerifyRequest = z.input<typeof idTokenVerifyRequestSchema>;

/** POST /oauth/id-token-verify. Loose, because the claims come from the ID token. */
export const idTokenVerifyResponseSchema = z.looseObject({
  acr: z.string().optional(),
  aud: z.string().optional(),
  alg: z.string().optional(),
  at_hash: z.string().optional(),
  amr: z.array(z.string()).optional(),
  exp: z.number().optional(),
  'fxa-aal': z.number().optional(),
  iat: z.number().optional(),
  iss: z.string().optional(),
  sub: z.string().optional(),
});
export type IdTokenVerifyResponse = z.infer<typeof idTokenVerifyResponseSchema>;
