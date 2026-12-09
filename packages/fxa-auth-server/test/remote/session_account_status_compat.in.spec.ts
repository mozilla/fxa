/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  createTestServer,
  TestServerInstance,
} from '../support/helpers/test-server';

const Client = require('../client')();

let server: TestServerInstance;
let tokens: any;

beforeAll(async () => {
  const config = require('../../config').default.getProperties();
  tokens = require('../../lib/tokens')({ trace: () => {} }, config);
  server = await createTestServer();
}, 120000);

afterAll(async () => {
  await server.stop();
});

describe('#integration - session and account status requests from clients', () => {
  async function createClient() {
    const client = await Client.create(
      server.publicUrl,
      server.uniqueEmail(),
      'password',
      { version: '' }
    );
    const token = await tokens.SessionToken.fromHex(client.sessionToken);
    return { client, token };
  }

  it('POST /session/destroy?service=sync with no body destroys the session', async () => {
    const { client, token } = await createClient();
    const response = await client.api.doRequest(
      'POST',
      `${client.api.baseURL}/session/destroy?service=sync`,
      token,
      null
    );
    expect(response).toEqual({});
    await expect(
      client.api.sessionStatus(client.sessionToken)
    ).rejects.toMatchObject({ errno: 110 });
  });

  it('GET /session/status with an unknown query key succeeds', async () => {
    const { client, token } = await createClient();
    const response = await client.api.doRequest(
      'GET',
      `${client.api.baseURL}/session/status?unknownKey=1`,
      token
    );
    expect(response).toMatchObject({ uid: client.uid });
  });

  it('GET /account/status with an unknown query key succeeds', async () => {
    const { client } = await createClient();
    const response = await client.api.doRequest(
      'GET',
      `${client.api.baseURL}/account/status?uid=${client.uid}&unknownKey=1`
    );
    expect(response).toEqual({ exists: true });
  });

  it('POST /account/status with an unknown key succeeds', async () => {
    const { client } = await createClient();
    const response = await client.api.doRequest(
      'POST',
      `${client.api.baseURL}/account/status`,
      null,
      { email: client.email, unknownKey: true }
    );
    expect(response).toEqual({ exists: true });
  });
});
