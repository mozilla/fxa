/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { createMock } from '@golevelup/ts-jest';
import { AuthLogger } from './types';

// Mock @fxa/shared/db/mysql/legacy to prevent real DB connections
jest.mock('@fxa/shared/db/mysql/legacy', () => ({
  setupAuthDatabase: jest.fn(),
}));

// Mock @fxa/shared/db/mysql/legacy/models/auth - defined inline to avoid TDZ issues with jest.mock hoisting
jest.mock('@fxa/shared/db/mysql/legacy/models/auth', () => ({
  Device: {
    delete: jest
      .fn()
      .mockResolvedValue({ sessionTokenId: 'fakeSessionTokenId' }),
    findByPrimaryKey: jest.fn().mockResolvedValue({ id: 'fakeDeviceId' }),
    findByUid: jest.fn().mockResolvedValue([]),
    findByUidAndRefreshTokenId: jest.fn(),
    countByUid: jest.fn(),
  },
  SessionToken: {
    create: jest.fn().mockResolvedValue(null),
    createVerified: jest.fn().mockResolvedValue(null),
    delete: jest.fn().mockResolvedValue(null),
    findByUid: jest.fn().mockResolvedValue([]),
  },
  SecurityEvent: {
    create: jest.fn().mockResolvedValue(null),
  },
  Account: {
    delete: jest.fn().mockResolvedValue(null),
    reset: jest.fn().mockResolvedValue(null),
    // Default query resolves no row, i.e. an account that is not disabled.
    query: jest.fn(() => {
      const chain: any = {
        select: () => chain,
        where: () => chain,
        first: async () => undefined,
      };
      return chain;
    }),
  },
}));

const mockSubmitServerDeletionRequest = jest.fn();
jest.mock('./metrics/glean/server-deletion-request', () => ({
  createServerDeletionRequestPing: () => mockSubmitServerDeletionRequest,
}));

// Configurable redis mock - default returns undefined (disabled)
let redisMockFactory: any = () => undefined;
jest.mock('./redis', () => {
  return (...args: any[]) => redisMockFactory(...args);
});

// Configurable features mock
let featuresMockFactory: any;
jest.mock('./features', () => {
  return (...args: any[]) => {
    if (featuresMockFactory) return featuresMockFactory(...args);
    return { isLastAccessTimeEnabledForUser: () => true };
  };
});

// Configurable connected-services mock
const actualConnectedServices = jest.requireActual(
  '@fxa/accounts/connected-services'
);
let connectedServicesMock: any = actualConnectedServices;
jest.mock('@fxa/accounts/connected-services', () => {
  return new Proxy(
    {},
    {
      get: (_target, prop) => connectedServicesMock[prop],
    }
  );
});

// Import after mocks
const config = require('../config').default.getProperties();
const models: any = require('@fxa/shared/db/mysql/legacy/models/auth');
const { createDB } = require('./db');
const { ERRNO } = require('@fxa/accounts/errors');

describe('db, session tokens expire:', () => {
  const tokenLifetimes = {
    sessionTokenWithoutDevice: 2419200000,
  };

  let log: any, tokens: any, db: any;

  beforeEach(async () => {
    redisMockFactory = () => undefined;
    log = createMock<AuthLogger>();
    tokens = require('../lib/tokens')(log, { tokenLifetimes });
    const DB = createDB(
      {
        tokenLifetimes,
        tokenPruning: {},
        redis: { ...config.redis, enabled: true },
      },
      log,
      tokens,
      {}
    );
    db = await DB.connect({});
  });

  describe('sessions:', () => {
    let sessions: any;

    beforeEach(async () => {
      const now = Date.now();
      models.SessionToken.findByUid = jest.fn().mockResolvedValue([
        { createdAt: now, tokenId: 'foo' },
        {
          createdAt: now - tokenLifetimes.sessionTokenWithoutDevice - 1,
          tokenId: 'bar',
        },
        {
          createdAt: now - tokenLifetimes.sessionTokenWithoutDevice + 1000,
          tokenId: 'baz',
        },
        {
          createdAt: now - tokenLifetimes.sessionTokenWithoutDevice - 1,
          tokenId: 'qux',
          deviceId: 'wibble',
        },
      ]);
      sessions = await db.sessions();
    });

    it('returned the correct result', () => {
      expect(Array.isArray(sessions)).toBe(true);
      expect(sessions).toHaveLength(3);
      expect(sessions[0].id).toBe('foo');
      expect(sessions[1].id).toBe('baz');
      expect(sessions[2].id).toBe('qux');
    });
  });
});

