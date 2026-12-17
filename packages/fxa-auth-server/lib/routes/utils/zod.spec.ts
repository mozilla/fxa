/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Hapi from '@hapi/hapi';
import Joi from 'joi';
import { z } from 'zod';
import { AppError } from '@fxa/accounts/errors';
import { assertNoMixedValidators, zodValidator } from './zod';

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
          query: zodValidator(
            z.object({ bad: z.any().optional(), extra: z.any().optional() })
          ),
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
  const errorOf = (validate: () => unknown) => {
    try {
      validate();
    } catch (err) {
      return err as any;
    }
  };

  it('name ValidationError on the prototype, which lib/server.js logs', () => {
    let caught: unknown;
    try {
      zodValidator(z.string()).validate(1);
    } catch (err) {
      caught = err;
    }
    expect(Object.getPrototypeOf(caught).name).toBe('ValidationError');
  });

  it.each([
    [undefined, 1],
    [false, 2],
  ])('with abortEarly %s reports %i issue(s)', (abortEarly, count) => {
    const validator = zodValidator(z.object({ a: z.number(), b: z.number() }));
    let caught: any;
    try {
      validator.validate({ a: 'x' }, { abortEarly });
    } catch (err) {
      caught = err;
    }
    expect(caught.details).toHaveLength(count);
    expect(caught.details[0]).toMatchObject({
      path: ['a'],
      type: 'zod.invalid_type',
    });
  });

  it.each([
    ['enum', z.enum(['a', 'b'])],
    ['literal', z.literal('a')],
  ])('reports an omitted %s as required', (_, field) => {
    let caught: any;
    try {
      zodValidator(z.object({ field })).validate({});
    } catch (err) {
      caught = err;
    }
    expect(caught.details[0]).toMatchObject({
      path: ['field'],
      type: 'any.required',
      message: '"field" is required',
    });
  });

  it('names each undeclared key like Joi', () => {
    const value = { user: { id: 1, secret: 'x', token: 'y' } };
    const joi = errorOf(() =>
      Joi.assert(
        value,
        Joi.object({ user: Joi.object({ id: Joi.number() }) }),
        {
          abortEarly: false,
        }
      )
    );
    const zod = errorOf(() =>
      zodValidator(
        z.strictObject({ user: z.strictObject({ id: z.number() }) })
      ).validate(value, { abortEarly: false })
    );
    const shape = (d: any) => ({
      path: d.path,
      type: d.type,
      message: d.message,
    });
    expect(zod.details.map(shape)).toEqual(joi.details.map(shape));
  });

  it('labels array items like Joi', () => {
    const value = { users: [{ secret: 'x' }] };
    const joi = errorOf(() =>
      Joi.assert(
        value,
        Joi.object({
          users: Joi.array().items(
            Joi.object({ name: Joi.string().required() })
          ),
        }),
        { abortEarly: false }
      )
    );
    const zod = errorOf(() =>
      zodValidator(
        z.strictObject({ users: z.array(z.strictObject({ name: z.string() })) })
      ).validate(value, { abortEarly: false })
    );
    const messages = (err: any) =>
      err.details.map((d: any) => d.message).sort();
    expect(messages(zod)).toEqual(messages(joi));
    expect(messages(zod)).toEqual([
      '"users[0].name" is required',
      '"users[0].secret" is not allowed',
    ]);
  });
});

describe('zodValidator validateAsync', () => {
  const validator = zodValidator(
    z.string().refine(async (value) => value === 'ok')
  );

  it('accepts a value that passes an async refinement', async () => {
    await expect(validator.validateAsync('ok')).resolves.toBe('ok');
  });

  it('rejects a value that fails an async refinement', async () => {
    await expect(validator.validateAsync('bad')).rejects.toMatchObject({
      name: 'ValidationError',
      details: [{ path: [], type: 'zod.custom' }],
    });
  });
});

describe('assertNoMixedValidators', () => {
  const zod = zodValidator(z.object({}));
  const joi = Joi.object({});
  const route = (options: object) => ({ method: 'GET', path: '/x', options });

  it.each([
    ['validate.payload', { validate: { payload: joi, query: zod } }],
    ['validate.query', { validate: { query: joi }, response: { schema: zod } }],
    ['validate.params', { validate: { params: joi, payload: zod } }],
    ['validate.headers', { validate: { headers: joi, payload: zod } }],
    ['validate.state', { validate: { state: joi, payload: zod } }],
    [
      'response.schema',
      { validate: { payload: zod }, response: { schema: joi } },
    ],
    ['response.status', { response: { schema: zod, status: { 400: joi } } }],
  ])('throws when %s is Joi and another is Zod', (_name, options) => {
    expect(() => assertNoMixedValidators([route(options)])).toThrow(
      'GET /x mixes Joi and Zod validators'
    );
  });

  it('reads the legacy config key', () => {
    const legacy = {
      method: 'GET',
      path: '/x',
      config: { validate: { payload: joi }, response: { schema: zod } },
    };
    expect(() => assertNoMixedValidators([legacy])).toThrow();
  });

  it.each([
    ['only Joi', { validate: { payload: joi }, response: { schema: joi } }],
    ['only Zod', { validate: { payload: zod }, response: { schema: zod } }],
    ['no validators', { validate: { payload: false }, response: {} }],
  ])('accepts a route with %s', (_name, options) => {
    expect(() => assertNoMixedValidators([route(options)])).not.toThrow();
  });
});
