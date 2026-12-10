/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import {
  DEFAULT_OAUTH_HEX_LENGTHS,
  hexToken,
  lowerHexOfLength,
  OAuthHexLengths,
  oauthAccessToken,
} from './primitives';

/** POST /oauth/destroy. Every other header is allowed and kept. */
export const oauthDestroyHeadersSchema = z.looseObject({
  authorization: z
    .string()
    .regex(/^Basic\s+([a-zA-Z0-9+=/]+)$/i)
    .optional(),
});

/** POST /oauth/destroy with no Authorization header. */
export const oauthDestroyRequestSchemaFor = ({
  clientId,
  clientSecret,
  token,
}: OAuthHexLengths) =>
  z.object({
    client_id: lowerHexOfLength(clientId),
    client_secret: lowerHexOfLength(clientSecret).optional(),
    token: z.union([oauthAccessToken(token), hexToken]).optional(),
    token_type_hint: z.string().min(1).max(64).optional(),
  });
export const oauthDestroyRequestSchema = oauthDestroyRequestSchemaFor(
  DEFAULT_OAUTH_HEX_LENGTHS
);
export type OAuthDestroyRequest = z.input<typeof oauthDestroyRequestSchema>;

/** POST /oauth/destroy with an Authorization header, which carries the client credentials. */
export const oauthDestroyBasicAuthRequestSchemaFor = (
  lengths: OAuthHexLengths
) =>
  oauthDestroyRequestSchemaFor(lengths).extend({
    client_id: z.never().optional(),
    client_secret: z.never().optional(),
  });
export const oauthDestroyBasicAuthRequestSchema =
  oauthDestroyBasicAuthRequestSchemaFor(DEFAULT_OAUTH_HEX_LENGTHS);
