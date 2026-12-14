/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import 'reflect-metadata';

import { Knex } from 'knex';

import { FeatureFlag, FeatureFlagFields } from './feature-flag';
import { defaultOpts, testDatabaseSetup } from '../../testing/helpers';

const ADMIN = 'admin@example.com';
const OTHER_ADMIN = 'other@example.com';
const UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';

function fields(overrides: Partial<FeatureFlagFields> = {}): FeatureFlagFields {
  return {
    name: 'new-checkout',
    enabled: false,
    description: 'New checkout flow',
    owner: 'payments',
    removeBy: 1_800_000_000_000,
    isPublic: false,
    rolloutPercent: 25,
    allowlist: [UID],
    ...overrides,
  };
}

describe('FeatureFlag (MySQL)', () => {
  let knex: Knex;

  beforeAll(async () => {
    knex = await testDatabaseSetup({
      ...defaultOpts,
      auth: true,
      oauth: false,
      profile: false,
    });
  }, 20000);

  beforeEach(async () => {
    await knex('featureFlagHistory').delete();
    await knex('featureFlags').delete();
  });

  afterAll(async () => {
    await knex?.destroy();
  });

  describe('upsert', () => {
    it('stores every field of a new flag', async () => {
      await FeatureFlag.upsert(fields(), ADMIN);
      const [flag] = await FeatureFlag.findAll();
      expect(flag).toEqual({
        ...fields(),
        createdAt: expect.any(Number),
        updatedAt: expect.any(Number),
        updatedBy: ADMIN,
      });
    });

    it('stores a null remove-by date and an empty allowlist', async () => {
      await FeatureFlag.upsert(
        fields({ removeBy: null, allowlist: [] }),
        ADMIN
      );
      const [flag] = await FeatureFlag.findAll();
      expect([flag.removeBy, flag.allowlist]).toEqual([null, []]);
    });

    it('overwrites the fields of an existing flag', async () => {
      await FeatureFlag.upsert(fields(), ADMIN);
      const changed = fields({ enabled: true, rolloutPercent: 100 });
      await FeatureFlag.upsert(changed, OTHER_ADMIN);
      const flags = await FeatureFlag.findAll();
      expect(flags.map(({ createdAt, updatedAt, ...rest }) => rest)).toEqual([
        { ...changed, updatedBy: OTHER_ADMIN },
      ]);
    });

    it('keeps createdAt when it updates a flag', async () => {
      await FeatureFlag.upsert(fields(), ADMIN);
      const [{ createdAt }] = await FeatureFlag.findAll();
      await FeatureFlag.upsert(fields({ enabled: true }), ADMIN);
      const [updated] = await FeatureFlag.findAll();
      expect(updated.createdAt).toBe(createdAt);
    });

    it('records a create in the history', async () => {
      await FeatureFlag.upsert(fields(), ADMIN);
      expect(await FeatureFlag.findHistory()).toEqual([
        {
          id: expect.any(Number),
          name: 'new-checkout',
          action: 'create',
          before: null,
          after: fields(),
          changedAt: expect.any(Number),
          changedBy: ADMIN,
        },
      ]);
    });

    it('records an update with the state before and after', async () => {
      await FeatureFlag.upsert(fields(), ADMIN);
      await FeatureFlag.upsert(fields({ enabled: true }), OTHER_ADMIN);
      const [latest] = await FeatureFlag.findHistory();
      expect(latest).toEqual({
        id: expect.any(Number),
        name: 'new-checkout',
        action: 'update',
        before: fields(),
        after: fields({ enabled: true }),
        changedAt: expect.any(Number),
        changedBy: OTHER_ADMIN,
      });
    });
  });

  describe('remove', () => {
    it('returns true and deletes an existing flag', async () => {
      await FeatureFlag.upsert(fields(), ADMIN);
      const removed = await FeatureFlag.remove('new-checkout', ADMIN);
      expect([removed, await FeatureFlag.findAll()]).toEqual([true, []]);
    });

    it('returns false for a flag that does not exist', async () => {
      expect(await FeatureFlag.remove('missing', ADMIN)).toBe(false);
    });

    it('records a delete with the state before it', async () => {
      await FeatureFlag.upsert(fields(), ADMIN);
      await FeatureFlag.remove('new-checkout', OTHER_ADMIN);
      const [latest] = await FeatureFlag.findHistory();
      expect(latest).toEqual({
        id: expect.any(Number),
        name: 'new-checkout',
        action: 'delete',
        before: fields(),
        after: null,
        changedAt: expect.any(Number),
        changedBy: OTHER_ADMIN,
      });
    });

    it('records nothing when there was no flag to delete', async () => {
      await FeatureFlag.remove('missing', ADMIN);
      expect(await FeatureFlag.findHistory()).toEqual([]);
    });
  });

  describe('findHistory', () => {
    beforeEach(async () => {
      await FeatureFlag.upsert(fields({ name: 'a' }), ADMIN);
      await FeatureFlag.upsert(fields({ name: 'b' }), ADMIN);
      await FeatureFlag.upsert(fields({ name: 'a', enabled: true }), ADMIN);
    });

    it('returns the newest change first', async () => {
      const history = await FeatureFlag.findHistory();
      expect(history.map((h) => [h.name, h.action])).toEqual([
        ['a', 'update'],
        ['b', 'create'],
        ['a', 'create'],
      ]);
    });

    it('returns only the changes of the named flag', async () => {
      const history = await FeatureFlag.findHistory({ name: 'b' });
      expect(history.map((h) => [h.name, h.action])).toEqual([['b', 'create']]);
    });

    it('returns no more rows than the limit', async () => {
      expect(await FeatureFlag.findHistory({ limit: 2 })).toHaveLength(2);
    });

    it('still returns the changes of a deleted flag', async () => {
      await FeatureFlag.remove('b', ADMIN);
      const history = await FeatureFlag.findHistory({ name: 'b' });
      expect(history.map((h) => h.action)).toEqual(['delete', 'create']);
    });
  });
});
