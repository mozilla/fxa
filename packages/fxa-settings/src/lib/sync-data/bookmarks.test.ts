/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { planBookmarkDelete } from './bookmarks';
import { decryptRecord } from './crypto';

const MOCK_BUNDLE = {
  encKey: new Uint8Array(32).fill(0x11),
  hmacKey: new Uint8Array(32).fill(0x22),
};
const MOCK_FOLDER = {
  id: 'folder-1',
  type: 'folder',
  title: 'Folder',
  parentid: 'menu',
  children: ['bookmark-1', 'bookmark-2'],
};
const MOCK_BOOKMARK = {
  id: 'bookmark-1',
  type: 'bookmark',
  title: 'Example',
  bmkUri: 'https://example.com/',
  parentid: 'folder-1',
};
const MOCK_MENU = {
  id: 'menu',
  type: 'folder',
  title: 'menu',
  parentid: 'places',
  children: ['folder-1'],
};
const MOCK_RECORDS = [MOCK_MENU, MOCK_FOLDER, MOCK_BOOKMARK];

describe('planBookmarkDelete', () => {
  it('returns a tombstone for the bookmark', async () => {
    const [write] = await planBookmarkDelete(
      'bookmark-1',
      MOCK_RECORDS,
      MOCK_BUNDLE
    );
    expect(write.id).toBe('bookmark-1');
    await expect(decryptRecord(write.payload, MOCK_BUNDLE)).resolves.toEqual({
      id: 'bookmark-1',
      deleted: true,
    });
  });

  it('returns the parent folder without the child and with its other fields', async () => {
    const writes = await planBookmarkDelete(
      'bookmark-1',
      MOCK_RECORDS,
      MOCK_BUNDLE
    );
    expect(writes).toHaveLength(2);
    expect(writes[1].id).toBe('folder-1');
    await expect(
      decryptRecord(writes[1].payload, MOCK_BUNDLE)
    ).resolves.toEqual({
      ...MOCK_FOLDER,
      children: ['bookmark-2'],
    });
  });

  it.each([
    { name: 'a folder', id: 'folder-1' },
    { name: 'a root', id: 'menu' },
    { name: 'an id that is not in the records', id: 'bookmark-9' },
  ])('refuses $name', async ({ id }) => {
    await expect(
      planBookmarkDelete(id, MOCK_RECORDS, MOCK_BUNDLE)
    ).rejects.toThrow('Bookmark cannot be deleted');
  });

  it('refuses a bookmark when the parent folder is not in the records', async () => {
    await expect(
      planBookmarkDelete('bookmark-1', [MOCK_BOOKMARK], MOCK_BUNDLE)
    ).rejects.toThrow('Parent folder not loaded');
  });
});