describe('db, session tokens do not expire:', () => {
  const tokenLifetimes = {
    sessionTokenWithoutDevice: 0,
  };

  let log: any, tokens: any, db: any;

  beforeEach(async () => {
    redisMockFactory = () => undefined;
    log = createMock<AuthLogger>();
    tokens = require('../lib/tokens')(log, { tokenLifetimes });
    const DB = createDB(
      {
        tokenLifetimes,
        tokenPruning: {},
        redis: { ...config.redis, enabled: true },
      },
      log,
      tokens,
      {}
    );
    db = await DB.connect({});
  });

  describe('sessions:', () => {
    let sessions: any;

    beforeEach(async () => {
      const now = Date.now();
      models.SessionToken.findByUid = jest.fn().mockResolvedValue([
        { createdAt: now, tokenId: 'foo' },
        {
          createdAt: now - tokenLifetimes.sessionTokenWithoutDevice - 1,
          tokenId: 'bar',
        },
        {
          createdAt: now - tokenLifetimes.sessionTokenWithoutDevice + 1000,
          tokenId: 'baz',
        },
        {
          createdAt: now - tokenLifetimes.sessionTokenWithoutDevice - 1,
          tokenId: 'qux',
          deviceId: 'wibble',
        },
      ]);
      sessions = await db.sessions();
    });

    it('returned the correct result', () => {
      expect(sessions).toHaveLength(4);
      expect(sessions[0].id).toBe('foo');
      expect(sessions[1].id).toBe('bar');
      expect(sessions[2].id).toBe('baz');
      expect(sessions[3].id).toBe('qux');
    });
  });
});

describe('db with redis disabled:', () => {
  const tokenLifetimes = {
    sessionTokenWithoutDevice: 2419200000,
  };

  let log: any, tokens: any, db: any;

  beforeEach(async () => {
    redisMockFactory = () => undefined;
    log = createMock<AuthLogger>();
    tokens = require('../lib/tokens')(log, { tokenLifetimes });
    const DB = createDB(
      {
        redis: {},
        tokenLifetimes,
        tokenPruning: {},
        securityHistory: { ipHmacKey: 'fakeHmacKey' },
      },
      log,
      tokens,
      {}
    );
    db = await DB.connect({});
  });

  it('securityEvent does not log the tokenId', async () => {
    const tokenId = 'fakeTokenId0123456789';
    await db.securityEvent({
      uid: 'f9416ce3703e4916a4cd6b1e665a3f1a',
      name: 'account.login',
      ipAddr: '127.0.0.1',
      tokenId,
    });

    expect(JSON.stringify(log.trace.mock.calls)).not.toContain(tokenId);
    expect(models.SecurityEvent.create).toHaveBeenCalledWith(
      expect.objectContaining({ tokenId })
    );
  });

  describe('db.accountDisabledAt', () => {
    const MOCK_UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';
    const MOCK_DISABLED_AT = 1_700_000_000_000;

    function givenAccountRow(row: { disabledAt: number | null } | undefined) {
      models.Account.query.mockReturnValueOnce({
        select: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        first: jest.fn().mockResolvedValue(row),
      });
    }

    it('returns the disabledAt timestamp for a disabled account', async () => {
      givenAccountRow({ disabledAt: MOCK_DISABLED_AT });
      expect(await db.accountDisabledAt(MOCK_UID)).toBe(MOCK_DISABLED_AT);
    });

    it('returns null for an enabled account', async () => {
      givenAccountRow({ disabledAt: null });
      expect(await db.accountDisabledAt(MOCK_UID)).toBeNull();
    });

    it('returns null when the account does not exist', async () => {
      givenAccountRow(undefined);
      expect(await db.accountDisabledAt(MOCK_UID)).toBeNull();
    });
  });

  describe('db.deleteAccount', () => {
    it('submits a server-deletion-request ping for the uid', async () => {
      await db.deleteAccount({ uid: 'wibble' });

      expect(mockSubmitServerDeletionRequest).toHaveBeenCalledTimes(1);
      expect(mockSubmitServerDeletionRequest).toHaveBeenCalledWith('wibble');
    });

    it('still submits the ping when the delete fails', async () => {
      models.Account.delete.mockRejectedValueOnce(new Error('boom'));

      await expect(db.deleteAccount({ uid: 'wibble' })).rejects.toThrow('boom');

      expect(mockSubmitServerDeletionRequest).toHaveBeenCalledWith('wibble');
    });
  });

  describe('creating credentials for a disabled account', () => {
    const MOCK_UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';
    const MOCK_DISABLED_AT = 1_700_000_000_000;

    function givenAccountDisabledAt(disabledAt: number | null) {
      models.Account.query.mockReturnValueOnce({
        select: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        first: jest.fn().mockResolvedValue({ disabledAt }),
      });
    }

    it.each([
      [
        'createSessionToken',
        (d: any) => d.createSessionToken({ uid: MOCK_UID }),
      ],
      [
        'createPasskeyVerifiedSessionToken',
        (d: any) => d.createPasskeyVerifiedSessionToken({ uid: MOCK_UID }),
      ],
      [
        'createKeyFetchToken',
        (d: any) => d.createKeyFetchToken({ uid: MOCK_UID }),
      ],
      [
        'createPasswordForgotToken',
        (d: any) => d.createPasswordForgotToken({ uid: MOCK_UID }),
      ],
      [
        'createPasswordChangeToken',
        (d: any) => d.createPasswordChangeToken({ uid: MOCK_UID }),
      ],
      ['createUnblockCode', (d: any) => d.createUnblockCode(MOCK_UID)],
      [
        'forgotPasswordVerified',
        (d: any) =>
          d.forgotPasswordVerified({
            id: 'ab'.repeat(32),
            uid: MOCK_UID,
            verificationMethod: 0,
          }),
      ],
    ])('%s rejects with ACCOUNT_DISABLED', async (_name, call) => {
      givenAccountDisabledAt(MOCK_DISABLED_AT);
      await expect(call(db)).rejects.toMatchObject({
        errno: ERRNO.ACCOUNT_DISABLED,
      });
    });

    it('createSessionToken succeeds for an enabled account', async () => {
      givenAccountDisabledAt(null);
      const token = await db.createSessionToken({
        uid: MOCK_UID,
        email: 'enabled@example.com',
        emailVerified: true,
        verifierSetAt: 1,
      });
      expect(token.uid).toBe(MOCK_UID);
    });
  });

  it('db.sessions succeeds without a redis instance', async () => {
    models.SessionToken.findByUid = jest.fn().mockResolvedValue([]);
    const result = await db.sessions('fakeUid');
    expect(result).toEqual([]);
  });

  it('db.device succeeds without a redis instance', async () => {
    const result = await db.device('fakeUid', 'fakeDeviceId');
    expect(result.id).toBe('fakeDeviceId');
  });

  it('db.touchSessionToken succeeds without a redis instance', async () => {
    await db.touchSessionToken({ id: 'foo', uid: 'bar' });
  });

  it('db.pruneSessionTokens succeeds without a redis instance', async () => {
    await db.pruneSessionTokens('foo', [{ id: 'bar', createdAt: 1 }]);
  });
});

