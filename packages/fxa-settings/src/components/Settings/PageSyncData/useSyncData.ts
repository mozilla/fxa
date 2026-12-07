/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  MutableRefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ERRNO } from '@fxa/accounts/errors';
import { hexToUint8 } from 'fxa-auth-client/lib/utils';
import { sessionToken } from '../../../lib/cache';
import { useMfaErrorHandler } from '../../../lib/hooks';
import { reauthForKeys } from '../../../lib/recovery-key';
import {
  canDeleteCollection,
  canDeleteItem,
  decodeRecord,
  decodeSecret,
  decryptRecord,
  deriveSyncKeys,
  HIDDEN_COLLECTIONS,
  ITEM_DELETE_COLLECTIONS,
  KeyBundle,
  parseCryptoKeys,
  planBookmarkDelete,
  RecordWrite,
  SyncKeys,
  tombstone,
} from '../../../lib/sync-data';
import { useAccount, useAuthClient } from '../../../models';
import {
  LOAD_ALL_MAX_ITEMS,
  SyncDataCollectionSummary,
  SyncDataItem,
} from './types';

export type SyncDataStatus =
  | 'locked'
  | 'loading'
  | 'ready'
  | 'keyMismatch'
  | 'error';

/**
 * `gated` means the user went back to the MFA or the password step.
 * `tooMany` means that the bookmark delete does not fit one server write.
 */
export type SyncDataActionResult = 'ok' | 'failed' | 'gated' | 'tooMany';

export type SyncDataOpenCollection = {
  name: string;
  items: SyncDataItem[];
  status: 'loading' | 'ready' | 'error';
  nextOffset?: string;
  isLoadingMore: boolean;
  /** Loaded records that the page cannot read: a bad HMAC, bad JSON, or an id that is not the storage id. */
  unreadable: number;
};

type BookmarkRecord = Record<string, unknown> & { id: string };
type Keys = {
  sync?: SyncKeys;
  /** Per collection, from `crypto/keys`. `DEFAULT_BUNDLE` holds the default pair. */
  bundles: Map<string, KeyBundle>;
};

// The server accepts at most 100 ids or records in one call.
const BATCH = 100;
// The server accepts a request body of at most 512 KB. The rest is room for the JSON around the payloads.
const BATCH_BYTES = 400_000;
// The page size of the first retry after the server refuses its default page as too large.
const RETRY_LIMIT = 32;
// Not a valid collection name, so it cannot collide with one.
const DEFAULT_BUNDLE = '';
// A page has at least one of the at most `BATCH` folders of a read. A hostile server can give a next offset without end.
const MAX_FOLDER_PAGES = BATCH + 1;
const TOO_MANY = new Error('Delete does not fit one write');
const KEY_MISMATCH = { reason: 'sync_key_mismatch' };
export const IDLE_LOCK_MS = 5 * 60_000;
const INPUT_EVENTS = [
  'keydown',
  'pointerdown',
  'pointermove',
  'wheel',
  'touchstart',
  'scroll',
];

const chunks = <T>(list: T[]) =>
  Array.from({ length: Math.ceil(list.length / BATCH) }, (_, i) =>
    list.slice(i * BATCH, (i + 1) * BATCH)
  );

const writeBatches = (writes: RecordWrite[]) => {
  const batches: RecordWrite[][] = [[]];
  let bytes = 0;
  for (const write of writes) {
    // A payload is base64, hex and JSON punctuation, so its length is its byte count.
    const size = write.payload.length + write.id.length + 64;
    const last = batches[batches.length - 1];
    if (
      last.length === BATCH ||
      (last.length > 0 && bytes + size > BATCH_BYTES)
    ) {
      batches.push([write]);
      bytes = size;
    } else {
      last.push(write);
      bytes += size;
    }
  }
  return batches;
};

const wipeKeys = (keys: MutableRefObject<Keys>) => {
  const { sync, bundles } = keys.current;
  for (const bundle of [sync, ...bundles.values()]) {
    bundle?.encKey.fill(0);
    bundle?.hmacKey.fill(0);
  }
  keys.current = { bundles: new Map() };
};

const isKeyMismatch = (err: unknown) => {
  const { reason, message } = (err ?? {}) as Record<string, unknown>;
  return reason === 'sync_key_mismatch' || message === 'Bad HMAC';
};

const hasReason = (err: unknown, errno: number, reason: string) => {
  const error = (err ?? {}) as Record<string, unknown>;
  return error.errno === errno && error.reason === reason;
};
const isConflict = (err: unknown) =>
  hasReason(err, ERRNO.INVALID_PARAMETER, 'sync_conflict');
