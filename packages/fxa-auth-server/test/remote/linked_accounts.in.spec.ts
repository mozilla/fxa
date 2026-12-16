/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  getSharedTestServer,
  TestServerInstance,
} from '../support/helpers/test-server';

const Client = require('../client')();

let server: TestServerInstance;
let tokens: any;

beforeAll(async () => {
  server = await getSharedTestServer();
  const config = require('../../config').default.getProperties();
  tokens = require('../../lib/tokens')({ trace: () => {} }, config);
}, 120000);

afterAll(async () => {
  await server.stop();
});

const testVersions = [
  { version: '', tag: '' },
  { version: 'V2', tag: 'V2' },
];

describe.each(testVersions)(
  '#integration$tag - POST /linked_account/unlink',
  ({ version }) => {
    const testOptions = { version };
    const password = 'test password';

    async function unlink(client: any) {
      const token = await tokens.SessionToken.fromHex(client.sessionToken);
      return client.api.doRequest(
        'POST',
        `${client.api.baseURL}/linked_account/unlink`,
        token,
        { provider: 'google' }
      );
    }

    it('succeeds with a verified session when no account is linked', async () => {
      const client = await Client.createAndVerify(
        server.publicUrl,
        server.uniqueEmail(),
        password,
        server.mailbox,
        testOptions
      );
      expect(await unlink(client)).toEqual({ success: true });
    });

    it('rejects an unverified session', async () => {
      const email = `unverifiedsession${server.uniqueEmail()}`;
      await Client.createAndVerify(
        server.publicUrl,
        email,
        password,
        server.mailbox,
        testOptions
      );
      const unverified = await Client.login(
        server.publicUrl,
        email,
        password,
        testOptions
      );
      await expect(unlink(unverified)).rejects.toMatchObject({
        code: 400,
        errno: 138,
      });
    });
  }
);
