/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import {
  assertion,
  convertedBoolean,
  convertedNumber,
  DEFAULT_OAUTH_HEX_LENGTHS,
  hexToken,
  jwe,
  lowerHexOfLength,
  OAuthHexLengths,
  oauthAccessToken,
  oauthClientId,
  oauthClientSecret,
  ppidSeed,
  resourceUrl,
  scope,
  scopeSet,
  url,
} from './primitives';

const ttl = convertedNumber(z.number().positive()).optional();

const authorizationCodeGrant = z.object({
  grant_type: z.literal('authorization_code').default('authorization_code'),
  client_id: oauthClientId,
  client_secret: oauthClientSecret.optional(),
  code: hexToken,
  code_verifier: z
    .string()
    .regex(/^[A-Za-z0-9-._~]{43,128}$/)
    .optional(),
  redirect_uri: url.optional(),
  ttl,
  ppid_seed: ppidSeed,
  resource: resourceUrl.optional(),
  exclude_dau: convertedBoolean.default(false),
});

const refreshTokenGrant = z.object({
  grant_type: z.literal('refresh_token'),
  client_id: oauthClientId,
  client_secret: oauthClientSecret.optional(),
  refresh_token: hexToken,
  scope: scopeSet.optional(),
  ttl,
  ppid_seed: ppidSeed,
  resource: resourceUrl.optional(),
});

const credentialsGrant = z.object({
  grant_type: z.literal('fxa-credentials').default('fxa-credentials'),
  client_id: oauthClientId,
  scope: scopeSet.optional(),
  access_type: z.enum(['online', 'offline']).default('online'),
  exclude_dau: convertedBoolean.default(false),
  ttl,
  resource: resourceUrl.optional(),
  assertion: z.never().optional(),
  // A silent move from a session token to a refresh token, with no new-token email.
  reason: z.literal('token_migration').optional(),
});

export type OAuthCredentialsTokenRequest = z.input<typeof credentialsGrant>;

const tokenExchangeGrant = z.object({
  grant_type: z.literal('urn:ietf:params:oauth:grant-type:token-exchange'),
  subject_token: hexToken,
  subject_token_type: z.literal(
    'urn:ietf:params:oauth:token-type:refresh_token'
  ),
  scope: scopeSet,
});

/**
 * POST /oauth/token. Like the Joi alternatives, the first grant that matches
 * wins, so a payload with no grant_type is authorization_code when it has a
 * code, and fxa-credentials when it does not.
 */
export const oauthTokenRequestSchemaFor = ({
  clientId,
  clientSecret,
}: OAuthHexLengths) => {
  const client_id = lowerHexOfLength(clientId);
  const client_secret = lowerHexOfLength(clientSecret).optional();
  return z.union([
    authorizationCodeGrant
      .extend({ client_id, client_secret })
      // Exactly one of client_secret and code_verifier.
      .refine(
        (value) =>
          (value.client_secret === undefined) !==
          (value.code_verifier === undefined)
      ),
    refreshTokenGrant.extend({ client_id, client_secret }),
    credentialsGrant.extend({ client_id }),
    tokenExchangeGrant,
  ]);
};
export const oauthTokenRequestSchema = oauthTokenRequestSchemaFor(
  DEFAULT_OAUTH_HEX_LENGTHS
);
export type OAuthTokenRequest = z.input<typeof oauthTokenRequestSchema>;

const bearer = z.literal('bearer');

/** POST /oauth/token, one shape for each grant. */
export const oauthTokenResponseSchemaFor = ({ token }: OAuthHexLengths) => {
  const accessToken = oauthAccessToken(token);
  return z.union([
    z.strictObject({
      access_token: accessToken,
      refresh_token: hexToken.optional(),
      id_token: assertion.optional(),
      session_token: hexToken.optional(),
      scope,
      token_type: bearer,
      expires_in: z.number(),
      auth_at: z.number(),
      keys_jwe: jwe.optional(),
    }),
    z.strictObject({
      access_token: accessToken,
      id_token: assertion.optional(),
      scope,
      token_type: bearer,
      expires_in: z.number(),
    }),
    z.strictObject({
      access_token: accessToken,
      refresh_token: hexToken.optional(),
      id_token: assertion.optional(),
      scope,
      auth_at: z.number(),
      token_type: bearer,
      expires_in: z.number(),
    }),
    z.strictObject({
      access_token: accessToken,
      refresh_token: hexToken,
      scope,
      token_type: bearer,
      expires_in: z.number(),
    }),
  ]);
};
export const oauthTokenResponseSchema = oauthTokenResponseSchemaFor(
  DEFAULT_OAUTH_HEX_LENGTHS
);
export type OAuthTokenResponse = z.infer<typeof oauthTokenResponseSchema>;