describe('redis enabled, token-pruning enabled:', () => {
  const tokenLifetimes = {
    sessionTokenWithoutDevice: 2419200000,
  };
  const tokenPruning = {
    enabled: true,
    maxAge: 1000 * 60 * 60 * 24 * 72,
    codeMaxAge: 1000 * 60 * 60 * 24 * 72,
  };

  let redis: any, log: any, tokens: any, db: any;

  const connectDB = (sessionTokens: Record<string, unknown> = {}) =>
    createDB(
      {
        tokenLifetimes,
        tokenPruning,
        redis: {
          foo: 'bar',
          sessionTokens: {
            baz: 'qux',
            prefix: 'wibble',
            ...sessionTokens,
          },
          email: {
            blee: 'blee',
            prefix: 'blee',
          },
        },
        lastAccessTimeUpdates: {
          enabled: true,
          sampleRate: 1,
          earliestSaneTimestamp: 1,
          minIntervalSeconds: 300,
        },
      },
      log,
      tokens,
      {}
    ).connect({});

  beforeEach(async () => {
    redis = {
      get: jest.fn(() => Promise.resolve('{}')),
      set: jest.fn(() => Promise.resolve()),
      del: jest.fn(() => Promise.resolve()),
      deleteSessionTokens: jest.fn(() => Promise.resolve()),
      getSessionTokens: jest.fn(() => Promise.resolve()),
      pruneSessionTokens: jest.fn(() => Promise.resolve()),
      touchSessionToken: jest.fn(() => Promise.resolve()),
      claimLastAccessTimeWrite: jest.fn(() => Promise.resolve(true)),
    };
    redisMockFactory = (...args: any[]) => {
      expect(args).toHaveLength(2);
      expect(args[0].foo).toBe('bar');
      expect(args[0].baz).toBe('qux');
      expect(args[0].prefix).toBe('wibble');
      expect(args[0].blee).toBeUndefined();
      return redis;
    };
    log = createMock<AuthLogger>();
    tokens = require('../lib/tokens')(log, { tokenLifetimes });
    db = await connectDB();
  });

  it('should not call redis or the db in db.devices if uid is falsey', async () => {
    try {
      await db.devices('');
      throw new Error('db.devices should reject with error.unknownAccount');
    } catch (err: any) {
      expect(err.errno).toBe(102);
      expect(err.message).toBe('Unknown account');
    }
  });

  it('should call redis and the db in db.devices if uid is not falsey', async () => {
    models.Device.findByUid = jest.fn().mockResolvedValue([]);
    await db.devices('wibble');
    expect(models.Device.findByUid).toHaveBeenCalledTimes(1);
    expect(redis.getSessionTokens).toHaveBeenCalledTimes(1);
    expect(redis.getSessionTokens).toHaveBeenCalledWith('wibble');
  });

  it('should call redis and the db in db.device if uid is not falsey', async () => {
    models.Device.findByPrimaryKey = jest.fn().mockResolvedValue({});
    await db.device('wibble', 'wobble');
    expect(models.Device.findByPrimaryKey).toHaveBeenCalledTimes(1);
    expect(redis.getSessionTokens).toHaveBeenCalledTimes(1);
    expect(redis.getSessionTokens).toHaveBeenCalledWith('wibble');
  });

  it('should call redis.getSessionTokens in db.sessions', async () => {
    models.SessionToken.findByUid = jest.fn().mockResolvedValue([]);
    await db.sessions('wibble');
    expect(models.SessionToken.findByUid).toHaveBeenCalledTimes(1);
    expect(redis.getSessionTokens).toHaveBeenCalledTimes(1);
    expect(redis.getSessionTokens).toHaveBeenCalledWith('wibble');

    expect(log.error).toHaveBeenCalledTimes(0);
  });

  describe('db.sessions orphaned cache entries', () => {
    const LISTED_ID = 'aa'.repeat(32);
    const DELETED_ID = 'bb'.repeat(32);
    const UNLISTED_ID = 'cc'.repeat(32);

    beforeEach(() => {
      models.SessionToken.findByUid = jest
        .fn()
        .mockResolvedValue([
          { tokenId: LISTED_ID, deviceId: 'device', createdAt: 1 },
        ]);
      redis.getSessionTokens = jest.fn().mockResolvedValue({
        [LISTED_ID]: {},
        [DELETED_ID]: {},
        [UNLISTED_ID]: {},
      });
      models.SessionToken.existingTokenIds = jest
        .fn()
        .mockResolvedValue([UNLISTED_ID]);
    });

    const LISTING = [{ tokenId: LISTED_ID }];
    const CACHED = { [LISTED_ID]: {}, [DELETED_ID]: {}, [UNLISTED_ID]: {} };
    const prune = (cached: Record<string, unknown> = CACHED) =>
      db.pruneOrphanedCachedSessionTokens('wibble', LISTING, cached);

    it('starts the cleanup with the listing and the cached entries', async () => {
      const cleanup = jest
        .spyOn(db, 'pruneOrphanedCachedSessionTokens')
        .mockResolvedValue(undefined);

      await db.sessions('wibble');

      expect(cleanup).toHaveBeenCalledWith(
        'wibble',
        [expect.objectContaining({ tokenId: LISTED_ID })],
        CACHED
      );
    });

    it('returns the sessions without waiting for the cleanup', async () => {
      models.SessionToken.existingTokenIds = jest.fn(
        () => new Promise(() => {})
      );

      const sessions = await db.sessions('wibble');

      expect(sessions.map((s: { id: string }) => s.id)).toEqual([LISTED_ID]);
    });

    it('checks only cached ids missing from the listing against MySQL', async () => {
      await prune();

      expect(models.SessionToken.existingTokenIds).toHaveBeenCalledWith([
        DELETED_ID,
        UNLISTED_ID,
      ]);
    });

    it('prunes cached entries whose session token no longer exists', async () => {
      await prune();

      expect(redis.pruneSessionTokens).toHaveBeenCalledWith('wibble', [
        DELETED_ID,
      ]);
    });

    it('does not prune when every unlisted cached token still exists', async () => {
      models.SessionToken.existingTokenIds = jest
        .fn()
        .mockResolvedValue([DELETED_ID, UNLISTED_ID]);

      await prune();

      expect(redis.pruneSessionTokens).not.toHaveBeenCalled();
    });

    it('does nothing when redis.sessionTokens.pruneSessionTokensServerSide is false', async () => {
      db = await connectDB({ pruneSessionTokensServerSide: false });

      await prune();

      expect(models.SessionToken.existingTokenIds).not.toHaveBeenCalled();
      expect(redis.pruneSessionTokens).not.toHaveBeenCalled();
    });

    it('does not query MySQL when every cached entry is listed', async () => {
      await prune({ [LISTED_ID]: {} });

      expect(models.SessionToken.existingTokenIds).not.toHaveBeenCalled();
    });

    it('counts and logs a failed existence check without rejecting', async () => {
      const err = new Error('ECONNREFUSED');
      models.SessionToken.existingTokenIds = jest.fn().mockRejectedValue(err);
      db.metrics = { increment: jest.fn() };

      await expect(prune()).resolves.toBeUndefined();

      expect(db.metrics.increment).toHaveBeenCalledWith(
        'db.sessions.orphanedRedisTokens.error'
      );
      expect(log.error).toHaveBeenCalledWith(
        'DB.pruneOrphanedCachedSessionTokens',
        { uid: 'wibble', err }
      );
      expect(redis.pruneSessionTokens).not.toHaveBeenCalled();
    });

    it('counts and logs a failed Redis prune without rejecting', async () => {
      const err = new Error('Command timed out');
      redis.pruneSessionTokens = jest.fn().mockRejectedValue(err);
      db.metrics = { increment: jest.fn() };

      await expect(prune()).resolves.toBeUndefined();

      expect(db.metrics.increment).toHaveBeenCalledWith(
        'db.sessions.orphanedRedisTokens.error'
      );
      expect(log.error).toHaveBeenCalledWith(
        'DB.pruneOrphanedCachedSessionTokens',
        { uid: 'wibble', err }
      );
    });
  });

  it('should call redis.deleteSessionTokens in db.deleteAccount', async () => {
    await db.deleteAccount({ uid: 'wibble' });
    expect(redis.deleteSessionTokens).toHaveBeenCalledTimes(1);
    expect(redis.deleteSessionTokens).toHaveBeenCalledWith('wibble');
  });

  it('should call redis.deleteSessionTokens in db.resetAccount', async () => {
    await db.resetAccount({ uid: 'wibble' }, {});
    expect(redis.deleteSessionTokens).toHaveBeenCalledTimes(1);
    expect(redis.deleteSessionTokens).toHaveBeenCalledWith('wibble');
  });

  it('should call redis.touchSessionToken in db.touchSessionToken', async () => {
    await db.touchSessionToken({ id: 'wibble', uid: 'blee' });
    expect(redis.touchSessionToken).toHaveBeenCalledTimes(1);
    expect(redis.touchSessionToken).toHaveBeenCalledWith(
      'blee',
      expect.anything()
    );
  });

  it('writes a lastAccessTime-only touch when the write is claimed', async () => {
    await db.touchSessionToken(
      { id: 'wibble', uid: 'blee', lastAccessTime: 42 },
      {},
      true
    );
    expect(redis.claimLastAccessTimeWrite).toHaveBeenCalledWith('wibble', 300);
    expect(redis.touchSessionToken).toHaveBeenCalledWith('blee', {
      lastAccessTime: 42,
      id: 'wibble',
    });
  });

  it('skips a lastAccessTime-only touch when the write is not claimed', async () => {
    redis.claimLastAccessTimeWrite.mockResolvedValue(false);
    await db.touchSessionToken(
      { id: 'wibble', uid: 'blee', lastAccessTime: 42 },
      {},
      true
    );
    expect(redis.touchSessionToken).not.toHaveBeenCalled();
  });

  it('does not throttle a full touch', async () => {
    redis.claimLastAccessTimeWrite.mockResolvedValue(false);
    await db.touchSessionToken({ id: 'wibble', uid: 'blee' }, {});
    expect(redis.claimLastAccessTimeWrite).not.toHaveBeenCalled();
    expect(redis.touchSessionToken).toHaveBeenCalledTimes(1);
  });

  it('should call redis.pruneSessionTokens in db.pruneSessionTokens', async () => {
    const createdAt = Date.now() - tokenPruning.maxAge - 1;
    await db.pruneSessionTokens('foo', [
      { id: 'bar', createdAt },
      { id: 'baz', createdAt },
    ]);
    expect(redis.pruneSessionTokens).toHaveBeenCalledTimes(1);
    expect(redis.pruneSessionTokens).toHaveBeenCalledWith(
      'foo',
      expect.anything()
    );
  });

  it('should not call redis.pruneSessionTokens for unexpired tokens in db.pruneSessionTokens', async () => {
    const createdAt = Date.now() - tokenPruning.maxAge + 1000;
    await db.pruneSessionTokens('foo', [
      { id: 'bar', createdAt },
      { id: 'baz', createdAt },
    ]);
    expect(redis.pruneSessionTokens).toHaveBeenCalledTimes(0);
  });

  it('should call redis.pruneSessionTokens in db.deleteSessionToken', async () => {
    await db.deleteSessionToken({ id: 'wibble', uid: 'blee' });
    expect(redis.pruneSessionTokens).toHaveBeenCalledTimes(1);
    expect(redis.pruneSessionTokens).toHaveBeenCalledWith(
      'blee',
      expect.anything()
    );
  });

  it('should call redis.pruneSessionTokens in db.deleteDevice', async () => {
    await db.deleteDevice('wibble', 'blee');
    expect(redis.pruneSessionTokens).toHaveBeenCalledTimes(1);
    expect(redis.pruneSessionTokens).toHaveBeenCalledWith(
      'wibble',
      expect.anything()
    );
  });

  describe('when redis.pruneSessionTokens rejects:', () => {
    const err = new Error('redis timeout');
    let metrics: any;

    beforeEach(() => {
      redis.pruneSessionTokens = jest.fn(() => Promise.reject(err));
      metrics = { increment: jest.fn() };
      db.metrics = metrics;
    });

    it('db.deleteSessionToken still deletes the token from the db', async () => {
      await db.deleteSessionToken({ id: 'wibble', uid: 'blee' });
      expect(models.SessionToken.delete).toHaveBeenCalledWith('wibble');
      expect(log.error).toHaveBeenCalledWith('DB.deleteSessionTokenFromRedis', {
        uid: 'blee',
        err,
      });
      expect(metrics.increment).toHaveBeenCalledWith(
        'db.sessionToken.redisPruneFailed'
      );
    });

    it('db.createSessionToken still creates the token in the db', async () => {
      await db.createSessionToken({ uid: 'f9416ce3703e4916a4cd6b1e665a3f1a' });
      expect(models.SessionToken.create).toHaveBeenCalledTimes(1);
    });

    it('db.createPasskeyVerifiedSessionToken still creates the token in the db', async () => {
      await db.createPasskeyVerifiedSessionToken({
        uid: 'f9416ce3703e4916a4cd6b1e665a3f1a',
      });
      expect(models.SessionToken.createVerified).toHaveBeenCalledTimes(1);
    });

    it('db.deleteDevice returns the result and records success', async () => {
      const result = await db.deleteDevice('wibble', 'blee');
      expect(result).toEqual({ sessionTokenId: 'fakeSessionTokenId' });
      expect(metrics.increment).toHaveBeenCalledWith('db.device.delete', {
        result: 'success',
      });
      expect(metrics.increment).toHaveBeenCalledWith(
        'db.sessionToken.redisPruneFailed'
      );
    });
  });

  it('should call redis.pruneSessionTokens in db.createSessionToken', async () => {
    await db.createSessionToken({ uid: 'f9416ce3703e4916a4cd6b1e665a3f1a' });
    expect(redis.pruneSessionTokens).toHaveBeenCalledTimes(1);
    expect(redis.pruneSessionTokens).toHaveBeenCalledWith(
      'f9416ce3703e4916a4cd6b1e665a3f1a',
      expect.anything()
    );
  });

  it('should call RawSessionToken.createVerified (not create) and set verificationMethod/verifiedAt in db.createPasskeyVerifiedSessionToken', async () => {
    const metrics = {
      increment: jest.fn(),
    };
    db.metrics = metrics;

    const result = await db.createPasskeyVerifiedSessionToken({
      uid: 'f9416ce3703e4916a4cd6b1e665a3f1a',
    });
    expect(redis.pruneSessionTokens).toHaveBeenCalledTimes(1);
    expect(redis.pruneSessionTokens).toHaveBeenCalledWith(
      'f9416ce3703e4916a4cd6b1e665a3f1a',
      expect.anything()
    );
    // Uses createVerified (the passkey proc), not the plain create
    expect(models.SessionToken.createVerified.mock.calls.length).toBe(1);
    // Proc receives verificationMethod=5 (passkey) and a numeric verifiedAt
    const procArg = models.SessionToken.createVerified.mock.calls[0][0];
    expect(procArg.verificationMethod).toBe(5);
    expect(typeof procArg.verifiedAt).toBe('number');
    // Returned token reflects the same values
    expect(result.verificationMethod).toBe(5);
    expect(typeof result.verifiedAt).toBe('number');
    // Metrics tagged with method: passkey
    expect(metrics.increment).toHaveBeenCalledWith('db.sessionToken.created', {
      method: 'passkey',
    });
  });

  describe('mock db.pruneSessionTokens:', () => {
    beforeEach(() => {
      db.pruneSessionTokens = jest.fn(() => Promise.resolve());
    });

    describe('with expired tokens from SessionToken.findByUid:', () => {
      beforeEach(() => {
        const expiryPoint =
          Date.now() - tokenLifetimes.sessionTokenWithoutDevice;
        models.SessionToken.findByUid = jest.fn().mockResolvedValue([
          { tokenId: 'unexpired', createdAt: expiryPoint + 1000 },
          { tokenId: 'expired1', createdAt: expiryPoint - 1 },
          { tokenId: 'expired2', createdAt: 1 },
        ]);
      });

      it('should call pruneSessionTokens in db.sessions', async () => {
        const result = await db.sessions('foo');
        expect(result).toHaveLength(1);
        expect(result[0].id).toBe('unexpired');

        expect(db.pruneSessionTokens).toHaveBeenCalledTimes(1);
        const args = db.pruneSessionTokens.mock.calls[0];
        expect(args).toHaveLength(2);
        expect(args[0]).toBe('foo');
        expect(Array.isArray(args[1])).toBe(true);
        expect(args[1]).toHaveLength(2);
        expect(args[1][0].id).toBe('expired1');
        expect(args[1][1].id).toBe('expired2');
      });
    });

    describe('with unexpired tokens from SessionToken.findByUid:', () => {
      beforeEach(() => {
        const expiryPoint =
          Date.now() - tokenLifetimes.sessionTokenWithoutDevice;
        models.SessionToken.findByUid = jest.fn().mockResolvedValue([
          { tokenId: 'unexpired1', createdAt: expiryPoint + 1000 },
          { tokenId: 'unexpired2', createdAt: expiryPoint + 100000 },
          { tokenId: 'unexpired3', createdAt: expiryPoint + 10000000 },
        ]);
      });

      it('should not call pruneSessionTokens in db.sessions', async () => {
        const result = await db.sessions('foo');
        expect(result).toHaveLength(3);
        expect(db.pruneSessionTokens).toHaveBeenCalledTimes(0);
      });
    });
  });
});

