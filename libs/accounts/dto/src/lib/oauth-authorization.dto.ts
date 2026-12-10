/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import {
  assertion,
  convertedNumber,
  jwe,
  lowerHexOfLength,
  oauthAccessToken,
  oauthClientId,
  resourceUrl,
  scopeSet,
  service,
  uri,
} from './primitives';

/** POST /oauth/authorization */
export const oauthAuthorizationRequestSchema = z
  .object({
    response_type: z.literal('code').default('code'),
    client_id: oauthClientId,
    redirect_uri: uri(['http', 'https']).max(256).optional(),
    scope: scopeSet.optional(),
    state: z.string().min(1).max(512),
    access_type: z.enum(['offline', 'online']).default('online'),
    code_challenge_method: z.literal('S256').optional(),
    code_challenge: z
      .string()
      .length(43)
      .regex(/^[A-Za-z0-9_-]+$/)
      .optional(),
    keys_jwe: jwe.optional(),
    acr_values: z.string().min(1).max(256).nullable().optional(),
    max_age: convertedNumber(z.number().int().min(0)).nullable().optional(),
    assertion: z.never().optional(),
    resource: z.never().optional(),
    service: service.optional(),
    prompt: z.enum(['none', 'login', 'consent']).optional(),
  })
  // code_challenge and code_challenge_method come together or not at all.
  .superRefine((value, ctx) => {
    if (
      (value.code_challenge === undefined) !==
      (value.code_challenge_method === undefined)
    ) {
      ctx.addIssue({
        code: 'custom',
        message: 'code_challenge and code_challenge_method go together',
      });
    }
  });
export type OAuthAuthorizationRequest = z.input<
  typeof oauthAuthorizationRequestSchema
>;

/** POST /oauth/authorization */
export const oauthAuthorizationResponseSchema = z.strictObject({
  redirect: z.string().min(1).optional(),
  code: z.string().min(1).optional(),
  state: z.string().min(1).max(512).optional(),
  // The granted scope, sent even when the request names one. Firefox reads it.
  scope: z.string().min(1).optional(),
});
export type OAuthAuthorizationResponse = z.infer<
  typeof oauthAuthorizationResponseSchema
>;

// Keys that the other response_type does not allow.
const CODE_ONLY_KEYS = ['code_challenge', 'code_challenge_method', 'keys_jwe'];
const TOKEN_ONLY_KEYS = ['ttl', 'resource'];

const missing = (path: string): z.core.$ZodRawIssue => ({
  code: 'invalid_type',
  expected: 'string',
  input: undefined,
  path: [path],
  message: `${path} is required`,
});

/** POST /v1/authorization on the OAuth host, which takes an assertion. */
export const oauthAssertionAuthorizationRequestSchemaFor = ({
  clientId,
  maxTtl,
  allowedSchemes,
}: {
  clientId: number;
  maxTtl: number;
  allowedSchemes: string[];
}) =>
  z
    .object({
      client_id: lowerHexOfLength(clientId),
      assertion,
      redirect_uri: uri(allowedSchemes).max(256).optional(),
      scope: scopeSet,
      response_type: z.enum(['code', 'token']).default('code'),
      state: z.string().min(1).max(512).optional(),
      ttl: convertedNumber(z.number().positive()).optional(),
      access_type: z.enum(['offline', 'online']).default('online'),
      code_challenge_method: z.literal('S256').optional(),
      code_challenge: z.string().length(43).optional(),
      keys_jwe: jwe.optional(),
      acr_values: z.string().min(1).max(256).nullable().optional(),
      max_age: convertedNumber(z.number().int().min(0)).nullable().optional(),
      resource: resourceUrl.optional(),
      service: service.optional(),
      prompt: z.enum(['none', 'login', 'consent']).optional(),
    })
    .superRefine((value, ctx) => {
      const isToken = value.response_type === 'token';
      for (const key of isToken ? CODE_ONLY_KEYS : TOKEN_ONLY_KEYS) {
        if (value[key as keyof typeof value] !== undefined) {
          ctx.addIssue({ code: 'custom', path: [key], message: 'not allowed' });
        }
      }
      if (!isToken && value.state === undefined) {
        ctx.addIssue(missing('state'));
      }
      if (
        value.code_challenge !== undefined &&
        value.code_challenge_method === undefined
      ) {
        ctx.addIssue(missing('code_challenge_method'));
      }
    })
    // Joi applied the ttl default for both response types.
    .transform((value) => ({ ...value, ttl: value.ttl ?? maxTtl }));

// Joi .with(): when the key is present, each peer must be present too.
const RESPONSE_PEERS = {
  access_token: ['token_type', 'scope', 'auth_at', 'expires_in'],
  code: ['state', 'redirect', 'scope'],
} as const;

/** POST /v1/authorization on the OAuth host, which takes an assertion. */
export const oauthAssertionAuthorizationResponseSchemaFor = ({
  token,
}: {
  token: number;
}) =>
  z
    .strictObject({
      redirect: z.string().min(1).optional(),
      code: z.string().min(1).optional(),
      state: z.string().min(1).optional(),
      access_token: oauthAccessToken(token).optional(),
      token_type: z.literal('bearer').optional(),
      scope: z.string().optional(),
      auth_at: z.number().optional(),
      expires_in: z.number().optional(),
    })
    .superRefine((value, ctx) => {
      for (const [key, peers] of Object.entries(RESPONSE_PEERS)) {
        if (value[key as keyof typeof RESPONSE_PEERS] === undefined) continue;
        for (const peer of peers) {
          if (value[peer] === undefined) {
            ctx.addIssue({
              code: 'custom',
              path: [peer],
              message: `${key} needs ${peer}`,
            });
          }
        }
      }
      if (value.code !== undefined && value.access_token !== undefined) {
        ctx.addIssue({
          code: 'custom',
          path: ['access_token'],
          message: 'code excludes access_token',
        });
      }
    });
