/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { ReactNode } from 'react';
import { act, renderHook, waitFor } from '@testing-library/react';
import AuthClient from 'fxa-auth-client/browser';
import { hexToUint8 } from 'fxa-auth-client/lib/utils';
import { ERRNO } from '@fxa/accounts/errors';
import { JwtTokenCache } from '../../../lib/cache';
import { MfaContext } from '../../../lib/hooks';
import {
  decryptRecord,
  deriveSyncKeys,
  encryptRecord,
  KeyBundle,
  SyncKeys,
} from '../../../lib/sync-data';
import { Account, AppContext } from '../../../models';
import { mockAppContext } from '../../../models/mocks';
import { LOAD_ALL_MAX_ITEMS } from './types';
import { IDLE_LOCK_MS, useSyncData } from './useSyncData';

jest.mock('../../../lib/cache', () => ({
  ...jest.requireActual('../../../lib/cache'),
  sessionToken: () => 'session-token',
}));

const MOCK_JWT = 'mock-jwt';
const MOCK_KB_HEX = Array.from({ length: 32 }, (_, i) =>
  i.toString(16).padStart(2, '0')
).join('');
const MOCK_ENC_KEY_B64 = Buffer.alloc(32, 0x11).toString('base64');
const MOCK_HMAC_KEY_B64 = Buffer.alloc(32, 0x22).toString('base64');
const MOCK_MODIFIED = 1_768_478_400;
const MOCK_LAST_MODIFIED = 1_768_478_455.12;
const MOCK_PASSWORD = 'mock-password-value';
const TOO_LARGE = { errno: ERRNO.BACKEND_SERVICE_FAILURE, reason: 'too_large' };
const CONFLICT = { errno: ERRNO.INVALID_PARAMETER, reason: 'sync_conflict' };
// The fake server gives two records in a page.
const PAGE_SIZE = 2;
// The collection for which the server reports more items than the page loads without user action.
let tooLarge: string | undefined;

const mockBundle = (): KeyBundle => ({
  encKey: new Uint8Array(Buffer.alloc(32, 0x11)),
  hmacKey: new Uint8Array(Buffer.alloc(32, 0x22)),
});

type Store = Record<string, Map<string, string>>;
type ServerRecord = { id: string; payload: string };

let syncKeys: SyncKeys;
let store: Store;

/** Fills one collection of the fake server with records encrypted with the collection keys. */
const seed = async (
  collection: string,
  records: Array<{ id: string; [key: string]: unknown }>
) => {
  store[collection] = new Map();
  for (const record of records) {
    store[collection].set(record.id, await encryptRecord(record, mockBundle()));
  }
};

const stored = (collection: string, id: string) =>
  decryptRecord(store[collection].get(id)!, mockBundle());

/** Puts the payload of each record under the id of the other, the way a hostile server can. */
const swap = (collection: string, a: string, b: string) => {
  const records = store[collection];
  const payload = records.get(a)!;
  records.set(a, records.get(b)!);
  records.set(b, payload);
};

const hideTab = (hidden: boolean) => {
  Object.defineProperty(document, 'hidden', {
    configurable: true,
    get: () => hidden,
  });
  document.dispatchEvent(new Event('visibilitychange'));
};

const mockAuthClient = {
  accountEmails: jest.fn(),
  sessionReauth: jest.fn(),
  accountKeys: jest.fn(),
  syncDataCollections: jest.fn(),
  syncDataRecords: jest.fn(),
  syncDataWriteRecords: jest.fn(),
  syncDataDestroyCollection: jest.fn(),
};

const renderSyncData = () =>
  renderHook(() => useSyncData(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <AppContext.Provider
        value={mockAppContext({
          authClient: mockAuthClient as unknown as AuthClient,
          account: {
            getCachedJwtByScope: () => MOCK_JWT,
          } as unknown as Account,
        })}
      >
        <MfaContext.Provider value="sync_data">{children}</MfaContext.Provider>
      </AppContext.Provider>
    ),
  });

const renderLoaded = async () => {
  const view = renderSyncData();
  await act(() => view.result.current.unlock('hunter22'));
  await act(() => view.result.current.load());
  return view;
};

const renderOpen = async (collection: string) => {
  const view = await renderLoaded();
  await act(() => view.result.current.openCollection(collection));
  return view;
};

/** Opens a collection that is too large to load in full, so only the first page loads. */
const renderPaged = (collection: string) => {
  tooLarge = collection;
  return renderOpen(collection);
};

