/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FeatureFlag, FeatureFlagRow } from './feature-flag';

const TTL_MS = 10_000;
const MOCK_NOW = 1_700_000_000_000;

function row(name: string, enabled: boolean): FeatureFlagRow {
  return {
    name,
    enabled,
    description: '',
    owner: '',
    removeBy: null,
    isPublic: true,
    rolloutPercent: 100,
    allowlist: [],
    createdAt: MOCK_NOW,
    updatedAt: MOCK_NOW,
    updatedBy: 'admin@example.com',
  };
}

const FLAGS = [row('new-checkout', true), row('old-nav', false)];

describe('FeatureFlag.getCachedFlags', () => {
  let findAllSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(MOCK_NOW);
    FeatureFlag.setCacheTtlMs(TTL_MS);
    findAllSpy = jest.spyOn(FeatureFlag, 'findAll').mockResolvedValue(FLAGS);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('throws when no cache TTL is configured', async () => {
    await jest.isolateModulesAsync(async () => {
      const fresh = await import('./feature-flag');
      await expect(fresh.FeatureFlag.getCachedFlags()).rejects.toThrow(
        'FeatureFlag cache TTL is not configured'
      );
    });
  });

  it('returns every flag', async () => {
    await expect(FeatureFlag.getCachedFlags()).resolves.toEqual(FLAGS);
  });

  it('serves reads inside the TTL from the cache', async () => {
    await FeatureFlag.getCachedFlags();
    jest.setSystemTime(MOCK_NOW + TTL_MS - 1);
    await FeatureFlag.getCachedFlags();
    expect(findAllSpy).toHaveBeenCalledTimes(1);
  });

  it('reads the database again after the TTL', async () => {
    await FeatureFlag.getCachedFlags();
    findAllSpy.mockResolvedValue([row('new-checkout', false)]);
    jest.setSystemTime(MOCK_NOW + TTL_MS);
    await expect(FeatureFlag.getCachedFlags()).resolves.toEqual([
      row('new-checkout', false),
    ]);
  });

  it('reads the database on every call when the TTL is 0', async () => {
    FeatureFlag.setCacheTtlMs(0);
    await FeatureFlag.getCachedFlags();
    await FeatureFlag.getCachedFlags();
    expect(findAllSpy).toHaveBeenCalledTimes(2);
  });

  it('reads the database again after invalidateCache', async () => {
    await FeatureFlag.getCachedFlags();
    FeatureFlag.invalidateCache();
    await FeatureFlag.getCachedFlags();
    expect(findAllSpy).toHaveBeenCalledTimes(2);
  });

  it('shares one query among concurrent readers', async () => {
    await Promise.all([
      FeatureFlag.getCachedFlags(),
      FeatureFlag.getCachedFlags(),
    ]);
    expect(findAllSpy).toHaveBeenCalledTimes(1);
  });

  it('rejects when the first query fails', async () => {
    findAllSpy.mockRejectedValue(new Error('ECONNREFUSED'));
    await expect(FeatureFlag.getCachedFlags()).rejects.toThrow('ECONNREFUSED');
  });

  it('serves the last good flags when a later query fails', async () => {
    await FeatureFlag.getCachedFlags();
    findAllSpy.mockRejectedValue(new Error('ECONNREFUSED'));
    jest.setSystemTime(MOCK_NOW + TTL_MS);
    await expect(FeatureFlag.getCachedFlags()).resolves.toEqual(FLAGS);
  });

  it('waits one TTL before it retries a failed query', async () => {
    await FeatureFlag.getCachedFlags();
    findAllSpy.mockRejectedValue(new Error('ECONNREFUSED'));
    jest.setSystemTime(MOCK_NOW + TTL_MS);
    await FeatureFlag.getCachedFlags();
    await FeatureFlag.getCachedFlags();
    expect(findAllSpy).toHaveBeenCalledTimes(2);
  });
});
