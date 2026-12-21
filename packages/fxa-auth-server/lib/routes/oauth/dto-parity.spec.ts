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
  oauthIntrospectRequestSchema,
  oauthIntrospectResponseSchema,
  oauthServerDestroyRequestSchemaFor,
  oauthServerDestroyResponseSchema,
  oauthServerTokenRequestSchemaFor,
  oauthServerTokenResponseSchemaFor,
  oauthTokenRequestSchema,
  oauthTokenResponseSchema,
  scopedKeyDataRequestSchema,
  scopedKeyDataResponseSchema,
  DEFAULT_OAUTH_HEX_LENGTHS,
} from '@fxa/accounts/dto';
import { zodValidator } from '../utils/zod';

const mocks = require('../../../test/mocks');

const validators = require('../../oauth/validators');
const { clientAuthValidators } = require('../../oauth/client');
const { config } = require('../../../config');

const MAX_TTL_S = config.get('oauthServer.expiration.accessToken') / 1000;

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
  scope: validators.scope.required(),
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

const joiServerTokenRequest = Joi.object({
  client_id: clientAuthValidators.clientId,
  client_secret: clientAuthValidators.clientSecret
    .when('code_verifier', {
      is: Joi.string().required(),
      then: Joi.forbidden(),
    })
    .when('grant_type', {
      is: 'refresh_token',
      then: Joi.optional(),
    })
    .when('grant_type', {
      is: 'fxa-credentials',
      then: Joi.optional(),
    })
    .when('grant_type', {
      is: EXCHANGE,
      then: Joi.forbidden(),
    }),

  redirect_uri: validators.redirectUri.optional().when('grant_type', {
    is: 'authorization_code',
    otherwise: Joi.forbidden(),
  }),

  grant_type: Joi.string()
    .valid('authorization_code', 'refresh_token', 'fxa-credentials', EXCHANGE)
    .default('authorization_code')
    .optional(),

  ttl: Joi.number().positive().default(MAX_TTL_S).optional(),

  scope: Joi.alternatives()
    .conditional('grant_type', {
      is: 'refresh_token',
      then: validators.scope.optional(),
    })
    .conditional('grant_type', {
      is: 'fxa-credentials',
      then: validators.scope.required(),
    })
    .conditional('grant_type', {
      is: EXCHANGE,
      then: validators.scope.required(),
      otherwise: Joi.forbidden(),
    }),

  access_type: Joi.string()
    .valid('offline', 'online')
    .default('online')
    .optional()
    .when('grant_type', {
      is: 'fxa-credentials',
      otherwise: Joi.forbidden(),
    }),

  code: Joi.string()
    .length(64)
    .regex(validators.HEX_STRING)
    .required()
    .when('grant_type', {
      is: 'authorization_code',
      otherwise: Joi.forbidden(),
    }),

  code_verifier: validators.codeVerifier.when('code', {
    is: Joi.string().required(),
    otherwise: Joi.forbidden(),
  }),

  refresh_token: validators.token.required().when('grant_type', {
    is: 'refresh_token',
    otherwise: Joi.forbidden(),
  }),

  assertion: validators.assertion.required().when('grant_type', {
    is: 'fxa-credentials',
    otherwise: Joi.forbidden(),
  }),
  subject_token: validators.token.when('grant_type', {
    is: EXCHANGE,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),

  subject_token_type: Joi.string().valid(REFRESH_TYPE).when('grant_type', {
    is: EXCHANGE,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),

  ppid_seed: validators.ppidSeed.optional(),

  resource: validators.resourceUrl.optional(),
});

const joiServerTokenResponse = Joi.object().keys({
  access_token: validators.accessToken.required(),
  refresh_token: validators.token,
  id_token: validators.assertion,
  session_token_id: validators.sessionTokenId.optional(),
  scope: validators.responseScope.required(),
  token_type: Joi.string().valid('bearer').required(),
  expires_in: Joi.number().max(MAX_TTL_S).required(),
  auth_at: Joi.number(),
  keys_jwe: validators.jwe.optional(),
});

const joiServerDestroyRequest = Joi.object()
  .keys({
    client_id: clientAuthValidators.clientId.optional(),
    client_secret: clientAuthValidators.clientSecret.allow('').optional(),
    access_token: validators.accessToken,
    refresh_token: validators.token,
    refresh_token_id: validators.token,
  })
  .rename('token', 'access_token')
  .xor('access_token', 'refresh_token', 'refresh_token_id');

const joiIntrospectRequest = Joi.object({
  token: Joi.string().required(),
  token_type_hint: Joi.string().equal('access_token', 'refresh_token'),
});

const joiIntrospectResponse = Joi.object().keys({
  active: Joi.boolean().required(),
  scope: validators.responseScope.optional(),
  client_id: validators.clientId.optional(),
  token_type: Joi.string().equal('access_token', 'refresh_token'),
  exp: Joi.number().optional(),
  iat: Joi.number().optional(),
  sub: Joi.string().optional(),
  iss: Joi.string().optional(),
  jti: Joi.string().optional(),
  'fxa-lastUsedAt': Joi.number().optional(),
  acr: Joi.string().optional(),
  auth_time: Joi.number().optional(),
  amr: Joi.array().items(Joi.string()).optional(),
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
  const base = { client_id: CLIENT_ID, state: 'state', scope: SCOPE };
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
    ['no scope', { client_id: CLIENT_ID, state: 'state' }],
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

// The first error's path, which the OAuth server returns in validation.keys.
function joiOutcome(schema: Joi.Schema, value: unknown, context?: object) {
  const { error, value: out } = schema.validate(value, {
    stripUnknown: true,
    context,
  });
  return error ? { error: error.details[0].path } : plain(out);
}
function zodOutcome(schema: any, value: unknown) {
  const result = schema.safeParse(value);
  return result.success
    ? plain(result.data)
    : { error: result.error.issues[0].path };
}

describe('POST /token DTO parity with Joi', () => {
  const ASSERTION = 'a'.repeat(60);
  const basicAuth = { authorization: `Basic ${'a'.repeat(20)}` };
  const schemaFor = (headers: Record<string, string>) =>
    oauthServerTokenRequestSchemaFor(DEFAULT_OAUTH_HEX_LENGTHS, {
      basicAuth: !!headers.authorization,
      code: 64,
      maxTtl: MAX_TTL_S,
    });
  // Joi defaulted access_type on every grant; only fxa-credentials reads it.
  const joiServerToken = (value: unknown, headers: object) => {
    const out: any = joiOutcome(joiServerTokenRequest, value, { headers });
    if (out.grant_type && out.grant_type !== 'fxa-credentials') {
      delete out.access_type;
    }
    return out;
  };

  const code = { client_id: CLIENT_ID, code: CODE };
  const refresh = {
    grant_type: 'refresh_token',
    client_id: CLIENT_ID,
    refresh_token: REFRESH_TOKEN,
  };
  const credentials = {
    grant_type: 'fxa-credentials',
    client_id: CLIENT_ID,
    assertion: ASSERTION,
    scope: SCOPE,
  };
  const exchange = {
    grant_type: EXCHANGE,
    client_id: CLIENT_ID,
    subject_token: REFRESH_TOKEN,
    subject_token_type: REFRESH_TYPE,
    scope: SCOPE,
  };

  it.each([
    ['a code with a verifier', {}, { ...code, code_verifier: VERIFIER }],
    ['a code with a secret', {}, { ...code, client_secret: CLIENT_SECRET }],
    ['a code with neither', {}, code],
    [
      'a code with both',
      {},
      { ...code, client_secret: CLIENT_SECRET, code_verifier: VERIFIER },
    ],
    [
      'an explicit code grant',
      {},
      { ...code, grant_type: 'authorization_code', code_verifier: VERIFIER },
    ],
    ['a code with a ttl', {}, { ...code, code_verifier: VERIFIER, ttl: 3600 }],
    [
      'a code with a verifier that has a dot',
      {},
      { ...code, code_verifier: `${VERIFIER}.` },
    ],
    [
      'a code with a redirect_uri',
      {},
      {
        ...code,
        code_verifier: VERIFIER,
        redirect_uri: 'https://example.com/cb?a=b',
      },
    ],
    [
      'a code with a bad redirect_uri',
      {},
      { ...code, code_verifier: VERIFIER, redirect_uri: 'https://ex ample' },
    ],
    [
      'a code with a scope',
      {},
      { ...code, code_verifier: VERIFIER, scope: SCOPE },
    ],
    [
      'a code with an access_type',
      {},
      { ...code, code_verifier: VERIFIER, access_type: 'online' },
    ],
    [
      'a code with a refresh_token',
      {},
      { ...code, code_verifier: VERIFIER, refresh_token: REFRESH_TOKEN },
    ],
    [
      'a code with a subject_token',
      {},
      { ...code, code_verifier: VERIFIER, subject_token: REFRESH_TOKEN },
    ],
    ['a short code', {}, { ...code, code: 'ab', code_verifier: VERIFIER }],
    [
      'an uppercase code',
      {},
      { ...code, code: CODE.toUpperCase(), code_verifier: VERIFIER },
    ],
    [
      'a code with a ppid_seed and a resource',
      {},
      {
        ...code,
        code_verifier: VERIFIER,
        ppid_seed: '7',
        resource: 'https://example.com/api',
      },
    ],
    ['a refresh token', {}, refresh],
    [
      'a refresh token with a scope and a ttl',
      {},
      { ...refresh, scope: SCOPE, ttl: 3600 },
    ],
    ['a refresh token with a string ttl', {}, { ...refresh, ttl: '3600' }],
    ['a refresh token with a zero ttl', {}, { ...refresh, ttl: 0 }],
    ['a refresh token with a bad ttl', {}, { ...refresh, ttl: 'soon' }],
    ['a refresh token with an empty scope', {}, { ...refresh, scope: '' }],
    ['a refresh token with a bad scope', {}, { ...refresh, scope: 'a"b' }],
    [
      'a refresh token with a secret',
      {},
      { ...refresh, client_secret: CLIENT_SECRET },
    ],
    [
      'a refresh token with a verifier',
      {},
      { ...refresh, code_verifier: VERIFIER },
    ],
    [
      'a refresh token with a redirect_uri',
      {},
      { ...refresh, redirect_uri: 'https://example.com' },
    ],
    [
      'an uppercase refresh token',
      {},
      { ...refresh, refresh_token: REFRESH_TOKEN.toUpperCase() },
    ],
    ['a refresh token with an unknown key', {}, { ...refresh, extra: 1 }],
    ['credentials', {}, credentials],
    ['offline credentials', {}, { ...credentials, access_type: 'offline' }],
    [
      'credentials with a bad access_type',
      {},
      { ...credentials, access_type: 'later' },
    ],
    ['credentials with no scope', {}, { ...credentials, scope: undefined }],
    ['credentials with an empty scope', {}, { ...credentials, scope: '' }],
    [
      'credentials with no assertion',
      {},
      { ...credentials, assertion: undefined },
    ],
    [
      'credentials with a secret',
      {},
      { ...credentials, client_secret: CLIENT_SECRET },
    ],
    ['a token exchange', {}, exchange],
    [
      'a token exchange with no client_id',
      {},
      { ...exchange, client_id: undefined },
    ],
    [
      'a token exchange with a secret',
      {},
      { ...exchange, client_secret: CLIENT_SECRET },
    ],
    ['a token exchange with no scope', {}, { ...exchange, scope: undefined }],
    [
      'a token exchange with a bad type',
      {},
      { ...exchange, subject_token_type: 'x' },
    ],
    [
      'a token exchange with no subject_token',
      {},
      { ...exchange, subject_token: undefined },
    ],
    ['an unknown grant', {}, { ...refresh, grant_type: 'password' }],
    ['a null grant', {}, { ...refresh, grant_type: null }],
    ['no client_id', {}, { code: CODE, client_secret: CLIENT_SECRET }],
    [
      'an uppercase client_id',
      {},
      { ...refresh, client_id: CLIENT_ID.toUpperCase() },
    ],
    ['a non-object', {}, 'grant'],
    ['Basic auth with a code', basicAuth, { code: CODE }],
    [
      'Basic auth with a code and a verifier',
      basicAuth,
      { code: CODE, code_verifier: VERIFIER },
    ],
    [
      'Basic auth with a code and a secret',
      basicAuth,
      { code: CODE, client_secret: CLIENT_SECRET },
    ],
    ['an array body', {}, []],
    ['Basic auth with a client_id', basicAuth, { ...refresh }],
    [
      'Basic auth with a refresh token and a secret',
      basicAuth,
      {
        grant_type: 'refresh_token',
        refresh_token: REFRESH_TOKEN,
        client_secret: CLIENT_SECRET,
      },
    ],
    [
      'Basic auth with credentials and a secret',
      basicAuth,
      { ...credentials, client_id: undefined, client_secret: CLIENT_SECRET },
    ],
    [
      'Basic auth with a token exchange',
      basicAuth,
      { ...exchange, client_id: undefined },
    ],
  ])('agrees on %s', (_, headers, value) => {
    expect(zodOutcome(schemaFor(headers), value)).toEqual(
      joiServerToken(value, headers)
    );
  });

  const reply = {
    access_token: 'd'.repeat(64),
    scope: SCOPE,
    token_type: 'bearer',
    expires_in: 3600,
  };
  it.each([
    ['a minimal reply', reply],
    [
      'a full reply',
      {
        ...reply,
        refresh_token: REFRESH_TOKEN,
        id_token: ASSERTION,
        session_token_id: CODE,
        auth_at: 1,
        keys_jwe: JWE,
      },
    ],
    ['a JWT access token', { ...reply, access_token: JWT }],
    ['an empty scope', { ...reply, scope: '' }],
    ['an unparsed scope', { ...reply, scope: 'a"b' }],
    ['a long scope', { ...reply, scope: 'a'.repeat(513) }],
    ['a long expires_in', { ...reply, expires_in: MAX_TTL_S + 1 }],
    ['a missing expires_in', { ...reply, expires_in: undefined }],
    ['another token_type', { ...reply, token_type: 'mac' }],
    ['a session_token', { ...reply, session_token: CODE }],
    ['an undeclared key', { ...reply, extra: 1 }],
  ])('agrees on the response for %s', (_, value) => {
    expect(
      zodResponse(
        oauthServerTokenResponseSchemaFor(DEFAULT_OAUTH_HEX_LENGTHS, MAX_TTL_S),
        value
      )
    ).toBe(joiResponse(joiServerTokenResponse, value));
  });
});

describe('POST /destroy DTO parity with Joi', () => {
  const basicAuth = { authorization: `Basic ${'a'.repeat(20)}` };
  const schemaFor = (headers: Record<string, string>) =>
    oauthServerDestroyRequestSchemaFor(DEFAULT_OAUTH_HEX_LENGTHS, {
      basicAuth: !!headers.authorization,
    });
  const ACCESS = 'd'.repeat(64);

  it.each([
    ['a token', {}, { token: ACCESS }],
    ['a JWT token', {}, { token: JWT }],
    ['an access_token', {}, { access_token: ACCESS }],
    ['a refresh_token', {}, { refresh_token: REFRESH_TOKEN }],
    ['a refresh_token_id', {}, { refresh_token_id: REFRESH_TOKEN }],
    [
      'an uppercase refresh_token',
      {},
      { refresh_token: REFRESH_TOKEN.toUpperCase() },
    ],
    ['no token', {}, {}],
    ['a token and a refresh_token', {}, { token: ACCESS, refresh_token: CODE }],
    ['a token and an access_token', {}, { token: ACCESS, access_token: CODE }],
    ['an empty secret', {}, { token: ACCESS, client_secret: '' }],
    ['a secret', {}, { token: ACCESS, client_secret: CLIENT_SECRET }],
    ['a client_id', {}, { token: ACCESS, client_id: CLIENT_ID }],
    [
      'client credentials',
      {},
      { token: ACCESS, client_id: CLIENT_ID, client_secret: CLIENT_SECRET },
    ],
    ['an unknown key', {}, { token: ACCESS, extra: 1 }],
    ['a non-object', {}, 'token'],
    ['Basic auth with a token', basicAuth, { token: ACCESS }],
    [
      'Basic auth with a client_id',
      basicAuth,
      { token: ACCESS, client_id: CLIENT_ID },
    ],
    [
      'Basic auth with an empty secret',
      basicAuth,
      { token: ACCESS, client_secret: '' },
    ],
  ])('agrees on %s', (_, headers, value) => {
    expect(zodOutcome(schemaFor(headers), value)).toEqual(
      joiOutcome(joiServerDestroyRequest, value, { headers })
    );
  });

  it('allows only an empty response', () => {
    expect(zodResponse(oauthServerDestroyResponseSchema, {})).toBe(true);
    expect(zodResponse(oauthServerDestroyResponseSchema, { a: 1 })).toBe(false);
  });
});

describe('POST /introspect DTO parity with Joi', () => {
  it.each([
    ['a token', { token: 'abc' }],
    ['a refresh hint', { token: 'abc', token_type_hint: 'refresh_token' }],
    ['a bad hint', { token: 'abc', token_type_hint: 'code' }],
    ['an empty token', { token: '' }],
    ['no token', {}],
    ['an unknown key', { token: 'abc', extra: 1 }],
  ])('agrees on %s', (_, value) => {
    expect(zodRequest(oauthIntrospectRequestSchema, value)).toEqual(
      joiRequest(joiIntrospectRequest, value)
    );
  });

  const active = {
    active: true,
    scope: SCOPE,
    client_id: CLIENT_ID,
    token_type: 'access_token',
    iat: 1,
    exp: 2,
    sub: 'sub',
    jti: 'jti',
    'fxa-lastUsedAt': 3,
    acr: 'AAL2',
    auth_time: 4,
    amr: ['pwd', 'otp'],
  };
  it.each([
    ['an inactive token', { active: false }],
    ['an active token', active],
    ['an unparsed scope', { ...active, scope: 'a"b' }],
    ['a long scope', { ...active, scope: 'a'.repeat(513) }],
    ['an uppercase client_id', { ...active, client_id: 'DEADBEEFDEADBEEF' }],
    ['another token_type', { ...active, token_type: 'code' }],
    ['an empty sub', { ...active, sub: '' }],
    ['an empty amr value', { ...active, amr: [''] }],
    ['no active', { scope: SCOPE }],
    ['an undeclared key', { ...active, extra: 1 }],
  ])('agrees on the response for %s', (_, value) => {
    expect(zodResponse(oauthIntrospectResponseSchema, value)).toBe(
      joiResponse(joiIntrospectResponse, value)
    );
  });
});

describe('bare OAuth routes over Hapi', () => {
  const ASSERTION = 'a'.repeat(60);
  let server: Hapi.Server;

  const echo = (request: any) => ({
    grant_type: request.payload.grant_type,
    ttl: request.payload.ttl,
    scope: request.payload.scope?.getScopeValues(),
  });

  beforeAll(async () => {
    const log = mocks.mockLog();
    const routes = [
      ...require('./token')({ log, oauthDB: {} }),
      ...require('./destroy')({ log, oauthDB: {} }),
      require('./introspect')({ oauthDB: {}, customs: {} }),
    ];
    const find = (path: string) => routes.find((r) => r.path === path).config;
    server = Hapi.server();
    server.route(
      ['/token', '/destroy', '/introspect'].map((path) => ({
        method: 'POST',
        path,
        options: {
          payload: {
            allow: ['application/json', 'application/x-www-form-urlencoded'],
          },
          validate: find(path).validate,
        },
        handler: path === '/token' ? echo : () => ({}),
      }))
    );
    await server.initialize();
  });

  const post = (url: string, payload: object, headers = {}) =>
    server.inject({ method: 'POST', url, payload, headers });

  it.each([
    [
      'authorization_code',
      {
        client_id: CLIENT_ID,
        code: CODE,
        code_verifier: VERIFIER,
        ttl: 3600,
      },
    ],
    [
      'refresh_token',
      {
        grant_type: 'refresh_token',
        client_id: CLIENT_ID,
        refresh_token: REFRESH_TOKEN,
        scope: SCOPE,
        ttl: 3600,
      },
    ],
    [
      'fxa-credentials',
      {
        grant_type: 'fxa-credentials',
        client_id: CLIENT_ID,
        assertion: ASSERTION,
        scope: SCOPE,
        access_type: 'offline',
      },
    ],
    [
      EXCHANGE,
      {
        grant_type: EXCHANGE,
        client_id: CLIENT_ID,
        subject_token: REFRESH_TOKEN,
        subject_token_type: REFRESH_TYPE,
        scope: SCOPE,
      },
    ],
  ])('accepts a %s grant on /token', async (grant, payload) => {
    const res = await post('/token', payload);
    expect(res.statusCode).toBe(200);
    expect((res.result as any).grant_type).toBe(grant);
  });

  // The bare route takes no session token and needs a client_id for a token
  // exchange; Firefox sends those bodies to /oauth/token.
  it.each([
    [
      'a Bearer session token',
      {
        grant_type: 'fxa-credentials',
        client_id: CLIENT_ID,
        scope: SCOPE,
      },
      { authorization: 'Bearer abc' },
    ],
    [
      'a token exchange with no client_id',
      {
        grant_type: EXCHANGE,
        subject_token: REFRESH_TOKEN,
        subject_token_type: REFRESH_TYPE,
        scope: SCOPE,
      },
      {},
    ],
  ])('rejects %s on /token', async (_, payload, headers) => {
    expect((await post('/token', payload, headers)).statusCode).toBe(400);
  });

  it('accepts a form body with ttl as a string and an unknown key', async () => {
    const res = await server.inject({
      method: 'POST',
      url: '/token',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      payload: `grant_type=refresh_token&client_id=${CLIENT_ID}&refresh_token=${REFRESH_TOKEN}&ttl=3600&scope=profile&response_type=code`,
    });
    expect(res.statusCode).toBe(200);
    expect(res.result).toEqual({
      grant_type: 'refresh_token',
      ttl: 3600,
      scope: ['profile'],
    });
  });

  it.each([
    ['a token', { token: 'd'.repeat(64), extra: 1 }],
    ['a refresh_token', { refresh_token: REFRESH_TOKEN, client_secret: '' }],
  ])('accepts %s on /destroy with no client auth', async (_, payload) => {
    expect((await post('/destroy', payload)).statusCode).toBe(200);
  });

  it('accepts the Rust client body on /introspect', async () => {
    const res = await post('/introspect', {
      token: REFRESH_TOKEN,
      token_type_hint: 'refresh_token',
      extra: 1,
    });
    expect(res.statusCode).toBe(200);
  });
});
