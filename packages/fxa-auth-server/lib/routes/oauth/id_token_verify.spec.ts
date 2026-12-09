/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Hapi from '@hapi/hapi';
import Joi from 'joi';

const JWTIdToken = require('../../oauth/jwt_id_token');

const CLIENT_ID = 'dcdb5ae7add825d2';
const ID_TOKEN = 'header.body.signature';
const CLAIMS = {
  iss: 'http://localhost:9000',
  alg: 'RS256',
  aud: CLIENT_ID,
  sub: 'a1b2c3',
  exp: 1700000100,
  iat: 1700000000,
  amr: ['pwd'],
  at_hash: '47DEQpj8HBSa-_TImW-5JA',
  acr: 'AAL1',
  'fxa-aal': 1,
};

describe('POST /oauth/id-token-verify', () => {
  const route = require('./id_token_verify')();
  let server: Hapi.Server;
  let verify: jest.SpyInstance;

  beforeAll(async () => {
    // The validation settings of lib/server.js.
    server = Hapi.server({
      routes: {
        validate: {
          options: { stripUnknown: true },
          failAction: async (request, h, err) => {
            throw err;
          },
        },
        response: { options: { abortEarly: false } },
      },
    });
    server.route(route);
    await server.initialize();
  });

  beforeEach(() => {
    verify = jest.spyOn(JWTIdToken, 'verify').mockResolvedValue(CLAIMS);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const post = (payload: string | object, contentType = 'application/json') =>
    server.inject({
      method: 'POST',
      url: '/oauth/id-token-verify',
      payload,
      headers: { 'content-type': contentType },
    });

  it('converts a form-encoded expiry_grace_period and returns the claims', async () => {
    const res = await post(
      `client_id=${CLIENT_ID}&id_token=${ID_TOKEN}&expiry_grace_period=600`,
      'application/x-www-form-urlencoded'
    );
    expect(res.statusCode).toBe(200);
    expect(res.result).toEqual(CLAIMS);
    expect(verify).toHaveBeenCalledWith(ID_TOKEN, CLIENT_ID, 600);
  });

  it('defaults expiry_grace_period to 0', async () => {
    await post({ client_id: CLIENT_ID, id_token: ID_TOKEN });
    expect(verify).toHaveBeenCalledWith(ID_TOKEN, CLIENT_ID, 0);
  });

  it('accepts an unknown payload key', async () => {
    const res = await post({
      client_id: CLIENT_ID,
      id_token: ID_TOKEN,
      unknown_key: 'x',
    });
    expect(res.statusCode).toBe(200);
    expect(verify).toHaveBeenCalledWith(ID_TOKEN, CLIENT_ID, 0);
  });

  it('returns an extra claim', async () => {
    const claims = { ...CLAIMS, 'fxa-lastAuthAt': 1700000000 };
    verify.mockResolvedValue(claims);
    const res = await post({ client_id: CLIENT_ID, id_token: ID_TOKEN });
    expect(res.statusCode).toBe(200);
    expect(res.result).toEqual(claims);
  });

  it('fails the response when amr holds a number', async () => {
    verify.mockResolvedValue({ ...CLAIMS, amr: [1] });
    const res = await post({ client_id: CLIENT_ID, id_token: ID_TOKEN });
    expect(res.statusCode).toBe(500);
  });

  it('rejects the request without calling verify when id_token is missing', async () => {
    const res = await post({ client_id: CLIENT_ID });
    expect(res.statusCode).toBe(400);
    expect(verify).not.toHaveBeenCalled();
  });

  describe('Zod payload matches the Joi payload it replaces', () => {
    const joiPayload = Joi.object({
      client_id: Joi.string().required(),
      id_token: Joi.string().required(),
      expiry_grace_period: Joi.number().default(0),
    });
    const parse = (validator: any, value: unknown) => {
      try {
        return validator.validate(value);
      } catch {
        return 'invalid';
      }
    };
    const joiParse = (value: unknown) => {
      const { error, value: result } = joiPayload.validate(value, {
        stripUnknown: true,
      });
      return error ? 'invalid' : result;
    };

    it.each([
      [
        'a full payload',
        { client_id: CLIENT_ID, id_token: ID_TOKEN, expiry_grace_period: 5 },
      ],
      [
        'a string grace period',
        { client_id: CLIENT_ID, id_token: ID_TOKEN, expiry_grace_period: '5' },
      ],
      [
        'an empty grace period',
        { client_id: CLIENT_ID, id_token: ID_TOKEN, expiry_grace_period: '' },
      ],
      [
        'a text grace period',
        {
          client_id: CLIENT_ID,
          id_token: ID_TOKEN,
          expiry_grace_period: 'abc',
        },
      ],
      ['an empty client_id', { client_id: '', id_token: ID_TOKEN }],
      ['an empty id_token', { client_id: CLIENT_ID, id_token: '' }],
      ['a number id_token', { client_id: CLIENT_ID, id_token: 5 }],
      ['no client_id', { id_token: ID_TOKEN }],
      [
        'an unknown key',
        { client_id: CLIENT_ID, id_token: ID_TOKEN, extra: 1 },
      ],
    ])('gives the same result for %s', (_, value) => {
      expect(parse(route.config.validate.payload, value)).toEqual(
        joiParse(value)
      );
    });
  });
});
