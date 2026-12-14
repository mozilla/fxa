/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { createFeatureFlags, httpSource } from './feature-flags';

const TTL_MS = 1000;

describe('createFeatureFlags', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('before init', () => {
    it('reads every flag as off', () => {
      const flags = createFeatureFlags();
      expect(flags.get('new-checkout')).toBe(false);
    });

    it('returns no flags from all()', () => {
      const flags = createFeatureFlags();
      expect(flags.all()).toEqual({});
    });
  });

  describe('init with resolved flags', () => {
    it('reads an enabled flag as on', async () => {
      const flags = createFeatureFlags();
      await flags.init({ flags: { 'new-checkout': true } });
      expect(flags.get('new-checkout')).toBe(true);
    });

    it('reads a disabled flag as off', async () => {
      const flags = createFeatureFlags();
      await flags.init({ flags: { 'new-checkout': false } });
      expect(flags.get('new-checkout')).toBe(false);
    });

    it('reads an unknown flag as off', async () => {
      const flags = createFeatureFlags();
      await flags.init({ flags: { 'new-checkout': true } });
      expect(flags.get('other')).toBe(false);
    });

    it('drops values that are not booleans', async () => {
      const flags = createFeatureFlags();
      await flags.init({
        flags: { on: true, missing: undefined, text: 'true' as never },
      });
      expect(flags.all()).toEqual({ on: true });
    });

    it('returns a copy from all()', async () => {
      const flags = createFeatureFlags();
      await flags.init({ flags: { 'new-checkout': true } });
      flags.all()['new-checkout'] = false;
      expect(flags.get('new-checkout')).toBe(true);
    });
  });

  describe('init with a source', () => {
    it('serves the flags from the first fetch', async () => {
      const flags = createFeatureFlags();
      const source = jest.fn().mockResolvedValue({ 'new-checkout': true });
      await flags.init({ source, ttlMs: TTL_MS });
      expect(flags.get('new-checkout')).toBe(true);
    });

    it('does not fetch again inside the TTL', async () => {
      const flags = createFeatureFlags();
      const source = jest.fn().mockResolvedValue({});
      await flags.init({ source, ttlMs: TTL_MS });
      jest.advanceTimersByTime(TTL_MS - 1);
      flags.get('new-checkout');
      expect(source).toHaveBeenCalledTimes(1);
    });

    it('serves the stale value while a refresh is in flight', async () => {
      const flags = createFeatureFlags();
      const source = jest
        .fn()
        .mockResolvedValueOnce({ 'new-checkout': true })
        .mockReturnValueOnce(new Promise(() => {}));
      await flags.init({ source, ttlMs: TTL_MS });
      jest.advanceTimersByTime(TTL_MS);
      expect(flags.get('new-checkout')).toBe(true);
    });

    it('picks up a changed value after the TTL', async () => {
      const flags = createFeatureFlags();
      const source = jest
        .fn()
        .mockResolvedValueOnce({ 'new-checkout': true })
        .mockResolvedValueOnce({ 'new-checkout': false });
      await flags.init({ source, ttlMs: TTL_MS });
      jest.advanceTimersByTime(TTL_MS);
      flags.get('new-checkout');
      await jest.advanceTimersByTimeAsync(0);
      expect(flags.get('new-checkout')).toBe(false);
    });

    it('shares one fetch among reads that find the cache stale', async () => {
      const flags = createFeatureFlags();
      const source = jest
        .fn()
        .mockResolvedValueOnce({})
        .mockReturnValueOnce(new Promise(() => {}));
      await flags.init({ source, ttlMs: TTL_MS });
      jest.advanceTimersByTime(TTL_MS);
      flags.get('a');
      flags.get('b');
      flags.all();
      expect(source).toHaveBeenCalledTimes(2);
    });

    it('resolves init when the first fetch fails', async () => {
      const flags = createFeatureFlags();
      const source = jest.fn().mockRejectedValue(new Error('ECONNREFUSED'));
      await expect(
        flags.init({ source, ttlMs: TTL_MS })
      ).resolves.toBeUndefined();
    });

    it('reads flags as off when the first fetch fails', async () => {
      const flags = createFeatureFlags();
      const source = jest.fn().mockRejectedValue(new Error('ECONNREFUSED'));
      await flags.init({ source, ttlMs: TTL_MS });
      expect(flags.get('new-checkout')).toBe(false);
    });

    it('reports a failed fetch to onError', async () => {
      const flags = createFeatureFlags();
      const err = new Error('ECONNREFUSED');
      const onError = jest.fn();
      await flags.init({
        source: jest.fn().mockRejectedValue(err),
        ttlMs: TTL_MS,
        onError,
      });
      expect(onError).toHaveBeenCalledWith(err);
    });

    it('keeps the last good flags when a refresh fails', async () => {
      const flags = createFeatureFlags();
      const source = jest
        .fn()
        .mockResolvedValueOnce({ 'new-checkout': true })
        .mockRejectedValueOnce(new Error('ECONNREFUSED'));
      await flags.init({ source, ttlMs: TTL_MS });
      jest.advanceTimersByTime(TTL_MS);
      flags.get('new-checkout');
      await jest.advanceTimersByTimeAsync(0);
      expect(flags.get('new-checkout')).toBe(true);
    });

    it('waits one TTL before it retries a failed refresh', async () => {
      const flags = createFeatureFlags();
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
    fetchMock = jest.fn();
    global.fetch = fetchMock;
  });

  afterEach(() => {
    global.fetch = realFetch;
  });

  it.each([
    { base: 'http://localhost:9000', label: 'without a trailing slash' },
    { base: 'http://localhost:9000/', label: 'with a trailing slash' },
  ])('requests /v1/feature-flags for a base URL $label', async ({ base }) => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({}) });
    await httpSource(base)();
    expect(fetchMock.mock.calls[0][0]).toBe(
      'http://localhost:9000/v1/feature-flags'
    );
  });

  it('returns the flag map from the response body', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ 'new-checkout': true }),
    });
    await expect(httpSource('http://localhost:9000')()).resolves.toEqual({
      'new-checkout': true,
    });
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
