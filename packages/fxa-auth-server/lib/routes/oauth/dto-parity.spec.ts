/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Hapi from '@hapi/hapi';
import Joi from 'joi';
import {
  oauthAuthorizationRequestSchema,
  oauthAuthorizationResponseSchema,
  oauthDestroyBasicAuthRequestSchema,
  oauthDestroyHeadersSchema,
  oauthDestroyRequestSchema,
  oauthTokenRequestSchema,
  oauthTokenResponseSchema,
  scopedKeyDataRequestSchema,
  scopedKeyDataResponseSchema,
} from '@fxa/accounts/dto';
import { zodValidator } from '../utils/zod';

const mocks = require('../../../test/mocks');

const validators = require('../../oauth/validators');
const { clientAuthValidators } = require('../../oauth/client');

const CLIENT_ID = '5882386c6d801776';
const CLIENT_SECRET = 'a'.repeat(64);
const CODE = 'b'.repeat(64);
const REFRESH_TOKEN = 'c'.repeat(64);
const VERIFIER = 'v'.repeat(43);
const CHALLENGE = 'x'.repeat(43);
const JWE = 'a.b.c.d.e';
const JWT = 'aaa.bbb.ccc';
const SCOPE = 'profile https://identity.mozilla.com/apps/oldsync';
const EXCHANGE = 'urn:ietf:params:oauth:grant-type:token-exchange';
const REFRESH_TYPE = 'urn:ietf:params:oauth:token-type:refresh_token';

// The Joi schemas the routes had, as the reference for parity.
const joiTokenRequest = Joi.alternatives().try(
  Joi.object({
    grant_type: Joi.string()
      .valid('authorization_code')
      .default('authorization_code'),
    client_id: validators.clientId,
    client_secret: validators.clientSecret.optional(),
    code: validators.authorizationCode.required(),
    code_verifier: validators.pkceCodeVerifier.optional(),
    redirect_uri: validators.url().optional(),
    ttl: Joi.number().positive().optional(),
    ppid_seed: validators.ppidSeed.optional(),
    resource: validators.resourceUrl.optional(),
    exclude_dau: Joi.boolean().optional().default(false),
  }).xor('client_secret', 'code_verifier'),
  Joi.object({
    grant_type: Joi.string().valid('refresh_token').required(),
    client_id: validators.clientId,
    client_secret: validators.clientSecret.optional(),
    refresh_token: validators.refreshToken.required(),
    scope: validators.scope.optional(),
    ttl: Joi.number().positive().optional(),
    ppid_seed: validators.ppidSeed.optional(),
    resource: validators.resourceUrl.optional(),
  }),
  Joi.object({
    grant_type: Joi.string()
      .valid('fxa-credentials')
      .default('fxa-credentials'),
    client_id: validators.clientId,
    scope: validators.scope.optional(),
    access_type: Joi.string().valid('online', 'offline').default('online'),
    exclude_dau: Joi.boolean().optional().default(false),
    ttl: Joi.number().positive().optional(),
    resource: validators.resourceUrl.optional(),
    assertion: Joi.forbidden(),
    reason: Joi.string().valid('token_migration').optional(),
  }),
  Joi.object({
    grant_type: Joi.string().valid(EXCHANGE).required(),
    subject_token: validators.refreshToken.required(),
    subject_token_type: Joi.string().valid(REFRESH_TYPE).required(),
    scope: validators.scope.required(),
  })
);

const joiTokenResponse = Joi.alternatives().try(
  Joi.object({
    access_token: validators.accessToken.required(),
    refresh_token: validators.refreshToken.optional(),
    id_token: validators.assertion.optional(),
    session_token: validators.sessionToken.optional(),
    scope: validators.scope.required(),
    token_type: Joi.string().valid('bearer').required(),
    expires_in: Joi.number().required(),
    auth_at: Joi.number().required(),
    keys_jwe: validators.jwe.optional(),
  }),
  Joi.object({
    access_token: validators.accessToken.required(),
    id_token: validators.assertion.optional(),
    scope: validators.scope.required(),
    token_type: Joi.string().valid('bearer').required(),
    expires_in: Joi.number().required(),
  }),
  Joi.object({
    access_token: validators.accessToken.required(),
    refresh_token: validators.refreshToken.optional(),
    id_token: validators.assertion.optional(),
    scope: validators.scope.required(),
    auth_at: Joi.number().required(),
    token_type: Joi.string().valid('bearer').required(),
    expires_in: Joi.number().required(),
  }),
  Joi.object({
    access_token: validators.accessToken.required(),
    refresh_token: validators.refreshToken.required(),
    scope: validators.scope.required(),
    token_type: Joi.string().valid('bearer').required(),
    expires_in: Joi.number().required(),
  })
);

