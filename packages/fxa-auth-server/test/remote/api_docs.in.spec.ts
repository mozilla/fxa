/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import http from 'http';

import {
  createTestServer,
  TestServerInstance,
} from '../support/helpers/test-server';
import { swaggerOptions } from '../../docs/swagger/swagger-options';
import ACCOUNT_DOCS from '../../docs/swagger/account-api';

const SWAGGER_2_INVALID_KEYS = [
  'anyOf',
  'oneOf',
  'allOf',
  'patternProperties',
  'const',
  'nullable',
];

let server: TestServerInstance;
let doc: any;

// fetch() does not let a caller set the Host header.
function getSwagger(host: string): Promise<{ status?: number; body: any }> {
  const { port } = new URL(server.publicUrl);
  return new Promise((resolve, reject) => {
    http
      .get(
        { host: 'localhost', port, path: '/swagger.json', headers: { host } },
        (res) => {
          let data = '';
          res.on('data', (chunk) => (data += chunk));
          res.on('end', () => {
            try {
              resolve({ status: res.statusCode, body: JSON.parse(data) });
            } catch (err) {
              reject(err);
            }
          });
        }
      )
      .on('error', reject);
  });
}

function resolveRef(schema: any) {
  return schema.$ref
    ? doc.definitions[schema.$ref.replace('#/definitions/', '')]
    : schema;
}

function invalidKeys(value: unknown, at: string, found: string[] = []) {
  if (Array.isArray(value)) {
    value.forEach((v, i) => invalidKeys(v, `${at}[${i}]`, found));
  } else if (value && typeof value === 'object') {
    for (const [key, v] of Object.entries(value)) {
      if (SWAGGER_2_INVALID_KEYS.includes(key)) found.push(`${at}.${key}`);
      if (key === 'type' && Array.isArray(v)) found.push(`${at}.type`);
      invalidKeys(v, `${at}.${key}`, found);
    }
  }
  return found;
}

beforeAll(async () => {
  server = await createTestServer({
    configOverrides: {
      subscriptions: { enabled: false },
    },
  });
  const res = await getSwagger('first.example.com');
  expect(res.status).toBe(200);
  doc = res.body;
}, 120000);

afterAll(async () => {
  await server.stop();
});

describe('#integration - remote /swagger.json', () => {
  it('returns the Swagger 2.0 envelope from swaggerOptions', () => {
    expect(doc).toMatchObject({
      swagger: '2.0',
      basePath: '/v1',
      schemes: ['https'],
      info: { version: '0.0.1', title: swaggerOptions.info.title },
      tags: JSON.parse(JSON.stringify(swaggerOptions.tags)),
      'x-tagGroups': swaggerOptions['x-tagGroups'],
    });
  });

  it('sets host to the request host on each request', async () => {
    expect(doc.host).toBe('first.example.com');
    const second = await getSwagger('second.example.com');
    expect(second.body.host).toBe('second.example.com');
    expect(second.body.paths).toEqual(doc.paths);
  });

  it('documents GET /account/devices with parameters and a typed 200 response', () => {
    const op = doc.paths['/account/devices'].get;
    expect(op.parameters).toEqual([
      {
        type: 'number',
        description:
          'Filter device list to only show devices active since UTC timestamp.',
        name: 'filterIdleDevicesTimestamp',
        in: 'query',
        required: false,
        // Joi converts a numeric string, so the Zod schema accepts one too.
        'x-alternatives': [{ type: 'string', pattern: expect.any(String) }],
      },
    ]);
    const list = resolveRef(op.responses['200'].schema);
    expect(list.type).toBe('array');
    const device = resolveRef(list.items);
    expect(device.type).toBe('object');
    expect(device.required).toEqual(
      expect.arrayContaining([
        'id',
        'isCurrentDevice',
        'lastAccessTime',
        'name',
        'type',
      ])
    );
  });

  it('documents the Zod response of GET /totp/exists', () => {
    const op = doc.paths['/totp/exists'].get;
    expect(resolveRef(op.responses['200'].schema)).toMatchObject({
      type: 'object',
      required: ['exists', 'verified'],
      properties: {
        exists: { type: 'boolean' },
        verified: { type: 'boolean' },
      },
    });
  });

  it('includes documented error responses from plugins', () => {
    expect(doc.paths['/account/create'].post.responses['400']).toEqual({
      description:
        ACCOUNT_DOCS.ACCOUNT_CREATE_POST.plugins['hapi-swagger'].responses[400]
          .description,
    });
  });

  it('has no keys that Swagger 2.0 does not allow', () => {
    expect(invalidKeys(doc.paths, 'paths')).toEqual([]);
    expect(invalidKeys(doc.definitions, 'definitions')).toEqual([]);
  });
});
