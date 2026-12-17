/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { faker } from '@faker-js/faker';
import {
  AccountDatabase,
  testAccountDatabaseSetup,
  testAccountDatabaseTeardown,
} from '@fxa/shared/db/mysql/account';
import { AccountManager } from '@fxa/shared/account/account';
import {
  AccountRiskBandData,
  deleteAccountRiskBand,
  getAccountRiskBand,
  upsertAccountRiskBand,
} from './risk-band.repository';

describe('RiskBandRepository (Integration)', () => {
  let db: AccountDatabase;
  let accountManager: AccountManager;

  const NOW = 1_700_000_000_000;

  beforeAll(async () => {
    try {
      db = await testAccountDatabaseSetup([
        'accounts',
        'emails',
        'accountRiskBands',
      ]);
      accountManager = new AccountManager(db);
    } catch (error) {
      console.warn('\n⚠️  Integration tests require database infrastructure.');
      console.warn(
        '   Run "yarn start infrastructure" to enable these tests.\n'
      );
      throw error;
    }
  });

  afterAll(async () => {
    await testAccountDatabaseTeardown(db);
  });

  async function createAccount(): Promise<Buffer> {
    const uid = await accountManager.createAccountStub(
      faker.internet.email(),
      1,
      'en-US'
    );
    return Buffer.from(uid, 'hex');
  }

  function bandData(
    uid: Buffer,
    overrides: Partial<AccountRiskBandData> = {}
  ): AccountRiskBandData {
    return {
      uid,
      band: 'high',
      breakdown: [
        {
          key: 'attacker_domain',
          points: 60,
          source: 'fraud_bot_findings',
          time: '2026-12-14T10:00:00Z',
        },
      ],
      weightsVersion: 1,
      computedAt: NOW,
      ...overrides,
    };
  }

  async function setOverride(uid: Buffer) {
    await db
      .updateTable('accountRiskBands')
      .set({ overriddenAt: NOW + 1, overrideBy: 'support@mozilla.com' })
      .where('uid', '=', uid)
      .execute();
  }

  it('returns undefined for an account with no band', async () => {
    const uid = await createAccount();
    expect(await getAccountRiskBand(db, uid)).toBeUndefined();
  });

  it('inserts a band and reads it back', async () => {
    const uid = await createAccount();
    await upsertAccountRiskBand(db, bandData(uid));

    expect(await getAccountRiskBand(db, uid)).toEqual({
      uid,
      band: 'high',
      breakdown: bandData(uid).breakdown,
      weightsVersion: 1,
      computedAt: NOW,
      overriddenAt: null,
      overrideBy: null,
    });
  });

  it('replaces the band and keeps the override', async () => {
    const uid = await createAccount();
    await upsertAccountRiskBand(db, bandData(uid));
    await setOverride(uid);

    await upsertAccountRiskBand(
      db,
      bandData(uid, {
        band: 'medium',
        breakdown: [],
        weightsVersion: 2,
        computedAt: NOW + 2,
      })
    );

    expect(await getAccountRiskBand(db, uid)).toEqual({
      uid,
      band: 'medium',
      breakdown: [],
      weightsVersion: 2,
      computedAt: NOW + 2,
      overriddenAt: NOW + 1,
      overrideBy: 'support@mozilla.com',
    });
  });

  it('deletes the band', async () => {
    const uid = await createAccount();
    await upsertAccountRiskBand(db, bandData(uid));

    expect(await deleteAccountRiskBand(db, uid)).toBe(true);
    expect(await getAccountRiskBand(db, uid)).toBeUndefined();
    expect(await deleteAccountRiskBand(db, uid)).toBe(false);
  });

  it('removes the band when the account is deleted', async () => {
    const uid = await createAccount();
    await upsertAccountRiskBand(db, bandData(uid));

    await db.deleteFrom('accounts').where('uid', '=', uid).execute();

    expect(await getAccountRiskBand(db, uid)).toBeUndefined();
  });
});
