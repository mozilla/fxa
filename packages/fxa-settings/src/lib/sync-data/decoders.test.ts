/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  canDeleteCollection,
  canDeleteItem,
  COLLECTION_DELETE_BLOCKED,
  decodeRecord,
  decodeSecret,
  HIDDEN_COLLECTIONS,
  ITEM_DELETE_COLLECTIONS,
  ITEM_VIEW_COLLECTIONS,
} from './decoders';

const MOCK_ID = 'record-1';
const MOCK_PASSWORD = 'mock-password-value';
const MOCK_CARD_NUMBER = '0000111122223333';

describe('decodeRecord', () => {
  it('decodes a bookmark', () => {
    const record = {
      id: MOCK_ID,
      type: 'bookmark',
      title: 'Example',
      bmkUri: 'https://example.com/',
      parentid: 'menu',
    };
    expect(decodeRecord('bookmarks', MOCK_ID, record)).toEqual({
      id: MOCK_ID,
      title: 'Example',
      subtitle: 'https://example.com/',
      detail: 'bookmark',
      deleted: false,
    });
  });

  it('decodes a bookmark folder', () => {
    const record = {
      id: MOCK_ID,
      type: 'folder',
      title: 'Folder',
      children: [],
    };
    expect(decodeRecord('bookmarks', MOCK_ID, record)).toEqual({
      id: MOCK_ID,
      title: 'Folder',
      detail: 'folder',
      deleted: false,
    });
  });

  it('uses the type as the title of a bookmark separator', () => {
    const record = { id: MOCK_ID, type: 'separator', parentid: 'menu' };
    expect(decodeRecord('bookmarks', MOCK_ID, record).title).toBe('separator');
  });

  it('decodes a history record with the date of the last visit', () => {
    const record = {
      id: MOCK_ID,
      histUri: 'https://example.com/page',
      title: 'Example page',
      visits: [
        { date: 1_600_000_000_000_000, type: 1 },
        { date: 1_700_000_000_000_000, type: 1 },
      ],
    };
    expect(decodeRecord('history', MOCK_ID, record)).toEqual({
      id: MOCK_ID,
      title: 'Example page',
      subtitle: 'https://example.com/page',
      detail: '2023-11-14T22:13:20.000Z',
      deleted: false,
    });
  });

  it('decodes a tabs record of one client', () => {
    const record = {
      id: MOCK_ID,
      clientName: 'Test device',
      tabs: [
        {
          title: 'Example',
          urlHistory: ['https://example.com/'],
          lastUsed: 1_700_000_000,
        },
        {
          title: '',
          urlHistory: ['https://example.org/'],
          lastUsed: 1_700_000_000,
        },
      ],
    };
    expect(decodeRecord('tabs', MOCK_ID, record)).toEqual({
      id: MOCK_ID,
      title: 'Test device',
      subtitle: '2',
      detail: 'Example\nhttps://example.org/',
      deleted: false,
    });
  });

  const MOCK_PASSWORD_RECORD = {
    id: MOCK_ID,
    hostname: 'https://example.com',
    formSubmitURL: 'https://example.com/login',
    httpRealm: null,
    username: 'test-user',
    password: MOCK_PASSWORD,
    timeCreated: 1_700_000_000_000,
    timePasswordChanged: 1_700_000_000_000,
  };

  it('decodes a password with a flag in place of the password', () => {
    expect(decodeRecord('passwords', MOCK_ID, MOCK_PASSWORD_RECORD)).toEqual({
      id: MOCK_ID,
      title: 'https://example.com',
      subtitle: 'test-user',
      detail: 'https://example.com/login',
      hasSecret: true,
      deleted: false,
    });
  });

  it('gives the password of a password record on request', () => {
    expect(decodeSecret('passwords', MOCK_PASSWORD_RECORD)).toBe(MOCK_PASSWORD);
  });

  it('decodes an address', () => {
    const record = {
      id: MOCK_ID,
      entry: {
        'given-name': 'Test',
        'family-name': 'User',
        'street-address': '1 Example Street\nUnit 2',
        'address-level2': 'Example City',
        'address-level1': 'EX',
        'postal-code': '00000',
        country: 'US',
      },
    };
    expect(decodeRecord('addresses', MOCK_ID, record)).toEqual({
      id: MOCK_ID,
      title: 'Test User',
      subtitle: '1 Example Street, Unit 2',
      detail: 'Example City, EX, 00000, US',
      deleted: false,
    });
  });

  const MOCK_CARD_RECORD = {
    id: MOCK_ID,
    entry: {
      'cc-name': 'Test User',
      'cc-number': MOCK_CARD_NUMBER,
      'cc-exp-month': 4,
      'cc-exp-year': 2030,
      'cc-type': 'visa',
    },
  };

  it('decodes a credit card with the last four digits and a flag in place of the full number', () => {
    expect(decodeRecord('creditcards', MOCK_ID, MOCK_CARD_RECORD)).toEqual({
      id: MOCK_ID,
      title: 'Test User',
      subtitle: '•••• 3333',
      detail: '4/2030',
      hasSecret: true,
      deleted: false,
    });
  });

  it('gives the full number of a credit card record on request', () => {
    expect(decodeSecret('creditcards', MOCK_CARD_RECORD)).toBe(
      MOCK_CARD_NUMBER
    );
  });

  it('gives no secret for a record of a collection that has none', () => {
    expect(
      decodeSecret('bookmarks', { id: MOCK_ID, title: 'Example' })
    ).toBeUndefined();
  });

  it.each(['constructor', 'toString', '__proto__', 'hasOwnProperty'])(
    'treats the collection name "%s" as unknown',
    (name) => {
      expect(decodeRecord(name, MOCK_ID, { id: MOCK_ID })).toEqual({
        id: MOCK_ID,
        title: MOCK_ID,
        deleted: false,
      });
      expect(decodeSecret(name, { id: MOCK_ID })).toBeUndefined();
    }
  );

  it('decodes an add-on', () => {
    const record = {
      id: MOCK_ID,
      addonID: 'addon@example.com',
      applicationID: 'app-id',
      enabled: true,
    };
    expect(decodeRecord('addons', MOCK_ID, record)).toEqual({
      id: MOCK_ID,
      title: 'addon@example.com',
      subtitle: 'app-id',
      detail: 'enabled',
      deleted: false,
    });
  });

  it('decodes a form history record', () => {
    const record = { id: MOCK_ID, name: 'searchbar-history', value: 'example' };
    expect(decodeRecord('forms', MOCK_ID, record)).toEqual({
      id: MOCK_ID,
      title: 'searchbar-history',
      subtitle: 'example',
      deleted: false,
    });
  });

  it.each(ITEM_VIEW_COLLECTIONS)(
    'returns deleted for a %s tombstone',
    (collection) => {
      expect(
        decodeRecord(collection, MOCK_ID, { id: MOCK_ID, deleted: true })
      ).toEqual({
        id: MOCK_ID,
        title: '',
        deleted: true,
      });
    }
  );

  const MALFORMED = [
    null,
    undefined,
    'text',
    7,
    [],
    {},
    { entry: 'x', tabs: 'x', visits: [null] },
  ];
  it.each(
    ITEM_VIEW_COLLECTIONS.flatMap((collection) =>
      MALFORMED.map((record) => ({ collection, record }))
    )
  )(
    'returns a placeholder for the malformed $collection record $record',
    ({ collection, record }) => {
      const item = decodeRecord(collection, MOCK_ID, record);
      expect(item).toMatchObject({ id: MOCK_ID, deleted: false });
      expect(typeof item.title).toBe('string');
    }
  );

  it('returns a placeholder with the id as the title for an unknown collection', () => {
    expect(decodeRecord('prefs', MOCK_ID, { id: MOCK_ID, value: {} })).toEqual({
      id: MOCK_ID,
      title: MOCK_ID,
      deleted: false,
    });
  });
});