const joiAuthorizationRequest = Joi.object({
  response_type: Joi.string().valid('code').default('code'),
  client_id: validators.clientId.required(),
  redirect_uri: Joi.string()
    .max(256)
    .uri({ scheme: ['http', 'https'] })
    .optional(),
  scope: validators.scope.optional(),
  state: Joi.string().max(512).required(),
  access_type: Joi.string().valid('offline', 'online').default('online'),
  code_challenge_method: validators.pkceCodeChallengeMethod.optional(),
  code_challenge: validators.pkceCodeChallenge.optional(),
  keys_jwe: validators.jwe.optional(),
  acr_values: Joi.string().max(256).allow(null).optional(),
  max_age: Joi.number().integer().min(0).allow(null).optional(),
  assertion: Joi.forbidden(),
  resource: Joi.forbidden(),
  service: validators.service.optional(),
  prompt: Joi.string().valid('none', 'login', 'consent').optional(),
}).and('code_challenge', 'code_challenge_method');

const joiAuthorizationResponse = Joi.object({
  redirect: Joi.string(),
  code: Joi.string(),
  state: Joi.string().max(512),
  scope: Joi.string(),
});

const joiDestroyRequest = Joi.object({
  client_id: clientAuthValidators.clientId,
  client_secret: clientAuthValidators.clientSecret.optional(),
  token: Joi.alternatives().try(
    validators.accessToken,
    validators.refreshToken
  ),
  token_type_hint: Joi.string().max(64).optional(),
});

const joiScopedKeyDataRequest = Joi.object({
  client_id: validators.clientId.required(),
  scope: validators.scope.required(),
  assertion: Joi.forbidden(),
});

const joiScopedKeyDataResponse = Joi.object().pattern(
  Joi.any(),
  Joi.object({
    identifier: validators.scope.required(),
    keyRotationSecret: validators.hexString.length(64).required(),
    keyRotationTimestamp: Joi.number().required(),
  })
);

describe('OAuth routes use the shared DTOs', () => {
  const log = mocks.mockLog();
  const find = (routes: any[], path: string) =>
    routes.find((r) => r.path === path).config;

  it('POST /oauth/authorization', () => {
    const config = find(
      require('./authorization')({ glean: {}, log, oauthDB: {} }),
      '/oauth/authorization'
    );
    expect(config.validate.payload.zodSchema).toBe(
      oauthAuthorizationRequestSchema
    );
    expect(config.response.schema.zodSchema).toBe(
      oauthAuthorizationResponseSchema
    );
  });

  it('POST /account/scoped-key-data', () => {
    const config = find(
      require('./key_data')({ log, oauthDB: {}, statsd: {} }),
      '/account/scoped-key-data'
    );
    expect(config.validate.payload.zodSchema).toBe(scopedKeyDataRequestSchema);
    expect(config.response.schema.zodSchema).toBe(scopedKeyDataResponseSchema);
  });

  describe('POST /oauth/destroy', () => {
    const { validate } = find(
      require('./destroy')({ log, oauthDB: {} }),
      '/oauth/destroy'
    );

    it('validates headers with the DTO', () => {
      expect(validate.headers.zodSchema).toBe(oauthDestroyHeadersSchema);
    });

    it('rejects a body client_id when the Authorization header has credentials', async () => {
      await expect(
        validate.payload.validateAsync(
          { client_id: CLIENT_ID },
          { context: { headers: { authorization: 'Basic abc=' } } }
        )
      ).rejects.toMatchObject({ details: [{ path: ['client_id'] }] });
    });

    it('requires a body client_id when there is no Authorization header', async () => {
      await expect(
        validate.payload.validateAsync({}, { context: { headers: {} } })
      ).rejects.toMatchObject({
        details: [{ message: '"client_id" is required' }],
      });
    });
  });
});

