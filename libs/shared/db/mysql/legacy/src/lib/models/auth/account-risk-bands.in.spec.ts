/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import 'reflect-metadata';

import { Knex } from 'knex';

import { AccountRiskBands } from '.';
import { defaultOpts, testDatabaseSetup } from '../../testing/helpers';
import { randomAccount } from '../../testing/models/auth/helpers';
import { uuidTransformer } from '../../transformers';

describe('AccountRiskBands', () => {
  let knex: Knex;

  beforeAll(async () => {
    knex = await testDatabaseSetup({
      ...defaultOpts,
      auth: true,
      oauth: false,
      profile: false,
    });
  }, 20000);

  afterAll(async () => {
    await knex?.destroy();
  });

  it('parses breakdown', async () => {
    const { uid } = randomAccount();
    const breakdown = [
      {
        key: 'attacker_domain',
        points: 60,
        source: 'fraud_bot_findings',
        time: '2026-12-14T10:00:00Z',
      },
    ];
    await AccountRiskBands.query().insert({
      uid,
      band: 'high',
      breakdown: JSON.stringify(breakdown),
      weightsVersion: 1,
      computedAt: 1,
    });

    const row = await AccountRiskBands.query().findOne(
      'uid',
      uuidTransformer.to(uid)
    );

    expect(row?.breakdown).toEqual(breakdown);
  });
});
