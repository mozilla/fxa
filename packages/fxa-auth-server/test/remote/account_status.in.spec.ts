/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  getSharedTestServer,
  TestServerInstance,
} from '../support/helpers/test-server';
import { AuthServerError } from '../support/helpers/test-utils';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const Client = require('../client')();

let server: TestServerInstance;

beforeAll(async () => {
  server = await getSharedTestServer();
}, 120000);

afterAll(async () => {
  await server.stop();
});

const testVersions = [
  { version: '', tag: '' },
  { version: 'V2', tag: 'V2' },
];

describe.each(testVersions)(
  '#integration$tag - remote account status',
  ({ version, tag }) => {
    const testOptions = { version };

    it('account status with existing account', async () => {
      const c = await Client.create(
        server.publicUrl,
        server.uniqueEmail(),
        'password',
        testOptions
      );
      const response = await c.api.accountStatus(c.uid);
      expect(response.exists).toBeTruthy();
    });

    it('account status includes locale when authenticated', async () => {
      const c = await Client.create(
        server.publicUrl,
        server.uniqueEmail(),
        'password',
        { ...testOptions, lang: 'en-US' }
      );
      const response = await c.api.accountStatus(c.uid, c.sessionToken);
      expect(response.locale).toBe('en-US');
    });

    it('account status does not include locale when unauthenticated', async () => {
      const c = await Client.create(
        server.publicUrl,
        server.uniqueEmail(),
        'password',
        { ...testOptions, lang: 'en-US' }
      );
      const response = await c.api.accountStatus(c.uid);
      expect(response.locale).toBeFalsy();
    });

    it('account status unauthenticated with no uid returns an error', async () => {
      const c = await Client.create(
        server.publicUrl,
        server.uniqueEmail(),
        'password',
        { ...testOptions, lang: 'en-US' }
      );
      try {
        await c.api.accountStatus();
        fail('should get an error');
      } catch (e: unknown) {
        const err = e as AuthServerError;
        expect(err.code).toBe(400);
        expect(err.errno).toBe(108);
      }
    });

    it('account status with non-existing account', async () => {
      const api = new Client.Api(server.publicUrl, testOptions);
      const response = await api.accountStatus(
        '0123456789ABCDEF0123456789ABCDEF'
      );
      expect(response.exists).toBeFalsy();
    });

    it('account status by email with existing account', async () => {
      const email = server.uniqueEmail();
      const c = await Client.create(
        server.publicUrl,
        email,
        'password',
        testOptions
      );
      const response = await c.api.accountStatusByEmail(email);
      expect(response.exists).toBeTruthy();
    });

    it('account status by email reports hasPasskey=false for an account without a passkey', async () => {
      const email = server.uniqueEmail();
      const c = await Client.create(
        server.publicUrl,
        email,
        'password',
        testOptions
      );
      const response = await c.api.accountStatusByEmail(email, {
        thirdPartyAuthStatus: true,
      });
      expect(response.exists).toBe(true);
      expect(response.hasPasskey).toBe(false);
      // Key-wrap presence stays on the OTP-verified reset route; this one is
      // unauthenticated.
      expect(response.hasPasskeyWraps).toBeUndefined();
    });

    it('account status by email omits hasPasskey without thirdPartyAuthStatus', async () => {
      const email = server.uniqueEmail();
      const c = await Client.create(
        server.publicUrl,
        email,
        'password',
        testOptions
      );
      const response = await c.api.accountStatusByEmail(email);
      expect(response.exists).toBe(true);
      expect(response.hasPasskey).toBeUndefined();
    });

    it('account status by email with non-existing account', async () => {
      const email = server.uniqueEmail();
      const c = await Client.create(
        server.publicUrl,
        email,
        'password',
        testOptions
      );
      const nonExistEmail = server.uniqueEmail();
      const response = await c.api.accountStatusByEmail(nonExistEmail);
      expect(response.exists).toBeFalsy();
    });

    it('account status by email with an invalid email', async () => {
      const email = server.uniqueEmail();
      const c = await Client.create(
        server.publicUrl,
        email,
        'password',
        testOptions
      );
      try {
        await c.api.accountStatusByEmail('notAnEmail');
        fail('should not have successful request');
      } catch (e: unknown) {
        const err = e as AuthServerError;
        expect(err.code).toBe(400);
        expect(err.errno).toBe(107);
        expect(err.message).toBe('Invalid parameter in request body');
      }
    });

    it('contract: GET /account/status returns exists for an existing account', async () => {
      const c = await Client.create(
        server.publicUrl,
        server.uniqueEmail(),
        'password',
        testOptions
      );
      expect(await c.api.accountStatus(c.uid)).toEqual({ exists: true });
    });

    it('contract: GET /account/status returns exists false for a missing account', async () => {
      const api = new Client.Api(server.publicUrl, testOptions);
      expect(
        await api.accountStatus('0123456789ABCDEF0123456789ABCDEF')
      ).toEqual({ exists: false });
    });

    it('contract: GET /account/status with a session token returns exists, locale and hasPassword', async () => {
      const c = await Client.create(
        server.publicUrl,
        server.uniqueEmail(),
        'password',
        { ...testOptions, lang: 'en-US' }
      );
      expect(await c.api.accountStatus(c.uid, c.sessionToken)).toEqual({
        exists: true,
        locale: 'en-US',
        hasPassword: true,
      });
    });

    it('contract: POST /account/status returns exists for an existing account', async () => {
      const email = server.uniqueEmail();
      await Client.create(server.publicUrl, email, 'password', testOptions);
      const api = new Client.Api(server.publicUrl, testOptions);
      expect(await api.accountStatusByEmail(email)).toEqual({ exists: true });
    });

    it('contract: POST /account/status returns exists false for a missing account', async () => {
      const api = new Client.Api(server.publicUrl, testOptions);
      expect(await api.accountStatusByEmail(server.uniqueEmail())).toEqual({
        exists: false,
      });
    });

    it('contract: POST /account/status with thirdPartyAuthStatus returns the sign-in flags', async () => {
      const email = server.uniqueEmail();
      await Client.create(server.publicUrl, email, 'password', testOptions);
      const api = new Client.Api(server.publicUrl, testOptions);
      expect(
        await api.accountStatusByEmail(email, { thirdPartyAuthStatus: true })
      ).toEqual({
        exists: true,
        hasLinkedAccount: false,
        hasPassword: true,
        hasPasskey: false,
        // The value depends on the passwordlessOtp config.
        passwordlessSupported: expect.any(Boolean),
      });
    });

    it('account status rejects unicode email address', async () => {
      const email = server.uniqueUnicodeEmail();

      try {
        await Client.create(server.publicUrl, email, 'password', testOptions);
        throw new Error('should have failed');
      } catch (err: any) {
        expect(err.errno).toBe(107);
      }
    });
  }
);
