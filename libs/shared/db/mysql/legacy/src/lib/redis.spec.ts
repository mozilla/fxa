/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Redis from 'ioredis';
import * as Sentry from '@sentry/node';
import type { StatsD } from 'hot-shots';
import type { ILogger } from '@fxa/shared/log';
import { LUA_SCRIPTS } from './lua-scripts';
import {
  mergeSessionTokenStores,
  packSessionToken,
  RedisShared,
  sessionTokenHashFields,
  SessionTokenStorageMode,
  unpackSessionTokenHash,
  unpackSessionTokens,
} from './redis';

jest.mock('@sentry/node', () => ({ captureException: jest.fn() }));

jest.mock('ioredis', () =>
  jest.fn().mockImplementation(() => {
    const exec = jest.fn(() => Promise.resolve([[null, 'OK']]));
    const set = jest.fn(() => ({ exec }));
    const tx = { set, del: jest.fn(), exec };
    // duplicate() hands this one client to both the prune and the touch path.
    const pruneClient = {
      on: jest.fn(),
      watch: jest.fn(() => Promise.resolve('OK')),
      unwatch: jest.fn(() => Promise.resolve('OK')),
      get: jest.fn(() => Promise.resolve(null)),
      multi: jest.fn(() => tx),
      quit: jest.fn(() => Promise.resolve('OK')),
      disconnect: jest.fn(),
      tx,
      set,
      exec,
    };
    const mainTx = {
      hset: jest.fn(),
      hsetnx: jest.fn(),
      del: jest.fn(),
      exec: jest.fn(() => Promise.resolve([])),
    };
    const redis = {
      on: jest.fn(),
      get: jest.fn(),
      set: jest.fn(),
      hgetall: jest.fn(() => Promise.resolve({})),
      hset: jest.fn(() => Promise.resolve(1)),
      hdel: jest.fn(() => Promise.resolve(0)),
      multi: jest.fn(() => mainTx),
      mainTx,
      del: jest.fn(() => Promise.resolve(1)),
      quit: jest.fn(() => Promise.resolve('OK')),
      duplicate: jest.fn(() => pruneClient),
      pruneClient,
      defineCommand: jest.fn((name: string) => {
        (redis as Record<string, unknown>)[name] = jest.fn();
      }),
    };
    return redis;
  })
);

type MockPruneClient = {
  on: jest.Mock;
  watch: jest.Mock;
  unwatch: jest.Mock;
  get: jest.Mock;
  multi: jest.Mock;
  quit: jest.Mock;
  disconnect: jest.Mock;
  tx: { set: jest.Mock; del: jest.Mock; exec: jest.Mock };
};
const pruneClientOf = (shared: RedisShared) =>
  (shared.redis as unknown as { pruneClient: MockPruneClient }).pruneClient;

