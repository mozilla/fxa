/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Joi from 'joi';
import { z } from 'zod';
import { buildSwagger, toSwagger } from './api-docs';

const OPTIONS = {
  basePath: '/v1',
  schemes: ['https'],
  info: { title: 'Test API' },
  tags: [{ name: 'Account' }],
  'x-tagGroups': [{ name: 'Group', tags: ['Account'] }],
};

const joiRoute = {
  method: 'post',
  path: '/v1/account/{uid}/thing',
  settings: {
    tags: ['api', 'Account'],
    description: 'Update a thing',
    notes: ['First note.', 'Second note.'],
    validate: {
      params: Joi.object({ uid: Joi.string().hex().required() }),
      query: Joi.object({ service: Joi.string() }),
      payload: Joi.object({
        name: Joi.string().required(),
        device: Joi.object({ id: Joi.string() }),
      }),
    },
    response: { schema: Joi.object({ ok: Joi.boolean().required() }) },
    plugins: {
      'hapi-swagger': {
        responses: { 400: { description: 'Invalid parameter' } },
      },
    },
  },
};

const zodRoute = {
  method: 'get',
  path: '/v1/totp/exists',
  settings: {
    tags: ['api', 'Account'],
    response: {
      schema: {
        zodSchema: z.strictObject({ exists: z.boolean() }),
        validate: () => {},
      },
    },
  },
};

const hiddenRoute = {
  method: 'get',
  path: '/v1/hidden',
  settings: { tags: ['Account'] },
};

const brokenRoute = {
  method: 'get',
  path: '/v1/broken',
  settings: {
    tags: ['api'],
    get validate(): never {
      throw new Error('boom');
    },
  },
};