describe('redis enabled, token-pruning disabled:', () => {
  const tokenLifetimes = {
    sessionTokenWithoutDevice: 2419200000,
  };

  let redis: any, log: any, tokens: any, db: any;

  beforeEach(async () => {
    redis = {
      get: jest.fn(() => Promise.resolve('{}')),
      set: jest.fn(() => Promise.resolve()),
      del: jest.fn(() => Promise.resolve()),
      pruneSessionTokens: jest.fn(() => Promise.resolve()),
    };
    redisMockFactory = (...args: any[]) => {
      expect(args).toHaveLength(2);
      expect(args[0].foo).toBe('bar');
      expect(args[0].baz).toBe('qux');
      expect(args[0].prefix).toBe('wibble');
      expect(args[0].blee).toBeUndefined();
      return redis;
    };
    log = createMock<AuthLogger>();
    tokens = require('../lib/tokens')(log, { tokenLifetimes });
    const DB = createDB(
      {
        tokenLifetimes,
        tokenPruning: {
          enabled: false,
        },
        redis: {
          foo: 'bar',
          sessionTokens: {
            baz: 'qux',
            prefix: 'wibble',
          },
          email: {
            blee: 'blee',
            prefix: 'blee',
          },
        },
        lastAccessTimeUpdates: {
          enabled: true,
          sampleRate: 1,
          earliestSaneTimestamp: 1,
        },
      },
      log,
      tokens,
      {}
    );
    db = await DB.connect({});
  });

  it('should not call redis.pruneSessionTokens in db.pruneSessionTokens', async () => {
    await db.pruneSessionTokens('wibble', [{ id: 'blee', createdAt: 1 }]);
    expect(redis.pruneSessionTokens).toHaveBeenCalledTimes(0);
  });
});