describe('RedisShared', () => {
  beforeEach(() => {
    (Redis as unknown as jest.Mock).mockClear();
    (Sentry.captureException as jest.Mock).mockClear();
  });

  it('defines one command for each embedded Lua script', () => {
    const shared = new RedisShared({ host: 'localhost', port: 6379 });

    expect(Redis).toHaveBeenCalledTimes(1);
    const defineCommand = shared.redis.defineCommand as jest.Mock;
    expect(defineCommand).toHaveBeenCalledTimes(4);
    for (const [name, scriptName] of [
      ['getAccessToken', 'getAccessToken_1'],
      ['getAccessTokens', 'getAccessTokens_1'],
      ['pruneSessionTokens', 'pruneSessionTokens_1'],
      ['touchSessionToken', 'touchSessionToken_1'],
    ]) {
      expect(defineCommand).toHaveBeenCalledWith(name, {
        lua: LUA_SCRIPTS[scriptName],
        numberOfKeys: 1,
      });
    }
  });

  describe('getSessionTokens', () => {
    it('unpacks the stored blob from a plain GET', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      (shared.redis.get as jest.Mock).mockResolvedValue(
        JSON.stringify({ t1: [1, null, 'Firefox'] })
      );

      expect(await shared.getSessionTokens('uid')).toEqual({
        t1: { lastAccessTime: 1, location: null, uaBrowser: 'Firefox' },
      });
      expect(shared.redis.get).toHaveBeenCalledWith('uid');
    });

    it('deletes an unparseable blob and returns no tokens', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      (shared.redis.get as jest.Mock).mockResolvedValue('not json');

      expect(await shared.getSessionTokens('uid')).toEqual({});
      expect(shared.redis.del).toHaveBeenCalledWith('uid');
    });

    describe('metrics', () => {
      const newSharedWithMetrics = () => {
        const metrics = { increment: jest.fn(), histogram: jest.fn() };
        const shared = new RedisShared(
          { host: 'localhost', port: 6379 },
          undefined,
          metrics as unknown as StatsD
        );
        return { shared, metrics };
      };

      it('counts a successful unpack', async () => {
        const { shared, metrics } = newSharedWithMetrics();
        (shared.redis.get as jest.Mock).mockResolvedValue('{}');

        await shared.getSessionTokens('uid');

        expect(metrics.increment).toHaveBeenCalledWith(
          'redis.getSessionTokens.unpack.success'
        );
        expect(metrics.increment).not.toHaveBeenCalledWith(
          'redis.getSessionTokens.unpack.err'
        );
      });

      it('counts a failed unpack', async () => {
        const { shared, metrics } = newSharedWithMetrics();
        (shared.redis.get as jest.Mock).mockResolvedValue('not json');

        await shared.getSessionTokens('uid');

        expect(metrics.increment).toHaveBeenCalledWith(
          'redis.getSessionTokens.unpack.err'
        );
        expect(metrics.increment).not.toHaveBeenCalledWith(
          'redis.getSessionTokens.unpack.success'
        );
      });

      it('counts a failed GET', async () => {
        const { shared, metrics } = newSharedWithMetrics();
        (shared.redis.get as jest.Mock).mockRejectedValue(new Error('down'));

        expect(await shared.getSessionTokens('uid')).toEqual({});
        expect(metrics.increment).toHaveBeenCalledWith(
          'redis.getSessionTokens.error'
        );
      });
    });
  });

  describe('pruneSessionTokens', () => {
    const blob = JSON.stringify({ t1: [1], t2: [2] });

    it('sets the remaining tokens in a watched transaction', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      const client = pruneClientOf(shared);
      client.get.mockResolvedValue(blob);
      client.tx.exec.mockResolvedValue([[null, 'OK']]);

      expect(await shared.pruneSessionTokens('uid', ['t2'])).toBe('OK');
      expect(client.watch).toHaveBeenCalledWith('uid');
      expect(client.tx.set).toHaveBeenCalledWith(
        'uid',
        JSON.stringify({ t1: [1] })
      );
      expect(client.tx.del).not.toHaveBeenCalled();
    });

    it('deletes the key when no tokens remain', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      const client = pruneClientOf(shared);
      client.get.mockResolvedValue(blob);
      client.tx.exec.mockResolvedValue([[null, 1]]);

      expect(await shared.pruneSessionTokens('uid', ['t1', 't2'])).toBe(1);
      expect(client.tx.del).toHaveBeenCalledWith('uid');
      expect(client.tx.set).not.toHaveBeenCalled();
    });

    it('releases the WATCH without writing when the key is missing', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      const client = pruneClientOf(shared);
      client.get.mockResolvedValue(null);

      expect(await shared.pruneSessionTokens('uid', ['t1'])).toBeUndefined();
      expect(client.unwatch).toHaveBeenCalledTimes(1);
      expect(client.multi).not.toHaveBeenCalled();
    });

    it('releases the WATCH without writing when none of the ids are cached', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      const client = pruneClientOf(shared);
      client.get.mockResolvedValue(blob);

      expect(await shared.pruneSessionTokens('uid', ['t3'])).toBeUndefined();
      expect(client.unwatch).toHaveBeenCalledTimes(1);
      expect(client.multi).not.toHaveBeenCalled();
    });

    it('deletes an unparseable blob', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      const client = pruneClientOf(shared);
      client.get.mockResolvedValue('not json');
      client.tx.exec.mockResolvedValue([[null, 1]]);

      expect(await shared.pruneSessionTokens('uid', ['t1'])).toBe(1);
      expect(client.tx.del).toHaveBeenCalledWith('uid');
    });

    const withMetrics = () => {
      const metrics = { increment: jest.fn() };
      const log = { error: jest.fn() };
      const shared = new RedisShared(
        { host: 'localhost', port: 6379 },
        log as unknown as ILogger,
        metrics as unknown as StatsD
      );
      return { metrics, log, shared, client: pruneClientOf(shared) };
    };

    it('counts a prune that removes nothing as a noop, not a success', async () => {
      const { metrics, shared, client } = withMetrics();
      client.get.mockResolvedValue(blob);

      await shared.pruneSessionTokens('uid', ['t3']);

      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.pruneSessionTokens.noop'
      );
      expect(metrics.increment).not.toHaveBeenCalledWith(
        'redis.pruneSessionTokens.success'
      );
    });

    it('counts and reports an unparseable blob', async () => {
      const { metrics, shared, client } = withMetrics();
      client.get.mockResolvedValue('not json');
      client.tx.exec.mockResolvedValue([[null, 1]]);

      await shared.pruneSessionTokens('uid', ['t1']);

      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.pruneSessionTokens.unparseable'
      );
      expect(Sentry.captureException).toHaveBeenCalledWith(
        expect.any(SyntaxError)
      );
    });

    it('counts prune connection errors without reporting them to Sentry', async () => {
      const { metrics, shared, client } = withMetrics();
      client.get.mockResolvedValue(blob);
      client.tx.exec.mockResolvedValue([[null, 'OK']]);
      await shared.pruneSessionTokens('uid', ['t1']);
      const onError = client.on.mock.calls.find(
        ([event]) => event === 'error'
      )?.[1];

      onError(new Error('ECONNRESET'));

      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.pruneSessionTokens.connectionError'
      );
      expect(Sentry.captureException).not.toHaveBeenCalled();
    });

    it('counts a prune that writes', async () => {
      const { metrics, shared, client } = withMetrics();
      client.get.mockResolvedValue(blob);
      client.tx.exec.mockResolvedValue([[null, 'OK']]);

      expect(await shared.pruneSessionTokens('uid', ['t1'])).toBe('OK');
      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.pruneSessionTokens.success'
      );
    });

    it('skips the prune when another client changes the key after WATCH', async () => {
      const { metrics, shared, client } = withMetrics();
      client.get.mockResolvedValue(blob);
      client.tx.exec.mockResolvedValue(null);

      expect(await shared.pruneSessionTokens('uid', ['t1'])).toBeUndefined();
      expect(client.tx.exec).toHaveBeenCalledTimes(1);
      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.pruneSessionTokens.conflict'
      );
      expect(metrics.increment).not.toHaveBeenCalledWith(
        'redis.pruneSessionTokens.success'
      );
    });

    it('rejects on a Redis error after clearing the WATCH, counting and logging it', async () => {
      const { metrics, log, shared, client } = withMetrics();
      const error = new Error('down');
      client.get.mockRejectedValue(error);

      await expect(shared.pruneSessionTokens('uid', ['t1'])).rejects.toBe(
        error
      );
      expect(client.multi).not.toHaveBeenCalled();
      expect(client.unwatch).toHaveBeenCalled();
      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.pruneSessionTokens.error'
      );
      expect(log.error).toHaveBeenCalledWith('RedisShared', {
        msg: 'RedisShared: pruneSessionTokens failed',
        error,
      });
      expect(Sentry.captureException).not.toHaveBeenCalled();
    });

    it('accepts the next prune after one fails', async () => {
      const { shared, client } = withMetrics();
      client.get.mockRejectedValueOnce(new Error('down'));
      await expect(shared.pruneSessionTokens('uid', ['t1'])).rejects.toThrow(
        'down'
      );
      client.get.mockResolvedValue(blob);
      client.tx.exec.mockResolvedValue([[null, 'OK']]);

      expect(await shared.pruneSessionTokens('uid', ['t1'])).toBe('OK');
    });

    it('rejects on an error from a queued command in the transaction', async () => {
      const { metrics, shared, client } = withMetrics();
      const error = new Error('OOM');
      client.get.mockResolvedValue(blob);
      client.tx.exec.mockResolvedValue([[error, null]]);

      await expect(shared.pruneSessionTokens('uid', ['t1'])).rejects.toBe(
        error
      );
      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.pruneSessionTokens.error'
      );
      expect(metrics.increment).not.toHaveBeenCalledWith(
        'redis.pruneSessionTokens.success'
      );
    });

    describe('when pruneSessionTokensServerSide is false', () => {
      const luaShared = () =>
        new RedisShared({
          host: 'localhost',
          port: 6379,
          pruneSessionTokensServerSide: false,
        });
      const luaPrune = (shared: RedisShared) =>
        (shared.redis as unknown as { pruneSessionTokens: jest.Mock })
          .pruneSessionTokens;

      it('prunes with the pruneSessionTokens_1 Lua script', async () => {
        const shared = luaShared();
        luaPrune(shared).mockResolvedValue('OK');

        expect(await shared.pruneSessionTokens('uid', ['t1', 't2'])).toBe('OK');
        expect(luaPrune(shared)).toHaveBeenCalledWith(
          'uid',
          JSON.stringify(['t1', 't2'])
        );
        expect(shared.redis.duplicate).not.toHaveBeenCalled();
      });

      it('rejects when the Lua script fails', async () => {
        const shared = luaShared();
        luaPrune(shared).mockRejectedValue(new Error('NOSCRIPT'));

        await expect(shared.pruneSessionTokens('uid', ['t1'])).rejects.toThrow(
          'NOSCRIPT'
        );
      });
    });

    it('skips a prune that arrives while another is running', async () => {
      const { metrics, shared, client } = withMetrics();
      client.get.mockResolvedValue(blob);
      client.tx.exec.mockResolvedValue([[null, 'OK']]);

      const results = await Promise.all([
        shared.pruneSessionTokens('a', ['t1']),
        shared.pruneSessionTokens('b', ['t1']),
      ]);

      expect(results).toEqual(['OK', undefined]);
      expect(client.watch).toHaveBeenCalledTimes(1);
      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.pruneSessionTokens.skipped'
      );
      expect(await shared.pruneSessionTokens('b', ['t1'])).toBe('OK');
    });

    it('uses one dedicated connection with a command timeout', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      const client = pruneClientOf(shared);
      client.get.mockResolvedValue(blob);
      client.tx.exec.mockResolvedValue([[null, 'OK']]);

      await shared.pruneSessionTokens('a', ['t1']);
      await shared.pruneSessionTokens('b', ['t1']);

      expect(shared.redis.duplicate).toHaveBeenCalledTimes(1);
      expect(shared.redis.duplicate).toHaveBeenCalledWith({
        commandTimeout: 1000,
        autoResendUnfulfilledCommands: false,
      });
    });
  });

  describe('close', () => {
    const prune = async (shared: RedisShared) => {
      const client = pruneClientOf(shared);
      client.get.mockResolvedValue(null);
      client.tx.exec.mockResolvedValue([[null, 0]]);
      await shared.pruneSessionTokens('uid', ['t1']);
      return client;
    };

    it('quits both connections after a prune', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      const client = await prune(shared);

      await shared.close();

      expect(client.quit).toHaveBeenCalledTimes(1);
      expect(client.disconnect).not.toHaveBeenCalled();
      expect(shared.redis.quit).toHaveBeenCalledTimes(1);
    });

    it('disconnects the prune connection and still quits the main one when the prune quit rejects', async () => {
      const log = { error: jest.fn() };
      const shared = new RedisShared(
        { host: 'localhost', port: 6379 },
        log as unknown as ILogger
      );
      const client = await prune(shared);
      const error = new Error('timeout');
      client.quit.mockRejectedValue(error);

      await shared.close();

      expect(client.disconnect).toHaveBeenCalledTimes(1);
      expect(log.error).toHaveBeenCalledWith('RedisShared', {
        msg: 'RedisShared: prune connection quit failed',
        error,
      });
      expect(shared.redis.quit).toHaveBeenCalledTimes(1);
    });
  });

  describe('touchSessionToken', () => {
    const newShared = () => {
      const log = { error: jest.fn() };
      const shared = new RedisShared(
        { host: 'localhost', port: 6379 },
        log as unknown as ILogger
      );
      const touchRedis = (shared.redis.duplicate as jest.Mock)();
      return { shared, touchRedis, log };
    };

    it('writes a new token when the key is missing', async () => {
      const { shared, touchRedis } = newShared();

      expect(
        await shared.touchSessionToken('uid', {
          id: 't1',
          lastAccessTime: 1,
          location: null,
          uaBrowser: 'Firefox',
        })
      ).toBe('OK');
      expect(touchRedis.watch).toHaveBeenCalledWith('uid');
      expect(touchRedis.set).toHaveBeenCalledWith(
        'uid',
        '{"t1":[1,null,"Firefox"]}'
      );
    });

    it('keeps the other tokens in the blob unchanged', async () => {
      const { shared, touchRedis } = newShared();
      touchRedis.get.mockResolvedValue(
        JSON.stringify({ t1: [1, null, 'Firefox'], t2: [7] })
      );

      await shared.touchSessionToken('uid', { id: 't1', lastAccessTime: 2 });

      expect(touchRedis.set).toHaveBeenCalledWith(
        'uid',
        '{"t1":[2,null,"Firefox"],"t2":[7]}'
      );
    });

    it('retries when another client changes the key after WATCH', async () => {
      const { shared, touchRedis } = newShared();
      touchRedis.get
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce(JSON.stringify({ t2: [7] }));
      touchRedis.exec.mockResolvedValueOnce(null);

      expect(
        await shared.touchSessionToken('uid', { id: 't1', lastAccessTime: 1 })
      ).toBe('OK');
      expect(touchRedis.watch).toHaveBeenCalledTimes(2);
      expect(touchRedis.set).toHaveBeenLastCalledWith(
        'uid',
        '{"t2":[7],"t1":[1]}'
      );
    });

    it('gives up and logs after three failed transactions', async () => {
      const { shared, touchRedis, log } = newShared();
      touchRedis.exec.mockResolvedValue(null);

      expect(
        await shared.touchSessionToken('uid', { id: 't1', lastAccessTime: 1 })
      ).toBeNull();
      expect(touchRedis.exec).toHaveBeenCalledTimes(3);
      expect(log.error).toHaveBeenCalledWith('RedisShared', {
        msg: 'RedisShared: touchSessionToken gave up after write conflicts',
      });
    });

    it('rejects and releases the WATCH on an unparseable blob', async () => {
      const { shared, touchRedis } = newShared();
      touchRedis.get.mockResolvedValue('not json');

      await expect(
        shared.touchSessionToken('uid', { id: 't1', lastAccessTime: 1 })
      ).rejects.toThrow();
      expect(touchRedis.unwatch).toHaveBeenCalled();
      expect(touchRedis.multi).not.toHaveBeenCalled();
    });

    it('rejects and releases the WATCH when GET fails', async () => {
      const { shared, touchRedis } = newShared();
      touchRedis.get.mockRejectedValue(new Error('down'));

      await expect(
        shared.touchSessionToken('uid', { id: 't1', lastAccessTime: 1 })
      ).rejects.toThrow('down');
      expect(touchRedis.unwatch).toHaveBeenCalled();
      expect(touchRedis.multi).not.toHaveBeenCalled();
    });

    it('touches with the touchSessionToken_1 Lua script when touchSessionTokenServerSide is false', async () => {
      const shared = new RedisShared({
        host: 'localhost',
        port: 6379,
        touchSessionTokenServerSide: false,
      });
      const luaTouch = (
        shared.redis as unknown as { touchSessionToken: jest.Mock }
      ).touchSessionToken;
      luaTouch.mockResolvedValue('OK');

      expect(
        await shared.touchSessionToken('uid', {
          id: 't1',
          lastAccessTime: 1,
          location: null,
        })
      ).toBe('OK');
      expect(luaTouch).toHaveBeenCalledWith(
        'uid',
        '{"id":"t1","lastAccessTime":1}'
      );
      expect(shared.redis.duplicate).not.toHaveBeenCalled();
    });

    it('rejects when the touchSessionToken_1 Lua script fails', async () => {
      const shared = new RedisShared({
        host: 'localhost',
        port: 6379,
        touchSessionTokenServerSide: false,
      });
      (
        shared.redis as unknown as { touchSessionToken: jest.Mock }
      ).touchSessionToken.mockRejectedValue(new Error('NOSCRIPT'));

      await expect(
        shared.touchSessionToken('uid', { id: 't1', lastAccessTime: 1 })
      ).rejects.toThrow('NOSCRIPT');
    });
  });

  describe('claimLastAccessTimeWrite', () => {
    it('claims the write by setting an expiring marker key', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      (shared.redis.set as jest.Mock).mockResolvedValue('OK');

      expect(await shared.claimLastAccessTimeWrite('t1', 300)).toBe(true);
      expect(shared.redis.set).toHaveBeenCalledWith(
        'lastAccessTime:t1',
        1,
        'EX',
        300,
        'NX'
      );
    });

    it('declines the write when the marker key already exists', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      (shared.redis.set as jest.Mock).mockResolvedValue(null);

      expect(await shared.claimLastAccessTimeWrite('t1', 300)).toBe(false);
    });

    it('declines the write when Redis does not answer in time', async () => {
      jest.useFakeTimers();
      const shared = new RedisShared({
        host: 'localhost',
        port: 6379,
        timeoutMs: 50,
      });
      (shared.redis.set as jest.Mock).mockReturnValue(new Promise(() => {}));

      const claimed = shared.claimLastAccessTimeWrite('t1', 300);
      jest.advanceTimersByTime(50);
      expect(await claimed).toBe(false);
      jest.useRealTimers();
    });

    it('declines the write when Redis errors', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      (shared.redis.set as jest.Mock).mockRejectedValue(new Error('down'));

      expect(await shared.claimLastAccessTimeWrite('t1', 300)).toBe(false);
    });
  });

  describe('timeout-raced commands', () => {
    const readOnly = new Error(
      "READONLY You can't write against a read only replica."
    );
    const unhandled = jest.fn();
    const withHdel = (hdel: jest.Mock, timeoutMs?: number) => {
      const shared = new RedisShared({
        host: 'localhost',
        port: 6379,
        timeoutMs,
      });
      (shared.redis as unknown as { hdel: jest.Mock }).hdel = hdel;
      return shared;
    };

    beforeEach(() => process.on('unhandledRejection', unhandled));
    afterEach(() => {
      process.off('unhandledRejection', unhandled);
      unhandled.mockClear();
      jest.useRealTimers();
    });

    it('pruneRefreshTokens rejects with the Redis error and leaves no unhandled rejection', async () => {
      const shared = withHdel(jest.fn().mockRejectedValue(readOnly));

      await expect(shared.pruneRefreshTokens('aa', ['bb'])).rejects.toBe(
        readOnly
      );
      await new Promise(setImmediate);
      expect(unhandled).not.toHaveBeenCalled();
    });

    it('pruneRefreshTokens resolves undefined when Redis does not answer in time', async () => {
      jest.useFakeTimers();
      const shared = withHdel(
        jest.fn(() => new Promise(() => {})),
        50
      );

      const pruned = shared.pruneRefreshTokens('aa', ['bb']);
      jest.advanceTimersByTime(50);
      expect(await pruned).toBeUndefined();
    });

    it('leaves no unhandled rejection when claimLastAccessTimeWrite fails', async () => {
      const shared = new RedisShared({ host: 'localhost', port: 6379 });
      (shared.redis.set as jest.Mock).mockRejectedValue(readOnly);

      expect(await shared.claimLastAccessTimeWrite('t1', 300)).toBe(false);
      await new Promise(setImmediate);
      expect(unhandled).not.toHaveBeenCalled();
    });

    it('leaves no unhandled rejection when the touchSessionToken_1 Lua script fails', async () => {
      const shared = new RedisShared({
        host: 'localhost',
        port: 6379,
        touchSessionTokenServerSide: false,
      });
      (
        shared.redis as unknown as { touchSessionToken: jest.Mock }
      ).touchSessionToken.mockRejectedValue(readOnly);

      await expect(
        shared.touchSessionToken('uid', { id: 't1', lastAccessTime: 1 })
      ).rejects.toBe(readOnly);
      await new Promise(setImmediate);
      expect(unhandled).not.toHaveBeenCalled();
    });
  });
});

