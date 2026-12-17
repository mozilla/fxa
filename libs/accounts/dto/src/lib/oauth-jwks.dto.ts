/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { convertedNumber } from './primitives';

const base64url = z.string().regex(/^[A-Za-z0-9-_]+$/);

/** Port of the auth server's PUBLIC_KEY_SCHEMA. Strict, so a private field such as d fails. */
const publicJwk = z.strictObject({
  kty: z.literal('RSA'),
  kid: z.string().min(1),
  n: base64url,
  e: base64url,
  alg: z.literal('RS256').optional(),
  use: z.literal('sig').optional(),
  // Startup's Joi check converts a numeric string but keeps the raw value.
  'fxa-createdAt': convertedNumber(z.number().int().min(0)).optional(),
});

/** GET /v1/jwks on the OAuth host */
export const oauthJwksResponseSchema = z.strictObject({
  keys: z.array(publicJwk),
});
