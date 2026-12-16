/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { ERRNO } from '@fxa/accounts/errors';
import {
  setupAccountDatabase,
  type AccountDatabase,
} from '@fxa/shared/db/mysql/account';
import { uuidTransformer } from '@fxa/shared/db/mysql/legacy/transformers';
import {
  createTestServer,
  TestServerInstance,
} from '../support/helpers/test-server';
import clientFactory from '../client';
import Config from '../../config';

const Client = clientFactory();
const config = Config.getProperties();

let server: TestServerInstance;
let accountDb: AccountDatabase;

beforeAll(async () => {
  server = await createTestServer({
    configOverrides: {
      signinConfirmation: { skipForNewAccounts: { enabled: true } },
    },
  });
  accountDb = await setupAccountDatabase(config.database.mysql.auth);
}, 120000);

afterAll(async () => {
  await accountDb?.destroy();
  await server?.stop();
});

const PASSWORD = 'allyourbasearebelongtous';
const NEW_PASSWORD = 'ez-new-password';
const RECOVERY_KEY_ID = 'a'.repeat(32);
const RECOVERY_DATA = 'b'.repeat(64);

const testVersions = [
  { version: '', tag: '' },
  { version: 'V2', tag: 'V2' },
];

type KeyState = { kB: string; keysChangedAt: number };

/**
 * Tokenserver rejects a changed client-state (a hash of kB) unless
 * keys_changed_at also moved forward. A flow is only safe for Sync if
 * `kB changed` and `keysChangedAt advanced` are the same fact.
 */
function expectKbRotated(before: KeyState, after: KeyState) {
  expect(after.kB).not.toBe(before.kB);
  expect(after.keysChangedAt).toBeGreaterThan(before.keysChangedAt);
}

function expectKbPreserved(before: KeyState, after: KeyState) {
  expect(after.kB).toBe(before.kB);
  expect(after.keysChangedAt).toBe(before.keysChangedAt);
}