describe('RedisShared session token storage modes', () => {
  type MainMock = {
    get: jest.Mock;
    hgetall: jest.Mock;
    hset: jest.Mock;
    hdel: jest.Mock;
    del: jest.Mock;
    mainTx: {
      hset: jest.Mock;
      hsetnx: jest.Mock;
      del: jest.Mock;
      exec: jest.Mock;
    };
  };
  const newShared = (storageMode?: SessionTokenStorageMode) => {
    const metrics = { increment: jest.fn(), histogram: jest.fn() };
    const log = { error: jest.fn() };
    const shared = new RedisShared(
      { host: 'localhost', port: 6379, storageMode },
      log as unknown as ILogger,
      metrics as unknown as StatsD
    );
    const main = shared.redis as unknown as MainMock;
    return { shared, main, blob: pruneClientOf(shared), metrics, log };
  };
  const touch = { id: 't1', lastAccessTime: 5, uaBrowser: 'Firefox' };
  const hashTouch = ['sessionTokens:uid', 't1', '["Firefox"]', 't1:t', '5'];

  describe('touchSessionToken', () => {
    it.each<[SessionTokenStorageMode | undefined, boolean, boolean]>([
      ['blob', false, true],
      [undefined, true, true],
      ['dualWrite', true, true],
      ['hash', true, false],
      ['migrate', true, false],
    ])('in %s mode writes hash=%s blob=%s', async (mode, hash, blob) => {
      const { shared, main, blob: blobClient } = newShared(mode);

      await shared.touchSessionToken('uid', touch);

      expect(main.hset.mock.calls).toEqual(hash ? [hashTouch] : []);
      expect(blobClient.tx.set).toHaveBeenCalledTimes(blob ? 1 : 0);
    });

    it('still writes the blob in dualWrite when the hash write fails', async () => {
      const { shared, main, blob, metrics } = newShared('dualWrite');
      main.hset.mockRejectedValue(new Error('boom'));

      await expect(shared.touchSessionToken('uid', touch)).resolves.toBe('OK');

      expect(blob.tx.set).toHaveBeenCalledTimes(1);
      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.touchSessionToken.hash.error'
      );
    });

    it('rejects in hash mode when the hash write fails', async () => {
      const { shared, main } = newShared('hash');
      main.hset.mockRejectedValue(new Error('boom'));

      await expect(shared.touchSessionToken('uid', touch)).rejects.toThrow(
        'boom'
      );
    });
  });

  describe('getSessionTokens', () => {
    const blobValue = JSON.stringify({
      t1: [1, ['Indy'], 'Chrome'],
      t2: [2, null, 'Safari'],
    });
    const hashValue = { t1: '["Firefox"]', 't1:t': '5' };

    it('reads only the blob in blob mode', async () => {
      const { shared, main } = newShared('blob');
      main.get.mockResolvedValue(blobValue);

      const tokens = await shared.getSessionTokens('uid');

      expect(main.hgetall).not.toHaveBeenCalled();
      expect(tokens['t1']).toEqual({
        lastAccessTime: 1,
        location: { city: 'Indy' },
        uaBrowser: 'Chrome',
      });
    });

    it.each<SessionTokenStorageMode>(['dualWrite', 'hash', 'migrate'])(
      'lays the hash over the blob in %s mode',
      async (mode) => {
        const { shared, main, metrics } = newShared(mode);
        main.get.mockResolvedValue(blobValue);
        main.hgetall.mockResolvedValue(hashValue);

        expect(await shared.getSessionTokens('uid')).toEqual({
          t1: {
            lastAccessTime: 5,
            location: { city: 'Indy' },
            uaBrowser: 'Firefox',
          },
          t2: { lastAccessTime: 2, location: null, uaBrowser: 'Safari' },
        });
        expect(main.hgetall).toHaveBeenCalledWith('sessionTokens:uid');
        expect(metrics.increment).toHaveBeenCalledWith(
          'redis.getSessionTokens.legacyBlob'
        );
      }
    );

    it('does not count a legacy blob when there is none', async () => {
      const { shared, main, metrics } = newShared('hash');
      main.get.mockResolvedValue(null);
      main.hgetall.mockResolvedValue(hashValue);

      expect(await shared.getSessionTokens('uid')).toEqual({
        t1: { lastAccessTime: 5, uaBrowser: 'Firefox' },
      });
      expect(metrics.increment).not.toHaveBeenCalledWith(
        'redis.getSessionTokens.legacyBlob'
      );
    });

    it('returns the hash tokens when the blob is unparseable', async () => {
      const { shared, main } = newShared('hash');
      main.get.mockResolvedValue('not json');
      main.hgetall.mockResolvedValue(hashValue);

      expect(await shared.getSessionTokens('uid')).toEqual({
        t1: { lastAccessTime: 5, uaBrowser: 'Firefox' },
      });
      expect(main.del).toHaveBeenCalledWith('uid');
    });

    it.each<SessionTokenStorageMode>(['dualWrite', 'hash'])(
      'leaves the blob in place in %s mode',
      async (mode) => {
        const { shared, main } = newShared(mode);
        main.get.mockResolvedValue(blobValue);

        await shared.getSessionTokens('uid');

        expect(main.mainTx.exec).not.toHaveBeenCalled();
      }
    );

    it('moves the blob into the hash in migrate mode', async () => {
      const { shared, main, metrics } = newShared('migrate');
      main.get.mockResolvedValue(blobValue);

      await shared.getSessionTokens('uid');
      await Promise.resolve();

      const key = 'sessionTokens:uid';
      expect(main.mainTx.hsetnx.mock.calls).toEqual([
        [key, 't1', '["Chrome"]'],
        [key, 't1:t', '1'],
        [key, 't1:l', '["Indy"]'],
        [key, 't2', '["Safari"]'],
        [key, 't2:t', '2'],
      ]);
      expect(main.mainTx.del).toHaveBeenCalledWith('uid');
      expect(main.mainTx.exec).toHaveBeenCalledTimes(1);
      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.getSessionTokens.legacyBlob.migrated'
      );
    });

    it('overwrites an earlier hash lastAccessTime when migrating', async () => {
      const { shared, main } = newShared('migrate');
      main.get.mockResolvedValue(JSON.stringify({ t1: [9, null, 'Chrome'] }));
      main.hgetall.mockResolvedValue(hashValue);

      await shared.getSessionTokens('uid');

      const key = 'sessionTokens:uid';
      expect(main.mainTx.hset.mock.calls).toEqual([[key, 't1:t', '9']]);
      expect(main.mainTx.hsetnx.mock.calls).toEqual([
        [key, 't1', '["Chrome"]'],
      ]);
    });

    it('keeps a later hash lastAccessTime when migrating', async () => {
      const { shared, main } = newShared('migrate');
      main.get.mockResolvedValue(JSON.stringify({ t1: [1, null, 'Chrome'] }));
      main.hgetall.mockResolvedValue(hashValue);

      await shared.getSessionTokens('uid');

      expect(main.mainTx.hset).not.toHaveBeenCalled();
    });

    it('returns the merged tokens and counts the error when the migration fails', async () => {
      const { shared, main, metrics } = newShared('migrate');
      main.get.mockResolvedValue(blobValue);
      main.mainTx.exec.mockRejectedValue(new Error('boom'));

      const tokens = await shared.getSessionTokens('uid');
      await Promise.resolve();

      expect(tokens).toEqual({
        t1: {
          lastAccessTime: 1,
          location: { city: 'Indy' },
          uaBrowser: 'Chrome',
        },
        t2: { lastAccessTime: 2, location: null, uaBrowser: 'Safari' },
      });
      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.getSessionTokens.legacyBlob.error'
      );
    });

    it('falls back to the blob and counts the error when the hash read fails', async () => {
      const { shared, main, metrics } = newShared('dualWrite');
      main.get.mockResolvedValue(blobValue);
      main.hgetall.mockRejectedValue(new Error('boom'));

      expect(await shared.getSessionTokens('uid')).toEqual({
        t1: {
          lastAccessTime: 1,
          location: { city: 'Indy' },
          uaBrowser: 'Chrome',
        },
        t2: { lastAccessTime: 2, location: null, uaBrowser: 'Safari' },
      });
      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.getSessionTokens.hash.error'
      );
    });
  });

  describe('pruneSessionTokens', () => {
    it.each<SessionTokenStorageMode>(['blob', 'dualWrite', 'hash', 'migrate'])(
      'prunes the hash and the blob in %s mode',
      async (mode) => {
        const { shared, main, blob } = newShared(mode);
        blob.get.mockResolvedValue(JSON.stringify({ t1: [1], t2: [2] }));

        await shared.pruneSessionTokens('uid', ['t1']);

        expect(main.hdel).toHaveBeenCalledWith(
          'sessionTokens:uid',
          't1',
          't1:t',
          't1:l'
        );
        expect(blob.tx.set).toHaveBeenCalledWith(
          'uid',
          JSON.stringify({ t2: [2] })
        );
      }
    );

    it('still prunes the blob and rejects when the hash prune fails', async () => {
      const { shared, main, blob, metrics } = newShared();
      blob.get.mockResolvedValue(JSON.stringify({ t1: [1], t2: [2] }));
      main.hdel.mockRejectedValue(new Error('boom'));

      await expect(shared.pruneSessionTokens('uid', ['t1'])).rejects.toThrow(
        'boom'
      );

      expect(blob.tx.set).toHaveBeenCalledTimes(1);
      expect(metrics.increment).toHaveBeenCalledWith(
        'redis.pruneSessionTokens.hash.error'
      );
    });
  });

  it('deleteSessionTokens deletes both keys', async () => {
    const { shared, main } = newShared();

    await shared.deleteSessionTokens('uid');

    expect(main.del).toHaveBeenCalledWith('uid', 'sessionTokens:uid');
  });
});

