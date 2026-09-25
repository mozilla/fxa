/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  getSharedTestServer,
  TestServerInstance,
} from '../support/helpers/test-server';

// A route validator hapi-swagger cannot read turns the whole /swagger.json
// into a 500, so this checks both docs endpoints with every route registered.
describe('#integration - API docs', () => {
  let server: TestServerInstance;

  beforeAll(async () => {
    server = await getSharedTestServer();
  });

  async function getJson(path: string) {
    const res = await fetch(`${server.publicUrl}${path}`);
    return { status: res.status, body: await res.json() };
  }

  it('serves /swagger.json without the Zod routes', async () => {
    const { status, body } = await getJson('/swagger.json');
    expect(status).toBe(200);
    expect(body.paths['/account/devices']).toBeDefined();
    expect(body.paths['/totp/exists']).toBeUndefined();
  });

  it('serves /openapi.json with the Zod routes', async () => {
    const { status, body } = await getJson('/openapi.json');
    expect(status).toBe(200);
    expect(body.openapi).toBe('3.0.3');
    expect(
      body.paths['/totp/exists'].get.responses[200].content['application/json']
        .schema
    ).toEqual({
      type: 'object',
      properties: {
        exists: { type: 'boolean' },
        verified: { type: 'boolean' },
      },
      required: ['exists', 'verified'],
      additionalProperties: false,
    });
  });
});
