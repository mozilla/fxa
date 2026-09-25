/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Hapi from '@hapi/hapi';
import Joi from 'joi';
import { z } from 'zod';
import { buildOpenApi, hideZodRoutesFromSwagger } from './openapi';
import { zodValidator } from './routes/utils/zod';

const HapiSwagger = require('hapi-swagger');
const { swaggerOptions } = require('../docs/swagger/swagger-options');

function makeRoutes() {
  return [
    {
      method: 'POST',
      path: '/v1/thing/{id}',
      options: {
        tags: ['api', 'Thing'],
        description: '/thing/{id}',
        notes: ['Updates a thing.'],
        validate: {
          params: zodValidator(z.object({ id: z.string() })),
          query: zodValidator(
            z.object({ limit: z.coerce.number().optional() })
          ),
          payload: zodValidator(z.object({ name: z.string().max(10) })),
        },
        response: {
          schema: zodValidator(z.strictObject({ ok: z.boolean() })),
        },
      },
      handler: () => ({ ok: true }),
    },
    {
      method: 'GET',
      path: '/v1/internal-thing',
      options: {
        response: { schema: zodValidator(z.strictObject({ ok: z.boolean() })) },
      },
      handler: () => ({ ok: true }),
    },
    {
      method: 'GET',
      path: '/v1/joi-thing',
      options: {
        tags: ['api', 'Thing'],
        response: { schema: Joi.object({ ok: Joi.boolean() }) },
      },
      handler: () => ({ ok: true }),
    },
  ];
}

describe('buildOpenApi', () => {
  const doc = buildOpenApi(makeRoutes());

  it('documents only Zod routes tagged api, without the /v1 prefix', () => {
    expect(Object.keys(doc.paths)).toEqual(['/thing/{id}']);
    expect(doc.servers).toEqual([{ url: '/v1' }]);
  });

  it('documents path and query parameters', () => {
    expect(doc.paths['/thing/{id}'].post.parameters).toEqual([
      { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
      {
        name: 'limit',
        in: 'query',
        required: false,
        schema: { type: 'number' },
      },
    ]);
  });

  it('documents the request body and the strict response body', () => {
    const operation = doc.paths['/thing/{id}'].post;
    expect(operation.requestBody.content['application/json'].schema).toEqual({
      type: 'object',
      properties: { name: { type: 'string', maxLength: 10 } },
      required: ['name'],
    });
    expect(operation.responses[200].content['application/json'].schema).toEqual(
      {
        type: 'object',
        properties: { ok: { type: 'boolean' } },
        required: ['ok'],
        additionalProperties: false,
      }
    );
  });

  it('keeps the route tags other than api', () => {
    expect(doc.paths['/thing/{id}'].post.tags).toEqual(['Thing']);
  });
});

describe('hideZodRoutesFromSwagger', () => {
  it('removes the api tag from Zod routes only', () => {
    const routes = makeRoutes();
    hideZodRoutesFromSwagger(routes);
    expect(routes[0].options.tags).toEqual(['Thing']);
    expect(routes[2].options.tags).toEqual(['api', 'Thing']);
  });

  it('throws when a route mixes Joi and Zod validators', () => {
    const routes = [
      {
        method: 'GET',
        path: '/v1/mixed',
        options: {
          tags: ['api'],
          validate: { query: Joi.object({ n: Joi.number() }) },
          response: {
            schema: zodValidator(z.strictObject({ ok: z.boolean() })),
          },
        },
      },
    ];
    expect(() => hideZodRoutesFromSwagger(routes)).toThrow(
      'Routes mix Joi and Zod validators, so part of each would go undocumented: GET /v1/mixed'
    );
  });

  // hapi-swagger throws on a Zod payload validator, which turns the whole
  // /swagger.json into a 500.
  it('keeps /swagger.json working when a route has a Zod payload', async () => {
    const server = Hapi.server({ debug: false });
    server.validator(Joi);
    await server.register([{ plugin: HapiSwagger, options: swaggerOptions }]);
    const routes = makeRoutes();
    hideZodRoutesFromSwagger(routes);
    server.route(routes);

    const res = await server.inject('/swagger.json');

    expect(res.statusCode).toBe(200);
    expect(Object.keys((res.result as any).paths)).toEqual(['/joi-thing']);
  });
});