describe('sessionTokenHashFields', () => {
  it('gives a lastAccessTime-only touch one field', () => {
    expect(sessionTokenHashFields({ id: 't1', lastAccessTime: 5 })).toEqual([
      't1:t',
      '5',
    ]);
  });

  it('splits a full touch into UA, lastAccessTime and location', () => {
    expect(
      sessionTokenHashFields({
        id: 't1',
        lastAccessTime: 5,
        location: { city: 'Indy', countryCode: 'US' },
        uaBrowser: 'Firefox',
        uaOS: 'mac',
      })
    ).toEqual([
      't1',
      '["Firefox",null,"mac"]',
      't1:t',
      '5',
      't1:l',
      '["Indy",null,null,null,"US"]',
    ]);
  });

  it('writes no location field when the touch has no location', () => {
    expect(
      sessionTokenHashFields({ id: 't1', location: null, uaBrowser: 'x' })
    ).toEqual(['t1', '["x"]']);
  });

  it('round-trips through unpackSessionTokenHash', () => {
    const token = {
      lastAccessTime: 5,
      location: { city: 'Indy', countryCode: 'US' },
      uaBrowser: 'Firefox',
      uaFormFactor: 'phone',
    };
    const fields = sessionTokenHashFields({ id: 't1', ...token });
    const hash: Record<string, string> = {};
    for (let i = 0; i < fields.length; i += 2) {
      hash[fields[i]] = fields[i + 1];
    }

    expect(unpackSessionTokenHash(hash)).toEqual({ t1: token });
  });
});

