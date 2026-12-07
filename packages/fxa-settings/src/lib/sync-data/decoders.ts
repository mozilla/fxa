/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export type SyncItem = {
  id: string;
  title: string;
  subtitle?: string;
  detail?: string;
  /** The record has a password or a full card number. `decodeSecret` reads it. */
  hasSecret?: true;
  deleted: boolean;
};

type Fields = Record<string, unknown>;
type Display = Omit<SyncItem, 'id' | 'deleted' | 'hasSecret'> & {
  secret?: string;
};

export const HIDDEN_COLLECTIONS = ['crypto', 'meta'];
export const COLLECTION_DELETE_BLOCKED = ['clients', ...HIDDEN_COLLECTIONS];
export const ITEM_DELETE_COLLECTIONS = [
  'history',
  'passwords',
  'addresses',
  'creditcards',
  'forms',
  'bookmarks',
];
export const BOOKMARK_ROOTS = [
  'menu',
  'toolbar',
  'unfiled',
  'mobile',
  'places',
];

const isFields = (value: unknown): value is Fields =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const str = (value: unknown) => (typeof value === 'string' ? value : '');
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
const entry = (record: Fields) => (isFields(record.entry) ? record.entry : {});
const join = (parts: unknown[], separator: string) =>
  parts.map(str).filter(Boolean).join(separator);

const decoders: Record<string, (record: Fields) => Display> = {
  bookmarks: (r) => ({
    title: str(r.title) || str(r.bmkUri) || str(r.type),
    subtitle: str(r.bmkUri),
    detail: str(r.type),
  }),
  history: (r) => {
    // Visit dates are microseconds since the epoch.
    const last = Math.max(
      0,
      ...list(r.visits)
        .filter(isFields)
        .map((v) => Number(v.date) || 0)
    );
    return {
      title: str(r.title) || str(r.histUri),
      subtitle: str(r.histUri),
      detail: last ? new Date(last / 1000).toISOString() : '',
    };
  },
  tabs: (r) => {
    const tabs = list(r.tabs).filter(isFields);
    return {
      title: str(r.clientName),
      subtitle: String(tabs.length),
      detail: tabs
        .map((tab) => str(tab.title) || str(list(tab.urlHistory)[0]))
        .join('\n'),
    };
  },
  passwords: (r) => ({
    title: str(r.hostname),
    subtitle: str(r.username),
    detail: str(r.httpRealm) || str(r.formSubmitURL),
    secret: str(r.password),
  }),
  addresses: (r) => {
    const e = entry(r);
    return {
      title: str(e.name) || join([e['given-name'], e['family-name']], ' '),
      subtitle: str(e['street-address']).replace(/\n/g, ', '),
      detail: join(
        [e['address-level2'], e['address-level1'], e['postal-code'], e.country],
        ', '
      ),
    };
  },
  creditcards: (r) => {
    const e = entry(r);
    const number = String(e['cc-number'] ?? '');
    return {
      title: str(e['cc-name']) || str(e['cc-type']),
      subtitle: number && `•••• ${number.slice(-4)}`,
      detail: join(
        [e['cc-exp-month'], e['cc-exp-year']].map((v) => String(v ?? '')),
        '/'
      ),
      secret: number,
    };
  },
  addons: (r) => ({
    title: str(r.addonID),
    subtitle: str(r.applicationID),
    detail: r.enabled ? 'enabled' : 'disabled',
  }),
  forms: (r) => ({ title: str(r.name), subtitle: str(r.value) }),
};

export const ITEM_VIEW_COLLECTIONS = Object.keys(decoders);

// The name comes from the server, so a name such as `constructor` must not find a prototype member.
const decoderFor = (collection: string) =>
  Object.hasOwn(decoders, collection) ? decoders[collection] : undefined;

/**
 * Turns a decrypted record into a display item. `id` is the BSO id. A record
 * with an unexpected shape gives a placeholder item, with the id as the title.
 * The item never holds the password or the card number.
 */
export function decodeRecord(
  collection: string,
  id: string,
  record: unknown
): SyncItem {
  if (isFields(record) && record.deleted === true) {
    return { id, title: '', deleted: true };
  }
  const decode = decoderFor(collection);
  const display: Display =
    isFields(record) && decode ? decode(record) : { title: '' };
  const item: SyncItem = { id, title: display.title || id, deleted: false };
  for (const key of ['subtitle', 'detail'] as const) {
    if (display[key]) {
      item[key] = display[key];
    }
  }
  if (display.secret) {
    item.hasSecret = true;
  }
  return item;
}

/** Returns the password or the full card number of a decrypted record. */
export const decodeSecret = (
  collection: string,
  record: unknown
): string | undefined =>
  (isFields(record) && decoderFor(collection)?.(record).secret) || undefined;

/** The server refuses to delete `clients`, `crypto`, `meta` and a name that has uppercase letters. */
export const canDeleteCollection = (collection: string) =>
  !COLLECTION_DELETE_BLOCKED.includes(collection) &&
  collection === collection.toLowerCase();

export function canDeleteItem(collection: string, record: unknown): boolean {
  if (!ITEM_DELETE_COLLECTIONS.includes(collection) || !isFields(record)) {
    return false;
  }
  return (
    collection !== 'bookmarks' ||
    (record.type !== 'folder' && !BOOKMARK_ROOTS.includes(str(record.id)))
  );
}
