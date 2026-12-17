/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  createTestServer,
  TestServerInstance,
} from '../support/helpers/test-server';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const Client = require('../client')();

let server: TestServerInstance;

beforeAll(async () => {
  server = await createTestServer({
    configOverrides: {
      tokenLifetimes: {
        passwordChangeToken: 1,
        sessionTokenWithoutDevice: 1,
      },
    },
  });
}, 120000);

afterAll(async () => {
  await server.stop();
});

const testVersions = [
  { version: '', tag: '' },
  { version: 'V2', tag: 'V2' },
];

describe.each(testVersions)(
  '#integration$tag - remote token expiry',
  ({ version, tag }) => {
    const testOptions = { version };

    it('token expiry', async () => {
      const email = server.uniqueEmail();
      const password = 'ok';

      const client = await Client.createAndVerify(
        server.publicUrl,
        email,
        password,
        server.mailbox,
        testOptions
      );

      await expect(client.changePassword('hello')).rejects.toMatchObject({
        errno: 110,
      });
    });

    it('session token expires', async () => {
      const email = server.uniqueEmail();
      const client = await Client.createAndVerify(
        server.publicUrl,
        email,
        'wibble',
        server.mailbox,
        testOptions
      );

      await expect(client.sessionStatus()).rejects.toMatchObject({
        errno: 110,
      });
    });
  }
);