describe('unpackSessionTokenHash', () => {
  it('skips a field that does not parse and keeps the rest of the token', () => {
    expect(unpackSessionTokenHash({ t1: 'not json', 't1:t': '5' })).toEqual({
      t1: { lastAccessTime: 5 },
    });
  });
});

describe('mergeSessionTokenStores', () => {
  it('keeps the later lastAccessTime when the blob is newer', () => {
    expect(
      mergeSessionTokenStores(
        { t1: { lastAccessTime: 9, uaBrowser: 'Chrome' } },
        { t1: { lastAccessTime: 5, uaBrowser: 'Firefox' } }
      )
    ).toEqual({ t1: { lastAccessTime: 9, uaBrowser: 'Firefox' } });
  });

  it('keeps tokens that only one store holds', () => {
    expect(
      mergeSessionTokenStores(
        { t1: { lastAccessTime: 1 } },
        { t2: { lastAccessTime: 2 } }
      )
    ).toEqual({ t1: { lastAccessTime: 1 }, t2: { lastAccessTime: 2 } });
  });
});

describe('unpackSessionTokens', () => {
  it('returns no tokens for a missing key', () => {
    expect(unpackSessionTokens(null)).toEqual({});
  });

  it('expands packed tokens and their packed location', () => {
    const blob = JSON.stringify({
      t1: [
        1700000000000,
        ['Berlin', 'Berlin', 'BE', 'Germany', 'DE'],
        'Firefox',
        '130.0',
        'Mac OS X',
        '14',
        null,
      ],
    });

    expect(unpackSessionTokens(blob)).toEqual({
      t1: {
        lastAccessTime: 1700000000000,
        location: {
          city: 'Berlin',
          state: 'Berlin',
          stateCode: 'BE',
          country: 'Germany',
          countryCode: 'DE',
        },
        uaBrowser: 'Firefox',
        uaBrowserVersion: '130.0',
        uaOS: 'Mac OS X',
        uaOSVersion: '14',
        uaDeviceType: null,
      },
    });
  });

  it('omits properties past the end of a short packed array', () => {
    expect(unpackSessionTokens(JSON.stringify({ t1: [5] }))).toEqual({
      t1: { lastAccessTime: 5 },
    });
  });

  it('passes unpacked object entries through unchanged', () => {
    const blob = JSON.stringify({ t1: { lastAccessTime: 5, uaOS: 'Linux' } });
    expect(unpackSessionTokens(blob)).toEqual({
      t1: { lastAccessTime: 5, uaOS: 'Linux' },
    });
  });

  it('throws when the blob is not a JSON object', () => {
    expect(() => unpackSessionTokens('not json')).toThrow();
    expect(() => unpackSessionTokens('null')).toThrow();
    expect(() => unpackSessionTokens('42')).toThrow();
  });
});

