/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { createFeatureFlags, httpSource } from './feature-flags';
import { FlagRegistry } from './registry';
import { FlagRule, allowToken, rolloutBucket } from './rules';

const TTL_MS = 1000;
const UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';
const OTHER_UID = '0123456789abcdef0123456789abcdef';

const REGISTRY = {
  'new-checkout': { description: '', owner: 'payments', default: false },
  'legacy-nav': { description: '', owner: 'settings', default: true },
} as const satisfies FlagRegistry;

const ON: FlagRule = { enabled: true, rollout: 100, allow: [] };
const OFF: FlagRule = { enabled: false, rollout: 100, allow: [] };

const create = () => createFeatureFlags(REGISTRY);

describe('createFeatureFlags', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('before init', () => {
    it('reads a flag whose default is off as off', () => {
      expect(create().get('new-checkout')).toBe(false);
    });

    it('reads a flag whose default is on as on', () => {
      expect(create().get('legacy-nav')).toBe(true);
    });

    it('returns no rules', () => {
      expect(create().rules()).toEqual({});
    });
  });

  describe('init with fetched rules', () => {
    it('reads an enabled flag as on', async () => {
      const flags = create();
      await flags.init({ rules: { 'new-checkout': ON } });
      expect(flags.get('new-checkout')).toBe(true);
    });

    it('reads a disabled flag as off when its default is on', async () => {
      const flags = create();
      await flags.init({ rules: { 'legacy-nav': OFF } });
      expect(flags.get('legacy-nav')).toBe(false);
    });

    it('reads a flag with no rule as its default', async () => {
      const flags = create();
      await flags.init({ rules: { 'new-checkout': ON } });
      expect(flags.get('legacy-nav')).toBe(true);
    });

    it('drops rules that are malformed', async () => {
      const flags = create();
      await flags.init({ rules: { 'new-checkout': true, 'legacy-nav': OFF } });
      expect(flags.rules()).toEqual({ 'legacy-nav': OFF });
    });

    it('accepts rules that are missing', async () => {
      const flags = create();
      await flags.init({ rules: undefined });
      expect(flags.rules()).toEqual({});
    });
  });

  describe('context', () => {
    const targeted: FlagRule = {
      enabled: true,
      rollout: 0,
      allow: [allowToken('new-checkout', UID)],
    };

    it('is on for an allowlisted uid passed to get()', async () => {
      const flags = create();
      await flags.init({ rules: { 'new-checkout': targeted } });
      expect(flags.get('new-checkout', { uid: UID })).toBe(true);
    });

    it('is off for another uid passed to get()', async () => {
      const flags = create();
      await flags.init({ rules: { 'new-checkout': targeted } });
      expect(flags.get('new-checkout', { uid: OTHER_UID })).toBe(false);
    });

    it('is off for a targeted flag when there is no context', async () => {
      const flags = create();
      await flags.init({ rules: { 'new-checkout': targeted } });
      expect(flags.get('new-checkout')).toBe(false);
    });

    it('uses the context given to init', async () => {
      const flags = create();
      await flags.init({
        rules: { 'new-checkout': targeted },
        context: { uid: UID },
      });
      expect(flags.get('new-checkout')).toBe(true);
    });

    it('uses the context given to setContext', async () => {
      const flags = create();
      await flags.init({ rules: { 'new-checkout': targeted } });
      flags.setContext({ uid: UID });
      expect(flags.get('new-checkout')).toBe(true);
    });

    it('prefers the context passed to get() over the default one', async () => {
      const flags = create();
      await flags.init({
        rules: { 'new-checkout': targeted },
        context: { uid: UID },
      });
      expect(flags.get('new-checkout', { uid: OTHER_UID })).toBe(false);
    });

    it('applies the percentage rollout to the uid', async () => {
      const flags = create();
      const bucket = rolloutBucket('new-checkout', UID);
      await flags.init({
        rules: {
          'new-checkout': { enabled: true, rollout: bucket + 1, allow: [] },
        },
      });
      expect(flags.get('new-checkout', { uid: UID })).toBe(true);
    });
  });

  describe('overrides', () => {
    it('force a disabled flag on', async () => {
      const flags = create();
      await flags.init({
        rules: { 'new-checkout': OFF },
        overrides: { 'new-checkout': true },
      });
      expect(flags.get('new-checkout')).toBe(true);
    });

    it('force a flag off when its default is on', async () => {
      const flags = create();
      await flags.init({ rules: {}, overrides: { 'legacy-nav': false } });
      expect(flags.get('legacy-nav')).toBe(false);
    });

    it('are part of rules()', async () => {
      const flags = create();
      await flags.init({ rules: {}, overrides: { 'new-checkout': true } });
      expect(flags.rules()).toEqual({ 'new-checkout': ON });
    });

    it('survive a refresh from the source', async () => {
      const flags = create();
      const source = jest.fn().mockResolvedValue({ 'new-checkout': OFF });
      await flags.init({
        source,
        ttlMs: TTL_MS,
        overrides: { 'new-checkout': true },
      });
      jest.advanceTimersByTime(TTL_MS);
      flags.get('new-checkout');
      await jest.advanceTimersByTimeAsync(0);
      expect(flags.get('new-checkout')).toBe(true);
    });
  });

  describe('all', () => {
    it('evaluates registered flags and fetched flags', async () => {
      const flags = create();
      await flags.init({ rules: { 'new-checkout': ON, unregistered: ON } });
      expect(flags.all()).toEqual({
        'new-checkout': true,
        'legacy-nav': true,
        unregistered: true,
      });
    });
  });

  describe('init with a source', () => {
    it('serves the rules from the first fetch', async () => {
      const flags = create();
      const source = jest.fn().mockResolvedValue({ 'new-checkout': ON });
      await flags.init({ source, ttlMs: TTL_MS });
      expect(flags.get('new-checkout')).toBe(true);
    });

    it('does not fetch again inside the TTL', async () => {
      const flags = create();
      const source = jest.fn().mockResolvedValue({});
      await flags.init({ source, ttlMs: TTL_MS });
      jest.advanceTimersByTime(TTL_MS - 1);
      flags.get('new-checkout');
      expect(source).toHaveBeenCalledTimes(1);
    });

    it('serves the stale value while a refresh is in flight', async () => {
      const flags = create();
      const source = jest
        .fn()
        .mockResolvedValueOnce({ 'new-checkout': ON })
        .mockReturnValueOnce(new Promise(() => {}));
      await flags.init({ source, ttlMs: TTL_MS });
      jest.advanceTimersByTime(TTL_MS);
      expect(flags.get('new-checkout')).toBe(true);
    });

    it('picks up a changed value after the TTL', async () => {
      const flags = create();
      const source = jest
        .fn()
        .mockResolvedValueOnce({ 'new-checkout': ON })
        .mockResolvedValueOnce({ 'new-checkout': OFF });
      await flags.init({ source, ttlMs: TTL_MS });
      jest.advanceTimersByTime(TTL_MS);
      flags.get('new-checkout');
      await jest.advanceTimersByTimeAsync(0);
      expect(flags.get('new-checkout')).toBe(false);
    });

    it('shares one fetch among reads that find the cache stale', async () => {
      const flags = create();
      const source = jest
        .fn()
        .mockResolvedValueOnce({})
        .mockReturnValueOnce(new Promise(() => {}));
      await flags.init({ source, ttlMs: TTL_MS });
      jest.advanceTimersByTime(TTL_MS);
      flags.get('new-checkout');
      flags.get('legacy-nav');
      flags.rules();
      expect(source).toHaveBeenCalledTimes(2);
    });

    it('resolves init when the first fetch fails', async () => {
      const flags = create();
      const source = jest.fn().mockRejectedValue(new Error('ECONNREFUSED'));
      await expect(
        flags.init({ source, ttlMs: TTL_MS })
      ).resolves.toBeUndefined();
    });

    it('reads flags as their defaults when the first fetch fails', async () => {
      const flags = create();
      const source = jest.fn().mockRejectedValue(new Error('ECONNREFUSED'));
      await flags.init({ source, ttlMs: TTL_MS });
      expect([flags.get('new-checkout'), flags.get('legacy-nav')]).toEqual([
        false,
        true,
      ]);
    });

    it('reports a failed fetch to onError', async () => {
      const flags = create();
      const err = new Error('ECONNREFUSED');
      const onError = jest.fn();
      await flags.init({
        source: jest.fn().mockRejectedValue(err),
        ttlMs: TTL_MS,
        onError,
      });
      expect(onError).toHaveBeenCalledWith(err);
    });

    it('keeps the last good rules when a refresh fails', async () => {
      const flags = create();
      const source = jest
        .fn()
        .mockResolvedValueOnce({ 'new-checkout': ON })
        .mockRejectedValueOnce(new Error('ECONNREFUSED'));
      await flags.init({ source, ttlMs: TTL_MS });
      jest.advanceTimersByTime(TTL_MS);
      flags.get('new-checkout');
      await jest.advanceTimersByTimeAsync(0);
      expect(flags.get('new-checkout')).toBe(true);
    });

    it('waits one TTL before it retries a failed refresh', async () => {
      const flags = create();
      const source = jest.fn().mockRejectedValue(new Error('ECONNREFUSED'));
      await flags.init({ source, ttlMs: TTL_MS });
      jest.advanceTimersByTime(TTL_MS - 1);
      flags.get('new-checkout');
      expect(source).toHaveBeenCalledTimes(1);
    });
  });
});