// A ScopeSet compares by its scope values.
const plain = (value: unknown): unknown =>
  value && typeof value === 'object'
    ? typeof (value as any).getScopeValues === 'function'
      ? { scopeSet: (value as any).getScopeValues() }
      : Object.fromEntries(Object.entries(value).map(([k, v]) => [k, plain(v)]))
    : value;

// Request validation runs with the server's stripUnknown: true.
function joiRequest(schema: Joi.Schema, value: unknown, context?: object) {
  const { error, value: out } = schema.validate(value, {
    stripUnknown: true,
    context,
  });
  return error ? 'invalid' : plain(out);
}
function zodRequest(schema: any, value: unknown) {
  const result = schema.safeParse(value);
  return result.success ? plain(result.data) : 'invalid';
}
const joiResponse = (schema: Joi.Schema, value: unknown) =>
  !schema.validate(value).error;
const zodResponse = (schema: any, value: unknown) =>
  schema.safeParse(value).success;

describe('POST /oauth/token DTO parity with Joi', () => {
  const code = { client_id: CLIENT_ID, code: CODE };
  const refresh = {
    grant_type: 'refresh_token',
    client_id: CLIENT_ID,
    refresh_token: REFRESH_TOKEN,
  };
  const credentials = { grant_type: 'fxa-credentials', client_id: CLIENT_ID };
  const exchange = {
    grant_type: EXCHANGE,
    subject_token: REFRESH_TOKEN,
    subject_token_type: REFRESH_TYPE,
    scope: SCOPE,
  };

  it.each([
    ['a code with a verifier', { ...code, code_verifier: VERIFIER }],
    ['a code with a secret', { ...code, client_secret: CLIENT_SECRET }],
    ['a code with neither', code],
    [
      'a code with both',
      { ...code, code_verifier: VERIFIER, client_secret: CLIENT_SECRET },
    ],
    [
      'an explicit code grant with neither',
      { ...code, grant_type: 'authorization_code' },
    ],
    [
      'a code with a redirect_uri',
      {
        ...code,
        code_verifier: VERIFIER,
        redirect_uri: 'https://example.com/cb',
      },
    ],
    [
      'a code with an unnormalized redirect_uri',
      {
        ...code,
        code_verifier: VERIFIER,
        redirect_uri: 'https://EXAMPLE.com/cb',
      },
    ],
    [
      'a code with a non-http redirect_uri',
      { ...code, code_verifier: VERIFIER, redirect_uri: 'ftp://example.com/' },
    ],
    [
      'a code with a resource',
      {
        ...code,
        code_verifier: VERIFIER,
        resource: 'https://example.com/api',
      },
    ],
    [
      'a code with a resource fragment',
      {
        ...code,
        code_verifier: VERIFIER,
        resource: 'https://example.com/api#x',
      },
    ],
    [
      'a code with a string ppid_seed',
      { ...code, code_verifier: VERIFIER, ppid_seed: '7' },
    ],
    [
      'a code with a large ppid_seed',
      { ...code, code_verifier: VERIFIER, ppid_seed: 1025 },
    ],
    [
      'a code with exclude_dau "true"',
      { ...code, code_verifier: VERIFIER, exclude_dau: 'true' },
    ],
    ['a code with a short code', { client_id: CLIENT_ID, code: 'ab' }],
    ['a refresh token', refresh],
    ['a refresh token with a scope', { ...refresh, scope: SCOPE }],
    ['a refresh token with an empty scope', { ...refresh, scope: '' }],
    ['a refresh token with a bad scope', { ...refresh, scope: 'a"b' }],
    [
      'a refresh token with a long scope',
      { ...refresh, scope: 'a'.repeat(513) },
    ],
    ['a refresh token with a null scope', { ...refresh, scope: null }],
    [
      'a refresh token with a secret',
      { ...refresh, client_secret: CLIENT_SECRET },
    ],
    ['credentials', credentials],
    ['credentials with no grant_type', { client_id: CLIENT_ID }],
    ['credentials with a numeric ttl', { ...credentials, ttl: 3600 }],
    ['credentials with a string ttl', { ...credentials, ttl: '3600' }],
    ['credentials with a zero ttl', { ...credentials, ttl: 0 }],
    ['credentials with a bad ttl', { ...credentials, ttl: 'soon' }],
    [
      'credentials with an offline access_type',
      { ...credentials, access_type: 'offline' },
    ],
    [
      'credentials with a bad access_type',
      { ...credentials, access_type: 'later' },
    ],
    [
      'credentials with an assertion',
      { ...credentials, assertion: 'a'.repeat(60) },
    ],
    [
      'credentials with the migration reason',
      { ...credentials, reason: 'token_migration' },
    ],
    ['credentials with another reason', { ...credentials, reason: 'other' }],
    ['credentials with an unknown key', { ...credentials, extra: 1 }],
    [
      'credentials with an uppercase client_id',
      { ...credentials, client_id: CLIENT_ID.toUpperCase() },
    ],
    ['credentials with no client_id', { grant_type: 'fxa-credentials' }],
    ['a token exchange', exchange],
    ['a token exchange with no scope', { ...exchange, scope: undefined }],
    [
      'a token exchange with a bad type',
      { ...exchange, subject_token_type: 'x' },
    ],
    ['an unknown grant', { ...credentials, grant_type: 'password' }],
    ['a non-object', 'grant'],
  ])('agrees on %s', (_, value) => {
    expect(zodRequest(oauthTokenRequestSchema, value)).toEqual(
      joiRequest(joiTokenRequest, value)
    );
  });

  const reply = {
    access_token: 'd'.repeat(64),
    scope: SCOPE,
    token_type: 'bearer',
    expires_in: 3600,
  };
  it.each([
    ['a refresh grant reply', reply],
    [
      'a credentials reply',
      { ...reply, auth_at: 1, refresh_token: REFRESH_TOKEN },
    ],
    [
      'a code reply',
      {
        ...reply,
        auth_at: 1,
        keys_jwe: JWE,
        session_token: CODE,
        id_token: 'i'.repeat(60),
      },
    ],
    ['an exchange reply', { ...reply, refresh_token: REFRESH_TOKEN }],
    ['a JWT access token', { ...reply, access_token: JWT }],
    ['an empty scope', { ...reply, scope: '' }],
    ['a bad scope', { ...reply, scope: 'a"b' }],
    ['a missing expires_in', { ...reply, expires_in: undefined }],
    ['another token_type', { ...reply, token_type: 'mac' }],
    ['an undeclared key', { ...reply, extra: 1 }],
    ['a short access token', { ...reply, access_token: 'ab' }],
  ])('agrees on the response for %s', (_, value) => {
    expect(zodResponse(oauthTokenResponseSchema, value)).toBe(
      joiResponse(joiTokenResponse, value)
    );
  });

  it('keeps the scope string in the response', () => {
    expect(oauthTokenResponseSchema.parse(reply).scope).toBe(SCOPE);
  });
});