describe('packSessionToken', () => {
  it('packs the fields in property order and trims trailing gaps', () => {
    expect(
      packSessionToken({ id: 't1', lastAccessTime: 1, uaBrowser: 'x' }, null)
    ).toEqual([1, undefined, 'x']);
  });

  it('keeps the old value where the update is missing, null or false', () => {
    expect(
      packSessionToken(
        { lastAccessTime: 2, uaBrowser: null, uaOS: false, uaOSVersion: 0 },
        [1, null, 'Firefox', '130.0', 'Linux', '6']
      )
    ).toEqual([2, null, 'Firefox', '130.0', 'Linux', 0]);
  });

  it('packs a location object in location property order', () => {
    expect(
      packSessionToken(
        { location: { countryCode: 'DE', city: 'Berlin', state: 'Berlin' } },
        [5, ['Old', 'Old', 'OL', 'Oldland', 'OL']]
      )
    ).toEqual([5, ['Berlin', 'Berlin', undefined, undefined, 'DE']]);
  });

  it('round-trips through unpackSessionTokens', () => {
    const token = {
      lastAccessTime: 1,
      location: {
        city: 'a',
        state: 'b',
        stateCode: 'c',
        country: 'd',
        countryCode: 'e',
      },
      uaBrowser: 'Firefox',
      uaFormFactor: 'desktop',
    };
    const blob = JSON.stringify({ t1: packSessionToken(token, undefined) });
    expect(unpackSessionTokens(blob)).toEqual({
      t1: {
        ...token,
        uaBrowserVersion: null,
        uaOS: null,
        uaOSVersion: null,
        uaDeviceType: null,
      },
    });
  });
});
