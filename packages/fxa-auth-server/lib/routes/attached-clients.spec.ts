/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto from 'crypto';
import { createMock } from '@golevelup/ts-jest';
import { AuthLogger } from '../types';

import Joi from 'joi';

const mocks = require('../../test/mocks');
const validators = require('./validators');
const { getRoute } = require('../../test/routes_helpers');
const { AppError: error } = require('@fxa/accounts/errors');
const { computeSessionTokenHandle } = require('./utils/session-token-handle');

const EARLIEST_SANE_TIMESTAMP = 31536000000;
const SESSION_TOKEN_HANDLE_KEY = 'test session token handle key';

const mockAuthorizedClients: any = {
  destroy: jest.fn(() => Promise.resolve()),
  list: jest.fn(() => Promise.resolve()),
  listUnique: jest.fn(() => Promise.resolve()),
};

jest.mock('../oauth/authorized_clients', () => mockAuthorizedClients);
jest.mock('./utils/security-event', () => ({
  recordSecurityEvent: jest.fn(),
}));
const { recordSecurityEvent } = require('./utils/security-event');

function makeRoutes(options: any = {}) {
  const config = options.config || {};
  config.smtp = config.smtp || {};
  config.i18n = {
    supportedLanguages: ['en', 'fr'],
    defaultLanguage: 'en',
  };
  config.push = {
    allowedServerRegex:
      /^https:\/\/updates\.push\.services\.mozilla\.com(\/.*)?$/,
  };
  config.lastAccessTimeUpdates = {
    earliestSaneTimestamp: EARLIEST_SANE_TIMESTAMP,
  };
  config.publicUrl = 'https://public.url';
  config.sessionTokenHandle = config.sessionTokenHandle || {
    key: SESSION_TOKEN_HANDLE_KEY,
  };

  const log = options.log || createMock<AuthLogger>();
  const db = options.db || mocks.mockDB();
  const push = options.push || require('../push')(log, db, {});
  const devices = options.devices || require('../devices')(log, db, push);
  const clientUtils =
    options.clientUtils || require('./utils/clients')(log, config);
  return require('./attached-clients')(log, db, devices, clientUtils, config);
}

function newId(size = 32) {
  return crypto.randomBytes(size).toString('hex');
}

function locFields(obj: any) {
  return Object.assign(
    {
      city: undefined,
      country: undefined,
      state: undefined,
      stateCode: undefined,
    },
    obj
  );
}

