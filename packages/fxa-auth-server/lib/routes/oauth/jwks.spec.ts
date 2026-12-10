/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const keys = require('../../oauth/keys');

describe('/jwks GET', () => {
  describe('config handling', () => {
    it('returns the configured public keys', async () => {
      const PUBLIC_KEYS = [
        keys.extractPublicKey(keys.generatePrivateKey()),
        keys.extractPublicKey(keys.generatePrivateKey()),
      ];

      jest.resetModules();
      jest.doMock('../../oauth/keys', () => ({
        ...keys,
        PUBLIC_KEYS,
      }));
      const route = require('./jwks')();

      const resp = await route.config.handler();
      expect(Object.keys(resp)).toEqual(['keys']);
      expect(resp.keys).toEqual(PUBLIC_KEYS);
      expect(() => route.config.response.schema.validate(resp)).not.toThrow();
    });

    it('serves a key with a numeric-string fxa-createdAt unchanged', async () => {
      const key = {
        ...keys.extractPublicKey(keys.generatePrivateKey()),
        'fxa-createdAt': '1700000000',
      };
      expect(keys.PUBLIC_KEY_SCHEMA.validate(key).error).toBeUndefined();

      jest.resetModules();
      jest.doMock('../../oauth/keys', () => ({ ...keys, PUBLIC_KEYS: [key] }));
      const Hapi = require('@hapi/hapi');
      const server = new Hapi.Server();
      server.route(require('./jwks')());

      const res = await server.inject({ method: 'GET', url: '/jwks' });
      expect(res.statusCode).toBe(200);
      expect(JSON.parse(res.payload)).toEqual({ keys: [key] });
    });
  });

  describe('response schema', () => {
    const { oauthJwksResponseSchema } = require('@fxa/accounts/dto');
    const privateKey = keys.generatePrivateKey();

    it('accepts the public part of a key', () => {
      const body = { keys: [keys.extractPublicKey(privateKey)] };
      expect(oauthJwksResponseSchema.safeParse(body).success).toBe(true);
    });

    it('rejects a key with d', () => {
      const body = {
        keys: [{ ...keys.extractPublicKey(privateKey), d: privateKey.d }],
      };
      expect(oauthJwksResponseSchema.safeParse(body).success).toBe(false);
    });

    it.each([
      ['kty', { kty: 'EC' }],
      ['alg', { alg: 'HS256' }],
      ['use', { use: 'enc' }],
      ['n', { n: 'a+b' }],
      ['fxa-createdAt', { 'fxa-createdAt': -1 }],
    ])('rejects a bad %s like PUBLIC_KEY_SCHEMA', (_, change) => {
      const key = { ...keys.extractPublicKey(privateKey), ...change };
      expect(keys.PUBLIC_KEY_SCHEMA.validate(key).error).toBeDefined();
      expect(oauthJwksResponseSchema.safeParse({ keys: [key] }).success).toBe(
        false
      );
    });
  });
});