describe('useSyncData', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    tooLarge = undefined;
    syncKeys = await deriveSyncKeys(hexToUint8(MOCK_KB_HEX));
    store = {
      crypto: new Map([
        [
          'keys',
          await encryptRecord(
            {
              id: 'keys',
              collection: 'crypto',
              default: [MOCK_ENC_KEY_B64, MOCK_HMAC_KEY_B64],
              collections: {},
            },
            syncKeys
          ),
        ],
      ]),
      meta: new Map([['global', '{}']]),
    };
    await seed('history', [
      { id: 'h1', histUri: 'https://example.com/1', title: 'Page 1' },
      { id: 'h2', deleted: true },
      { id: 'h3', histUri: 'https://example.com/3', title: 'Page 3' },
    ]);
    await seed('tabs', [{ id: 't1', clientName: 'Fake Laptop', tabs: [] }]);
    await seed('passwords', [
      {
        id: 'p1',
        hostname: 'https://example.com',
        username: 'test-user',
        password: MOCK_PASSWORD,
      },
    ]);
    await seed('bookmarks', [
      {
        id: 'b1',
        type: 'bookmark',
        title: 'One',
        bmkUri: 'https://example.com/one',
        parentid: 'toolbar',
      },
      {
        id: 'b2',
        type: 'bookmark',
        title: 'Two',
        bmkUri: 'https://example.com/two',
        parentid: 'toolbar',
      },
    ]);
    // The folder is older than the page that the hook loads, so only a fetch by id finds it.
    store.bookmarks.set(
      'toolbar',
      await encryptRecord(
        {
          id: 'toolbar',
          type: 'folder',
          title: 'Bookmarks toolbar',
          parentid: 'places',
          children: ['b1', 'b2', 'b3'],
        },
        mockBundle()
      )
    );

    mockAuthClient.accountEmails.mockResolvedValue({
      primary: 'user@example.com',
      original: 'user@example.com',
    });
    mockAuthClient.sessionReauth.mockResolvedValue({
      keyFetchToken: 'mock-key-fetch-token',
      unwrapBKey: 'mock-unwrap-b-key',
    });
    mockAuthClient.accountKeys.mockResolvedValue({
      kA: 'f'.repeat(64),
      kB: MOCK_KB_HEX,
    });
    mockAuthClient.syncDataCollections.mockImplementation(async () => ({
      collections: Object.entries(store).map(([name, records]) => ({
        name,
        modified: MOCK_MODIFIED,
        count: name === tooLarge ? LOAD_ALL_MAX_ITEMS + 1 : records.size,
        usageKb: 1,
      })),
    }));
    mockAuthClient.syncDataRecords.mockImplementation(
      async (
        _jwt: string,
        params: { collection: string; offset?: string; ids?: string[] }
      ) => {
        const all: ServerRecord[] = [...(store[params.collection] ?? [])].map(
          ([id, payload]) => ({ id, payload })
        );
        if (params.ids) {
          return {
            records: all.filter((r) => params.ids!.includes(r.id)),
            lastModified: MOCK_LAST_MODIFIED,
          };
        }
        const start = Number(params.offset ?? 0);
        const end = start + PAGE_SIZE;
        return {
          records: all.slice(start, end),
          nextOffset: end < all.length ? String(end) : undefined,
          lastModified: MOCK_LAST_MODIFIED,
        };
      }
    );
    mockAuthClient.syncDataWriteRecords.mockImplementation(
      async (
        _jwt: string,
        params: { collection: string; records: ServerRecord[] }
      ) => {
        params.records.forEach((r) =>
          store[params.collection].set(r.id, r.payload)
        );
        return { success: params.records.map((r) => r.id), failed: {} };
      }
    );
    mockAuthClient.syncDataDestroyCollection.mockImplementation(
      async (_jwt: string, params: { collection: string }) => {
        delete store[params.collection];
        return { deleted: true };
      }
    );
  });

  describe('unlock', () => {
    it('starts at the password step', () => {
      const { result } = renderSyncData();
      expect(result.current.status).toBe('locked');
    });

    it('reauthenticates the session for keys with the sync_data reason', async () => {
      const { result } = renderSyncData();
      await act(() => result.current.unlock('hunter22'));
      expect(mockAuthClient.sessionReauth).toHaveBeenCalledWith(
        'session-token',
        { primary: 'user@example.com', original: 'user@example.com' },
        'hunter22',
        { keys: true, reason: 'sync_data' }
      );
    });

    it('fetches kB with the tokens from the reauthentication', async () => {
      const { result } = renderSyncData();
      await act(() => result.current.unlock('hunter22'));
      expect(mockAuthClient.accountKeys).toHaveBeenCalledWith(
        'mock-key-fetch-token',
        'mock-unwrap-b-key'
      );
    });

    it('rejects with the auth error when the password is wrong', async () => {
      const error = { errno: ERRNO.INCORRECT_PASSWORD };
      mockAuthClient.sessionReauth.mockRejectedValue(error);
      const { result } = renderSyncData();
      await expect(result.current.unlock('wrong')).rejects.toBe(error);
    });
  });

  describe('load', () => {
    it('lists the collections without crypto and meta', async () => {
      const { result } = await renderLoaded();
      expect(result.current.status).toBe('ready');
      expect(result.current.collections).toEqual([
        {
          name: 'history',
          modified: MOCK_MODIFIED,
          count: 3,
          usageKb: 1,
          canDeleteItems: true,
        },
        {
          name: 'tabs',
          modified: MOCK_MODIFIED,
          count: 1,
          usageKb: 1,
          canDeleteItems: false,
        },
        {
          name: 'passwords',
          modified: MOCK_MODIFIED,
          count: 1,
          usageKb: 1,
          canDeleteItems: true,
        },
        {
          name: 'bookmarks',
          modified: MOCK_MODIFIED,
          count: 3,
          usageKb: 1,
          canDeleteItems: true,
        },
      ]);
    });

    it('reads again with a smaller limit when the server says that the page is too large', async () => {
      tooLarge = 'history';
      const view = await renderLoaded();
      mockAuthClient.syncDataRecords.mockClear();
      mockAuthClient.syncDataRecords
        .mockRejectedValueOnce(TOO_LARGE)
        .mockRejectedValueOnce(TOO_LARGE);
      await act(() => view.result.current.openCollection('history'));
      expect(
        mockAuthClient.syncDataRecords.mock.calls.map(
          ([, params]) => params.limit
        )
      ).toEqual([undefined, 32, 16]);
      expect(view.result.current.open?.status).toBe('ready');
    });

    it('stops at a limit of one record when the page is still too large', async () => {
      const view = await renderLoaded();
      mockAuthClient.syncDataRecords.mockClear();
      mockAuthClient.syncDataRecords.mockRejectedValue(TOO_LARGE);
      await act(() => view.result.current.openCollection('history'));
      expect(
        mockAuthClient.syncDataRecords.mock.calls.map(
          ([, params]) => params.limit
        )
      ).toEqual([undefined, 32, 16, 8, 4, 2, 1]);
      expect(view.result.current.open?.status).toBe('error');
    });

    it('keeps the smaller limit for the next page of the open collection', async () => {
      const view = await renderLoaded();
      mockAuthClient.syncDataRecords.mockClear();
      mockAuthClient.syncDataRecords.mockRejectedValueOnce(TOO_LARGE);
      await act(() => view.result.current.openCollection('history'));
      await act(() => view.result.current.loadMore());
      expect(
        mockAuthClient.syncDataRecords.mock.calls.map(
          ([, params]) => params.limit
        )
      ).toEqual([undefined, 32, 32]);
    });

    it('starts without a limit again after the collection closes', async () => {
      tooLarge = 'history';
      const view = await renderLoaded();
      mockAuthClient.syncDataRecords.mockRejectedValueOnce(TOO_LARGE);
      await act(() => view.result.current.openCollection('history'));
      await act(() => view.result.current.openCollection('history'));
      expect(
        mockAuthClient.syncDataRecords.mock.lastCall[1]
      ).not.toHaveProperty('limit');
    });

    it('identifies the Sync key to the server with the client state only', async () => {
      await renderLoaded();
      expect(mockAuthClient.syncDataCollections).toHaveBeenCalledWith(
        MOCK_JWT,
        syncKeys.clientState
      );
      expect(mockAuthClient.syncDataRecords).toHaveBeenCalledWith(MOCK_JWT, {
        clientState: syncKeys.clientState,
        collection: 'crypto',
        ids: ['keys'],
      });
    });

    it('shows the key mismatch state when crypto/keys has a bad HMAC', async () => {
      store.crypto.set(
        'keys',
        await encryptRecord({ id: 'keys', default: [] }, mockBundle())
      );
      const { result } = await renderLoaded();
      expect(result.current.status).toBe('keyMismatch');
    });

    it('shows the key mismatch state when the server gives crypto/keys under another id', async () => {
      mockAuthClient.syncDataRecords.mockResolvedValueOnce({
        records: [{ id: 'other', payload: store.crypto.get('keys')! }],
        lastModified: MOCK_LAST_MODIFIED,
      });
      const { result } = await renderLoaded();
      expect(result.current.status).toBe('keyMismatch');
    });

    it('shows the key mismatch state when the record under crypto/keys has another id', async () => {
      store.crypto.set(
        'keys',
        await encryptRecord(
          { id: 'other', default: [MOCK_ENC_KEY_B64, MOCK_HMAC_KEY_B64] },
          syncKeys
        )
      );
      const { result } = await renderLoaded();
      expect(result.current.status).toBe('keyMismatch');
    });

    it('shows the key mismatch state when the server reports sync_key_mismatch', async () => {
      mockAuthClient.syncDataCollections.mockRejectedValue({
        errno: ERRNO.INVALID_PARAMETER,
        reason: 'sync_key_mismatch',
      });
      const { result } = await renderLoaded();
      expect(result.current.status).toBe('keyMismatch');
    });

    it('shows the error state when the server fails', async () => {
      mockAuthClient.syncDataCollections.mockRejectedValue({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
      });
      const { result } = await renderLoaded();
      expect(result.current.status).toBe('error');
    });

    it('shows an empty list for an account with no Sync storage', async () => {
      store = {};
      const { result } = await renderLoaded();
      expect(result.current.status).toBe('ready');
      expect(result.current.collections).toEqual([]);
    });
  });

  describe('collection', () => {
    it('decodes the first page of records', async () => {
      const { result } = await renderPaged('bookmarks');
      expect(result.current.open).toEqual({
        name: 'bookmarks',
        status: 'ready',
        isLoadingMore: false,
        nextOffset: '2',
        unreadable: 0,
        items: [
          {
            id: 'b1',
            title: 'One',
            subtitle: 'https://example.com/one',
            detail: 'bookmark',
            deletable: true,
          },
          {
            id: 'b2',
            title: 'Two',
            subtitle: 'https://example.com/two',
            detail: 'bookmark',
            deletable: true,
          },
        ],
      });
    });

    it('leaves out tombstones', async () => {
      const { result } = await renderPaged('history');
      expect(result.current.open?.items.map((i) => i.id)).toEqual(['h1']);
    });

    it('marks items as not deletable in a collection without item delete', async () => {
      const { result } = await renderOpen('tabs');
      expect(result.current.open?.items).toEqual([
        { id: 't1', title: 'Fake Laptop', subtitle: '0', deletable: false },
      ]);
    });

    it('marks a bookmark folder as not deletable', async () => {
      const { result } = await renderOpen('bookmarks');
      await act(() => result.current.loadMore());
      expect(result.current.open?.items[2]).toEqual({
        id: 'toolbar',
        title: 'Bookmarks toolbar',
        detail: 'folder',
        deletable: false,
      });
    });

    it('appends the next page and stops when the server has no more', async () => {
      const { result } = await renderPaged('history');
      await act(() => result.current.loadMore());
      expect(result.current.open?.items.map((i) => i.id)).toEqual(['h1', 'h3']);
      expect(result.current.open?.nextOffset).toBeUndefined();
      expect(mockAuthClient.syncDataRecords).toHaveBeenLastCalledWith(
        MOCK_JWT,
        {
          clientState: syncKeys.clientState,
          collection: 'history',
          offset: '2',
        }
      );
    });

    it('reports a failed next page and keeps the loaded items', async () => {
      const { result } = await renderPaged('history');
      mockAuthClient.syncDataRecords.mockRejectedValueOnce({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
      });
      let outcome;
      await act(async () => {
        outcome = await result.current.loadMore();
      });
      expect(outcome).toBe('failed');
      expect(result.current.open).toMatchObject({
        status: 'ready',
        nextOffset: '2',
        isLoadingMore: false,
        items: [{ id: 'h1' }],
      });
    });

    describe('a collection that is small enough to load in full', () => {
      const offsets = () =>
        mockAuthClient.syncDataRecords.mock.calls
          .filter(([, params]) => params.collection === 'history')
          .map(([, params]) => params.offset);
      const seedPages = () =>
        seed(
          'history',
          Array.from({ length: 5 }, (_, i) => ({
            id: `more${i}`,
            histUri: `https://example.com/more/${i}`,
          }))
        );
      /** Makes the read at `offset` wait. Returns the function that ends the wait. */
      const holdRead = (offset: string) => {
        let finish = () => {};
        const read = mockAuthClient.syncDataRecords.getMockImplementation()!;
        mockAuthClient.syncDataRecords.mockImplementation(
          async (jwt: string, params: { offset?: string }) => {
            if (params.offset === offset) {
              await new Promise<void>((resolve) => (finish = resolve));
            }
            return read(jwt, params);
          }
        );
        return () => finish();
      };

      it('loads each page to the end without user action', async () => {
        await seedPages();
        const { result } = await renderOpen('history');
        expect(result.current.open).toMatchObject({
          nextOffset: undefined,
          isLoadingMore: false,
        });
        expect(result.current.open?.items).toHaveLength(5);
        expect(offsets()).toEqual([undefined, '2', '4']);
      });

      it('asks for 100 records in each page after the first', async () => {
        await renderOpen('history');
        expect(mockAuthClient.syncDataRecords.mock.lastCall[1]).toMatchObject({
          offset: '2',
          limit: 100,
        });
      });

      it('halves the limit of 100 when the server says that a page is too large', async () => {
        const view = await renderLoaded();
        mockAuthClient.syncDataRecords.mockClear();
        mockAuthClient.syncDataRecords
          .mockResolvedValueOnce({ records: [], nextOffset: '2' })
          .mockRejectedValueOnce(TOO_LARGE);
        await act(() => view.result.current.openCollection('history'));
        expect(
          mockAuthClient.syncDataRecords.mock.calls.map(
            ([, params]) => params.limit
          )
        ).toEqual([undefined, 100, 50]);
      });

      it('shows the first page while the rest loads', async () => {
        const finish = holdRead('2');
        const view = await renderLoaded();
        let opened: Promise<unknown> = Promise.resolve();
        await act(async () => {
          opened = view.result.current.openCollection('history');
        });
        await waitFor(() =>
          expect(view.result.current.open).toMatchObject({
            status: 'ready',
            isLoadingMore: true,
            items: [{ id: 'h1' }],
          })
        );
        await act(async () => {
          finish();
          await opened;
        });
      });

      it('stops when the user leaves the collection', async () => {
        await seedPages();
        const finish = holdRead('2');
        const view = await renderLoaded();
        let opened: Promise<unknown> = Promise.resolve();
        await act(async () => {
          opened = view.result.current.openCollection('history');
        });
        await waitFor(() => expect(offsets()).toEqual([undefined, '2']));
        act(() => view.result.current.closeCollection());
        await act(async () => {
          finish();
          await opened;
        });
        expect(offsets()).toEqual([undefined, '2']);
        expect(view.result.current.open).toBeUndefined();
      });

      it('stops when the page locks', async () => {
        await seedPages();
        const finish = holdRead('2');
        const view = await renderLoaded();
        let opened: Promise<unknown> = Promise.resolve();
        await act(async () => {
          opened = view.result.current.openCollection('history');
        });
        await waitFor(() => expect(offsets()).toEqual([undefined, '2']));
        act(() => hideTab(true));
        await act(async () => {
          finish();
          await opened;
        });
        hideTab(false);
        expect(offsets()).toEqual([undefined, '2']);
        expect(view.result.current.status).toBe('locked');
      });

      it('stops after unmount', async () => {
        await seedPages();
        const finish = holdRead('2');
        const view = await renderLoaded();
        let opened: Promise<unknown> = Promise.resolve();
        await act(async () => {
          opened = view.result.current.openCollection('history');
        });
        await waitFor(() => expect(offsets()).toEqual([undefined, '2']));
        view.unmount();
        finish();
        await opened;
        expect(offsets()).toEqual([undefined, '2']);
      });

      it('stops at a page that fails, reports it, and keeps the next offset for a new try', async () => {
        await seedPages();
        const view = await renderLoaded();
        const read = mockAuthClient.syncDataRecords.getMockImplementation()!;
        mockAuthClient.syncDataRecords.mockImplementation(
          async (jwt: string, params: { offset?: string }) => {
            if (params.offset === '4') {
              return Promise.reject({ errno: ERRNO.BACKEND_SERVICE_FAILURE });
            }
            return read(jwt, params);
          }
        );
        let outcome;
        await act(async () => {
          outcome = await view.result.current.openCollection('history');
        });
        expect(outcome).toBe('failed');
        expect(offsets()).toEqual([undefined, '2', '4']);
        expect(view.result.current.open).toMatchObject({
          status: 'ready',
          nextOffset: '4',
          isLoadingMore: false,
        });
      });

      it('loads the rest from the next offset when the user asks for more after a failure', async () => {
        await seedPages();
        const view = await renderLoaded();
        mockAuthClient.syncDataRecords
          .mockImplementationOnce(
            mockAuthClient.syncDataRecords.getMockImplementation()!
          )
          .mockRejectedValueOnce({ errno: ERRNO.BACKEND_SERVICE_FAILURE });
        await act(() => view.result.current.openCollection('history'));
        await act(() => view.result.current.loadMore());
        expect(view.result.current.open?.nextOffset).toBeUndefined();
        expect(view.result.current.open?.items).toHaveLength(5);
      });

      it('does not report a page that fails after the user left the collection', async () => {
        const view = await renderLoaded();
        let fail = () => {};
        const read = mockAuthClient.syncDataRecords.getMockImplementation()!;
        mockAuthClient.syncDataRecords.mockImplementation(
          async (jwt: string, params: { offset?: string }) => {
            if (params.offset === '2') {
              await new Promise<void>((_, reject) => {
                fail = () => reject({ errno: ERRNO.BACKEND_SERVICE_FAILURE });
              });
            }
            return read(jwt, params);
          }
        );
        let opened: Promise<unknown> = Promise.resolve();
        await act(async () => {
          opened = view.result.current.openCollection('history');
        });
        await waitFor(() =>
          expect(view.result.current.open?.isLoadingMore).toBe(true)
        );
        act(() => view.result.current.closeCollection());
        fail();
        await expect(opened).resolves.toBe('ok');
      });
    });

    describe('a collection that is too large to load in full', () => {
      it('loads only the first page', async () => {
        const { result } = await renderPaged('history');
        expect(mockAuthClient.syncDataRecords).toHaveBeenLastCalledWith(
          MOCK_JWT,
          {
            clientState: syncKeys.clientState,
            collection: 'history',
            offset: undefined,
          }
        );
        expect(result.current.open?.nextOffset).toBe('2');
      });

      it('loads one page for each request for more', async () => {
        await seed(
          'history',
          Array.from({ length: 5 }, (_, i) => ({ id: `more${i}` }))
        );
        const { result } = await renderPaged('history');
        await act(() => result.current.loadMore());
        expect(result.current.open?.nextOffset).toBe('4');
      });
    });

    it('shows the collection error state when the records do not load', async () => {
      const view = await renderLoaded();
      mockAuthClient.syncDataRecords.mockRejectedValueOnce({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
      });
      await act(() => view.result.current.openCollection('history'));
      expect(view.result.current.open?.status).toBe('error');
    });

    it('leaves out and counts a record that does not decrypt', async () => {
      store.history.set('h1', await encryptRecord({ id: 'h1' }, syncKeys));
      const { result } = await renderPaged('history');
      expect(result.current.open?.items).toEqual([]);
      expect(result.current.open?.unreadable).toBe(1);
    });

    it('leaves out and counts a record whose payload is not JSON', async () => {
      store.history.set('h1', 'not json');
      const { result } = await renderPaged('history');
      expect(result.current.open).toMatchObject({ items: [], unreadable: 1 });
    });

    it('leaves out and counts records that the server gives under the id of another record', async () => {
      swap('bookmarks', 'b1', 'b2');
      const { result } = await renderPaged('bookmarks');
      expect(result.current.open).toMatchObject({ items: [], unreadable: 2 });
    });

    it('adds the unreadable records of the next page to the count', async () => {
      store.history.set('h3', 'not json');
      const { result } = await renderOpen('history');
      await act(() => result.current.loadMore());
      expect(result.current.open?.unreadable).toBe(1);
    });

    it('does not count a tombstone as unreadable', async () => {
      const { result } = await renderOpen('history');
      expect(result.current.open?.unreadable).toBe(0);
    });

    it('drops the items when the collection closes', async () => {
      const { result } = await renderOpen('history');
      act(() => result.current.closeCollection());
      expect(result.current.open).toBeUndefined();
    });

    it('keeps nothing from a read that ends after the collection closed', async () => {
      const view = await renderLoaded();
      let finish = () => {};
      const read = mockAuthClient.syncDataRecords.getMockImplementation()!;
      mockAuthClient.syncDataRecords.mockImplementationOnce(
        async (...args: unknown[]) => {
          await new Promise<void>((resolve) => (finish = resolve));
          return read(...args);
        }
      );
      let opened: Promise<unknown> = Promise.resolve();
      act(() => {
        opened = view.result.current.openCollection('passwords');
      });
      act(() => view.result.current.closeCollection());
      await act(async () => {
        finish();
        await opened;
      });
      expect(view.result.current.open).toBeUndefined();
      await expect(view.result.current.revealSecret('p1')).resolves.toBe(
        undefined
      );
    });
  });

  describe('secrets', () => {
    it('gives an item a flag in place of the password', async () => {
      const { result } = await renderOpen('passwords');
      expect(result.current.open?.items).toEqual([
        {
          id: 'p1',
          title: 'https://example.com',
          subtitle: 'test-user',
          hasSecret: true,
          deletable: true,
        },
      ]);
    });

    it('holds no password in its state', async () => {
      const { result } = await renderOpen('passwords');
      expect(JSON.stringify(result.current)).not.toContain(MOCK_PASSWORD);
    });

    it('decrypts the password of one item on request', async () => {
      const { result } = await renderOpen('passwords');
      await expect(result.current.revealSecret('p1')).resolves.toBe(
        MOCK_PASSWORD
      );
    });

    it('gives no secret for an item without one', async () => {
      const { result } = await renderOpen('history');
      await expect(result.current.revealSecret('h1')).resolves.toBeUndefined();
    });

    it('gives no secret after the collection closes', async () => {
      const { result } = await renderOpen('passwords');
      act(() => result.current.closeCollection());
      await expect(result.current.revealSecret('p1')).resolves.toBeUndefined();
    });

    it('gives no secret after the item is deleted', async () => {
      const { result } = await renderOpen('passwords');
      await act(() => result.current.deleteItems('passwords', ['p1']));
      await expect(result.current.revealSecret('p1')).resolves.toBeUndefined();
    });
  });

  describe('lock', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => {
      hideTab(false);
      jest.useRealTimers();
    });

    it('locks after 5 minutes without input', async () => {
      const { result } = await renderOpen('passwords');
      act(() => {
        jest.advanceTimersByTime(IDLE_LOCK_MS);
      });
      expect(result.current).toMatchObject({
        status: 'locked',
        wasLocked: true,
        open: undefined,
        collections: [],
      });
    });

    it('stays unlocked just before 5 minutes without input', async () => {
      const { result } = await renderOpen('passwords');
      act(() => {
        jest.advanceTimersByTime(IDLE_LOCK_MS - 1);
      });
      expect(result.current.status).toBe('ready');
    });

    it.each(['keydown', 'pointerdown', 'pointermove', 'wheel', 'scroll'])(
      'starts the 5 minutes again on a %s event',
      async (type) => {
        const { result } = await renderOpen('passwords');
        act(() => {
          jest.advanceTimersByTime(IDLE_LOCK_MS - 1);
          document.dispatchEvent(new Event(type));
          jest.advanceTimersByTime(IDLE_LOCK_MS - 1);
        });
        expect(result.current.status).toBe('ready');
        act(() => {
          jest.advanceTimersByTime(1);
        });
        expect(result.current.status).toBe('locked');
      }
    );

    it('locks when the tab hides', async () => {
      const { result } = await renderOpen('passwords');
      act(() => hideTab(true));
      expect(result.current).toMatchObject({
        status: 'locked',
        wasLocked: true,
        open: undefined,
      });
    });

    it('stays unlocked when the tab shows again', async () => {
      const { result } = await renderOpen('passwords');
      act(() => hideTab(false));
      expect(result.current.status).toBe('ready');
    });

    it('cannot decrypt a secret or read records after the lock', async () => {
      const { result } = await renderOpen('passwords');
      const { revealSecret, openCollection } = result.current;
      act(() => hideTab(true));
      mockAuthClient.syncDataRecords.mockClear();
      await expect(revealSecret('p1')).resolves.toBeUndefined();
      await act(() => openCollection('passwords'));
      expect(mockAuthClient.syncDataRecords).not.toHaveBeenCalled();
    });

    it('locks on the next input when the clock is past 5 minutes and the timer did not run', async () => {
      const { result } = await renderOpen('passwords');
      // The clock moves and the timers do not, the way they do while a computer sleeps.
      jest.setSystemTime(Date.now() + IDLE_LOCK_MS);
      act(() => {
        document.dispatchEvent(new Event('keydown'));
      });
      expect(result.current.status).toBe('locked');
    });

    it.each([
      ['the tab shows again', () => hideTab(false)],
      [
        'the window gets the focus',
        () => window.dispatchEvent(new Event('focus')),
      ],
    ])('locks when %s and the clock is past 5 minutes', async (_when, wake) => {
      const { result } = await renderOpen('passwords');
      jest.setSystemTime(Date.now() + IDLE_LOCK_MS);
      act(() => {
        wake();
      });
      expect(result.current.status).toBe('locked');
    });

    describe('while the page loads', () => {
      /** Starts a load that waits for the list of collections, and gives the call that ends the wait. */
      const startLoad = async () => {
        const view = renderSyncData();
        await act(() => view.result.current.unlock('hunter22'));
        let respond!: (error?: unknown) => void;
        mockAuthClient.syncDataCollections.mockImplementationOnce(
          () =>
            new Promise((resolve, reject) => {
              respond = (error) =>
                error ? reject(error) : resolve({ collections: [] });
            })
        );
        let loading!: Promise<void>;
        await act(async () => {
          loading = view.result.current.load();
        });
        return { ...view, respond, loading };
      };

      it('stays locked when the server answers after the lock', async () => {
        const { result, respond, loading } = await startLoad();
        act(() => hideTab(true));
        await act(async () => {
          respond();
          await loading;
        });
        expect(result.current).toMatchObject({
          status: 'locked',
          wasLocked: true,
          collections: [],
        });
      });

      it('stays locked when the server fails after the lock', async () => {
        const { result, respond, loading } = await startLoad();
        act(() => hideTab(true));
        await act(async () => {
          respond({ errno: ERRNO.BACKEND_SERVICE_FAILURE });
          await loading;
        });
        expect(result.current.status).toBe('locked');
      });
    });

    describe('during a delete', () => {
      /** Locks the page after the first record encryption of the delete, before the write. */
      const lockAfterEncryption = () => {
        const encrypt = crypto.subtle.encrypt.bind(crypto.subtle);
        jest
          .spyOn(crypto.subtle, 'encrypt')
          .mockImplementationOnce(async (...args) => {
            const result = await encrypt(...args);
            hideTab(true);
            return result;
          });
      };

      afterEach(() => jest.restoreAllMocks());

      it.each([
        ['history', 'h1'],
        ['bookmarks', 'b1'],
      ])(
        'writes no %s record when the page locks between the encryption and the write',
        async (collection, id) => {
          const { result } = await renderOpen(collection);
          lockAfterEncryption();
          await act(() => result.current.deleteItems(collection, [id]));
          expect(mockAuthClient.syncDataWriteRecords).not.toHaveBeenCalled();
        }
      );

      it('reports the delete that the lock stopped as gated', async () => {
        const { result } = await renderOpen('history');
        lockAfterEncryption();
        let outcome;
        await act(async () => {
          outcome = await result.current.deleteItems('history', ['h1']);
        });
        expect(outcome).toBe('gated');
      });

      it('writes nothing when the page locks during the parent folder read', async () => {
        const { result } = await renderOpen('bookmarks');
        const read = mockAuthClient.syncDataRecords.getMockImplementation()!;
        mockAuthClient.syncDataRecords.mockImplementationOnce(
          async (...args) => {
            hideTab(true);
            return read(...args);
          }
        );
        await act(() => result.current.deleteItems('bookmarks', ['b1']));
        expect(mockAuthClient.syncDataWriteRecords).not.toHaveBeenCalled();
      });

      describe('with two batches', () => {
        const ids = Array.from({ length: 101 }, (_, i) => `h${i + 10}`);
        const lockDuringFirstWrite = () => {
          const write =
            mockAuthClient.syncDataWriteRecords.getMockImplementation()!;
          mockAuthClient.syncDataWriteRecords.mockImplementationOnce(
            async (...args) => {
              hideTab(true);
              return write(...args);
            }
          );
        };

        it('stops before the next batch when the page locks during a write', async () => {
          const { result } = await renderOpen('history');
          lockDuringFirstWrite();
          await act(() => result.current.deleteItems('history', ids));
          expect(mockAuthClient.syncDataWriteRecords).toHaveBeenCalledTimes(1);
        });

        it('does not report success when the page locks during a write', async () => {
          const { result } = await renderOpen('history');
          lockDuringFirstWrite();
          let outcome;
          await act(async () => {
            outcome = await result.current.deleteItems('history', ids);
          });
          expect(outcome).toBe('gated');
        });
      });

      it('does not report success when the page locks during the last write', async () => {
        const { result } = await renderOpen('history');
        const write =
          mockAuthClient.syncDataWriteRecords.getMockImplementation()!;
        mockAuthClient.syncDataWriteRecords.mockImplementationOnce(
          async (...args) => {
            hideTab(true);
            return write(...args);
          }
        );
        let outcome;
        await act(async () => {
          outcome = await result.current.deleteItems('history', ['h1']);
        });
        expect(outcome).toBe('gated');
      });
    });

    it('reports an action that the lock interrupted as gated, not failed', async () => {
      const { result } = await renderOpen('history');
      act(() => hideTab(true));
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteCollection('history');
      });
      expect(outcome).toBe('gated');
    });

    it('does not say that the page was locked before the first unlock', () => {
      const { result } = renderSyncData();
      act(() => {
        jest.advanceTimersByTime(IDLE_LOCK_MS);
      });
      expect(result.current.wasLocked).toBe(false);
    });

    it('clears the locked message after the next unlock and load', async () => {
      const { result } = await renderLoaded();
      act(() => hideTab(true));
      act(() => hideTab(false));
      await act(() => result.current.unlock('hunter22'));
      await act(() => result.current.load());
      expect(result.current).toMatchObject({
        status: 'ready',
        wasLocked: false,
      });
    });
  });

  describe('deleteItems', () => {
    it('writes a tombstone that decrypts to the id and deleted', async () => {
      const { result } = await renderOpen('history');
      await act(() => result.current.deleteItems('history', ['h1']));
      await expect(stored('history', 'h1')).resolves.toEqual({
        id: 'h1',
        deleted: true,
      });
    });

    const count = (result: { current: ReturnType<typeof useSyncData> }) =>
      result.current.collections.find((c) => c.name === 'history')?.count;

    it('leaves tombstones out of the count of a collection that loaded to its end', async () => {
      const { result } = await renderOpen('history');
      expect(count(result)).toBe(2);
    });

    it('takes a deleted item out of the count', async () => {
      const { result } = await renderOpen('history');
      await act(() => result.current.deleteItems('history', ['h1']));
      expect(count(result)).toBe(1);
    });

    it('removes the deleted item from the open collection', async () => {
      const { result } = await renderOpen('bookmarks');
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('bookmarks', ['b1']);
      });
      expect(outcome).toBe('ok');
      expect(result.current.open?.items.map((i) => i.id)).toEqual(['b2']);
    });

    it('fetches the parent folder of a bookmark by id', async () => {
      const { result } = await renderOpen('bookmarks');
      await act(() => result.current.deleteItems('bookmarks', ['b1']));
      expect(mockAuthClient.syncDataRecords).toHaveBeenCalledWith(MOCK_JWT, {
        clientState: syncKeys.clientState,
        collection: 'bookmarks',
        ids: ['toolbar'],
      });
    });

    it('sends the collection time of the folder read as the conflict check of the bookmark write', async () => {
      const { result } = await renderOpen('bookmarks');
      await act(() => result.current.deleteItems('bookmarks', ['b1']));
      expect(mockAuthClient.syncDataWriteRecords).toHaveBeenCalledWith(
        MOCK_JWT,
        expect.objectContaining({ ifUnmodifiedSince: MOCK_LAST_MODIFIED })
      );
    });

    it('sends no conflict check with a write that has no folder', async () => {
      const { result } = await renderOpen('history');
      await act(() => result.current.deleteItems('history', ['h1']));
      expect(
        mockAuthClient.syncDataWriteRecords.mock.calls[0][1]
      ).not.toHaveProperty('ifUnmodifiedSince');
    });

    it('reads the folder again and writes once more after a conflict', async () => {
      const { result } = await renderOpen('bookmarks');
      mockAuthClient.syncDataWriteRecords.mockImplementationOnce(async () => {
        // Another device adds a bookmark between the read and the write.
        store.bookmarks.set(
          'toolbar',
          await encryptRecord(
            {
              id: 'toolbar',
              type: 'folder',
              title: 'Bookmarks toolbar',
              parentid: 'places',
              children: ['b1', 'b2', 'b3', 'b4'],
            },
            mockBundle()
          )
        );
        throw CONFLICT;
      });
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('bookmarks', ['b1']);
      });
      expect(outcome).toBe('ok');
      expect(mockAuthClient.syncDataWriteRecords).toHaveBeenCalledTimes(2);
      await expect(stored('bookmarks', 'toolbar')).resolves.toMatchObject({
        children: ['b2', 'b3', 'b4'],
      });
    });

    it('fails, and keeps the item, after a second conflict', async () => {
      const { result } = await renderPaged('bookmarks');
      mockAuthClient.syncDataWriteRecords.mockRejectedValue(CONFLICT);
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('bookmarks', ['b1']);
      });
      expect(outcome).toBe('failed');
      expect(mockAuthClient.syncDataWriteRecords).toHaveBeenCalledTimes(2);
      expect(result.current.open?.items.map((i) => i.id)).toEqual(['b1', 'b2']);
    });

    it('fails without a write when the server gives another record as the parent folder', async () => {
      store.bookmarks.set(
        'toolbar',
        await encryptRecord(
          { id: 'menu', type: 'folder', parentid: 'places', children: ['b1'] },
          mockBundle()
        )
      );
      const { result } = await renderOpen('bookmarks');
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('bookmarks', ['b1']);
      });
      expect(outcome).toBe('failed');
      expect(mockAuthClient.syncDataWriteRecords).not.toHaveBeenCalled();
    });

    it('writes no tombstone for a bookmark that the server gave under another id', async () => {
      swap('bookmarks', 'b1', 'b2');
      const { result } = await renderOpen('bookmarks');
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('bookmarks', ['b1']);
      });
      expect(outcome).toBe('failed');
      expect(mockAuthClient.syncDataWriteRecords).not.toHaveBeenCalled();
    });

    it('fails without a write when the folder read gives no collection time', async () => {
      const { result } = await renderOpen('bookmarks');
      mockAuthClient.syncDataRecords.mockResolvedValueOnce({
        records: [{ id: 'toolbar', payload: store.bookmarks.get('toolbar')! }],
      });
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('bookmarks', ['b1']);
      });
      expect(outcome).toBe('failed');
      expect(mockAuthClient.syncDataWriteRecords).not.toHaveBeenCalled();
    });

    it('fails without a write when the folder read does not end', async () => {
      const { result } = await renderOpen('bookmarks');
      mockAuthClient.syncDataRecords.mockClear();
      mockAuthClient.syncDataRecords.mockResolvedValue({
        records: [],
        nextOffset: '1',
        lastModified: MOCK_LAST_MODIFIED,
      });
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('bookmarks', ['b1']);
      });
      expect(outcome).toBe('failed');
      expect(mockAuthClient.syncDataRecords).toHaveBeenCalledTimes(101);
      expect(mockAuthClient.syncDataWriteRecords).not.toHaveBeenCalled();
    });

    it('refuses a bookmark delete of more than 99 bookmarks, without a write', async () => {
      const ids = Array.from({ length: 100 }, (_, i) => `many${i}`);
      await seed(
        'bookmarks',
        ids.map((id) => ({
          id,
          type: 'bookmark',
          title: 'Fake',
          bmkUri: 'https://example.com/',
          parentid: 'toolbar',
        }))
      );
      store.bookmarks.set(
        'toolbar',
        await encryptRecord(
          { id: 'toolbar', type: 'folder', parentid: 'places', children: ids },
          mockBundle()
        )
      );
      const { result } = await renderOpen('bookmarks');
      while (result.current.open?.nextOffset) {
        await act(() => result.current.loadMore());
      }
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('bookmarks', ids);
      });
      expect(outcome).toBe('tooMany');
      expect(mockAuthClient.syncDataWriteRecords).not.toHaveBeenCalled();
    });

    it('refuses a bookmark delete that does not fit one request of the server, without a write', async () => {
      const folders = ['f1', 'f2', 'f3'];
      await seed(
        'bookmarks',
        folders.map((parentid, i) => ({
          id: `big${i}`,
          type: 'bookmark',
          title: 'Fake',
          bmkUri: 'https://example.com/',
          parentid,
        }))
      );
      for (const [i, id] of folders.entries()) {
        store.bookmarks.set(
          id,
          await encryptRecord(
            {
              id,
              type: 'folder',
              parentid: 'places',
              // About 160 KB for each folder after encryption.
              children: [`big${i}`, ...Array(4000).fill('x'.repeat(27))],
            },
            mockBundle()
          )
        );
      }
      const { result } = await renderOpen('bookmarks');
      await act(() => result.current.loadMore());
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('bookmarks', [
          'big0',
          'big1',
          'big2',
        ]);
      });
      expect(outcome).toBe('tooMany');
      expect(mockAuthClient.syncDataWriteRecords).not.toHaveBeenCalled();
    });

    it('writes the folders and the tombstones of a bookmark delete in one request with the conflict check', async () => {
      const { result } = await renderOpen('bookmarks');
      await act(() => result.current.deleteItems('bookmarks', ['b1', 'b2']));
      expect(mockAuthClient.syncDataWriteRecords).toHaveBeenCalledTimes(1);
      expect(mockAuthClient.syncDataWriteRecords).toHaveBeenCalledWith(
        MOCK_JWT,
        {
          clientState: syncKeys.clientState,
          collection: 'bookmarks',
          records: [
            { id: 'toolbar', payload: expect.any(String) },
            { id: 'b1', payload: expect.any(String) },
            { id: 'b2', payload: expect.any(String) },
          ],
          ifUnmodifiedSince: MOCK_LAST_MODIFIED,
        }
      );
    });

    it('refreshes the count and the size of the collection from the server, without the tombstones', async () => {
      const { result } = await renderOpen('history');
      mockAuthClient.syncDataCollections.mockResolvedValue({
        collections: [
          { name: 'history', modified: MOCK_MODIFIED, count: 5, usageKb: 0.4 },
        ],
      });
      await act(() => result.current.deleteItems('history', ['h1']));
      expect(result.current.collections).toEqual([
        {
          name: 'history',
          modified: MOCK_MODIFIED,
          count: 3,
          usageKb: 0.4,
          canDeleteItems: true,
        },
      ]);
    });

    it('writes the bookmark tombstone and the folder without the child', async () => {
      const { result } = await renderOpen('bookmarks');
      await act(() => result.current.deleteItems('bookmarks', ['b1']));
      await expect(stored('bookmarks', 'b1')).resolves.toEqual({
        id: 'b1',
        deleted: true,
      });
      await expect(stored('bookmarks', 'toolbar')).resolves.toEqual({
        id: 'toolbar',
        type: 'folder',
        title: 'Bookmarks toolbar',
        parentid: 'places',
        children: ['b2', 'b3'],
      });
    });

    it('removes each deleted bookmark from a folder that they share', async () => {
      const { result } = await renderOpen('bookmarks');
      await act(() => result.current.deleteItems('bookmarks', ['b1', 'b2']));
      await expect(stored('bookmarks', 'toolbar')).resolves.toMatchObject({
        children: ['b3'],
      });
      expect(mockAuthClient.syncDataWriteRecords).toHaveBeenCalledTimes(1);
    });

    describe('with more items than one write takes', () => {
      const ids = Array.from({ length: 250 }, (_, i) => `many${i}`);
      const sizes = () =>
        mockAuthClient.syncDataWriteRecords.mock.calls.map(
          ([, params]) => params.records.length
        );

      it('sends writes of at most 100 records', async () => {
        const { result } = await renderOpen('history');
        await act(() => result.current.deleteItems('history', ids));
        expect(sizes()).toEqual([100, 100, 50]);
      });

      it('reports the number of deleted items after each write', async () => {
        const { result } = await renderOpen('history');
        const onProgress = jest.fn();
        await act(() => result.current.deleteItems('history', ids, onProgress));
        expect(onProgress.mock.calls).toEqual([[100], [200], [250]]);
      });

      it('stops at the first write that the server rejects, and keeps what it deleted', async () => {
        const { result } = await renderOpen('history');
        const write =
          mockAuthClient.syncDataWriteRecords.getMockImplementation()!;
        mockAuthClient.syncDataWriteRecords
          .mockImplementationOnce(write)
          .mockRejectedValueOnce({ errno: ERRNO.BACKEND_SERVICE_FAILURE });
        const onProgress = jest.fn();
        let outcome;
        await act(async () => {
          outcome = await result.current.deleteItems(
            'history',
            ['h1', ...ids],
            onProgress
          );
        });
        expect(outcome).toBe('failed');
        expect(sizes()).toEqual([100, 100]);
        expect(onProgress.mock.calls).toEqual([[100]]);
        expect(result.current.open?.items.map((i) => i.id)).toEqual(['h3']);
      });

      it('stops at the first write in which the server refuses a record', async () => {
        const { result } = await renderOpen('history');
        mockAuthClient.syncDataWriteRecords.mockResolvedValueOnce({
          success: ids.slice(0, 99),
          failed: { many99: 'invalid' },
        });
        const onProgress = jest.fn();
        let outcome;
        await act(async () => {
          outcome = await result.current.deleteItems(
            'history',
            ids,
            onProgress
          );
        });
        expect(outcome).toBe('failed');
        expect(sizes()).toEqual([100]);
        expect(onProgress.mock.calls).toEqual([[99]]);
      });
    });

    it('fails, and keeps the item, when the server refuses the record', async () => {
      mockAuthClient.syncDataWriteRecords.mockResolvedValue({
        success: [],
        failed: { h1: 'invalid' },
      });
      const { result } = await renderPaged('history');
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('history', ['h1']);
      });
      expect(outcome).toBe('failed');
      expect(result.current.open?.items.map((i) => i.id)).toEqual(['h1']);
    });

    it('fails without a write when the parent folder is not on the server', async () => {
      store.bookmarks.delete('toolbar');
      const { result } = await renderOpen('bookmarks');
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('bookmarks', ['b1']);
      });
      expect(outcome).toBe('failed');
      expect(mockAuthClient.syncDataWriteRecords).not.toHaveBeenCalled();
    });

    it('writes more than 100 tombstones in batches of 100', async () => {
      const ids = Array.from({ length: 101 }, (_, i) => `h${i + 10}`);
      const { result } = await renderOpen('history');
      await act(() => result.current.deleteItems('history', ids));
      expect(
        mockAuthClient.syncDataWriteRecords.mock.calls.map(
          ([, params]) => params.records.length
        )
      ).toEqual([100, 1]);
    });
  });

  describe('deleteCollection', () => {
    it('deletes the server copy of the collection', async () => {
      const { result } = await renderLoaded();
      await act(() => result.current.deleteCollection('tabs'));
      expect(mockAuthClient.syncDataDestroyCollection).toHaveBeenCalledWith(
        MOCK_JWT,
        { clientState: syncKeys.clientState, collection: 'tabs' }
      );
    });

    it('refreshes the list and closes the deleted collection', async () => {
      const { result } = await renderOpen('tabs');
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteCollection('tabs');
      });
      expect(outcome).toBe('ok');
      expect(result.current.collections.map((c) => c.name)).toEqual([
        'history',
        'passwords',
        'bookmarks',
      ]);
      expect(result.current.open).toBeUndefined();
    });

    it.each(['clients', 'Prefs'])(
      'fails without a server call for "%s", which the server refuses',
      async (name) => {
        const { result } = await renderLoaded();
        let outcome;
        await act(async () => {
          outcome = await result.current.deleteCollection(name);
        });
        expect(outcome).toBe('failed');
        expect(mockAuthClient.syncDataDestroyCollection).not.toHaveBeenCalled();
      }
    );

    it('fails and keeps the collection when the server fails', async () => {
      mockAuthClient.syncDataDestroyCollection.mockRejectedValue({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
      });
      const { result } = await renderLoaded();
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteCollection('tabs');
      });
      expect(outcome).toBe('failed');
      expect(result.current.collections.map((c) => c.name)).toContain('tabs');
    });
  });

  describe('gates', () => {
    it('drops the MFA token when the server says that it is invalid or expired', async () => {
      const removeToken = jest.spyOn(JwtTokenCache, 'removeToken');
      const { result } = await renderLoaded();
      mockAuthClient.syncDataDestroyCollection.mockRejectedValue({
        errno: ERRNO.INVALID_MFA_TOKEN,
      });
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteCollection('tabs');
      });
      expect(outcome).toBe('gated');
      expect(removeToken).toHaveBeenCalledWith('session-token', 'sync_data');
      removeToken.mockRestore();
    });

    it('returns to the password step when the server asks for a password reauth', async () => {
      const { result } = await renderOpen('history');
      mockAuthClient.syncDataWriteRecords.mockRejectedValue({
        errno: ERRNO.PASSWORD_REAUTH_REQUIRED,
      });
      let outcome;
      await act(async () => {
        outcome = await result.current.deleteItems('history', ['h1']);
      });
      expect(outcome).toBe('gated');
      expect(result.current.status).toBe('locked');
      expect(result.current.wasLocked).toBe(true);
      expect(result.current.open).toBeUndefined();
    });

    it('cannot read records after a password reauth error, because the keys are zeroed', async () => {
      const { result } = await renderPaged('history');
      mockAuthClient.syncDataRecords.mockRejectedValueOnce({
        errno: ERRNO.PASSWORD_REAUTH_REQUIRED,
      });
      await act(() => result.current.loadMore());
      mockAuthClient.syncDataRecords.mockClear();
      await act(() => result.current.openCollection('history'));
      expect(mockAuthClient.syncDataRecords).not.toHaveBeenCalled();
    });

    it('returns to the password step when the load needs a password reauth', async () => {
      mockAuthClient.syncDataCollections.mockRejectedValue({
        errno: ERRNO.PASSWORD_REAUTH_REQUIRED,
      });
      const { result } = await renderLoaded();
      expect(result.current.status).toBe('locked');
    });
  });

  describe('key material', () => {
    it('sends no key to the server in a full view and delete flow', async () => {
      const { result } = await renderOpen('bookmarks');
      await act(() => result.current.deleteItems('bookmarks', ['b1']));
      await act(() => result.current.deleteCollection('tabs'));

      const sent = JSON.stringify(
        [
          mockAuthClient.syncDataCollections,
          mockAuthClient.syncDataRecords,
          mockAuthClient.syncDataWriteRecords,
          mockAuthClient.syncDataDestroyCollection,
        ].map((fn) => fn.mock.calls)
      );
      for (const secret of [
        MOCK_KB_HEX,
        MOCK_ENC_KEY_B64,
        MOCK_HMAC_KEY_B64,
        Buffer.from(syncKeys.encKey).toString('base64'),
        Buffer.from(syncKeys.encKey).toString('hex'),
        Buffer.from(syncKeys.hmacKey).toString('base64'),
        Buffer.from(syncKeys.hmacKey).toString('hex'),
      ]) {
        expect(sent).not.toContain(secret);
      }
    });

    it('cannot read records after unmount, because the keys are zeroed', async () => {
      const { result, unmount } = await renderLoaded();
      const { openCollection } = result.current;
      unmount();
      mockAuthClient.syncDataRecords.mockClear();
      await act(() => openCollection('history').catch(() => {}));
      expect(mockAuthClient.syncDataRecords).not.toHaveBeenCalled();
    });
  });
});