describe('db.deviceFromRefreshTokenId:', () => {
  const tokenLifetimes = {
    sessionTokenWithoutDevice: 2419200000,
  };

  let log: any,
    tokens: any,
    db: any,
    features: any,
    mergeDevicesAndSessionTokens: jest.Mock;

  beforeEach(async () => {
    log = createMock<AuthLogger>();
    tokens = require('../lib/tokens')(log, { tokenLifetimes });

    models.Device.findByUidAndRefreshTokenId = jest.fn();

    features = {
      isLastAccessTimeEnabledForUser: jest.fn().mockReturnValue(false),
    };
    featuresMockFactory = () => features;

    mergeDevicesAndSessionTokens = jest.fn();
    connectedServicesMock = {
      mergeDevicesAndSessionTokens,
      filterExpiredTokens: () => [],
      mergeCachedSessionTokens: () => [],
      mergeDeviceAndSessionToken: () => ({}),
    };

    redisMockFactory = () => undefined;

    const DB = createDB(
      {
        tokenLifetimes,
        tokenPruning: {},
        redis: { ...config.redis, enabled: false },
      },
      log,
      tokens,
      {}
    );
    db = await DB.connect({});
  });

  afterEach(() => {
    connectedServicesMock = actualConnectedServices;
    featuresMockFactory = undefined;
  });

  it('should return normalized device when device is found', async () => {
    const uid = 'test-uid';
    const refreshTokenId = 'test-refresh-token-id';
    const mockDevice = {
      id: 'device-id',
      uid,
      refreshTokenId,
      name: 'Test Device',
      type: 'mobile',
      createdAt: Date.now(),
    };
    const mockNormalizedDevice = {
      id: 'device-id',
      refreshTokenId,
      name: 'Test Device',
      type: 'mobile',
      createdAt: mockDevice.createdAt,
      availableCommands: {},
    };
    const metrics = {
      increment: jest.fn(),
    };
    db.metrics = metrics;

    models.Device.findByUidAndRefreshTokenId.mockResolvedValue(mockDevice);
    features.isLastAccessTimeEnabledForUser.mockReturnValue(false);
    mergeDevicesAndSessionTokens.mockReturnValue([mockNormalizedDevice]);

    const result = await db.deviceFromRefreshTokenId(uid, refreshTokenId);

    expect(models.Device.findByUidAndRefreshTokenId).toHaveBeenCalledTimes(1);
    expect(models.Device.findByUidAndRefreshTokenId).toHaveBeenCalledWith(
      uid,
      refreshTokenId
    );
    expect(features.isLastAccessTimeEnabledForUser).toHaveBeenCalledTimes(1);
    expect(features.isLastAccessTimeEnabledForUser).toHaveBeenCalledWith(uid);
    expect(mergeDevicesAndSessionTokens).toHaveBeenCalledTimes(1);
    expect(mergeDevicesAndSessionTokens).toHaveBeenCalledWith(
      [mockDevice],
      {},
      false
    );
    expect(result).toEqual(mockNormalizedDevice);
    // metrics
    expect(metrics.increment).toHaveBeenCalledTimes(1);
    expect(metrics.increment).toHaveBeenCalledWith(
      'db.deviceFromRefreshTokenId.retrieve',
      { result: 'success' }
    );
  });

  it('should return normalized device with lastAccessTime when feature is enabled', async () => {
    const uid = 'test-uid';
    const refreshTokenId = 'test-refresh-token-id';
    const mockDevice = {
      id: 'device-id',
      uid,
      refreshTokenId,
      name: 'Test Device',
      type: 'mobile',
      createdAt: Date.now(),
    };
    const mockNormalizedDevice = {
      id: 'device-id',
      refreshTokenId,
      name: 'Test Device',
      type: 'mobile',
      createdAt: mockDevice.createdAt,
      lastAccessTime: Date.now(),
      availableCommands: {},
    };

    models.Device.findByUidAndRefreshTokenId.mockResolvedValue(mockDevice);
    features.isLastAccessTimeEnabledForUser.mockReturnValue(true);
    mergeDevicesAndSessionTokens.mockReturnValue([mockNormalizedDevice]);

    const result = await db.deviceFromRefreshTokenId(uid, refreshTokenId);

    expect(mergeDevicesAndSessionTokens).toHaveBeenCalledTimes(1);
    expect(mergeDevicesAndSessionTokens).toHaveBeenCalledWith(
      [mockDevice],
      {},
      true
    );
    expect(result).toEqual(mockNormalizedDevice);
  });

  it('should return null and increment metrics when device is not found', async () => {
    const uid = 'test-uid';
    const refreshTokenId = 'test-refresh-token-id';
    const metrics = {
      increment: jest.fn(),
    };
    db.metrics = metrics;

    models.Device.findByUidAndRefreshTokenId.mockResolvedValue(null);

    const result = await db.deviceFromRefreshTokenId(uid, refreshTokenId);
    expect(result).toBeNull();
    expect(metrics.increment).toHaveBeenCalledTimes(1);
    expect(metrics.increment).toHaveBeenCalledWith(
      'db.deviceFromRefreshTokenId.retrieve',
      { result: 'notFound' }
    );
  });

  it('should not increment metrics when metrics is not available', async () => {
    const uid = 'test-uid';
    const refreshTokenId = 'test-refresh-token-id';

    db.metrics = undefined;
    models.Device.findByUidAndRefreshTokenId.mockResolvedValue(null);

    const result = await db.deviceFromRefreshTokenId(uid, refreshTokenId);
    // basically, just make sure it doesn't blow up without metrics
    expect(result).toBeNull();
  });
});

