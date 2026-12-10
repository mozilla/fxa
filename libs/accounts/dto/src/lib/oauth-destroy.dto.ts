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

/**
 * POST /destroy on the OAuth server. With `basicAuth`, the Authorization header
 * carries the client credentials, so the body must not.
 */
export const oauthServerDestroyRequestSchemaFor = (
  { clientId, clientSecret, token }: OAuthHexLengths,
  { basicAuth }: { basicAuth: boolean }
) =>
  z.preprocess(
    // Joi .rename('token', 'access_token').
    (value, ctx) => {
      if (!value || typeof value !== 'object' || !('token' in value)) {
        return value;
      }
      const { token: accessToken, ...rest } = value as Record<string, unknown>;
      if ('access_token' in rest) {
        // Joi failed a rename collision at the payload root.
        ctx.addIssue({ code: 'custom', path: [] });
        return value;
      }
      return { ...rest, access_token: accessToken };
    },
    z
      .object({
        client_id: basicAuth
          ? z.never().optional()
          : lowerHexOfLength(clientId).optional(),
        // Accepted and ignored without a client_id, for old clients.
        client_secret: basicAuth
          ? z.never().optional()
          : z.union([lowerHexOfLength(clientSecret), z.literal('')]).optional(),
        access_token: oauthAccessToken(token).optional(),
        refresh_token: lowerHexOfLength(token).optional(),
        refresh_token_id: lowerHexOfLength(token).optional(),
        token: z.never().optional(),
      })
      // Joi .xor('access_token', 'refresh_token', 'refresh_token_id').
      .refine(
        (value) =>
          [
            value.access_token,
            value.refresh_token,
            value.refresh_token_id,
          ].filter((v) => v !== undefined).length === 1
      )
  );

/** POST /destroy on the OAuth server. */
export const oauthServerDestroyResponseSchema = z.strictObject({});