describe('/account/attached_clients', () => {
  let config: any, uid: string, log: any, db: any, request: any, route: any;

  beforeEach(() => {
    config = {};
    uid = crypto.randomBytes(16).toString('hex');
    log = createMock<AuthLogger>();
    db = mocks.mockDB();
    request = mocks.mockRequest({
      credentials: {
        id: crypto.randomBytes(16).toString('hex'),
        uid: uid,
        setUserAgentInfo: jest.fn(() => {}),
      },
      headers: {
        'user-agent': 'fake agent',
      },
    });
    const accountRoutes = makeRoutes({
      config,
      log,
      db,
    });
    route = getRoute(accountRoutes, '/account/attached_clients').handler;
  });

  it('requires verifiedSessionToken auth strategy', () => {
    const routeConfig = getRoute(
      makeRoutes({ config, log, db }),
      '/account/attached_clients'
    );
    expect(routeConfig.options.auth.strategies).toEqual([
      'verifiedSessionTokenBearer',
      'verifiedSessionToken',
    ]);
  });

  it('creates a merged list of all the things attached to the account', async () => {
    const now = Date.now();
    const DEVICES = [
      {
        id: newId(),
        sessionTokenId: newId(),
        type: 'desktop',
        name: 'device 1',
        createdAt: now - 5,
        availableCommands: {
          'https://identity.mozilla.com/cmd/open-uri': 'encrypted-keys',
        },
      },
      {
        id: newId(),
        refreshTokenId: newId(),
        type: 'desktop',
        name: 'oauthy device-o',
        createdAt: now - 2000,
      },
      {
        id: newId(),
        sessionTokenId: newId(),
        refreshTokenId: newId(),
        createdAt: now - 4000,
      },
    ];
    const OAUTH_CLIENTS = [
      {
        client_id: newId(16),
        client_name: 'Legacy OAuth Service',
        created_time: now - 1600,
        last_access_time: now - 200,
        scope: ['a', 'b'],
      },
      {
        client_id: newId(16),
        client_name: 'OAuth Service',
        refresh_token_id: newId(),
        created_time: now - 1600,
        last_access_time: now - 200,
        scope: ['profile'],
      },
      {
        client_id: newId(16),
        client_name: 'OAuth Device',
        refresh_token_id: DEVICES[1].refreshTokenId,
        created_time: now - 2600,
        last_access_time: now - 200,
        scope: ['foo'],
      },
      {
        client_id: newId(16),
        client_name: 'OAuth Mega-Device',
        refresh_token_id: DEVICES[2].refreshTokenId,
        created_time: now - 1600,
        last_access_time: now - 200,
        scope: ['bar'],
      },
    ];
    const SESSIONS = [
      {
        id: newId(),
        createdAt: now - 1234,
        lastAccessTime: now,
        location: { country: 'USA' },
        uaOS: 'Windows',
        uaBrowser: 'Firefox',
        uaBrowserVersion: '67',
      },
      {
        id: DEVICES[0].sessionTokenId,
        createdAt: now,
        lastAccessTime: now,
        location: { country: 'Australia' },
      },
      {
        id: DEVICES[2].sessionTokenId,
        createdAt: now,
        lastAccessTime: now,
        location: { country: 'Germany' },
      },
    ];

    request.app.devices = (async () => {
      return DEVICES;
    })();
    mockAuthorizedClients.list = jest.fn(async () => {
      return OAUTH_CLIENTS;
    });
    db.sessions = jest.fn(async () => {
      return SESSIONS;
    });

    request.auth.credentials.id = SESSIONS[0].id;
    const result = await route(request);

    expect(result).toHaveLength(6);

    expect(db.touchSessionToken).toHaveBeenCalledTimes(1);
    expect(db.touchSessionToken).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        lastAccessTime: expect.any(Number),
      }),
      expect.anything(),
      expect.anything()
    );
    const touchArgs = db.touchSessionToken.mock.calls[0];
    const laterDate = Date.now() - 60 * 1000;
    expect(laterDate < touchArgs[0].lastAccessTime).toBe(true);

    expect(result[0]).toEqual({
      clientId: null,
      deviceId: DEVICES[0].id,
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        SESSIONS[1].id
      ),
      refreshTokenId: null,
      isCurrentSession: false,
      isSyncCapable: true,
      deviceType: 'desktop',
      name: 'device 1',
      createdTime: now - 5,
      createdTimeFormatted: 'a few seconds ago',
      lastAccessTime: now,
      lastAccessTimeFormatted: 'a few seconds ago',
      scope: null,
      location: locFields({ country: 'Australia' }),
      userAgent: '',
      os: null,
    });
    expect(result[1]).toEqual({
      clientId: OAUTH_CLIENTS[2].client_id,
      deviceId: DEVICES[1].id,
      sessionTokenHandle: null,
      refreshTokenId: OAUTH_CLIENTS[2].refresh_token_id,
      isCurrentSession: false,
      isSyncCapable: false,
      deviceType: 'desktop',
      name: 'oauthy device-o',
      createdTime: now - 2600,
      createdTimeFormatted: 'a few seconds ago',
      lastAccessTime: now - 200,
      lastAccessTimeFormatted: 'a few seconds ago',
      scope: ['foo'],
      location: {},
      userAgent: '',
      os: null,
    });
    expect(result[2]).toEqual({
      clientId: OAUTH_CLIENTS[3].client_id,
      deviceId: DEVICES[2].id,
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        SESSIONS[2].id
      ),
      refreshTokenId: OAUTH_CLIENTS[3].refresh_token_id,
      isCurrentSession: false,
      isSyncCapable: false,
      deviceType: 'mobile',
      name: 'OAuth Mega-Device',
      createdTime: now - 4000,
      createdTimeFormatted: 'a few seconds ago',
      lastAccessTime: now,
      lastAccessTimeFormatted: 'a few seconds ago',
      scope: null,
      location: locFields({ country: 'Germany' }),
      userAgent: '',
      os: null,
    });
    expect(result[3]).toEqual({
      clientId: OAUTH_CLIENTS[0].client_id,
      deviceId: null,
      sessionTokenHandle: null,
      refreshTokenId: null,
      isCurrentSession: false,
      isSyncCapable: false,
      deviceType: null,
      name: 'Legacy OAuth Service',
      createdTime: now - 1600,
      createdTimeFormatted: 'a few seconds ago',
      lastAccessTime: now - 200,
      lastAccessTimeFormatted: 'a few seconds ago',
      scope: ['a', 'b'],
      location: {},
      userAgent: '',
      os: null,
    });
    expect(result[4]).toEqual({
      clientId: OAUTH_CLIENTS[1].client_id,
      deviceId: null,
      sessionTokenHandle: null,
      refreshTokenId: OAUTH_CLIENTS[1].refresh_token_id,
      isCurrentSession: false,
      isSyncCapable: false,
      deviceType: null,
      name: 'OAuth Service',
      createdTime: now - 1600,
      createdTimeFormatted: 'a few seconds ago',
      lastAccessTime: now - 200,
      lastAccessTimeFormatted: 'a few seconds ago',
      scope: ['profile'],
      location: {},
      userAgent: '',
      os: null,
    });
    expect(result[5]).toEqual({
      clientId: null,
      deviceId: null,
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        SESSIONS[0].id
      ),
      refreshTokenId: null,
      isCurrentSession: true,
      isSyncCapable: false,
      deviceType: null,
      name: 'Firefox 67, Windows',
      createdTime: now - 1234,
      createdTimeFormatted: 'a few seconds ago',
      lastAccessTime: now,
      lastAccessTimeFormatted: 'a few seconds ago',
      location: locFields({ country: 'USA' }),
      scope: null,
      userAgent: 'Firefox 67',
      os: 'Windows',
    });
  });

  it('correctly handles device records with a dangling refresh token', async () => {
    const now = Date.now();
    const DEVICES = [
      {
        id: newId(),
        sessionTokenId: newId(),
        refreshTokenId: newId(),
        createdAt: now - 4000,
      },
    ];
    const SESSIONS = [
      {
        id: DEVICES[0].sessionTokenId,
        createdAt: now,
        lastAccessTime: now,
        location: { country: 'Germany' },
      },
    ];
    const OAUTH_CLIENTS: any[] = [];

    request.app.devices = (async () => {
      return DEVICES;
    })();
    mockAuthorizedClients.list = jest.fn(async () => {
      return OAUTH_CLIENTS;
    });
    db.sessions = jest.fn(async () => {
      return SESSIONS;
    });

    request.auth.credentials.id = SESSIONS[0].id;
    const result = await route(request);

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual({
      clientId: null,
      deviceId: DEVICES[0].id,
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        SESSIONS[0].id
      ),
      refreshTokenId: null,
      isCurrentSession: true,
      isSyncCapable: false,
      deviceType: 'desktop',
      name: '',
      createdTime: DEVICES[0].createdAt,
      createdTimeFormatted: 'a few seconds ago',
      lastAccessTime: now,
      lastAccessTimeFormatted: 'a few seconds ago',
      scope: null,
      location: locFields({ country: 'Germany' }),
      userAgent: '',
      os: null,
    });
  });

  it('filters out idle devices', async () => {
    const now = Date.now();
    const FIVE_DAYS_AGO = now - 1000 * 60 * 60 * 24 * 5;
    const ONE_DAY_AGO = now - 1000 * 60 * 60 * 24;

    request.query.filterIdleDevicesTimestamp = ONE_DAY_AGO;
    const DEVICES = [
      {
        id: newId(),
        sessionTokenId: newId(),
        lastAccessTime: now,
        createdAt: now,
      },
      {
        id: newId(),
        sessionTokenId: newId(),
        lastAccessTime: FIVE_DAYS_AGO,
        createdAt: FIVE_DAYS_AGO,
      },
    ];
    const SESSIONS = [
      {
        id: DEVICES[0].sessionTokenId,
        createdAt: now,
        lastAccessTime: now,
        location: { country: 'Germany' },
      },
    ];
    const OAUTH_CLIENTS: any[] = [];

    request.app.devices = (async () => {
      return DEVICES;
    })();
    mockAuthorizedClients.list = jest.fn(async () => {
      return OAUTH_CLIENTS;
    });
    db.sessions = jest.fn(async () => {
      return SESSIONS;
    });

    request.auth.credentials.id = SESSIONS[0].id;
    const result = await route(request);

    expect(result).toHaveLength(1);
  });

  it('accepts the same query and responses as the Joi schemas it replaces', () => {
    const hex = Joi.string().regex(validators.HEX_STRING);
    const timestamp = Joi.number().min(0);
    const nullableString = Joi.string().optional().allow(null);
    const joiQuery = Joi.object({
      filterIdleDevicesTimestamp: Joi.number().optional(),
    });
    const joiResponse = Joi.array().items(
      Joi.object({
        clientId: hex.allow(null).required(),
        deviceId: hex.length(32).allow(null).required(),
        sessionTokenHandle: hex.allow(null).required(),
        refreshTokenId: hex.allow(null).required(),
        isCurrentSession: Joi.boolean().required(),
        isSyncCapable: Joi.boolean().required(),
        deviceType: Joi.string().max(16).allow(null).required(),
        name: Joi.string().max(255).allow('').allow(null).required(),
        createdTime: timestamp.required().allow(null),
        createdTimeFormatted: Joi.string().optional().allow(''),
        lastAccessTime: timestamp.required().allow(null),
        lastAccessTimeFormatted: Joi.string().optional().allow(''),
        approximateLastAccessTime: timestamp.optional(),
        approximateLastAccessTimeFormatted: Joi.string().optional().allow(''),
        scope: Joi.array().items(validators.storedScope).required().allow(null),
        location: Joi.object({
          city: nullableString,
          country: nullableString,
          state: nullableString,
          stateCode: nullableString,
        }),
        userAgent: Joi.string().max(255).required().allow(''),
        os: Joi.string().max(255).allow('').allow(null),
      })
    );
    const { validate, response } = getRoute(
      makeRoutes({ config, log, db }),
      '/account/attached_clients'
    ).options;
    const answer = (
      joi: Joi.Schema,
      zod: any,
      input: unknown,
      strip: boolean
    ) => {
      const { error, value } = joi.validate(input, { stripUnknown: strip });
      let out: unknown;
      try {
        out = zod.validate(input);
      } catch {
        out = 'invalid';
      }
      expect([input, out]).toEqual([input, error ? 'invalid' : value]);
    };

    for (const query of [
      {},
      { filterIdleDevicesTimestamp: '1700000000000' },
      { filterIdleDevicesTimestamp: ' 1e3 ' },
      { filterIdleDevicesTimestamp: 5 },
      { filterIdleDevicesTimestamp: '' },
      { filterIdleDevicesTimestamp: 'abc' },
      { filterIdleDevicesTimestamp: '1', extra: 'x' },
    ]) {
      answer(joiQuery, validate.query, query, true);
    }

    const client = {
      clientId: null,
      deviceId: 'a'.repeat(32),
      sessionTokenHandle: 'b'.repeat(64),
      refreshTokenId: null,
      isCurrentSession: true,
      isSyncCapable: false,
      deviceType: 'mobile',
      name: 'test device \ud83c\udf53',
      createdTime: 1700000000000,
      createdTimeFormatted: 'a few seconds ago',
      lastAccessTime: 1700000000000,
      lastAccessTimeFormatted: 'a few seconds ago',
      approximateLastAccessTime: 1700000000000,
      approximateLastAccessTimeFormatted: '',
      scope: null,
      location: { country: 'United States', stateCode: null },
      userAgent: 'Firefox 120, Ubuntu',
      os: 'Ubuntu',
    };
    for (const body of [
      [client],
      [{ ...client, location: undefined, os: undefined }],
      [{ ...client, name: '', userAgent: '', os: null, location: {} }],
      [{ ...client, scope: ['profile', ''], clientId: '1234567890abcdef' }],
      [{ ...client, createdTime: null, lastAccessTime: null }],
      [{ ...client, deviceType: '' }],
      [{ ...client, deviceType: 'x'.repeat(17) }],
      [{ ...client, deviceId: 'a'.repeat(30) }],
      [{ ...client, clientId: '' }],
      [{ ...client, createdTime: -1 }],
      [{ ...client, scope: ['bad"scope'] }],
      [{ ...client, location: { city: '' } }],
      [{ ...client, location: null }],
      [{ ...client, location: { zip: '1' } }],
      [{ ...client, approximateLastAccessTime: null }],
      [{ ...client, os: 'x'.repeat(256) }],
      [{ ...client, sessionTokenId: 'c'.repeat(64) }],
      [{ ...client, isSyncCapable: undefined }],
      [],
    ]) {
      answer(joiResponse, response.schema, body, false);
    }
  });
});