describe('POST /oauth/authorization DTO parity with Joi', () => {
  const base = { client_id: CLIENT_ID, state: 'state' };
  const pkce = { code_challenge: CHALLENGE, code_challenge_method: 'S256' };

  it.each([
    ['the minimum payload', base],
    [
      'the payload Firefox sends',
      {
        ...base,
        ...pkce,
        response_type: 'code',
        scope: SCOPE,
        access_type: 'offline',
        keys_jwe: JWE,
      },
    ],
    ['a challenge without a method', { ...base, code_challenge: CHALLENGE }],
    [
      'a method without a challenge',
      { ...base, code_challenge_method: 'S256' },
    ],
    ['a plain method', { ...base, ...pkce, code_challenge_method: 'plain' }],
    ['a short challenge', { ...base, ...pkce, code_challenge: 'x' }],
    ['a null code_challenge', { ...base, ...pkce, code_challenge: null }],
    [
      'a null code_challenge_method',
      { ...base, ...pkce, code_challenge_method: null },
    ],
    ['a null keys_jwe', { ...base, keys_jwe: null }],
    ['a bad keys_jwe', { ...base, keys_jwe: 'a.b' }],
    ['a null scope', { ...base, scope: null }],
    ['an empty scope', { ...base, scope: '' }],
    ['an empty state', { ...base, state: '' }],
    ['a long state', { ...base, state: 's'.repeat(513) }],
    ['no state', { client_id: CLIENT_ID }],
    [
      'an https redirect_uri',
      { ...base, redirect_uri: 'https://example.com/cb?a=b' },
    ],
    [
      'an http redirect_uri',
      { ...base, redirect_uri: 'http://localhost:3030/' },
    ],
    [
      'a loopback IPv6 redirect_uri',
      { ...base, redirect_uri: 'http://[::1]:8080/' },
    ],
    [
      'a custom scheme redirect_uri',
      { ...base, redirect_uri: 'urn:ietf:wg:oauth:2.0:oob' },
    ],
    ['an ftp redirect_uri', { ...base, redirect_uri: 'ftp://example.com/' }],
    [
      'a redirect_uri with a pipe',
      { ...base, redirect_uri: 'https://example.com/a|b' },
    ],
    [
      'a redirect_uri with a space',
      { ...base, redirect_uri: 'https://example.com/a b' },
    ],
    ['a redirect_uri with no host', { ...base, redirect_uri: 'https:///cb' }],
    ['a relative redirect_uri', { ...base, redirect_uri: '/cb' }],
    [
      'a long redirect_uri',
      { ...base, redirect_uri: `https://example.com/${'a'.repeat(240)}` },
    ],
    ['null acr_values', { ...base, acr_values: null }],
    ['acr_values', { ...base, acr_values: 'AAL2' }],
    ['empty acr_values', { ...base, acr_values: '' }],
    ['null max_age', { ...base, max_age: null }],
    ['a string max_age', { ...base, max_age: '0' }],
    ['a negative max_age', { ...base, max_age: -1 }],
    ['a fractional max_age', { ...base, max_age: 1.5 }],
    ['an assertion', { ...base, assertion: 'a'.repeat(60) }],
    ['a resource', { ...base, resource: 'https://example.com/' }],
    ['a service', { ...base, service: 'sync' }],
    ['a bad service', { ...base, service: 'not valid!' }],
    ['a prompt', { ...base, prompt: 'consent' }],
    ['a bad prompt', { ...base, prompt: 'always' }],
    ['a token response_type', { ...base, response_type: 'token' }],
    ['an unknown key', { ...base, extra: 1 }],
  ])('agrees on %s', (_, value) => {
    expect(zodRequest(oauthAuthorizationRequestSchema, value)).toEqual(
      joiRequest(joiAuthorizationRequest, value)
    );
  });

  it.each([
    [
      'a code reply',
      { redirect: 'https://example.com', code: CODE, state: 's', scope: SCOPE },
    ],
    ['an empty reply', {}],
    ['an empty scope', { scope: '' }],
    ['a long state', { state: 's'.repeat(513) }],
    ['an undeclared key', { code: CODE, extra: 1 }],
  ])('agrees on the response for %s', (_, value) => {
    expect(zodResponse(oauthAuthorizationResponseSchema, value)).toBe(
      joiResponse(joiAuthorizationResponse, value)
    );
  });
});

