/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto from 'node:crypto';
import { createMock, DeepMocked } from '@golevelup/ts-jest';
import type { StatsD } from 'hot-shots';
import type { ObjectSchema } from 'joi';
import type { PartialFuncReturn } from '@golevelup/ts-jest';
import { AppError, ERRNO } from '@fxa/accounts/errors';
import type { ConfigType } from '../../config';
import type { GleanMetricsType } from '../metrics/glean';
import { sign as signOAuthJwt } from '../oauth/jwt';
import type { AuthLogger, AuthRequest } from '../types';
import type { Customs, DB } from './passkeys';
import {
  ADMIN_ASSERTION_AUDIENCE,
  ADMIN_ASSERTION_TYP,
  DELETE_ASSERTION_SCOPE,
  syncDataRoutes,
} from './sync-data';
import { recordSecurityEvent } from './utils/security-event';

jest.mock('./utils/security-event', () => ({
  recordSecurityEvent: jest.fn(),
}));
// Loading the real module reads signing keys from config.
jest.mock('../oauth/jwt', () => ({
  sign: jest.fn().mockResolvedValue('signed-assertion'),
}));
jest.mock('../sentry', () => ({
  reportSentryError: jest.fn(),
}));

const UID = 'f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6';
const TEST_EMAIL = 'test@example.com';

const SYNC_CLIENT_ID = '5882386c6d801776';
const CLIENT_STATE = 'AAAAAAAAAAAAAAAAAAAAAA';
const VERIFIER_SET_AT = 1_600_000_000_000;
const KEYS_CHANGED_AT = 1_650_000_000_000;
const STORAGE_ENDPOINT = 'https://sync.example.com/1.5/42';

const config = {
  syncDataDeletion: { enabled: true },
  syncDataManagement: { enabled: true },
  oauth: { oldSyncClientIds: [SYNC_CLIENT_ID] },
  syncTokenserverUrl: 'https://token.example.com/1.0/sync/1.5',
} as unknown as ConfigType;

type Route = ReturnType<typeof syncDataRoutes>[number];

const asRequest = (r: PartialFuncReturn<AuthRequest>) =>
  r as object as AuthRequest;

// Builds the Sync envelope with node:crypto, apart from the code under test.
const envelope = (cleartext: object) => {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(
    'aes-256-cbc',
    crypto.randomBytes(32),
    iv
  );
  const ciphertext = Buffer.concat([
    cipher.update(JSON.stringify(cleartext), 'utf8'),
    cipher.final(),
  ]).toString('base64');
  return {
    ciphertext,
    IV: iv.toString('base64'),
    hmac: crypto
      .createHmac('sha256', crypto.randomBytes(32))
      .update(ciphertext)
      .digest('hex'),
  };
};
const tombstone = (id: string) => ({
  id,
  payload: JSON.stringify(envelope({ id, deleted: true })),
});
const bookmarkFolder = (id: string, children = 3) => ({
  id,
  payload: JSON.stringify(
    envelope({
      id,
      type: 'folder',
      title: 'Folder',
      children: Array.from({ length: children }, (_, i) => `child${i}`),
    })
  ),
});

const tokenserverResponse = (status: number, body?: unknown) =>
  ({
    ok: status >= 200 && status < 300,
    status,
    body: { cancel: async () => {} },
    json: async () => body,
  }) as unknown as Response;