describe('collection lists', () => {
  it('never shows crypto and meta', () => {
    expect(HIDDEN_COLLECTIONS).toEqual(['crypto', 'meta']);
  });

  it('offers no collection delete for clients, crypto and meta', () => {
    expect(COLLECTION_DELETE_BLOCKED).toEqual(['clients', 'crypto', 'meta']);
  });

  it.each(['clients', 'crypto', 'meta', 'Prefs'])(
    'refuses a collection delete of "%s"',
    (name) => {
      expect(canDeleteCollection(name)).toBe(false);
    }
  );

  it.each(['prefs', 'bookmarks', 'addons'])(
    'allows a collection delete of "%s"',
    (name) => {
      expect(canDeleteCollection(name)).toBe(true);
    }
  );

  it('has a decoder for each collection in the design', () => {
    expect(ITEM_VIEW_COLLECTIONS).toEqual([
      'bookmarks',
      'history',
      'tabs',
      'passwords',
      'addresses',
      'creditcards',
      'addons',
      'forms',
    ]);
  });
});

describe('canDeleteItem', () => {
  it.each(ITEM_DELETE_COLLECTIONS)('allows an item of %s', (collection) => {
    expect(canDeleteItem(collection, { id: MOCK_ID, type: 'bookmark' })).toBe(
      true
    );
  });

  it.each(['tabs', 'clients', 'addons', 'prefs', 'crypto', 'meta', 'other'])(
    'refuses an item of %s',
    (collection) => {
      expect(canDeleteItem(collection, { id: MOCK_ID })).toBe(false);
    }
  );

  it('refuses a bookmark folder', () => {
    expect(canDeleteItem('bookmarks', { id: MOCK_ID, type: 'folder' })).toBe(
      false
    );
  });

  it.each(['menu', 'toolbar', 'unfiled', 'mobile', 'places'])(
    'refuses the bookmark root %s',
    (id) => {
      expect(canDeleteItem('bookmarks', { id, type: 'bookmark' })).toBe(false);
    }
  );

  it('refuses a record that is not an object', () => {
    expect(canDeleteItem('history', null)).toBe(false);
  });
});
