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
  responseScope,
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

// Joi.forbidden(): a key that the grant does not use must be absent.
const forbidden = z.never().optional();
const otherGrantKeys = {
  client_secret: forbidden,
  redirect_uri: forbidden,
  scope: forbidden,
  access_type: forbidden,
  code: forbidden,
  code_verifier: forbidden,
  refresh_token: forbidden,
  assertion: forbidden,
  subject_token: forbidden,
  subject_token_type: forbidden,
};

/**
 * POST /token on the OAuth server. With `basicAuth`, the Authorization header
 * carries the client credentials, so the body must not.
 */
export const oauthServerTokenRequestSchemaFor = (
  { clientId, clientSecret, token }: OAuthHexLengths,
  {
    basicAuth,
    code,
    maxTtl,
  }: { basicAuth: boolean; code: number; maxTtl: number }
) => {
  const client_secret = lowerHexOfLength(clientSecret);
  // Key order sets the order of errors, so it follows the Joi schema.
  const shared = {
    client_id: basicAuth ? forbidden : lowerHexOfLength(clientId),
    ...otherGrantKeys,
    ttl: convertedNumber(z.number().positive()).default(maxTtl),
    ppid_seed: ppidSeed,
    resource: resourceUrl.optional(),
  };
  const grants = z.discriminatedUnion('grant_type', [
    z
      .object({
        ...shared,
        grant_type: z.literal('authorization_code'),
        client_secret: basicAuth ? forbidden : client_secret.optional(),
        code: lowerHexOfLength(code),
        code_verifier: z
          .string()
          .min(43)
          .max(128)
          .regex(/^[A-Za-z0-9-_]+$/)
          .optional(),
        redirect_uri: z
          .string()
          .max(256)
          .regex(/^[a-zA-Z0-9\-_/.:?=&]+$/)
          .optional(),
      })
      // Without Basic auth, exactly one of client_secret and code_verifier.
      .superRefine((value, ctx) => {
        if (basicAuth) return;
        if (value.client_secret !== undefined && value.code_verifier) {
          ctx.addIssue({ code: 'custom', path: ['client_secret'] });
        } else if (value.client_secret === undefined && !value.code_verifier) {
          ctx.addIssue({
            code: 'invalid_type',
            expected: 'string',
            input: undefined,
            path: ['client_secret'],
          });
        }
      }),
    z.object({
      ...shared,
      grant_type: z.literal('refresh_token'),
      client_secret: client_secret.optional(),
      refresh_token: lowerHexOfLength(token),
      scope: scopeSet.optional(),
    }),
    z.object({
      ...shared,
      grant_type: z.literal('fxa-credentials'),
      client_secret: client_secret.optional(),
      assertion,
      scope: scopeSet,
      access_type: z.enum(['online', 'offline']).default('online'),
    }),
    z.object({
      ...shared,
      grant_type: z.literal('urn:ietf:params:oauth:grant-type:token-exchange'),
      subject_token: lowerHexOfLength(token),
      subject_token_type: z.literal(
        'urn:ietf:params:oauth:token-type:refresh_token'
      ),
      scope: scopeSet,
    }),
  ]);
  // Joi's default grant_type, set before the union picks a grant.
  return z.preprocess(
    (value) =>
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      (value as { grant_type?: unknown }).grant_type === undefined
        ? { ...value, grant_type: 'authorization_code' }
        : value,
    grants
  );
};

/** POST /token on the OAuth server. */
export const oauthServerTokenResponseSchemaFor = (
  { token }: OAuthHexLengths,
  maxTtl: number
) =>
  z.strictObject({
    access_token: oauthAccessToken(token),
    refresh_token: lowerHexOfLength(token).optional(),
    id_token: assertion.optional(),
    session_token_id: hexToken.optional(),
    scope: responseScope,
    token_type: bearer,
    expires_in: z.number().max(maxTtl),
    auth_at: z.number().optional(),
    keys_jwe: jwe.optional(),
  });