describe('/account/attached_client/destroy', () => {
  let config: any,
    uid: string,
    log: any,
    db: any,
    devices: any,
    request: any,
    route: any,
    accountRoutes: any;

  beforeEach(() => {
    config = {};
    uid = crypto.randomBytes(16).toString('hex');
    log = createMock<AuthLogger>();
    db = mocks.mockDB();
    devices = mocks.mockDevices({});
    request = mocks.mockRequest({
      credentials: {
        id: crypto.randomBytes(16).toString('hex'),
        uid: uid,
      },
      payload: {},
    });
    accountRoutes = makeRoutes({
      config,
      log,
      db,
      devices,
    });
    route = getRoute(accountRoutes, '/account/attached_client/destroy').handler;
  });

  it('requires verifiedSessionToken auth strategy', () => {
    const routeConfig = getRoute(
      accountRoutes,
      '/account/attached_client/destroy'
    );
    expect(routeConfig.options.auth.strategies).toEqual([
      'verifiedSessionTokenBearer',
      'verifiedSessionToken',
    ]);
  });

  it('can destroy by deviceId', async () => {
    const deviceId = newId();
    request.payload = {
      deviceId,
    };

    const res = await route(request);
    expect(res).toEqual({});

    expect(devices.destroy).toHaveBeenCalledTimes(1);
    expect(devices.destroy).toHaveBeenCalledWith(request, deviceId);
    expect(db.deleteSessionToken).toHaveBeenCalledTimes(0);
  });

  it('records the disconnect reason without the device', async () => {
    request.payload = { deviceId: newId(), reason: 'old' };

    await route(request);

    expect(recordSecurityEvent).toHaveBeenCalledWith(
      'account.sync_disconnected',
      { db, request, additionalInfo: { reason: 'old' } }
    );
  });

  it.each(['suspicious', 'lost'])(
    'records the device when the reason is %s',
    async (reason) => {
      const deviceId = newId();
      request.app.devices = Promise.resolve([
        { id: deviceId, name: 'My Phone', type: 'mobile' },
      ]);
      request.payload = { deviceId, reason };

      await route(request);

      expect(recordSecurityEvent).toHaveBeenCalledWith(
        'account.sync_disconnected',
        {
          db,
          request,
          additionalInfo: {
            reason,
            device: { id: deviceId, name: 'My Phone', type: 'mobile' },
          },
        }
      );
    }
  );

  it('records no event without a reason', async () => {
    request.payload = { deviceId: newId() };

    await route(request);

    expect(recordSecurityEvent).not.toHaveBeenCalled();
  });

  it('rejects an unknown reason', () => {
    const { payload } = getRoute(
      accountRoutes,
      '/account/attached_client/destroy'
    ).options.validate;
    const deviceId = crypto.randomBytes(16).toString('hex');

    expect(() => payload.validate({ deviceId, reason: 'other' })).toThrow(
      '"reason" is invalid'
    );
    expect(payload.validate({ deviceId, reason: 'lost' })).toEqual({
      deviceId,
      reason: 'lost',
    });
  });

  it('checks that sessionTokenHandle matches device record, if given', async () => {
    const deviceId = newId();
    request.payload = {
      deviceId,
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        newId()
      ),
    };
    devices.destroy = jest.fn(async () => {
      return {
        sessionTokenId: newId(),
        refreshTokenId: null,
      };
    });

    await expect(route(request)).rejects.toMatchObject({
      errno: error.ERRNO.INVALID_PARAMETER,
    });

    expect(devices.destroy).toHaveBeenCalledTimes(1);
    expect(devices.destroy).toHaveBeenCalledWith(request, deviceId);
    expect(db.deleteSessionToken).not.toHaveBeenCalled();
  });

  it('checks that refreshTokenId matches device record, if given', async () => {
    const deviceId = newId();
    const sessionTokenId = newId();
    request.payload = {
      deviceId,
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        sessionTokenId
      ),
      refreshTokenId: newId(),
    };
    // sessionTokenHandle matches the device's session, so the refreshTokenId
    // mismatch is what must be rejected.
    devices.destroy = jest.fn(async () => {
      return {
        sessionTokenId,
        refreshTokenId: newId(),
      };
    });

    await expect(route(request)).rejects.toMatchObject({
      errno: error.ERRNO.INVALID_PARAMETER,
    });

    expect(devices.destroy).toHaveBeenCalledTimes(1);
    expect(devices.destroy).toHaveBeenCalledWith(request, deviceId);
    expect(db.deleteSessionToken).not.toHaveBeenCalled();
  });

  it('can destroy by refreshTokenId', async () => {
    const clientId = newId(16);
    const refreshTokenId = newId();
    request.payload = {
      clientId,
      refreshTokenId,
    };

    const res = await route(request);
    expect(res).toEqual({});

    expect(devices.destroy).not.toHaveBeenCalled();
    expect(db.deleteSessionToken).not.toHaveBeenCalled();
  });

  it('wont accept refreshTokenId and sessionTokenHandle without deviceId', async () => {
    const clientId = newId(16);
    const refreshTokenId = newId();
    request.payload = {
      clientId,
      refreshTokenId,
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        newId()
      ),
    };

    await expect(route(request)).rejects.toMatchObject({
      errno: error.ERRNO.INVALID_PARAMETER,
    });

    expect(devices.destroy).not.toHaveBeenCalled();
    expect(db.deleteSessionToken).not.toHaveBeenCalled();
  });

  it('can destroy by just clientId', async () => {
    const clientId = newId(16);
    request.payload = {
      clientId,
    };

    const res = await route(request);
    expect(res).toEqual({});

    expect(devices.destroy).not.toHaveBeenCalled();
    expect(db.deleteSessionToken).not.toHaveBeenCalled();
  });

  it('wont accept clientId and sessionTokenHandle without deviceId', async () => {
    const clientId = newId(16);
    request.payload = {
      clientId,
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        newId()
      ),
    };

    await expect(route(request)).rejects.toMatchObject({
      errno: error.ERRNO.INVALID_PARAMETER,
    });

    expect(devices.destroy).not.toHaveBeenCalled();
    expect(db.deleteSessionToken).not.toHaveBeenCalled();
  });

  it('can destroy by sessionTokenHandle when given the current session', async () => {
    const sessionTokenId = newId(16);
    request.auth.credentials.id = sessionTokenId;
    request.payload = {
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        sessionTokenId
      ),
    };
    db.sessions = jest.fn(async () => {
      return [{ id: sessionTokenId, uid }];
    });

    const res = await route(request);
    expect(res).toEqual({});

    expect(devices.destroy).not.toHaveBeenCalled();
    expect(db.sessionToken).not.toHaveBeenCalled();
    expect(db.deleteSessionToken).toHaveBeenCalledTimes(1);
    expect(db.deleteSessionToken).toHaveBeenCalledWith(
      request.auth.credentials
    );
  });

  it('can destroy by sessionTokenHandle when given a different session', async () => {
    const sessionTokenId = newId(16);
    request.payload = {
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        sessionTokenId
      ),
    };
    db.sessions = jest.fn(async () => {
      return [{ id: sessionTokenId, uid }];
    });
    db.sessionToken = jest.fn(async () => {
      return { id: sessionTokenId, uid };
    });

    const res = await route(request);
    expect(res).toEqual({});

    expect(devices.destroy).not.toHaveBeenCalled();
    expect(db.sessionToken).toHaveBeenCalledTimes(1);
    expect(db.sessionToken).toHaveBeenCalledWith(sessionTokenId);
    expect(db.deleteSessionToken).toHaveBeenCalledTimes(1);
    expect(db.deleteSessionToken).toHaveBeenCalledWith({
      id: sessionTokenId,
      uid,
    });
  });

  it('rejects an unknown or stale sessionTokenHandle', async () => {
    request.payload = {
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        newId(16)
      ),
    };
    // The caller's own sessions do not include the handle's session.
    db.sessions = jest.fn(async () => {
      return [{ id: newId(16), uid }];
    });

    await expect(route(request)).rejects.toMatchObject({
      errno: error.ERRNO.INVALID_PARAMETER,
    });

    expect(devices.destroy).not.toHaveBeenCalled();
    expect(db.sessionToken).not.toHaveBeenCalled();
    expect(db.deleteSessionToken).not.toHaveBeenCalled();
  });

  it('rejects when the resolved session no longer exists', async () => {
    const sessionTokenId = newId(16);
    request.payload = {
      sessionTokenHandle: computeSessionTokenHandle(
        SESSION_TOKEN_HANDLE_KEY,
        uid,
        sessionTokenId
      ),
    };
    db.sessions = jest.fn(async () => {
      return [{ id: sessionTokenId, uid }];
    });
    // Session was deleted between listing and fetch (race).
    db.sessionToken = jest.fn(async () => null);

    await expect(route(request)).rejects.toMatchObject({
      errno: error.ERRNO.INVALID_PARAMETER,
    });

    expect(db.sessionToken).toHaveBeenCalledTimes(1);
    expect(db.sessionToken).toHaveBeenCalledWith(sessionTokenId);
    expect(db.deleteSessionToken).not.toHaveBeenCalled();
  });

  describe('Zod schemas match the Joi schemas they replace', () => {
    // Each side gives [input, the stripped value or 'invalid'].
    const answers = (
      joi: Joi.Schema,
      zod: any,
      inputs: unknown[],
      strip: boolean
    ) =>
      inputs.map((input) => {
        const { error, value } = joi.validate(input, { stripUnknown: strip });
        let out: unknown;
        try {
          out = zod.validate(input);
        } catch {
          out = 'invalid';
        }
        return { zod: [input, out], joi: [input, error ? 'invalid' : value] };
      });

    it('accepts and rejects the same payloads and responses', () => {
      const hex = Joi.string().regex(validators.HEX_STRING);
      const joiPayload = Joi.object({
        clientId: hex.length(16).allow(null).optional(),
        sessionTokenHandle: hex.allow(null).optional(),
        refreshTokenId: hex.length(64).allow(null).optional(),
        deviceId: hex.length(32).allow(null).optional(),
        reason: Joi.string()
          .valid('suspicious', 'lost', 'old', 'duplicate', 'no', 'no-reason')
          .optional(),
      })
        .or('clientId', 'sessionTokenHandle', 'refreshTokenId', 'deviceId')
        .with('refreshTokenId', ['clientId']);
      const { validate, response } = getRoute(
        accountRoutes,
        '/account/attached_client/destroy'
      ).options;
      const clientId = 'a'.repeat(16);
      const refreshTokenId = 'c'.repeat(64);
      const inputs = [
        { clientId },
        { clientId, refreshTokenId, reason: 'lost' },
        { deviceId: 'b'.repeat(32), sessionTokenHandle: 'abcd' },
        { sessionTokenHandle: 'abcd', extra: 1 },
        { clientId: null },
        { refreshTokenId: null },
        { refreshTokenId: null, clientId: null },
        { refreshTokenId },
        { reason: 'lost' },
        {},
        { clientId: 'abcd' },
        { clientId: '' },
        { sessionTokenHandle: 'abc' },
        { sessionTokenHandle: 'xyz1' },
        { deviceId: 'b'.repeat(30) },
        { clientId, reason: 'bored' },
        { clientId, reason: null },
      ];
      for (const pair of answers(joiPayload, validate.payload, inputs, true)) {
        expect(pair.zod).toEqual(pair.joi);
      }
      for (const pair of answers(
        Joi.object({}),
        response.schema,
        [{}, { x: 1 }],
        false
      )) {
        expect(pair.zod).toEqual(pair.joi);
      }
    });
  });
});