describe('api-docs', () => {
  describe('buildSwagger', () => {
    it('writes the Swagger 2.0 envelope from the options and host', () => {
      const { document, failures } = buildSwagger([], OPTIONS, 'a.example.com');
      expect(failures).toEqual([]);
      expect(document).toMatchObject({
        swagger: '2.0',
        host: 'a.example.com',
        basePath: '/v1',
        schemes: ['https'],
        info: { version: '0.0.1', title: 'Test API' },
        tags: OPTIONS.tags,
        'x-tagGroups': OPTIONS['x-tagGroups'],
      });
    });

    describe('a Joi route', () => {
      let document: ReturnType<typeof buildSwagger>['document'];
      let op: any;
      const definition = (ref: string) =>
        document.definitions[ref.replace('#/definitions/', '')];

      beforeAll(() => {
        ({ document } = buildSwagger([joiRoute], OPTIONS, 'host'));
        op = document.paths['/account/{uid}/thing'].post;
      });

      it('takes summary, notes, operationId and tags from the settings', () => {
        expect(op).toMatchObject({
          summary: 'Update a thing',
          description: 'First note.<br/><br/>Second note.',
          operationId: 'postAccountUidThing',
          tags: ['Account'],
        });
      });

      it('documents the path and query parameters', () => {
        expect(op.parameters.filter((p: any) => p.in !== 'body')).toEqual([
          {
            type: 'string',
            name: 'uid',
            in: 'path',
            required: true,
          },
          { type: 'string', name: 'service', in: 'query', required: false },
        ]);
      });

      it('documents the body with a nested definition named after its key', () => {
        const body = op.parameters.find((p: any) => p.in === 'body');
        expect(definition(body.schema.$ref)).toEqual({
          type: 'object',
          properties: {
            name: { type: 'string' },
            device: { $ref: '#/definitions/device' },
          },
          required: ['name'],
        });
      });

      it('documents the 200 response schema', () => {
        expect(op.responses['200'].description).toBe('Successful');
        expect(definition(op.responses['200'].schema.$ref)).toEqual({
          type: 'object',
          properties: { ok: { type: 'boolean' } },
          required: ['ok'],
        });
      });

      it('adds the documented error response', () => {
        expect(op.responses['400']).toEqual({
          description: 'Invalid parameter',
        });
      });
    });

    it('documents a path parameter from a plain-object validator', () => {
      const route = {
        method: 'get',
        path: '/v1/client/{client_id}',
        settings: {
          tags: ['api'],
          validate: { params: { client_id: Joi.string().required() } },
        },
      };
      const { document } = buildSwagger([route], OPTIONS, 'host');
      expect(
        (document.paths['/client/{client_id}'].get as any).parameters
      ).toEqual([
        { type: 'string', name: 'client_id', in: 'path', required: true },
      ]);
    });

    it('copies deprecated and x- fields from the hapi-swagger plugin', () => {
      const samples = [{ lang: 'curl', source: 'curl -X GET' }];
      const route = {
        ...hiddenRoute,
        settings: {
          tags: ['api'],
          plugins: {
            'hapi-swagger': {
              deprecated: true,
              'x-codeSamples': samples,
              responses: { 400: { description: 'Bad' } },
            },
          },
        },
      };
      const { document } = buildSwagger([route], OPTIONS, 'host');
      const op: any = document.paths['/hidden'].get;
      expect(op).toMatchObject({ deprecated: true, 'x-codeSamples': samples });
      expect(op.responses['400']).toEqual({ description: 'Bad' });
    });

    it('documents a Zod response', () => {
      const { document } = buildSwagger([zodRoute], OPTIONS, 'host');
      const op: any = document.paths['/totp/exists'].get;
      const name = op.responses['200'].schema.$ref.replace(
        '#/definitions/',
        ''
      );
      expect(document.definitions[name]).toMatchObject({
        type: 'object',
        required: ['exists'],
        properties: { exists: { type: 'boolean' } },
      });
    });

    it('records a route that fails and keeps the others', () => {
      const { document, failures } = buildSwagger(
        [brokenRoute, joiRoute],
        OPTIONS,
        'host'
      );
      expect(failures).toEqual(['GET /v1/broken: Error: boom']);
      expect(document.paths['/broken']).toBeUndefined();
      expect(document.paths['/account/{uid}/thing']).toBeDefined();
    });

    it('does not give a generated model name that a key already took', () => {
      const route = {
        method: 'post',
        path: '/v1/collide',
        settings: {
          tags: ['api'],
          validate: {
            payload: Joi.object({ Model1: Joi.object({ id: Joi.string() }) }),
          },
        },
      };
      const { definitions } = buildSwagger([route], OPTIONS, 'host').document;
      expect(definitions.Model1).toEqual({
        type: 'object',
        properties: { id: { type: 'string' } },
      });
      expect(definitions.Model2.properties.Model1).toEqual({
        $ref: '#/definitions/Model1',
      });
      for (const [name, schema] of Object.entries(definitions)) {
        expect(JSON.stringify(schema)).not.toContain(`"#/definitions/${name}"`);
      }
    });

    it('skips routes without the api tag and wildcard methods', () => {
      const wildcard = { ...joiRoute, method: '*', path: '/v1/any' };
      const { document } = buildSwagger(
        [hiddenRoute, wildcard],
        OPTIONS,
        'host'
      );
      expect(document.paths).toEqual({});
    });

    it('gives a route with no response schema a default string response', () => {
      const { document } = buildSwagger(
        [{ ...hiddenRoute, settings: { tags: ['api'] } }],
        OPTIONS,
        'host'
      );
      expect((document.paths['/hidden'].get as any).responses).toEqual({
        default: { schema: { type: 'string' }, description: 'Successful' },
      });
    });

    describe('a query pattern', () => {
      const paramOf = (query: unknown) => {
        const route = {
          ...hiddenRoute,
          settings: { tags: ['api'], validate: { query } },
        };
        const { document } = buildSwagger([route], OPTIONS, 'host');
        return (document.paths['/hidden'].get as any).parameters[0];
      };

      it('drops the flags of a Joi regex', () => {
        const query = Joi.object({ q: Joi.string().regex(/^a$/i) });
        expect(paramOf(query).pattern).toBe('^a$');
      });

      it('drops the flags of a Joi regex on a key named default', () => {
        const query = Joi.object({
          a: Joi.object({ default: Joi.string().regex(/^a$/i) }),
        });
        expect(paramOf(query).properties.default.pattern).toBe('^a$');
      });

      it('keeps a Zod regex source as it is', () => {
        const zodSchema = z.object({ q: z.string().regex(/\/i/) });
        expect(paramOf({ zodSchema, validate: () => {} }).pattern).toBe('\\/i');
      });
    });
  });

  describe('toSwagger', () => {
    it('keeps the first alternative and lists the rest', () => {
      expect(
        toSwagger({
          anyOf: [{ type: 'string' }, { type: 'integer' }, { type: 'null' }],
        })
      ).toEqual({ type: 'string', 'x-alternatives': [{ type: 'integer' }] });
    });

    it('turns patternProperties into additionalProperties', () => {
      expect(
        toSwagger({
          type: 'object',
          patternProperties: { '^.*$': { type: 'number' } },
        })
      ).toEqual({ type: 'object', additionalProperties: { type: 'number' } });
    });

    it('drops forbidden keys from properties and required', () => {
      expect(
        toSwagger({
          type: 'object',
          properties: { a: { type: 'string' }, b: { not: {} } },
          required: ['a', 'b'],
        })
      ).toEqual({
        type: 'object',
        properties: { a: { type: 'string' } },
        required: ['a'],
      });
    });

    it.each([
      {
        name: 'a nullable type',
        input: { type: ['string', 'null'] },
        expected: { type: 'string' },
      },
      {
        name: 'a multi-type any',
        input: { type: ['string', 'number'] },
        expected: { type: 'string' },
      },
      {
        name: 'a null enum value',
        input: { enum: ['a', null] },
        expected: { enum: ['a'] },
      },
      { name: 'a const', input: { const: 'x' }, expected: { enum: ['x'] } },
    ])('converts $name to Swagger 2.0', ({ input, expected }) => {
      expect(toSwagger(input)).toEqual(expected);
    });

    it('maps unknown types to string', () => {
      expect(toSwagger({ type: 'scope' })).toEqual({ type: 'string' });
    });

    it('keeps an object default unchanged', () => {
      const schema = { type: 'object', default: { type: 'sms' } };
      expect(toSwagger(schema)).toEqual(schema);
    });
  });
});
