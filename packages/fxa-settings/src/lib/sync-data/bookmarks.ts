/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { encryptRecord, KeyBundle, RecordWrite, tombstone } from './crypto';
import { canDeleteItem } from './decoders';

type BookmarkRecord = Record<string, unknown> & { id: string };

/**
 * Returns the writes that delete one bookmark: its tombstone, and its parent
 * folder without the child. `records` are decrypted bookmark records, and they
 * must include the item and its parent folder.
 */
export async function planBookmarkDelete(
  id: string,
  records: BookmarkRecord[],
  bundle: KeyBundle
): Promise<RecordWrite[]> {
  const item = records.find((r) => r.id === id);
  if (!item || !canDeleteItem('bookmarks', item)) {
    throw new Error('Bookmark cannot be deleted');
  }
  const parent = records.find((r) => r.id === item.parentid);
  if (!parent || !Array.isArray(parent.children)) {
    // Without the parent write, the folder keeps a child that does not exist.
    throw new Error('Parent folder not loaded');
  }
  const children = parent.children.filter((child) => child !== id);
  return [
    await tombstone(id, bundle),
    {
      id: parent.id,
      payload: await encryptRecord({ ...parent, children }, bundle),
    },
  ];
}