describe('/account/attached_oauth_clients', () => {
  let config: any, uid: string, log: any, db: any, request: any, route: any;

  beforeEach(() => {
    config = {};
    uid = crypto.randomBytes(16).toString('hex');
    log = createMock<AuthLogger>();
    db = mocks.mockDB();
    request = mocks.mockRequest({
      credentials: {
        id: crypto.randomBytes(16).toString('hex'),
        uid: uid,
        setUserAgentInfo: jest.fn(() => {}),
      },
      headers: {
        'user-agent': 'fake agent',
      },
    });
    const accountRoutes = makeRoutes({
      config,
      log,
      db,
    });
    route = getRoute(accountRoutes, '/account/attached_oauth_clients').handler;
  });

  it('returns a unique list of OAuth clients with clientId and lastAccessTime', async () => {
    const now = Date.now();

    const OAUTH_CLIENTS = [
      {
        client_id: newId(16),
        client_name: 'Firefox Desktop',
        refresh_token_id: newId(),
        created_time: now - 5000,
        last_access_time: now - 100,
        scope: ['profile', 'sync'],
      },
      {
        client_id: newId(16),
        client_name: 'Firefox Mobile',
        refresh_token_id: newId(),
        created_time: now - 3000,
        last_access_time: now - 50,
        scope: ['profile'],
      },
      {
        client_id: newId(16),
        client_name: 'Third Party App',
        created_time: now - 10000,
        last_access_time: now - 500,
        scope: ['profile:email'],
      },
    ];

    mockAuthorizedClients.listUnique = jest.fn(async () => {
      return OAUTH_CLIENTS;
    });

    const result = await route(request);

    expect(mockAuthorizedClients.listUnique).toHaveBeenCalledTimes(1);
    expect(mockAuthorizedClients.listUnique).toHaveBeenNthCalledWith(1, uid);

    expect(db.touchSessionToken).toHaveBeenCalledTimes(1);
    expect(db.touchSessionToken).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        lastAccessTime: expect.any(Number),
      }),
      expect.anything(),
      expect.anything()
    );
    const touchArgs = db.touchSessionToken.mock.calls[0];
    const laterDate = Date.now() - 60 * 1000;
    expect(laterDate < touchArgs[0].lastAccessTime).toBe(true);

    expect(result).toHaveLength(3);

    result.forEach((client: any, idx: number) => {
      expect(client.clientId).toBe(OAUTH_CLIENTS[idx].client_id);
      expect(client.lastAccessTime).toBe(OAUTH_CLIENTS[idx].last_access_time);

      const keys = Object.keys(client);
      expect(keys).toHaveLength(2);
      expect(keys).toContain('clientId');
      expect(keys).toContain('lastAccessTime');
    });

    const clientIds = result.map((c: any) => c.clientId);
    const uniqueClientIds = new Set(clientIds);
    expect(clientIds.length).toBe(uniqueClientIds.size);
  });

  it('returns an empty array when user has no OAuth clients', async () => {
    mockAuthorizedClients.listUnique = jest.fn(async () => {
      return [];
    });

    const result = await route(request);

    expect(mockAuthorizedClients.listUnique).toHaveBeenCalledTimes(1);
    expect(result).toHaveLength(0);
    expect(result).toEqual([]);
  });
});
