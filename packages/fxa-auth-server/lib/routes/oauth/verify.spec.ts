/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const ScopeSet = require('@fxa/accounts/oauth').scopeSetHelpers;

const TOKEN =
  'df6dcfe7bf6b54a65db5742cbcdce5c0a84a5da81a0bb6bdf5fc793eef041fc6';

describe('/verify POST', () => {
  let mocks: any;
  let route: any;

  beforeAll(() => {
    mocks = {
      log: {
        debug: jest.fn(),
        info: jest.fn(),
        warn: jest.fn(),
      },
      token: {
        verify: jest.fn(async () => ({
          client_id: 'foo',
          scope: ScopeSet.fromArray(['bar:foo', 'clients:write']),
          user: 'bar',
        })),
      },
      glean: {
        oauth: { tokenChecked: jest.fn() },
      },
    };

    jest.resetModules();
    jest.doMock('../../oauth/token', () => mocks.token);
    route = require('./verify')({ log: mocks.log, glean: mocks.glean });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('validation', () => {
    const validate = (payload: any) =>
      route.config.validate.payload.validate(payload);

    it('fails with no token', () => {
      expect(() => validate({ token: undefined })).toThrow(
        expect.objectContaining({
          name: 'ValidationError',
          details: [expect.objectContaining({ path: ['token'] })],
        })
      );
    });

    it('accepts a token and drops an unknown key', () => {
      expect(validate({ token: TOKEN, extra: 1 })).toEqual({ token: TOKEN });
    });
  });

  describe('DTO parity with Joi', () => {
    const Joi = require('joi');
    const validators = require('../../oauth/validators');
    const {
      oauthVerifyRequestSchemaFor,
      oauthVerifyResponseSchema,
    } = require('@fxa/accounts/dto');
    const oauthVerifyRequestSchema = oauthVerifyRequestSchemaFor({
      token: 64,
    });

    // The Joi schemas the route had, as the reference for parity.
    const joiRequest = Joi.object({ token: validators.accessToken.required() });
    const joiResponse = Joi.object({
      user: Joi.string().required(),
      client_id: Joi.string().required(),
      scope: Joi.array(),
      generation: Joi.number().min(0),
      profile_changed_at: Joi.number().min(0),
    });

    it.each([
      ['a hex token', { token: TOKEN }],
      ['a JWT', { token: 'aaa.bbb.ccc' }],
      ['an uppercase hex token', { token: TOKEN.toUpperCase() }],
      ['a short token', { token: 'abc' }],
      ['no token', {}],
    ])('request matches Joi for %s', (_, value) => {
      expect(oauthVerifyRequestSchema.safeParse(value).success).toBe(
        !joiRequest.validate(value, { stripUnknown: true }).error
      );
    });

    const info = { user: 'bar', client_id: 'foo' };
    it.each([
      ['the required keys', info],
      [
        'every key',
        { ...info, scope: ['profile'], generation: 0, profile_changed_at: 1 },
      ],
      ['no user', { client_id: 'foo' }],
      ['an empty client_id', { ...info, client_id: '' }],
      ['a negative generation', { ...info, generation: -1 }],
      ['a scope string', { ...info, scope: 'profile' }],
      ['an undeclared key', { ...info, email: 'user@example.com' }],
    ])('response matches Joi for %s', (_, value) => {
      expect(oauthVerifyResponseSchema.safeParse(value).success).toBe(
        !joiResponse.validate(value).error
      );
    });
  });

  describe('handler', () => {
    let req: any;
    let resp: any;

    beforeEach(async () => {
      req = {
        payload: {
          token: TOKEN,
        },
        emitMetricsEvent: jest.fn(),
      };
      resp = await route.config.handler(req);
    });

    it('returns the expected response', () => {
      expect(resp.client_id).toBe('foo');
      expect(resp.user).toBe('bar');
      expect(resp.scope).toEqual(['bar:foo', 'clients:write']);
    });

    it('verifies the token', () => {
      expect(mocks.token.verify).toHaveBeenCalledWith(TOKEN);
    });

    it('emits the verify.success metrics event', () => {
      expect(req.emitMetricsEvent).toHaveBeenCalledWith('verify.success', {
        service: 'foo',
        uid: 'bar',
      });
    });

    it('logs a Glean event', () => {
      expect(mocks.glean.oauth.tokenChecked).toHaveBeenCalledTimes(1);
      expect(mocks.glean.oauth.tokenChecked).toHaveBeenCalledWith(req, {
        uid: 'bar',
        oauthClientId: 'foo',
        scopes: ['bar:foo', 'clients:write'],
      });
    });
  });
});