describe('db.deviceCount:', () => {
  let db: any, metrics: any;

  beforeEach(async () => {
    const log = createMock<AuthLogger>();
    const tokens = require('../lib/tokens')(log, {
      tokenLifetimes: { sessionTokenWithoutDevice: 2419200000 },
    });
    redisMockFactory = () => undefined;
    const DB = createDB(
      {
        tokenLifetimes: { sessionTokenWithoutDevice: 2419200000 },
        tokenPruning: {},
        redis: { ...config.redis, enabled: false },
      },
      log,
      tokens,
      {}
    );
    db = await DB.connect({});
    metrics = { increment: jest.fn() };
    db.metrics = metrics;
  });

  it('returns the model count and increments the success metric', async () => {
    models.Device.countByUid.mockResolvedValue(3);

    const result = await db.deviceCount('test-uid');

    expect(result).toBe(3);
    expect(models.Device.countByUid).toHaveBeenCalledWith('test-uid');
    expect(metrics.increment).toHaveBeenCalledTimes(1);
    expect(metrics.increment).toHaveBeenCalledWith('db.deviceCount.retrieve', {
      result: 'success',
    });
  });

  it('rethrows and increments the error metric when the query fails', async () => {
    const err = new Error('boom');
    models.Device.countByUid.mockRejectedValue(err);

    await expect(db.deviceCount('test-uid')).rejects.toBe(err);
    expect(metrics.increment).toHaveBeenCalledWith('db.deviceCount.retrieve', {
      result: 'error',
    });
  });
});