describe('sync data routes', () => {
  let log: DeepMocked<AuthLogger>;
  let db: DeepMocked<DB>;
  let customs: DeepMocked<Customs>;
  let glean: DeepMocked<GleanMetricsType>;
  let statsd: DeepMocked<StatsD>;
  let fetchMock: jest.Mock;

  const buildRoute = (cfg: ConfigType = config) =>
    syncDataRoutes(customs, db, cfg, log, glean, statsd)[0] as Route;

  const SESSION_CREATED_AT = 1_700_000_000_000;

  // `reauthed` drives `authAt` relative to `createdAt`; the predicate itself
  // is unit-tested in session-reauth.spec.ts.
  const request = ({
    reauthed = true,
    authAt = SESSION_CREATED_AT + 1_000,
  } = {}) =>
    asRequest({
      headers: { 'user-agent': 'test-agent' },
      auth: {
        credentials: {
          uid: UID,
          id: 'session-token-id',
          createdAt: SESSION_CREATED_AT,
          authAt: reauthed ? authAt : SESSION_CREATED_AT,
        },
      },
      app: { clientAddress: '127.0.0.1' },
    });

  const run = (opts?: { reauthed?: boolean }) =>
    buildRoute().handler(request(opts));

  const manageRoute = (path: string, cfg: ConfigType = config) => {
    const route = syncDataRoutes(customs, db, cfg, log, glean, statsd).find(
      (r) => r.path === path
    );
    if (!route) {
      throw new Error(`no route ${path}`);
    }
    return route;
  };

  const validate = (path: string, payload: Record<string, unknown>) =>
    (
      manageRoute(path).options as { validate: { payload: ObjectSchema } }
    ).validate.payload.validate({ clientState: CLIENT_STATE, ...payload });

  // Validates like hapi does, so the handler sees defaults applied.
  const runManage = (
    path: string,
    payload: Record<string, unknown> = {},
    opts?: { reauthed?: boolean; authAt?: number }
  ) => {
    const { value, error } = validate(path, payload);
    if (error) {
      throw error;
    }
    return manageRoute(path).handler({
      ...request(opts),
      payload: value,
    } as AuthRequest);
  };

  const json = (
    status: number,
    body: unknown,
    headers?: Record<string, string>
  ) => new Response(JSON.stringify(body), { status, headers });

  const tokenserverOk = () =>
    json(200, {
      id: 'hawk-id',
      key: 'hawk-key',
      api_endpoint: STORAGE_ENDPOINT,
      duration: 3600,
    });

  // Answers tokenserver with Hawk credentials and Sync storage by path.
  const mockUpstream = (storage: (url: URL) => Response) =>
    fetchMock.mockImplementation(async (url: URL) =>
      url.host === 'token.example.com' ? tokenserverOk() : storage(url)
    );

  const storageCalls = () =>
    fetchMock.mock.calls.filter(([url]) => url.host === 'sync.example.com');

  beforeEach(() => {
    jest.clearAllMocks();
    log = createMock<AuthLogger>();
    db = createMock<DB>();
    db.account.mockResolvedValue({
      primaryEmail: { email: TEST_EMAIL },
      verifierSetAt: VERIFIER_SET_AT,
      keysChangedAt: KEYS_CHANGED_AT,
    } as Awaited<ReturnType<DB['account']>>);
    customs = createMock<Customs>();
    customs.checkAuthenticated.mockResolvedValue(undefined);
    glean = createMock<GleanMetricsType>();
    statsd = createMock<StatsD>();
    fetchMock = jest.fn();
    global.fetch = fetchMock;
  });

  it('requires an mfa:sync_data token', () => {
    const route = buildRoute();
    expect(route.path).toBe('/account/sync_data/destroy');
    expect(route.options.auth).toEqual({
      strategy: 'mfa',
      scope: ['mfa:sync_data'],
      payload: false,
    });
  });

  it('is disabled by config', () => {
    const route = buildRoute({
      ...config,
      syncDataDeletion: { enabled: false },
    } as ConfigType);
    const pre = route.options.pre[0].method as () => boolean;
    expect(() => pre()).toThrow(
      expect.objectContaining({ errno: ERRNO.FEATURE_NOT_ENABLED })
    );
  });

  it('rate limits before calling tokenserver', async () => {
    customs.checkAuthenticated.mockRejectedValue(AppError.tooManyRequests(1));

    await expect(run()).rejects.toMatchObject({
      errno: ERRNO.THROTTLED,
    });
    expect(customs.checkAuthenticated).toHaveBeenCalledWith(
      expect.anything(),
      UID,
      TEST_EMAIL,
      'syncDataDestroy'
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('requires the session to have verified the password', async () => {
    await expect(run({ reauthed: false })).rejects.toMatchObject({
      errno: ERRNO.PASSWORD_REAUTH_REQUIRED,
    });
    expect(customs.checkAuthenticated).toHaveBeenCalledTimes(1);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(recordSecurityEvent).not.toHaveBeenCalled();
  });

  it('deletes with a short-lived assertion tokenserver accepts', async () => {
    fetchMock.mockResolvedValue(tokenserverResponse(200, { deleted: true }));

    await expect(run()).resolves.toEqual({ deleted: true });

    expect(signOAuthJwt).toHaveBeenCalledWith(
      {
        sub: UID,
        aud: ADMIN_ASSERTION_AUDIENCE,
        scope: DELETE_ASSERTION_SCOPE,
        jti: expect.any(String),
      },
      { expiresIn: 30, header: { typ: ADMIN_ASSERTION_TYP } }
    );
    const [url, init] = fetchMock.mock.calls[0];
    expect(url.toString()).toBe(
      `https://token.example.com/1.0/users/${UID}/storage`
    );
    expect(init.method).toBe('DELETE');
    expect(init.headers.authorization).toBe('Bearer signed-assertion');
    expect(recordSecurityEvent).toHaveBeenCalledWith(
      'account.sync_data_deleted',
      expect.objectContaining({ db })
    );
    expect(glean.syncData.deleteSuccess).toHaveBeenCalledTimes(1);
    expect(statsd.increment).toHaveBeenCalledWith('sync_data.destroy', [
      'result:deleted',
    ]);
    expect(statsd.timing).toHaveBeenCalledWith(
      'sync_data.destroy.tokenserver',
      expect.any(Number)
    );
  });

  it('reports nothing deleted when the user has no storage node', async () => {
    fetchMock.mockResolvedValue(tokenserverResponse(200, { deleted: false }));

    await expect(run()).resolves.toEqual({ deleted: false });
    expect(recordSecurityEvent).not.toHaveBeenCalled();
    expect(glean.syncData.deleteSuccess).not.toHaveBeenCalled();
    expect(statsd.increment).toHaveBeenCalledWith('sync_data.destroy', [
      'result:nothing_to_delete',
    ]);
  });

  it('treats an unknown tokenserver user as nothing to delete', async () => {
    fetchMock.mockResolvedValue(
      tokenserverResponse(404, { status: 'error', errors: [] })
    );

    await expect(run()).resolves.toEqual({ deleted: false });
    expect(recordSecurityEvent).not.toHaveBeenCalled();
    expect(statsd.increment).toHaveBeenCalledWith('sync_data.destroy', [
      'result:nothing_to_delete',
    ]);
  });

  it('fails on a 404 without the tokenserver error body', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 404,
      body: { cancel: async () => {} },
      json: async () => {
        throw new SyntaxError('Unexpected end of JSON input');
      },
    } as unknown as Response);

    await expect(run()).rejects.toMatchObject({
      errno: ERRNO.BACKEND_SERVICE_FAILURE,
    });
    expect(statsd.increment).toHaveBeenCalledWith('sync_data.destroy', [
      'result:failed',
      'reason:http_404',
    ]);
  });

  it('treats any status other than 200 and 404 as a failure', async () => {
    fetchMock.mockResolvedValue(tokenserverResponse(202, { deleted: true }));

    await expect(run()).rejects.toMatchObject({
      errno: ERRNO.BACKEND_SERVICE_FAILURE,
    });
    expect(recordSecurityEvent).not.toHaveBeenCalled();
    expect(statsd.increment).toHaveBeenCalledWith('sync_data.destroy', [
      'result:failed',
      'reason:http_202',
    ]);
  });

  it('fails when a successful response lacks a boolean deleted', async () => {
    fetchMock.mockResolvedValue(tokenserverResponse(200, { deleted: 'false' }));

    await expect(run()).rejects.toMatchObject({
      errno: ERRNO.BACKEND_SERVICE_FAILURE,
    });
    expect(recordSecurityEvent).not.toHaveBeenCalled();
    expect(statsd.increment).toHaveBeenCalledWith('sync_data.destroy', [
      'result:failed',
      'reason:malformed_body',
    ]);
  });

  it('fails when a successful response has no usable body', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => {
        throw new SyntaxError('Unexpected end of JSON input');
      },
    } as unknown as Response);

    await expect(run()).rejects.toMatchObject({
      errno: ERRNO.BACKEND_SERVICE_FAILURE,
    });
    expect(recordSecurityEvent).not.toHaveBeenCalled();
  });

  it('reports an error without a security event when tokenserver errors', async () => {
    fetchMock.mockResolvedValue(tokenserverResponse(503));

    await expect(run()).rejects.toMatchObject({
      errno: ERRNO.BACKEND_SERVICE_FAILURE,
    });
    expect(recordSecurityEvent).not.toHaveBeenCalled();
    expect(glean.syncData.deleteSuccess).not.toHaveBeenCalled();
    expect(statsd.increment).toHaveBeenCalledWith('sync_data.destroy', [
      'result:failed',
      'reason:http_503',
    ]);
    expect(statsd.timing).toHaveBeenCalledWith(
      'sync_data.destroy.tokenserver',
      expect.any(Number)
    );
  });

  it('reports an error when tokenserver is unreachable', async () => {
    fetchMock.mockRejectedValue(new Error('ECONNREFUSED'));

    await expect(run()).rejects.toMatchObject({
      errno: ERRNO.BACKEND_SERVICE_FAILURE,
    });
    expect(recordSecurityEvent).not.toHaveBeenCalled();
    expect(statsd.increment).toHaveBeenCalledWith('sync_data.destroy', [
      'result:failed',
      'reason:connect',
    ]);
  });

  it('tags a timed-out tokenserver call', async () => {
    fetchMock.mockRejectedValue(
      new DOMException('The operation was aborted', 'TimeoutError')
    );

    await expect(run()).rejects.toMatchObject({
      errno: ERRNO.BACKEND_SERVICE_FAILURE,
    });
    expect(statsd.increment).toHaveBeenCalledWith('sync_data.destroy', [
      'result:failed',
      'reason:timeout',
    ]);
  });

  describe('manage routes', () => {
    const COLLECTIONS = '/account/sync_data/collections';
    const RECORDS = '/account/sync_data/records';
    const WRITE = '/account/sync_data/records/write';
    const DESTROY_COLLECTION = '/account/sync_data/collection/destroy';
    const RECORD = tombstone('rec1');
    const RECORD_2 = tombstone('rec2');
    const REAUTH_AT = SESSION_CREATED_AT + 1_000;
    const REAUTH_MAX_AGE_MS = 15 * 60 * 1000;

    beforeEach(() => {
      jest.useFakeTimers({ now: REAUTH_AT + 60_000 });
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    describe.each([COLLECTIONS, RECORDS, WRITE, DESTROY_COLLECTION])(
      '%s gate',
      (path) => {
        it('requires an mfa:sync_data token', () => {
          expect(manageRoute(path).options.auth).toEqual({
            strategy: 'mfa',
            scope: ['mfa:sync_data'],
            payload: false,
          });
        });

        it('is disabled by config', () => {
          const route = manageRoute(path, {
            ...config,
            syncDataManagement: { enabled: false },
          } as ConfigType);
          const pre = route.options.pre[0].method as () => boolean;
          expect(() => pre()).toThrow(
            expect.objectContaining({ errno: ERRNO.FEATURE_NOT_ENABLED })
          );
        });

        it('rejects a clientState that is not 22 base64url characters', () => {
          expect(validate(path, { clientState: 'short' }).error).toBeDefined();
        });
      }
    );

    it.each([
      [COLLECTIONS, {}, 'syncDataRead'],
      [RECORDS, { collection: 'history' }, 'syncDataRead'],
      [WRITE, { collection: 'history', records: [RECORD] }, 'syncDataWrite'],
      [DESTROY_COLLECTION, { collection: 'history' }, 'syncDataWrite'],
    ])(
      '%s rate limits before calling tokenserver',
      async (path, payload, action) => {
        customs.checkAuthenticated.mockRejectedValue(
          AppError.tooManyRequests(1)
        );

        await expect(runManage(path, payload)).rejects.toMatchObject({
          errno: ERRNO.THROTTLED,
        });
        expect(customs.checkAuthenticated).toHaveBeenCalledWith(
          expect.anything(),
          UID,
          TEST_EMAIL,
          action
        );
        expect(fetchMock).not.toHaveBeenCalled();
      }
    );

    it('requires the session to have verified the password', async () => {
      await expect(
        runManage(COLLECTIONS, {}, { reauthed: false })
      ).rejects.toMatchObject({ errno: ERRNO.PASSWORD_REAUTH_REQUIRED });
      expect(fetchMock).not.toHaveBeenCalled();
    });

    describe.each([
      [COLLECTIONS, {}],
      [RECORDS, { collection: 'history' }],
      [WRITE, { collection: 'history', records: [RECORD] }],
      [DESTROY_COLLECTION, { collection: 'history' }],
    ])('%s password re-entry age', (path, payload) => {
      it('accepts a password re-entered 15 minutes ago', async () => {
        jest.setSystemTime(REAUTH_AT + REAUTH_MAX_AGE_MS);
        mockUpstream(() =>
          json(200, path === RECORDS ? [] : { success: [], failed: {} })
        );

        await expect(runManage(path, payload)).resolves.toBeDefined();
      });

      it('requires the password again after 15 minutes', async () => {
        jest.setSystemTime(REAUTH_AT + REAUTH_MAX_AGE_MS + 1);

        await expect(runManage(path, payload)).rejects.toMatchObject({
          errno: ERRNO.PASSWORD_REAUTH_REQUIRED,
        });
        expect(fetchMock).not.toHaveBeenCalled();
      });
    });

    it('destroy accepts a password re-entered more than 15 minutes ago', async () => {
      jest.setSystemTime(REAUTH_AT + REAUTH_MAX_AGE_MS + 1);
      fetchMock.mockResolvedValue(tokenserverResponse(200, { deleted: true }));

      await expect(run()).resolves.toEqual({ deleted: true });
    });

    describe('validation', () => {
      it.each(['.', '..', 'a/b', 'a'.repeat(33), '', 'Crypto', 'META'])(
        'rejects collection %p',
        (collection) => {
          expect(validate(RECORDS, { collection }).error).toBeDefined();
        }
      );

      it('allows reading crypto', () => {
        expect(
          validate(RECORDS, { collection: 'crypto' }).error
        ).toBeUndefined();
      });

      it('refuses to read meta', () => {
        expect(validate(RECORDS, { collection: 'meta' }).error).toBeDefined();
      });

      it.each([
        'history',
        'passwords',
        'addresses',
        'creditcards',
        'forms',
        'bookmarks',
      ])('allows writes to %s', (collection) => {
        expect(
          validate(WRITE, { collection, records: [RECORD] }).error
        ).toBeUndefined();
      });

      it.each(['crypto', 'meta', 'clients', 'tabs', 'prefs', 'History', '..'])(
        'refuses writes to %s',
        (collection) => {
          expect(
            validate(WRITE, { collection, records: [RECORD] }).error
          ).toBeDefined();
        }
      );

      it.each(['crypto', 'meta', 'clients', 'Crypto', 'META', 'Clients', '..'])(
        'refuses to destroy %s',
        (collection) => {
          expect(
            validate(DESTROY_COLLECTION, { collection }).error
          ).toBeDefined();
        }
      );

      it.each(['tabs', 'history'])('allows destroying %s', (collection) => {
        expect(
          validate(DESTROY_COLLECTION, { collection }).error
        ).toBeUndefined();
      });

      it('defaults limit to 50', () => {
        expect(validate(RECORDS, { collection: 'history' }).value.limit).toBe(
          50
        );
      });

      it.each([0, 101])('rejects limit %p', (limit) => {
        expect(
          validate(RECORDS, { collection: 'history', limit }).error
        ).toBeDefined();
      });

      it.each(['a/b', 'a,b', 'x'.repeat(65), 'é'])(
        'rejects %p in ids',
        (id) => {
          expect(
            validate(RECORDS, { collection: 'history', ids: [id] }).error
          ).toBeDefined();
        }
      );

      it('rejects a record id with a slash', () => {
        expect(
          validate(WRITE, {
            collection: 'history',
            records: [tombstone('a/b')],
          }).error
        ).toBeDefined();
      });

      // 'é' is one UTF-16 unit and two UTF-8 bytes.
      it.each([
        ['history', 512],
        ['bookmarks', 256 * 1024],
      ])(
        'for %s, caps a payload at %d bytes, not characters',
        (collection, cap) => {
          const { error } = validate(WRITE, {
            collection,
            records: [{ id: 'a', payload: 'é'.repeat(cap / 2 + 1) }],
          });
          expect(error?.details[0].type).toBe('string.max');
        }
      );

      it('accepts a bookmark folder of about 200 KB', () => {
        const folder = bookmarkFolder('menu', 15_000);
        expect(folder.payload.length).toBeGreaterThan(200 * 1024);
        expect(
          validate(WRITE, { collection: 'bookmarks', records: [folder] }).error
        ).toBeUndefined();
      });

      describe.each([
        'history',
        'passwords',
        'addresses',
        'creditcards',
        'forms',
      ])('tombstone-only collection %s', (collection) => {
        const errorFor = (record: { id: string; payload: string }) =>
          validate(WRITE, { collection, records: [record] }).error;
        const withEnvelope = (
          change: (e: ReturnType<typeof envelope>) => object
        ) => ({
          id: 'rec1',
          payload: JSON.stringify(
            change(envelope({ id: 'rec1', deleted: true }))
          ),
        });

        it.each([
          ['a short id', 'rec1'],
          ['a 64-character id', 'x'.repeat(64)],
          ['an id that JSON escapes', 'a"b\\c'],
        ])('accepts a tombstone for %s', (_name, id) => {
          expect(errorFor(tombstone(id))).toBeUndefined();
        });

        it('rejects a small real record', () => {
          expect(
            errorFor({
              id: 'rec1',
              payload: JSON.stringify(
                envelope({ id: 'rec1', histUri: 'https://example.com/' })
              ),
            })
          ).toBeDefined();
        });

        it('rejects a tombstone encrypted for a longer id', () => {
          expect(
            errorFor({ ...tombstone('x'.repeat(64)), id: 'rec1' })
          ).toBeDefined();
        });

        it.each([
          ['extra keys', (e) => ({ ...e, extra: 1 })],
          ['a missing hmac', ({ ciphertext, IV }) => ({ ciphertext, IV })],
          [
            'a 15-byte IV',
            (e) => ({ ...e, IV: crypto.randomBytes(15).toString('base64') }),
          ],
          [
            'a 17-byte IV',
            (e) => ({ ...e, IV: crypto.randomBytes(17).toString('base64') }),
          ],
          ['an uppercase hmac', (e) => ({ ...e, hmac: e.hmac.toUpperCase() })],
          ['a short hmac', (e) => ({ ...e, hmac: e.hmac.slice(2) })],
          [
            'a ciphertext that is not base64',
            (e) => ({ ...e, ciphertext: `!${e.ciphertext.slice(1)}` }),
          ],
          [
            'keys in another order',
            ({ ciphertext, IV, hmac }) => ({ hmac, IV, ciphertext }),
          ],
        ] as Array<[string, (e: ReturnType<typeof envelope>) => object]>)(
          'rejects an envelope with %s',
          (_name, change) => {
            expect(errorFor(withEnvelope(change))).toBeDefined();
          }
        );

        it.each(['not json', 'null', '"text"', '[]'])(
          'rejects the payload %p',
          (payload) => {
            expect(errorFor({ id: 'rec1', payload })).toBeDefined();
          }
        );

        it('rejects whitespace around the envelope', () => {
          expect(
            errorFor({ id: 'rec1', payload: ` ${RECORD.payload}` })
          ).toBeDefined();
        });
      });

      describe('bookmarks', () => {
        const folders = (count: number) =>
          Array.from({ length: count }, (_, i) => bookmarkFolder(`folder${i}`));

        it('accepts 20 folder rewrites with tombstones', () => {
          expect(
            validate(WRITE, {
              collection: 'bookmarks',
              records: [...folders(20), RECORD, RECORD_2],
            }).error
          ).toBeUndefined();
        });

        it('rejects 21 folder rewrites', () => {
          expect(
            validate(WRITE, { collection: 'bookmarks', records: folders(21) })
              .error
          ).toBeDefined();
        });

        it('rejects a payload that is not a Sync envelope', () => {
          expect(
            validate(WRITE, {
              collection: 'bookmarks',
              records: [{ id: 'menu', payload: '{"ciphertext":"x"}' }],
            }).error
          ).toBeDefined();
        });
      });

      it('rejects a duplicate id in one write', () => {
        const { error } = validate(WRITE, {
          collection: 'history',
          records: [RECORD, tombstone(RECORD.id)],
        });
        expect(error?.details[0].type).toBe('array.unique');
      });

      it('caps the write request body at 512 KB', () => {
        expect(
          (manageRoute(WRITE).options as { payload: { maxBytes: number } })
            .payload.maxBytes
        ).toBe(512 * 1024);
      });

      it.each([0, -1, 'yesterday'])(
        'rejects ifUnmodifiedSince %p',
        (ifUnmodifiedSince) => {
          expect(
            validate(WRITE, {
              collection: 'bookmarks',
              records: [RECORD],
              ifUnmodifiedSince,
            }).error
          ).toBeDefined();
        }
      );

      it.each([0, 101])('rejects %p records in one write', (count) => {
        const records = Array.from({ length: count }, (_, i) =>
          tombstone(`id${i}`)
        );
        expect(
          validate(WRITE, { collection: 'history', records }).error
        ).toBeDefined();
      });
    });

    it('exchanges an oldsync access token for the uid at tokenserver', async () => {
      mockUpstream(() => json(200, {}));

      await runManage(COLLECTIONS);

      expect(signOAuthJwt).toHaveBeenCalledWith(
        {
          sub: UID,
          aud: 'https://token.example.com/1.0/sync/1.5',
          client_id: SYNC_CLIENT_ID,
          scope: 'https://identity.mozilla.com/apps/oldsync',
          jti: expect.any(String),
          'fxa-generation': VERIFIER_SET_AT,
        },
        { expiresIn: 30, header: { typ: 'at+JWT' } }
      );
      const [url, init] = fetchMock.mock.calls[0];
      expect(url.toString()).toBe('https://token.example.com/1.0/sync/1.5');
      expect(init.headers).toEqual({
        authorization: 'Bearer signed-assertion',
        'x-keyid': `${KEYS_CHANGED_AT}-${CLIENT_STATE}`,
      });
    });

    it('lists collections with modified time, count and usage', async () => {
      mockUpstream((url) =>
        json(
          200,
          {
            '/1.5/42/info/collections': { history: 1700000000.12, tabs: 5 },
            '/1.5/42/info/collection_counts': { history: 3 },
            '/1.5/42/info/collection_usage': { history: 1.5 },
          }[url.pathname]
        )
      );

      await expect(runManage(COLLECTIONS)).resolves.toEqual({
        collections: [
          { name: 'history', modified: 1700000000.12, count: 3, usageKb: 1.5 },
          { name: 'tabs', modified: 5, count: 0, usageKb: 0 },
        ],
      });
      expect(statsd.increment).toHaveBeenCalledWith('sync_data.manage', [
        'op:collections',
        'result:ok',
      ]);
    });

    it('returns no collections for an account without Sync data', async () => {
      mockUpstream(() => json(200, {}));

      await expect(runManage(COLLECTIONS)).resolves.toEqual({
        collections: [],
      });
    });

    it('reads a page of records newest first', async () => {
      mockUpstream(() =>
        json(
          200,
          [{ id: 'rec1', modified: 1700000000.5, payload: 'p1', sortindex: 1 }],
          { 'X-Weave-Next-Offset': '50', 'X-Last-Modified': '1700000001.25' }
        )
      );

      await expect(
        runManage(RECORDS, {
          collection: 'history',
          limit: 10,
          offset: '40',
          ids: ['rec1', 'rec 2'],
        })
      ).resolves.toEqual({
        records: [{ id: 'rec1', modified: 1700000000.5, payload: 'p1' }],
        nextOffset: '50',
        lastModified: 1700000001.25,
      });
      const [url, init] = storageCalls()[0];
      expect(url.toString()).toBe(
        `${STORAGE_ENDPOINT}/storage/history?full=1&sort=newest&limit=10&offset=40&ids=rec1%2Crec+2`
      );
      expect(init.method).toBe('GET');
      expect(init.headers.authorization).toMatch(/^Hawk id="hawk-id", /);
    });

    it('omits nextOffset on the last page', async () => {
      mockUpstream(() => json(200, []));

      await expect(
        runManage(RECORDS, { collection: 'crypto' })
      ).resolves.toEqual({ records: [] });
      expect(storageCalls()[0][0].toString()).toBe(
        `${STORAGE_ENDPOINT}/storage/crypto?full=1&sort=newest&limit=50`
      );
    });

    it('writes records and returns the storage result', async () => {
      mockUpstream(() =>
        json(200, {
          modified: 1700000000.5,
          success: ['rec1'],
          failed: { rec2: 'invalid' },
        })
      );
      const records = [RECORD, RECORD_2];

      await expect(
        runManage(WRITE, { collection: 'history', records })
      ).resolves.toEqual({
        success: ['rec1'],
        failed: { rec2: 'invalid' },
        lastModified: 1700000000.5,
      });
      const [url, init] = storageCalls()[0];
      expect(url.toString()).toBe(`${STORAGE_ENDPOINT}/storage/history`);
      expect(init.method).toBe('POST');
      expect(init.body).toBe(JSON.stringify(records));
      expect(init.headers).not.toHaveProperty('x-if-unmodified-since');
    });

    it('logs a write with counts only', async () => {
      mockUpstream(() =>
        json(200, { success: ['rec1'], failed: { rec2: 'invalid' } })
      );

      await runManage(WRITE, {
        collection: 'history',
        records: [RECORD, RECORD_2],
      });

      expect(log.info).toHaveBeenCalledWith('account.syncData.recordsWritten', {
        uid: UID,
        collection: 'history',
        count: 1,
        failed: 1,
      });
    });

    it('prefers X-Last-Modified over the body for lastModified', async () => {
      mockUpstream(() =>
        json(
          200,
          { modified: 1700000000.5, success: ['rec1'], failed: {} },
          { 'x-last-modified': '1700000002.75' }
        )
      );

      await expect(
        runManage(WRITE, { collection: 'history', records: [RECORD] })
      ).resolves.toMatchObject({ lastModified: 1700000002.75 });
    });

    it('omits lastModified when Sync storage gives none', async () => {
      mockUpstream(() => json(200, { success: ['rec1'], failed: {} }));

      await expect(
        runManage(WRITE, { collection: 'history', records: [RECORD] })
      ).resolves.toEqual({ success: ['rec1'], failed: {} });
    });

    it('logs and answers a write whose response lacks success and failed', async () => {
      mockUpstream(() => json(200, { modified: 1700000000.5 }));

      await expect(
        runManage(WRITE, { collection: 'history', records: [RECORD] })
      ).resolves.toEqual({
        success: [],
        failed: {},
        lastModified: 1700000000.5,
      });
      expect(log.info).toHaveBeenCalledWith('account.syncData.recordsWritten', {
        uid: UID,
        collection: 'history',
        count: 0,
        failed: 0,
      });
    });

    it('fails a write whose response is not an object', async () => {
      mockUpstream(() => json(200, ['rec1']));

      await expect(
        runManage(WRITE, { collection: 'history', records: [RECORD] })
      ).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason: 'malformed_body',
      });
    });

    it('sends ifUnmodifiedSince to Sync storage', async () => {
      mockUpstream(() => json(200, { success: ['rec1'], failed: {} }));

      await runManage(WRITE, {
        collection: 'bookmarks',
        records: [RECORD],
        ifUnmodifiedSince: 1700000001.25,
      });

      expect(storageCalls()[0][1].headers['x-if-unmodified-since']).toBe(
        '1700000001.25'
      );
    });

    it('reports a conflict when the collection changed after ifUnmodifiedSince', async () => {
      mockUpstream(() => json(412, {}));

      await expect(
        runManage(WRITE, {
          collection: 'bookmarks',
          records: [RECORD],
          ifUnmodifiedSince: 1700000001.25,
        })
      ).rejects.toMatchObject({
        errno: ERRNO.INVALID_PARAMETER,
        output: { statusCode: 400, payload: { reason: 'sync_conflict' } },
      });
      expect(log.info).not.toHaveBeenCalled();
      expect(statsd.increment).toHaveBeenCalledWith('sync_data.manage', [
        'op:write',
        'result:failed',
        'reason:sync_conflict',
      ]);
    });

    it('deletes one collection', async () => {
      mockUpstream(() => json(200, { modified: 1700000000.5 }));

      await expect(
        runManage(DESTROY_COLLECTION, { collection: 'history' })
      ).resolves.toEqual({ deleted: true });
      const [url, init] = storageCalls()[0];
      expect(url.toString()).toBe(`${STORAGE_ENDPOINT}/storage/history`);
      expect(init.method).toBe('DELETE');
      expect(statsd.increment).toHaveBeenCalledWith('sync_data.manage', [
        'op:destroy_collection',
        'result:ok',
      ]);
      expect(recordSecurityEvent).not.toHaveBeenCalled();
      expect(log.info).toHaveBeenCalledWith(
        'account.syncData.collectionDeleted',
        { uid: UID, collection: 'history' }
      );
    });

    it('reports a Sync key mismatch without calling Sync storage', async () => {
      fetchMock.mockResolvedValue(
        json(401, { status: 'invalid-client-state', errors: [] })
      );

      await expect(runManage(COLLECTIONS)).rejects.toMatchObject({
        errno: ERRNO.INVALID_PARAMETER,
        output: { payload: { reason: 'sync_key_mismatch' } },
      });
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(statsd.increment).toHaveBeenCalledWith('sync_data.manage', [
        'op:collections',
        'result:failed',
        'reason:sync_key_mismatch',
      ]);
    });

    it('reports a Sync storage failure', async () => {
      mockUpstream(() => json(503, {}));

      await expect(
        runManage(DESTROY_COLLECTION, { collection: 'history' })
      ).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        output: { payload: { service: 'syncstorage' } },
      });
      expect(log.info).not.toHaveBeenCalled();
      expect(statsd.increment).toHaveBeenCalledWith('sync_data.manage', [
        'op:destroy_collection',
        'result:failed',
        'reason:http_503',
      ]);
    });

    it('reports an unreachable tokenserver', async () => {
      fetchMock.mockRejectedValue(new Error('ECONNREFUSED'));

      await expect(
        runManage(RECORDS, { collection: 'history' })
      ).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        output: { payload: { service: 'tokenserver' } },
      });
      expect(statsd.increment).toHaveBeenCalledWith('sync_data.manage', [
        'op:records',
        'result:failed',
        'reason:connect',
      ]);
    });
  });
});
