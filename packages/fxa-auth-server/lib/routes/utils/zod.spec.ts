/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Hapi from '@hapi/hapi';
import Joi from 'joi';
import { z } from 'zod';
import { AppError } from '@fxa/accounts/errors';
import { zodValidator } from './zod';

// Same validation settings and error translation as lib/server.js, so a Zod
// route must answer bad input exactly like the equivalent Joi route.
async function makeServer() {
  const server = Hapi.server({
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
  server.validator(Joi);
  server.ext('onPreResponse', (request) => {
    const response = request.response as any;
    return response.isBoom
      ? AppError.translate(request as any, response, [])
      : response;
  });

  const joiPayload = Joi.object({
    phoneNumber: Joi.string()
      .regex(/^\+\d+$/)
      .required(),
    count: Joi.number().integer().min(1),
  });
  const zodPayload = z.object({
    phoneNumber: z.string().regex(/^\+\d+$/),
    count: z.number().int().min(1).optional(),
  });
  const joiQuery = Joi.object({ limit: Joi.number().integer() });
  const zodQuery = z.object({ limit: z.coerce.number().int().optional() });
  const joiResponse = Joi.object({ exists: Joi.boolean().required() });
  const zodResponse = z.strictObject({ exists: z.boolean() });

  const echo = (request: any) => ({
    payload: request.payload,
    query: request.query,
  });
  const reply = (request: any) => {
    if (request.query.bad) return { exists: 'nope' };
    if (request.query.extra) return { exists: true, secret: 'leak' };
    return { exists: true };
  };

  server.route([
    {
      method: 'POST',
      path: '/joi',
      options: { validate: { payload: joiPayload, query: joiQuery } },
      handler: echo,
    },
    {
      method: 'POST',
      path: '/zod',
      options: {
        validate: {
          payload: zodValidator(zodPayload),
          query: zodValidator(zodQuery),
        },
      },
      handler: echo,
    },
    {
      method: 'POST',
      path: '/joi-optional',
      options: { validate: { payload: Joi.object({ a: Joi.string() }) } },
      handler: (request: any) => ({ payload: request.payload ?? 'none' }),
    },
    {
      method: 'POST',
      path: '/zod-optional',
      options: {
        validate: {
          payload: zodValidator(z.object({ a: z.string().optional() })),
        },
      },
      handler: (request: any) => ({ payload: request.payload ?? 'none' }),
    },
    {
      method: 'GET',
      path: '/joi-response',
      options: {
        validate: { query: Joi.object({ bad: Joi.any(), extra: Joi.any() }) },
        response: { schema: joiResponse },
      },
      handler: reply,
    },
    {
      method: 'GET',
      path: '/zod-response',
      options: {
        validate: {
          query: zodValidator(z.object({ bad: z.any(), extra: z.any() })),
        },
        response: { schema: zodValidator(zodResponse) },
      },
      handler: reply,
    },
  ]);
  await server.initialize();
  return server;
}

describe('zodValidator parity with Joi', () => {
  let server: Hapi.Server;

  beforeAll(async () => {
    server = await makeServer();
  });

  async function both(
    method: string,
    joiUrl: string,
    zodUrl: string,
    payload?: object
  ) {
    const [joi, zod] = await Promise.all([
      server.inject({ method, url: joiUrl, payload }),
      server.inject({ method, url: zodUrl, payload }),
    ]);
    return { joi, zod };
  }

  it('treats a missing body the same as Joi', async () => {
    const { joi, zod } = await both('POST', '/joi-optional', '/zod-optional');
    expect(zod.statusCode).toBe(joi.statusCode);
    expect(zod.result).toEqual(joi.result);
  });

  it('treats a null body the same as Joi', async () => {
    const [joi, zod] = await Promise.all(
      ['/joi-optional', '/zod-optional'].map((url) =>
        server.inject({
          method: 'POST',
          url,
          payload: 'null',
          headers: { 'content-type': 'application/json' },
        })
      )
    );
    expect(zod.statusCode).toBe(joi.statusCode);
    expect(zod.result).toEqual(joi.result);
  });

  it('returns the same errno 108 error for a missing field', async () => {
    const { joi, zod } = await both('POST', '/joi', '/zod', {});
    expect(joi.result).toMatchObject({ errno: 108, code: 400 });
    expect(zod.result).toEqual(joi.result);
  });

  it('returns the same errno 107 error for an invalid field', async () => {
    const { joi, zod } = await both('POST', '/joi', '/zod', {
      phoneNumber: 'abc',
    });
    expect(joi.result).toMatchObject({ errno: 107, code: 400 });
    expect(zod.result).toEqual(joi.result);
  });

  it('returns the same errno 107 error for a wrong type', async () => {
    const { joi, zod } = await both('POST', '/joi', '/zod', {
      phoneNumber: '+1555',
      count: 'many',
    });
    expect(joi.result).toMatchObject({ errno: 107 });
    expect(zod.result).toEqual(joi.result);
  });

  it('returns the same error for a bad query parameter', async () => {
    const { joi, zod } = await both('POST', '/joi?limit=x', '/zod?limit=x', {
      phoneNumber: '+1555',
    });
    expect(joi.result).toMatchObject({ errno: 107 });
    expect(zod.result).toEqual(joi.result);
  });

  it('strips unknown keys and coerces query strings like Joi', async () => {
    const body = { phoneNumber: '+1555', extra: 'dropped' };
    const { joi, zod } = await both(
      'POST',
      '/joi?limit=5',
      '/zod?limit=5',
      body
    );
    expect(joi.result).toEqual({
      payload: { phoneNumber: '+1555' },
      query: { limit: 5 },
    });
    expect(zod.result).toEqual(joi.result);
  });

  it('passes a valid response through unchanged', async () => {
    const { joi, zod } = await both('GET', '/joi-response', '/zod-response');
    expect(joi.result).toEqual({ exists: true });
    expect(zod.result).toEqual(joi.result);
  });

  it('rejects an undeclared response field like Joi', async () => {
    const { joi, zod } = await both(
      'GET',
      '/joi-response?extra=1',
      '/zod-response?extra=1'
    );
    expect(joi.statusCode).toBe(500);
    expect(zod.statusCode).toBe(500);
  });

  it('turns an invalid response into the same 500', async () => {
    const { joi, zod } = await both(
      'GET',
      '/joi-response?bad=1',
      '/zod-response?bad=1'
    );
    expect(joi.statusCode).toBe(500);
    expect(zod.statusCode).toBe(500);
    // The 500 body echoes the request path, which differs by design.
    const withoutPath = (r: any) =>
      JSON.parse(JSON.stringify(r).replace(/\/(joi|zod)-response/g, ''));
    expect(withoutPath(zod.result)).toEqual(withoutPath(joi.result));
  });
});

describe('zodValidator errors', () => {
  it('name ValidationError on the prototype, which lib/server.js logs', () => {
    let caught: unknown;
    try {
      zodValidator(z.string()).validate(1);
    } catch (err) {
      caught = err;
    }
    expect(Object.getPrototypeOf(caught).name).toBe('ValidationError');
  });
});