describe.each(testVersions)(
  '#integration$tag - keysChangedAt tracks kB',
  ({ version, tag }) => {
    const testOptions = { version };

    async function createAccount(): Promise<{ client: any; email: string }> {
      const email = server.uniqueEmail();
      const client = await Client.createAndVerify(
        server.publicUrl,
        email,
        PASSWORD,
        server.mailbox,
        { ...testOptions, keys: true }
      );
      return { client, email };
    }

    // Fresh login, so the snapshot reflects stored state, not cached client state.
    async function snapshot(
      email: string,
      password: string,
      loginVersion = version
    ): Promise<KeyState> {
      const client = await Client.login(server.publicUrl, email, password, {
        version: loginVersion,
        keys: true,
      });
      const { kB } = await client.keys();
      const { keysChangedAt } = await client.accountProfile();
      // Guards the "unchanged" assertions against passing on undefined values.
      expect(kB).toMatch(/^[0-9a-f]{64}$/);
      expect(typeof keysChangedAt).toBe('number');
      return { kB, keysChangedAt };
    }

    async function startReset(
      client: any,
      email: string,
      { withRecoveryKey = false } = {}
    ) {
      await client.forgotPassword();
      const code = await server.mailbox.waitForCode(email);
      const result = await client.verifyPasswordForgotOtp(code);
      await client.verifyPasswordResetCode(
        result.code,
        {},
        withRecoveryKey ? { accountResetWithRecoveryKey: true } : undefined
      );
    }

    async function resetWithoutRecoveryKey(client: any, email: string) {
      await startReset(client, email);
      if (version === 'V2') {
        // The server's authPWVersion2 reset branch takes a new random kB.
        await client.setupCredentials(email, NEW_PASSWORD);
        await client.setupCredentialsV2(email, NEW_PASSWORD);
        client.generateNewWrapKb();
        client.deriveWrapKbVersion2FromKb();
        await client.api.accountResetV2(
          client.accountResetToken,
          client.authPW,
          client.authPWVersion2,
          client.wrapKb,
          client.wrapKbVersion2,
          client.clientSalt,
          {}
        );
      } else {
        await client.resetPassword(NEW_PASSWORD, {}, { keys: true });
      }
      await server.mailbox.waitForEmail(email);
    }

    async function resetWithRecoveryKey(
      client: any,
      email: string,
      kB: string
    ) {
      await startReset(client, email, { withRecoveryKey: true });
      await client.getRecoveryKey(RECOVERY_KEY_ID);
      await client.resetAccountWithRecoveryKey(
        NEW_PASSWORD,
        kB,
        RECOVERY_KEY_ID,
        {},
        { keys: true }
      );
      await server.mailbox.waitForEmail(email);
    }

    async function createRecoveryKey(client: any, email: string) {
      await client.createRecoveryKey(RECOVERY_KEY_ID, RECOVERY_DATA);
      await server.mailbox.waitForEmail(email);
    }

    async function clearKeysChangedAt(client: any) {
      const result = await accountDb
        .updateTable('accounts')
        .set({ keysChangedAt: null })
        .where('uid', '=', uuidTransformer.to(client.uid))
        .executeTakeFirst();
      expect(Number(result.numUpdatedRows)).toBe(1);
    }

    // Reads the column itself; API reads go through COALESCE and hide NULL.
    async function rawKeysChangedAt(client: any) {
      const row = await accountDb
        .selectFrom('accounts')
        .select('keysChangedAt')
        .where('uid', '=', uuidTransformer.to(client.uid))
        .executeTakeFirstOrThrow();
      return row.keysChangedAt;
    }

    it('reset without a recovery key changes kB and advances keysChangedAt', async () => {
      const { client, email } = await createAccount();
      const before = await snapshot(email, PASSWORD);

      await resetWithoutRecoveryKey(client, email);

      const after = await snapshot(email, NEW_PASSWORD);
      expectKbRotated(before, after);
    });

    it('reset with a recovery key keeps kB and keysChangedAt', async () => {
      const { client, email } = await createAccount();
      const { kB } = await client.keys();
      await createRecoveryKey(client, email);
      const before = await snapshot(email, PASSWORD);

      await resetWithRecoveryKey(client, email, kB);

      const after = await snapshot(email, NEW_PASSWORD);
      expectKbPreserved(before, after);
    });

    it('reset with a recovery key consumes the recovery key', async () => {
      const { client, email } = await createAccount();
      const { kB } = await client.keys();
      await createRecoveryKey(client, email);

      await resetWithRecoveryKey(client, email, kB);

      await startReset(client, email, { withRecoveryKey: true });
      await expect(
        client.getRecoveryKey(RECOVERY_KEY_ID)
      ).rejects.toMatchObject({ errno: ERRNO.RECOVERY_KEY_NOT_FOUND });
    });

    it('password change keeps kB and keysChangedAt', async () => {
      const { client, email } = await createAccount();
      const before = await snapshot(email, PASSWORD);

      await client.changePassword(NEW_PASSWORD, undefined, client.sessionToken);
      await server.mailbox.waitForEmail(email);

      const after = await snapshot(email, NEW_PASSWORD);
      expectKbPreserved(before, after);
    });

    it('reset without a recovery key deletes the existing recovery key', async () => {
      const { client, email } = await createAccount();
      await createRecoveryKey(client, email);

      await resetWithoutRecoveryKey(client, email);

      // The reset changed kB, so the recovery key sealing the old kB must be gone.
      await startReset(client, email, { withRecoveryKey: true });
      await expect(
        client.getRecoveryKey(RECOVERY_KEY_ID)
      ).rejects.toMatchObject({ errno: ERRNO.RECOVERY_KEY_NOT_FOUND });
    });

    describe('account with NULL keysChangedAt (created before the column)', () => {
      it('password change keeps kB and writes a concrete keysChangedAt', async () => {
        const { client, email } = await createAccount();
        await clearKeysChangedAt(client);
        const before = await snapshot(email, PASSWORD);

        await client.changePassword(
          NEW_PASSWORD,
          undefined,
          client.sessionToken
        );
        await server.mailbox.waitForEmail(email);

        const after = await snapshot(email, NEW_PASSWORD);
        expectKbPreserved(before, after);
        expect(await rawKeysChangedAt(client)).toBe(before.keysChangedAt);
      });

      it('reset with a recovery key keeps kB and writes a concrete keysChangedAt', async () => {
        const { client, email } = await createAccount();
        const { kB } = await client.keys();
        await createRecoveryKey(client, email);
        await clearKeysChangedAt(client);
        const before = await snapshot(email, PASSWORD);

        await resetWithRecoveryKey(client, email, kB);

        const after = await snapshot(email, NEW_PASSWORD);
        expectKbPreserved(before, after);
        expect(await rawKeysChangedAt(client)).toBe(before.keysChangedAt);
      });

      it('reset without a recovery key advances keysChangedAt', async () => {
        const { client, email } = await createAccount();
        await clearKeysChangedAt(client);
        const before = await snapshot(email, PASSWORD);

        await resetWithoutRecoveryKey(client, email);

        const after = await snapshot(email, NEW_PASSWORD);
        expectKbRotated(before, after);
        expect(await rawKeysChangedAt(client)).toBe(after.keysChangedAt);
      });
    });

    if (version === '') {
      it('v1 to v2 credential upgrade keeps kB and keysChangedAt', async () => {
        const { client, email } = await createAccount();
        const before = await snapshot(email, PASSWORD);

        await client.upgradeCredentials(PASSWORD);

        // A v2 login proves wrapKbVersion2 unwraps to the same kB.
        const after = await snapshot(email, PASSWORD, 'V2');
        expectKbPreserved(before, after);
      });

      it('after a v1 to v2 upgrade, v1 and v2 logins derive the same kB', async () => {
        const { client, email } = await createAccount();
        await client.upgradeCredentials(PASSWORD);

        const viaV1 = await snapshot(email, PASSWORD, '');
        const viaV2 = await snapshot(email, PASSWORD, 'V2');

        expectKbPreserved(viaV1, viaV2);
      });
    }

    if (version === 'V2') {
      it('a new V2 account derives the same kB from v1 and v2 logins', async () => {
        const { email } = await createAccount();

        const viaV1 = await snapshot(email, PASSWORD, '');
        const viaV2 = await snapshot(email, PASSWORD, 'V2');

        expectKbPreserved(viaV1, viaV2);
      });
    }
  }
);
