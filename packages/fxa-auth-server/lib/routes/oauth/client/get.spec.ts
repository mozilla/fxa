/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Joi from 'joi';

const validators = require('../../../oauth/validators');

const CLIENT_ID = 'dcdb5ae7add825d2';

describe('GET /client/{client_id}', () => {
  const oauthDB = { getClient: jest.fn() };
  const log = { debug: jest.fn() };
  const route = require('./get')({ log, oauthDB });

  const parse = (validator: any, value: unknown) => {
    try {
      return validator.validate(value);
    } catch {
      return 'invalid';
    }
  };

  it('returns the client from the database', async () => {
    oauthDB.getClient.mockResolvedValue({
      id: Buffer.from(CLIENT_ID, 'hex'),
      name: 'Example',
      trusted: true,
      imageUri: 'https://example.com/logo.png',
      redirectUri: 'https://example.com/oauth',
    });
    const result = await route.config.handler({
      params: { client_id: CLIENT_ID },
    });
    const expected = {
      id: CLIENT_ID,
      name: 'Example',
      trusted: true,
      image_uri: 'https://example.com/logo.png',
      redirect_uri: 'https://example.com/oauth',
    };
    expect(result).toEqual(expected);
    expect(parse(route.config.response.schema, result)).toEqual(expected);
  });

  it('throws unknownClientId when the database has no client', async () => {
    oauthDB.getClient.mockResolvedValue(null);
    await expect(
      route.config.handler({ params: { client_id: CLIENT_ID } })
    ).rejects.toMatchObject({ errno: 162 });
  });

  describe('Zod schemas match the Joi schemas they replace', () => {
    // The Joi schemas that the Zod schemas must match.
    const joiParams = Joi.object({ client_id: validators.clientId.required() });
    const joiResponse = Joi.object({
      id: validators.clientId.optional(),
      name: Joi.string().required(),
      trusted: Joi.boolean().required(),
      image_uri: Joi.any(),
      redirect_uri: Joi.string().required().allow(''),
    });
    const joiParse = (schema: Joi.Schema, value: unknown) => {
      const { error, value: out } = schema.validate(value);
      return error ? 'invalid' : out;
    };

    it('accepts and rejects the same params', () => {
      for (const input of [
        { client_id: CLIENT_ID },
        { client_id: CLIENT_ID.toUpperCase() },
        { client_id: CLIENT_ID.slice(2) },
        { client_id: `${CLIENT_ID}00` },
        { client_id: 'zcdb5ae7add825d2' },
        { client_id: '' },
        {},
      ]) {
        expect([input, parse(route.config.validate.params, input)]).toEqual([
          input,
          joiParse(joiParams, input),
        ]);
      }
    });

    it('accepts and rejects the same responses', () => {
      const valid = {
        id: CLIENT_ID,
        name: 'Example',
        trusted: false,
        image_uri: 'https://example.com/logo.png',
        redirect_uri: 'https://example.com/oauth',
      };
      for (const output of [
        valid,
        { ...valid, id: undefined },
        { ...valid, image_uri: undefined },
        { ...valid, image_uri: null },
        { ...valid, redirect_uri: '' },
        { ...valid, name: '' },
        { ...valid, trusted: 'yes' },
        { ...valid, id: 'abc' },
        { ...valid, secret: 'x' },
        { name: 'Example', trusted: true },
      ]) {
        expect([output, parse(route.config.response.schema, output)]).toEqual([
          output,
          joiParse(joiResponse, output),
        ]);
      }
    });
  });
});