describe('POST /oauth/destroy DTO parity with Joi', () => {
  const basicAuth = { authorization: `Basic ${'a'.repeat(20)}` };
  const pick = (headers: Record<string, string>) =>
    headers.authorization
      ? oauthDestroyBasicAuthRequestSchema
      : oauthDestroyRequestSchema;

  it.each([
    ['an access token', {}, { client_id: CLIENT_ID, token: 'd'.repeat(64) }],
    ['a JWT access token', {}, { client_id: CLIENT_ID, token: JWT }],
    [
      'an uppercase refresh token',
      {},
      { client_id: CLIENT_ID, token: 'D'.repeat(64) },
    ],
    ['a bad token', {}, { client_id: CLIENT_ID, token: 'ab' }],
    ['no token', {}, { client_id: CLIENT_ID }],
    ['no client_id', {}, { token: 'd'.repeat(64) }],
    ['a secret', {}, { client_id: CLIENT_ID, client_secret: CLIENT_SECRET }],
    [
      'a long token_type_hint',
      {},
      { client_id: CLIENT_ID, token_type_hint: 'h'.repeat(65) },
    ],
    ['an unknown key', {}, { client_id: CLIENT_ID, extra: 1 }],
    [
      'Basic auth with no body credentials',
      basicAuth,
      { token: 'd'.repeat(64) },
    ],
    ['Basic auth with a client_id', basicAuth, { client_id: CLIENT_ID }],
    ['Basic auth with a secret', basicAuth, { client_secret: CLIENT_SECRET }],
  ])('agrees on %s', (_, headers, value) => {
    expect(zodRequest(pick(headers), value)).toEqual(
      joiRequest(joiDestroyRequest, value, { headers })
    );
  });

  it.each([
    ['no authorization', { host: 'example.com' }],
    ['Basic auth', basicAuth],
    ['Bearer auth', { authorization: 'Bearer abc' }],
  ])('agrees on headers with %s', (_, headers) => {
    const joi = clientAuthValidators.headers.validate(headers);
    const zod = oauthDestroyHeadersSchema.safeParse(headers);
    expect(zod.success).toBe(!joi.error);
    if (zod.success) expect(zod.data).toEqual(joi.value);
  });
});