describe('httpSource', () => {
  const realFetch = global.fetch;
  let fetchMock: jest.Mock;

  beforeEach(() => {
    fetchMock = jest
      .fn()
      .mockResolvedValue({ ok: true, json: async () => ({}) });
    global.fetch = fetchMock;
  });

  afterEach(() => {
    global.fetch = realFetch;
  });

  it.each([
    { base: 'http://localhost:9000', label: 'without a trailing slash' },
    { base: 'http://localhost:9000/', label: 'with a trailing slash' },
  ])('requests /v1/feature-flags for a base URL $label', async ({ base }) => {
    await httpSource(base)();
    expect(fetchMock.mock.calls[0][0]).toBe(
      'http://localhost:9000/v1/feature-flags'
    );
  });

  it('sends no authorization header without a secret', async () => {
    await httpSource('http://localhost:9000')();
    expect(fetchMock.mock.calls[0][1].headers).toBeUndefined();
  });

  it('requests the internal endpoint when it has a secret', async () => {
    await httpSource('http://localhost:9000', { secret: 'YOUR_SECRET_HERE' })();
    expect(fetchMock.mock.calls[0][0]).toBe(
      'http://localhost:9000/v1/feature-flags/internal'
    );
  });

  it('sends the secret as a bearer token', async () => {
    await httpSource('http://localhost:9000', { secret: 'YOUR_SECRET_HERE' })();
    expect(fetchMock.mock.calls[0][1].headers).toEqual({
      authorization: 'Bearer YOUR_SECRET_HERE',
    });
  });

  it('returns the rules from the response body', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ 'new-checkout': ON }),
    });
    await expect(httpSource('http://localhost:9000')()).resolves.toEqual({
      'new-checkout': ON,
    });
  });

  it('drops malformed rules from the response body', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ 'new-checkout': true }),
    });
    await expect(httpSource('http://localhost:9000')()).resolves.toEqual({});
  });

  it('rejects when the response is not ok', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 503 });
    await expect(httpSource('http://localhost:9000')()).rejects.toThrow(
      'responded 503'
    );
  });

  it('rejects when the request fails', async () => {
    fetchMock.mockRejectedValue(new Error('ECONNREFUSED'));
    await expect(httpSource('http://localhost:9000')()).rejects.toThrow(
      'ECONNREFUSED'
    );
  });
});