const isTooLarge = (err: unknown) =>
  hasReason(err, ERRNO.BACKEND_SERVICE_FAILURE, 'too_large');

/**
 * The data logic of the Sync data page. Key material stays in a ref, and the
 * server gets only `clientState` and ciphertext. Passwords and card numbers
 * stay encrypted until `revealSecret`. The page locks after `IDLE_LOCK_MS`
 * without input and when the tab hides.
 */
export const useSyncData = () => {
  const account = useAccount();
  const authClient = useAuthClient();
  const handleMfaError = useMfaErrorHandler();
  const [status, setStatus] = useState<SyncDataStatus>('locked');
  const [wasLocked, setWasLocked] = useState(false);
  const [collections, setCollections] = useState<SyncDataCollectionSummary[]>(
    []
  );
  const [open, setOpen] = useState<SyncDataOpenCollection>();
  const keys = useRef<Keys>({ bundles: new Map() });
  // Decrypted bookmark records of the open collection, for the delete plan.
  const bookmarks = useRef(new Map<string, BookmarkRecord>());
  // Ciphertext of the loaded records that have a password or a card number, by id.
  const secrets = useRef(new Map<string, string>());
  // Changes when the collection view closes, so a read that ends later keeps nothing.
  // `limit` is the page size that the server accepted after it refused a page as too large.
  // `live` counts the loaded records that are not tombstones.
  const view = useRef<{ limit?: number; live?: number }>({});
  // Tombstones per collection. The server counts them as records, and only this page can tell them apart.
  const [tombstones, setTombstones] = useState<Record<string, number>>({});

  const closeCollection = useCallback(() => {
    view.current = {};
    bookmarks.current.clear();
    secrets.current.clear();
    setOpen(undefined);
  }, []);

  /** Wipes the keys and the decrypted data, and goes back to the password step. */
  const lock = useCallback(() => {
    wipeKeys(keys);
    closeCollection();
    setCollections([]);
    setWasLocked(true);
    setStatus('locked');
  }, [closeCollection]);

  useEffect(() => {
    const held = [bookmarks.current, secrets.current];
    return () => {
      wipeKeys(keys);
      held.forEach((map) => map.clear());
    };
  }, []);

  const isUnlocked = status !== 'locked';
  useEffect(() => {
    if (!isUnlocked) {
      return;
    }
    // A timer does not count the time that the computer sleeps, so the clock decides too.
    let deadline = Date.now() + IDLE_LOCK_MS;
    let timer = setTimeout(lock, IDLE_LOCK_MS);
    const restart = () => {
      if (Date.now() >= deadline) {
        lock();
        return;
      }
      clearTimeout(timer);
      deadline = Date.now() + IDLE_LOCK_MS;
      timer = setTimeout(lock, IDLE_LOCK_MS);
    };
    const onVisibility = () => (document.hidden ? lock() : restart());
    INPUT_EVENTS.forEach((type) =>
      document.addEventListener(type, restart, { capture: true, passive: true })
    );
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('focus', restart);
    return () => {
      clearTimeout(timer);
      INPUT_EVENTS.forEach((type) =>
        document.removeEventListener(type, restart, { capture: true })
      );
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', restart);
    };
  }, [isUnlocked, lock]);

  const auth = () => ({
    jwt: account.getCachedJwtByScope('sync_data'),
    clientState: keys.current.sync!.clientState,
    held: keys.current,
  });

  /** Throws when the page locked after the caller read `held` from `keys.current`. A lock zeroes the key bytes of `held`. */
  const assertHeld = (held: Keys) => {
    if (keys.current !== held) {
      throw new Error('Locked');
    }
  };

  /**
   * Reads one page of records. A page that the server refuses as too large is
   * read again with a smaller limit, and `at` keeps that limit for the next page.
   */
  const readRecords = async (
    params: { collection: string; offset?: string; ids?: string[] },
    at?: { limit?: number }
  ) => {
    const { jwt, clientState, held } = auth();
    let limit = at?.limit;
    for (;;) {
      try {
        const page = await authClient.syncDataRecords(jwt, {
          clientState,
          ...params,
          ...(limit ? { limit } : {}),
        });
        assertHeld(held);
        if (at) {
          at.limit = limit;
        }
        return page;
      } catch (err) {
        if (!isTooLarge(err) || limit === 1) {
          throw err;
        }
        limit = limit ? Math.floor(limit / 2) : RETRY_LIMIT;
      }
    }
  };

  const bundleFor = (collection: string) => {
    const { bundles } = keys.current;
    const bundle = bundles.get(collection) ?? bundles.get(DEFAULT_BUNDLE);
    if (!bundle) {
      throw new Error('No Sync keys');
    }
    return bundle;
  };

  /** Returns true when the error sent the user back to the MFA or the password step. */
  const handleGateError = (err: unknown) => {
    if (handleMfaError(err)) {
      return true;
    }
    if ((err as { errno?: number })?.errno === ERRNO.PASSWORD_REAUTH_REQUIRED) {
      lock();
      return true;
    }
    return false;
  };

  const run = async (
    action: (held: Keys) => Promise<void>
  ): Promise<SyncDataActionResult> => {
    const held = keys.current;
    // Other keys, or none, mean that the page locked while the action ran.
    const isLocked = () => keys.current !== held || !held.sync;
    try {
      await action(held);
      return isLocked() ? 'gated' : 'ok';
    } catch (err) {
      if (handleGateError(err) || isLocked()) {
        return 'gated';
      }
      return err === TOO_MANY ? 'tooMany' : 'failed';
    }
  };

  const listCollections = async () => {
    const { jwt, clientState, held } = auth();
    const { collections: listed } = await authClient.syncDataCollections(
      jwt,
      clientState
    );
    assertHeld(held);
    return listed
      .filter((c) => !HIDDEN_COLLECTIONS.includes(c.name))
      .map((c) => ({
        ...c,
        canDeleteItems: ITEM_DELETE_COLLECTIONS.includes(c.name),
      }));
  };

  // A failed refresh leaves the last counts; the delete itself is done.
  const refreshCounts = () =>
    listCollections().then(setCollections).catch(handleGateError);

  /** Reauthenticates with the password and derives the Sync keys. Rejects with the auth error. */
  const unlock = async (password: string) => {
    const { keyFetchToken, unwrapBKey } = await reauthForKeys(
      authClient,
      sessionToken()!,
      { password },
      'sync_data'
    );
    const { kB } = await authClient.accountKeys(keyFetchToken, unwrapBKey);
    const kBBytes = hexToUint8(kB);
    try {
      wipeKeys(keys);
      keys.current.sync = await deriveSyncKeys(kBBytes);
    } finally {
      kBBytes.fill(0);
    }
  };

  const load = async () => {
    const held = keys.current;
    setStatus('loading');
    setWasLocked(false);
    closeCollection();
    try {
      const listed = await listCollections();
      const { records } = await readRecords({
        collection: 'crypto',
        ids: ['keys'],
      });
      let bundles = held.bundles;
      if (records[0]) {
        const decrypted = await decryptRecord(records[0].payload, held.sync!);
        // The HMAC does not cover the storage id, so the server can give another record of the collection.
        if (records[0].id !== 'keys' || decrypted.id !== 'keys') {
          throw KEY_MISMATCH;
        }
        bundles = new Map([[DEFAULT_BUNDLE, parseCryptoKeys(decrypted)]]);
        for (const name of Object.keys(decrypted.collections ?? {})) {
          bundles.set(name, parseCryptoKeys(decrypted, name));
        }
      }
      assertHeld(held);
      held.bundles = bundles;
      setCollections(listed);
      setStatus('ready');
    } catch (err) {
      // A lock while the load ran keeps the status `locked`.
      if (keys.current === held && !handleGateError(err)) {
        setStatus(isKeyMismatch(err) ? 'keyMismatch' : 'error');
      }
    }
  };

  /** Returns nothing when the collection view closed before the read ended. */
  const loadRecords = async (name: string, offset?: string) => {
    const bundle = bundleFor(name);
    const at = view.current;
    const { records, nextOffset } = await readRecords(
      { collection: name, offset },
      at
    );
    const items: SyncDataItem[] = [];
    const pageBookmarks: BookmarkRecord[] = [];
    const pageSecrets: Array<[string, string]> = [];
    let unreadable = 0;
    for (const { id, payload } of records) {
      const record = await decryptRecord(payload, bundle).catch(() => null);
      // The HMAC does not cover the storage id, so the server can give one record under the id of another.
      if (!record || record.id !== id) {
        unreadable++;
        continue;
      }
      const { deleted, hasSecret, ...item } = decodeRecord(name, id, record);
      if (deleted) {
        continue;
      }
      if (name === 'bookmarks') {
        pageBookmarks.push(record as BookmarkRecord);
      }
      if (hasSecret) {
        pageSecrets.push([id, payload]);
      }
      items.push({
        ...item,
        ...(hasSecret && { hasSecret }),
        deletable: canDeleteItem(name, record),
      });
    }
    if (at !== view.current) {
      return undefined;
    }
    at.live = (at.live ?? 0) + items.length + unreadable;
    pageBookmarks.forEach((record) => bookmarks.current.set(record.id, record));
    pageSecrets.forEach(([id, payload]) => secrets.current.set(id, payload));
    return { items, nextOffset, unreadable };
  };

  /** The collection loaded to its end, so the rest of the server count is tombstones. */
  const countTombstones = (name: string) => {
    const count = collections.find((c) => c.name === name)?.count;
    const live = view.current.live ?? 0;
    if (count !== undefined) {
      setTombstones((t) => ({ ...t, [name]: Math.max(0, count - live) }));
    }
  };

  const loadsAll = (name: string) =>
    (collections.find((c) => c.name === name)?.count ?? Infinity) <=
    LOAD_ALL_MAX_ITEMS;

  /** Appends one page, or each page to the end of the collection when `all`. */
  const appendPages = async (
    name: string,
    offset: string,
    all: boolean
  ): Promise<SyncDataActionResult> => {
    const at = view.current;
    const update = (changes: Partial<SyncDataOpenCollection>) =>
      setOpen((o) => (o?.name === name ? { ...o, ...changes } : o));
    if (all) {
      at.limit ??= BATCH;
    }
    update({ isLoadingMore: true });
    const result = await run(async () => {
      let next: string | undefined = offset;
      do {
        const page = await loadRecords(name, next);
        if (!page) {
          return;
        }
        next = page.nextOffset;
        setOpen((o) =>
          o?.name === name
            ? {
                ...o,
                items: [...o.items, ...page.items],
                nextOffset: page.nextOffset,
                unreadable: o.unreadable + page.unreadable,
              }
            : o
        );
      } while (all && next);
      if (!next) {
        countTombstones(name);
      }
    });
    // A view that closed has no place for the result.
    if (at !== view.current) {
      return 'ok';
    }
    update({ isLoadingMore: false });
    return result;
  };

  /**
   * Loads the first page, then the rest without user action when the
   * collection is small enough. Resolves to `failed` only for a page after
   * the first; a first page that fails sets the `error` status.
   */
  const openCollection = async (
    name: string
  ): Promise<SyncDataActionResult> => {
    closeCollection();
    setOpen({
      name,
      items: [],
      status: 'loading',
      isLoadingMore: false,
      unreadable: 0,
    });
    let nextOffset: string | undefined;
    const result = await run(async () => {
      const page = await loadRecords(name);
      nextOffset = page?.nextOffset;
      if (page && !nextOffset) {
        countTombstones(name);
      }
      setOpen((o) =>
        page && o?.name === name ? { ...o, ...page, status: 'ready' } : o
      );
    });
    if (result === 'failed') {
      setOpen((o) => (o?.name === name ? { ...o, status: 'error' } : o));
      return 'ok';
    }
    return nextOffset && loadsAll(name)
      ? appendPages(name, nextOffset, true)
      : result;
  };

  /** Loads the rest of a collection that is small enough, or one more page. */
  const loadMore = async (): Promise<SyncDataActionResult> => {
    if (!open?.nextOffset || open.isLoadingMore) {
      return 'ok';
    }
    return appendPages(open.name, open.nextOffset, loadsAll(open.name));
  };

  /**
   * Decrypts the password or the card number of one loaded item. The hook
   * keeps no copy; the caller holds the value only while it shows.
   */
  const revealSecret = async (id: string): Promise<string | undefined> => {
    const payload = secrets.current.get(id);
    const at = view.current;
    if (!open || !payload) {
      return undefined;
    }
    try {
      const record = await decryptRecord(payload, bundleFor(open.name));
      return at === view.current && record.id === id
        ? decodeSecret(open.name, record)
        : undefined;
    } catch {
      return undefined;
    }
  };

  /**
   * Each parent folder without the deleted children, then the tombstones.
   * `lastModified` is the collection time of the first folder read.
   */
  const planBookmarkDeletes = async (ids: string[], bundle: KeyBundle) => {
    let records = ids.flatMap((id) => bookmarks.current.get(id) ?? []);
    const parentIds = [...new Set(records.map((r) => String(r.parentid)))];
    let lastModified: number | undefined;
    // The folders come from the server again, so that a rewrite starts from their current children.
    for (const batch of chunks(parentIds)) {
      let offset: string | undefined;
      let pages = 0;
      do {
        if (++pages > MAX_FOLDER_PAGES) {
          throw new Error('Too many folder pages');
        }
        const page = await readRecords({
          collection: 'bookmarks',
          ids: batch,
          offset,
        });
        lastModified ??= page.lastModified;
        for (const { id, payload } of page.records) {
          const folder = await decryptRecord(payload, bundle);
          // A folder that the server gives under another id is not the parent.
          if (folder.id === id) {
            records.push(folder as BookmarkRecord);
          }
        }
        offset = page.nextOffset;
      } while (offset);
    }
    if (!lastModified) {
      // Without the collection time, the write has no conflict check.
      throw new Error('No collection time');
    }
    const tombstones = new Map<string, RecordWrite>();
    const folders = new Map<string, RecordWrite>();
    for (const id of ids) {
      const [item, parent] = await planBookmarkDelete(id, records, bundle);
      tombstones.set(item.id, item);
      folders.set(parent.id, parent);
      // The next delete in the same folder must start from this result.
      records = records.map((r) =>
        r.id === parent.id
          ? {
              ...r,
              children: (r.children as unknown[]).filter((c) => c !== id),
            }
          : r
      );
    }
    return {
      writes: [...folders.values(), ...tombstones.values()],
      lastModified,
    };
  };

  /**
   * Deletes items of the open collection on all devices, with Sync tombstones.
   * `onProgress` gets the number of deleted items after each write.
   */
  const deleteItems = (
    name: string,
    ids: string[],
    onProgress?: (deleted: number) => void
  ) =>
    run(async (held) => {
      const bundle = bundleFor(name);
      const { jwt, clientState } = auth();
      const written = new Set<string>();
      let anyFailed = false;
      const write = async () => {
        const { writes, lastModified } =
          name === 'bookmarks'
            ? await planBookmarkDeletes(ids, bundle)
            : {
                writes: await Promise.all(
                  ids.map((id) => tombstone(id, bundle))
                ),
                lastModified: undefined,
              };
        const batches = writeBatches(writes);
        // Only one write can have the conflict check, because that write changes the collection time. A bookmark delete in two writes can leave a folder without its bookmark.
        if (name === 'bookmarks' && batches.length > 1) {
          throw TOO_MANY;
        }
        anyFailed = false;
        for (const records of batches) {
          // The records of a write that starts after a lock can have zeroed keys.
          assertHeld(held);
          const { success, failed } = await authClient.syncDataWriteRecords(
            jwt,
            {
              clientState,
              collection: name,
              records,
              ...(lastModified ? { ifUnmodifiedSince: lastModified } : {}),
            }
          );
          success.forEach((id) => written.add(id));
          onProgress?.(ids.filter((id) => written.has(id)).length);
          // The next write waits for a new try, so a server that refuses records gets no more of them.
          if (Object.keys(failed).length > 0) {
            anyFailed = true;
            break;
          }
        }
      };
      try {
        // After a conflict, the second try starts from the folders as they are now.
        await write().catch((err) => {
          if (!isConflict(err)) {
            throw err;
          }
          return write();
        });
      } finally {
        written.forEach((id) => {
          bookmarks.current.delete(id);
          secrets.current.delete(id);
        });
        setOpen(
          (o) => o && { ...o, items: o.items.filter((i) => !written.has(i.id)) }
        );
        // A rewritten bookmark folder is in `written`, and it is not a tombstone.
        const deleted = ids.filter((id) => written.has(id)).length;
        view.current.live = (view.current.live ?? 0) - deleted;
        setTombstones((t) => ({ ...t, [name]: (t[name] ?? 0) + deleted }));
      }
      await refreshCounts();
      if (anyFailed) {
        throw new Error('Some records were not written');
      }
    });

  /** Deletes the server copy of one collection. */
  const deleteCollection = (name: string) =>
    run(async () => {
      if (!canDeleteCollection(name)) {
        throw new Error('Collection cannot be deleted');
      }
      const { jwt, clientState } = auth();
      await authClient.syncDataDestroyCollection(jwt, {
        clientState,
        collection: name,
      });
      setCollections((list) => list.filter((c) => c.name !== name));
      setTombstones(({ [name]: _, ...rest }) => rest);
      if (open?.name === name) {
        closeCollection();
      }
      await refreshCounts();
    });

  const liveCollections = useMemo(
    () =>
      collections.map((c) => ({
        ...c,
        count: Math.max(0, c.count - (tombstones[c.name] ?? 0)),
      })),
    [collections, tombstones]
  );

  return {
    status,
    wasLocked,
    collections: liveCollections,
    open,
    unlock,
    load,
    openCollection,
    closeCollection,
    loadMore,
    revealSecret,
    deleteItems,
    deleteCollection,
  };
};

export default useSyncData;