describe('POST /account/scoped-key-data DTO parity with Joi', () => {
  it.each([
    ['the payload Firefox sends', { client_id: CLIENT_ID, scope: SCOPE }],
    ['an empty scope', { client_id: CLIENT_ID, scope: '' }],
    ['no scope', { client_id: CLIENT_ID }],
    ['a null scope', { client_id: CLIENT_ID, scope: null }],
    [
      'a bad scope URL',
      { client_id: CLIENT_ID, scope: 'https://example.com/a/../b' },
    ],
    ['an assertion', { client_id: CLIENT_ID, scope: SCOPE, assertion: 'a' }],
    ['an unknown key', { client_id: CLIENT_ID, scope: SCOPE, extra: 1 }],
  ])('agrees on %s', (_, value) => {
    expect(zodRequest(scopedKeyDataRequestSchema, value)).toEqual(
      joiRequest(joiScopedKeyDataRequest, value)
    );
  });

  const entry = {
    identifier: 'https://identity.mozilla.com/apps/oldsync',
    keyRotationSecret: 'A'.repeat(64),
    keyRotationTimestamp: 0,
  };
  it.each([
    ['one scope', { [entry.identifier]: entry }],
    ['no scopes', {}],
    ['a bad identifier', { x: { ...entry, identifier: 'a"b' } }],
    ['a short secret', { x: { ...entry, keyRotationSecret: 'ab' } }],
    [
      'a missing timestamp',
      { x: { ...entry, keyRotationTimestamp: undefined } },
    ],
    ['an undeclared key', { x: { ...entry, extra: 1 } }],
  ])('agrees on the response for %s', (_, value) => {
    expect(zodResponse(scopedKeyDataResponseSchema, value)).toBe(
      joiResponse(joiScopedKeyDataResponse, value)
    );
  });
});

describe('POST /oauth/token over Hapi', () => {
  let server: Hapi.Server;

  beforeAll(async () => {
    server = Hapi.server();
    server.route({
      method: 'POST',
      path: '/oauth/token',
      options: {
        payload: {
          allow: ['application/json', 'application/x-www-form-urlencoded'],
        },
        validate: { payload: zodValidator(oauthTokenRequestSchema) },
      },
      handler: (request: any) => ({
        ttl: request.payload.ttl,
        scope: request.payload.scope.getScopeValues(),
      }),
    });
    await server.initialize();
  });

  it('accepts a form body with ttl as a string and an unknown key', async () => {
    const res = await server.inject({
      method: 'POST',
      url: '/oauth/token',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      payload: `grant_type=fxa-credentials&client_id=${CLIENT_ID}&ttl=3600&scope=profile&extra=1`,
    });
    expect(res.statusCode).toBe(200);
    expect(res.result).toEqual({ ttl: 3600, scope: ['profile'] });
  });
});
