/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { SyncDataCollectionSummary, SyncDataItem } from './types';

// 2026-01-15T12:00:00Z
export const MOCK_MODIFIED = 1_768_478_400;

const summary = (
  name: string,
  count: number,
  usageKb: number,
  canDeleteItems: boolean,
  modified = MOCK_MODIFIED
): SyncDataCollectionSummary => ({
  name,
  count,
  usageKb,
  modified,
  canDeleteItems,
});

export const MOCK_BOOKMARKS = summary('bookmarks', 1204, 612.4, true);
export const MOCK_PASSWORDS = summary('passwords', 3, 4.2, true);
export const MOCK_TABS = summary('tabs', 2, 18, false);

export const MOCK_COLLECTIONS: SyncDataCollectionSummary[] = [
  MOCK_BOOKMARKS,
  summary('history', 48210, 9830, true),
  MOCK_TABS,
  MOCK_PASSWORDS,
  summary('addresses', 1, 0.6, true),
  summary('creditcards', 2, 1.1, true),
  summary('addons', 12, 6, false, MOCK_MODIFIED - 40 * 86_400),
  summary('forms', 310, 44, true),
  summary('prefs', 1, 2.5, false),
  summary('clients', 3, 1.2, false),
];

export const MOCK_BOOKMARK_ITEMS: SyncDataItem[] = [
  {
    id: 'bm-1',
    title: 'Example Domain',
    subtitle: 'https://example.com/',
    detail: 'Bookmarks toolbar',
    deletable: true,
  },
  {
    id: 'bm-2',
    title: 'Recipes',
    subtitle: 'https://recipes.example.org/soups/lentil',
    detail: 'Other bookmarks',
    deletable: true,
  },
  {
    id: 'bm-3',
    title: 'Bookmarks toolbar',
    detail: 'Folder',
    deletable: false,
  },
  {
    id: 'bm-4',
    title: 'Train times',
    subtitle: 'https://trains.example.net/',
    detail: 'Other bookmarks',
    deletable: true,
  },
  {
    id: 'bm-5',
    title: 'Weather',
    subtitle: 'https://weather.example.com/',
    detail: 'Bookmarks toolbar',
    deletable: true,
  },
  {
    id: 'bm-6',
    title: 'Library',
    subtitle: 'https://library.example.org/',
    detail: 'Other bookmarks',
    deletable: true,
  },
];

export const MOCK_PASSWORD_ITEMS: SyncDataItem[] = [
  {
    id: 'pw-1',
    title: 'accounts.example.com',
    subtitle: 'jane.doe@example.com',
    hasSecret: true,
    deletable: true,
  },
  {
    id: 'pw-2',
    title: 'shop.example.org',
    subtitle: 'jdoe',
    hasSecret: true,
    deletable: true,
  },
  {
    id: 'pw-3',
    title: 'مثال.example',
    subtitle: 'a-long-fake-user-name-that-wraps@mail.example.com',
    hasSecret: true,
    deletable: true,
  },
];

/** Password rows with a long user name in some of them. */
export const mockPasswordItems = (count: number): SyncDataItem[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `password-${i}`,
    title: `site-${i + 1}.example.com`,
    subtitle:
      i % 10 === 4
        ? `a-long-fake-user-name-${i + 1}@mail.example.com`
        : `user${i + 1}@example.com`,
    hasSecret: true,
    deletable: true,
  }));

export const MOCK_SECRETS: Record<string, string> = {
  'pw-1': 'fake-password-one',
  'pw-2': 'fake-password-two',
  'pw-3': `fake-${'long-secret-'.repeat(8)}`,
};
export const mockReveal = async (id: string) => MOCK_SECRETS[id];

export const MOCK_TAB_ITEMS: SyncDataItem[] = [
  {
    id: 'tab-1',
    title: 'Fake Laptop',
    subtitle: '4 open tabs',
    deletable: false,
  },
  {
    id: 'tab-2',
    title: 'Fake Phone',
    subtitle: '11 open tabs',
    deletable: false,
  },
];

export const MOCK_LONG_TEXT_ITEMS: SyncDataItem[] = [
  {
    id: 'long-0',
    title: 'Fake router',
    subtitle: 'http://router.example/admin',
    detail: 'Other bookmarks',
    deletable: true,
  },
  {
    id: 'long-1',
    title:
      'A page title that is much longer than the row and has to wrap onto several lines without pushing the delete button off the screen',
    subtitle: `https://example.com/${'a-very-long-path-segment/'.repeat(8)}?query=${'x'.repeat(80)}`,
    detail: 'Other bookmarks',
    deletable: true,
  },
  {
    id: 'long-2',
    title: 'صفحة مثال',
    subtitle: 'https://example.com/ar',
    detail: 'شريط الإشارات المرجعية',
    deletable: true,
  },
];

/** History rows with a long title or a long address in some of them. */
export const mockHistoryItems = (count: number): SyncDataItem[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `history-${i}`,
    title:
      i % 7 === 3
        ? `Example page ${i + 1} with a title that is longer than two lines of a narrow row and has to be cut there`
        : `Example page ${i + 1}`,
    subtitle:
      i % 5 === 2
        ? `https://example.com/a-long-path/${'segment/'.repeat(6)}page-${i + 1}`
        : `https://example.com/page/${i + 1}`,
    detail:
      i % 4 === 1 ? 'Last visit Dec 3, 2025' : 'Last visit Jan 15, 12:00 PM',
    deletable: true,
  }));

export const MOCK_MANY_ITEMS: SyncDataItem[] = Array.from(
  { length: 60 },
  (_, i) => ({
    id: `many-${i}`,
    title: `Example page ${i + 1}`,
    subtitle: `https://example.com/page/${i + 1}`,
    deletable: true,
  })
);
