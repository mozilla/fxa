/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export type SyncDataCollectionSummary = {
  name: string;
  count: number;
  usageKb: number;
  /** Seconds since the epoch. */
  modified: number;
  canDeleteItems: boolean;
};

export type SyncDataItem = {
  id: string;
  title: string;
  subtitle?: string;
  detail?: string;
  /** The item has a password or a card number. The value is not in the item. */
  hasSecret?: boolean;
  deletable: boolean;
};

// A larger collection stays paged, so a load in full stays under the read rate limit.
export const LOAD_ALL_MAX_ITEMS = 10_000;
// One delete sends at most 20 writes of 100 records, which the write rate limit allows.
export const DELETE_MAX_ITEMS = 2_000;

export const KNOWN_COLLECTIONS = [
  'bookmarks',
  'history',
  'tabs',
  'passwords',
  'addresses',
  'creditcards',
  'addons',
  'forms',
] as const;

export type KnownCollection = (typeof KNOWN_COLLECTIONS)[number];

export const isKnownCollection = (name: string): name is KnownCollection =>
  (KNOWN_COLLECTIONS as readonly string[]).includes(name);
