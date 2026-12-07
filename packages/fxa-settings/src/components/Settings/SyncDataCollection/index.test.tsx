/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useState } from 'react';
import { act, fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithRouter } from '../../../models/mocks';
import {
  NOTICE_MS,
  REVEAL_MS,
  SyncDataCollection,
  SyncDataCollectionProps,
} from '.';
import { useFtlMsgResolver } from '../../../models';
import {
  MOCK_BOOKMARK_ITEMS,
  MOCK_BOOKMARKS,
  MOCK_PASSWORD_ITEMS,
  MOCK_PASSWORDS,
  MOCK_TAB_ITEMS,
  MOCK_TABS,
  mockReveal,
} from '../PageSyncData/mocks';

// Each part of a row calls this hook when it renders, so the calls count the renders.
jest.mock('../../../models', () => {
  const models = jest.requireActual('../../../models');
  return {
    ...models,
    useFtlMsgResolver: jest.fn(models.useFtlMsgResolver),
  };
});

const TOO_LARGE = { ...MOCK_BOOKMARKS, count: 48_210 };

/** Removes the items that the component asks to delete, the way the page does after the confirmation. */
const DeletingCollection = (props: SyncDataCollectionProps) => {
  const [items, setItems] = useState(props.items);
  return (
    <SyncDataCollection
      {...props}
      {...{ items }}
      onDeleteItems={(ids) =>
        setItems((prev) => prev.filter((item) => !ids.includes(item.id)))
      }
    />
  );
};

const renderCollection = (
  props: Partial<SyncDataCollectionProps> = {},
  Component: React.ComponentType<SyncDataCollectionProps> = SyncDataCollection
) => {
  const callbacks = {
    onBack: jest.fn(),
    onRetry: jest.fn(),
    onLoadMore: jest.fn(),
    onDeleteItems: jest.fn(),
    onDeleteCollection: jest.fn(),
    onReveal: jest.fn(mockReveal),
  };
  renderWithRouter(
    <Component
      collection={MOCK_BOOKMARKS}
      items={MOCK_BOOKMARK_ITEMS}
      status="ready"
      hasMore={false}
      {...callbacks}
      {...props}
    />
  );
  return { ...callbacks, user: userEvent.setup() };
};

const deleteSelected = (count: number) =>
  screen.getByRole('button', { name: `Delete selected (${count})` });
const noDeleteSelected = () =>
  expect(
    screen.queryByRole('button', { name: /^Delete selected/ })
  ).not.toBeInTheDocument();

describe('SyncDataCollection', () => {
  it('moves focus to the collection heading', () => {
    renderCollection();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Bookmarks' })
    ).toHaveFocus();
  });

  it('calls onBack from the back button', async () => {
    const { onBack, user } = renderCollection();
    await user.click(
      screen.getByRole('button', { name: 'Back to synced data' })
    );
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  describe('selection', () => {
    it('gives a labelled checkbox to each deletable item only', () => {
      renderCollection();
      expect(
        screen.getByRole('checkbox', { name: 'Example Domain' })
      ).not.toBeChecked();
      expect(screen.getByText('Folder')).toBeInTheDocument();
      expect(
        screen.queryByRole('checkbox', { name: 'Bookmarks toolbar' })
      ).not.toBeInTheDocument();
    });

    it('shows the delete-selected button only with a selection', async () => {
      const { user } = renderCollection();
      noDeleteSelected();
      await user.click(screen.getByRole('checkbox', { name: 'Recipes' }));
      expect(deleteSelected(1)).toBeEnabled();
    });

    it('toggles the checkbox from a click on the text of the row', async () => {
      const { user } = renderCollection();
      await user.click(screen.getByText('recipes.example.org/soups/lentil'));
      expect(screen.getByRole('checkbox', { name: 'Recipes' })).toBeChecked();
    });

    it('explains why a folder has no delete control', () => {
      renderCollection();
      expect(
        screen.getByText('Folders can’t be deleted here').closest('li')
      ).toHaveTextContent('Folder');
    });

    it('announces the selection count', async () => {
      const { user } = renderCollection();
      await user.click(screen.getByRole('checkbox', { name: 'Recipes' }));
      expect(screen.getByText('1 selected')).toBeInTheDocument();
    });

    it('says that select all takes only the loaded items when there are more', () => {
      renderCollection({ hasMore: true });
      expect(
        screen.getByRole('checkbox', { name: 'Select all 6 loaded' })
      ).toBeInTheDocument();
    });

    it('says that a delete here also deletes from the devices', () => {
      renderCollection();
      expect(
        screen.getByText(
          'When you delete an item or a selection here, each of your devices also deletes it the next time that it syncs.'
        )
      ).toBeInTheDocument();
    });

    it('asks to delete the selected ids', async () => {
      const { onDeleteItems, user } = renderCollection();
      await user.click(screen.getByRole('checkbox', { name: 'Recipes' }));
      await user.click(screen.getByRole('checkbox', { name: 'Train times' }));
      await user.click(deleteSelected(2));
      expect(onDeleteItems).toHaveBeenCalledWith(['bm-2', 'bm-4']);
    });

    it('selects every deletable item with select all', async () => {
      const { onDeleteItems, user } = renderCollection();
      await user.click(screen.getByRole('checkbox', { name: 'Select all' }));
      await user.click(deleteSelected(5));
      expect(onDeleteItems).toHaveBeenCalledWith([
        'bm-1',
        'bm-2',
        'bm-4',
        'bm-5',
        'bm-6',
      ]);
    });

    it('clears the selection when select all is clicked again', async () => {
      const { user } = renderCollection();
      const selectAll = screen.getByRole('checkbox', { name: 'Select all' });
      await user.click(selectAll);
      await user.click(selectAll);
      noDeleteSelected();
    });

    it('shows the short label at a narrow width when the name has a count', () => {
      renderCollection({ hasMore: true });
      expect(screen.getByText('Select all')).toHaveAttribute(
        'aria-hidden',
        'true'
      );
    });

    it.each([2, 6])(
      'renders the same parts for a change of one row in a list of %s rows',
      async (rows) => {
        const { user } = renderCollection({
          items: MOCK_BOOKMARK_ITEMS.filter((item) => item.deletable).slice(
            0,
            rows
          ),
        });
        const renders = () =>
          (useFtlMsgResolver as jest.Mock).mock.calls.length;
        const before = renders();
        await user.click(
          screen.getByRole('checkbox', { name: 'Example Domain' })
        );
        // The parts of the view and the text of the one row. Each other row adds two.
        expect(renders() - before).toBe(5);
      }
    );

    it('marks select all as partially checked for a partial selection', async () => {
      const { user } = renderCollection();
      await user.click(screen.getByRole('checkbox', { name: 'Recipes' }));
      expect(
        screen.getByRole('checkbox', { name: 'Select all' })
      ).toBePartiallyChecked();
    });
  });

  it.each([
    ['bookmarks', MOCK_BOOKMARKS, MOCK_BOOKMARK_ITEMS],
    ['passwords', MOCK_PASSWORDS, MOCK_PASSWORD_ITEMS],
  ])(
    'puts no record data of %s in a title or an aria-label attribute',
    (_name, collection, items) => {
      renderCollection({ collection, items });
      const values = items.flatMap((item) =>
        [item.title, item.subtitle, item.detail].filter(Boolean)
      );
      const attributes = [
        ...document.querySelectorAll('[title], [aria-label]'),
      ].flatMap((el) => [
        el.getAttribute('title'),
        el.getAttribute('aria-label'),
      ]);
      expect(
        attributes.filter((text) => values.some((v) => text?.includes(v!)))
      ).toEqual([]);
    }
  );

  it('focuses the delete button of a row on a click that does not focus it', () => {
    renderCollection();
    const button = screen.getByRole('button', { name: 'Delete Recipes' });
    fireEvent.click(button);
    expect(button).toHaveFocus();
  });

  it('shows the result of a delete as a status', () => {
    renderCollection({ localizedNotice: 'Deleted.' });
    expect(screen.getByText('Deleted.').closest('p')).toHaveAttribute(
      'role',
      'status'
    );
  });

  it('shows an error as an alert, not as a status', () => {
    renderCollection({ localizedNotice: 'Failed.', isNoticeError: true });
    expect(screen.getByText('Failed.').closest('p')).toHaveAttribute(
      'role',
      'alert'
    );
  });

  describe('a notice that stays', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it('asks to dismiss a result without an error after some seconds', () => {
      const onDismissNotice = jest.fn();
      renderCollection({ localizedNotice: 'Deleted.', onDismissNotice });
      act(() => {
        jest.advanceTimersByTime(NOTICE_MS - 1);
      });
      expect(onDismissNotice).not.toHaveBeenCalled();
      act(() => {
        jest.advanceTimersByTime(1);
      });
      expect(onDismissNotice).toHaveBeenCalledTimes(1);
    });

    it('does not ask to dismiss an error', () => {
      const onDismissNotice = jest.fn();
      renderCollection({
        localizedNotice: 'Failed.',
        isNoticeError: true,
        onDismissNotice,
      });
      act(() => {
        jest.advanceTimersByTime(NOTICE_MS * 10);
      });
      expect(onDismissNotice).not.toHaveBeenCalled();
    });
  });

  it('keeps the rest of a selection after a delete that stopped before the end', async () => {
    const Partial = (props: SyncDataCollectionProps) => {
      const [failed, setFailed] = useState(false);
      return (
        <SyncDataCollection
          {...props}
          items={failed ? props.items.slice(1) : props.items}
          localizedNotice={failed ? 'Deleted 1 of 2.' : undefined}
          isNoticeError={failed}
          onDeleteItems={() => setFailed(true)}
        />
      );
    };
    const { user } = renderCollection({}, Partial);
    await user.click(screen.getByRole('checkbox', { name: 'Example Domain' }));
    await user.click(screen.getByRole('checkbox', { name: 'Recipes' }));
    await user.click(deleteSelected(2));
    expect(screen.getByRole('alert')).toHaveTextContent('Deleted 1 of 2.');
    expect(screen.getByRole('checkbox', { name: 'Recipes' })).toBeChecked();
    expect(deleteSelected(1)).toBeEnabled();
  });

  it('keeps the name of select all while a notice shows in its place', () => {
    renderCollection({ localizedNotice: 'Deleted.' });
    expect(
      screen.getByRole('checkbox', { name: 'Select all' })
    ).toBeInTheDocument();
  });

  it('asks to dismiss the notice when the selection or the filter changes', async () => {
    const onDismissNotice = jest.fn();
    const { user } = renderCollection({
      localizedNotice: 'Deleted.',
      onDismissNotice,
    });
    await user.click(screen.getByRole('checkbox', { name: 'Recipes' }));
    expect(onDismissNotice).toHaveBeenCalledTimes(1);
    await user.type(
      screen.getByRole('searchbox', { name: 'Filter items' }),
      'a'
    );
    expect(onDismissNotice).toHaveBeenCalledTimes(2);
  });

  it('asks to delete one item by its id', async () => {
    const { onDeleteItems, user } = renderCollection();
    await user.click(screen.getByRole('button', { name: 'Delete Recipes' }));
    expect(onDeleteItems).toHaveBeenCalledWith(['bm-2']);
  });

  it('keeps the title of an item out of the attributes of its buttons', () => {
    renderCollection({
      collection: MOCK_PASSWORDS,
      items: MOCK_PASSWORD_ITEMS,
    });
    [
      screen.getByRole('button', { name: 'Delete shop.example.org' }),
      screen.getByRole('button', {
        name: 'Show password for shop.example.org',
      }),
    ].forEach((button) => {
      expect(button).not.toHaveAttribute('aria-label');
      expect(button).not.toHaveAttribute('aria-labelledby');
      expect(button.title).not.toContain('shop.example.org');
    });
  });

  describe('long text', () => {
    afterEach(() => jest.restoreAllMocks());

    it('has no control to show more when the text fits', () => {
      renderCollection();
      expect(
        screen.queryByRole('button', { name: 'Show more' })
      ).not.toBeInTheDocument();
    });

    it('has a control to show more for an address that is cut by a small part', () => {
      jest.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(1);
      renderCollection({ items: [MOCK_BOOKMARK_ITEMS[0]] });
      expect(
        screen.getByRole('button', { name: 'Show more' })
      ).toBeInTheDocument();
    });

    it('shows all of a cut text on request, and cuts it again', async () => {
      // jsdom has no layout, so each text gets a height that is more than its box.
      jest.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(100);
      const { user } = renderCollection({ items: [MOCK_BOOKMARK_ITEMS[0]] });
      const more = screen.getByRole('button', { name: 'Show more' });
      expect(more).toHaveAttribute('aria-expanded', 'false');
      await user.click(more);
      const less = screen.getByRole('button', { name: 'Show less' });
      expect(less).toHaveAttribute('aria-expanded', 'true');
      await user.click(less);
      expect(screen.getByRole('button', { name: 'Show more' })).toHaveAttribute(
        'aria-expanded',
        'false'
      );
    });
  });

  describe('filter', () => {
    it('shows only the loaded items that match', async () => {
      const { user } = renderCollection();
      await user.type(
        screen.getByRole('searchbox', { name: 'Filter items' }),
        'TRAINS.example'
      );
      expect(
        screen.getByRole('checkbox', { name: 'Train times' })
      ).toBeInTheDocument();
      expect(
        screen.queryByRole('checkbox', { name: 'Recipes' })
      ).not.toBeInTheDocument();
      expect(screen.getByText('1 of 6 items match')).toBeInTheDocument();
    });

    it('says "loaded" in the filter and in its result only while more items are on the server', async () => {
      const { user } = renderCollection({ hasMore: true });
      await user.type(
        screen.getByRole('searchbox', { name: 'Filter loaded items' }),
        'train'
      );
      expect(screen.getByText('1 of 6 loaded items match')).toBeInTheDocument();
    });

    it('says in the result that the rest of the list still loads', async () => {
      const { user } = renderCollection({ hasMore: true, isLoadingMore: true });
      await user.type(screen.getByRole('searchbox'), 'train');
      expect(
        screen.getByText('1 of 6 loaded items match. Still loading…')
      ).toBeInTheDocument();
    });

    it('shows the scope in the short label of select all at a narrow width', async () => {
      const { user } = renderCollection();
      await user.type(screen.getByRole('searchbox'), 'train');
      expect(screen.getByText('Select all shown')).toHaveAttribute(
        'aria-hidden',
        'true'
      );
      expect(
        screen.getByRole('checkbox', { name: 'Select all 1 shown' })
      ).toBeInTheDocument();
    });

    it('counts the items that match in select all', async () => {
      const { user } = renderCollection({ hasMore: true });
      await user.type(
        screen.getByRole('searchbox', { name: 'Filter loaded items' }),
        'TRAINS.example'
      );
      const selectAll = screen.getByRole('checkbox', {
        name: 'Select all 1 shown',
      });
      expect(selectAll.closest('label')).not.toHaveClass('invisible');
    });

    it('removes the selection bar when no item matches', async () => {
      const { user } = renderCollection({ hasMore: true });
      await user.type(
        screen.getByRole('searchbox', { name: 'Filter loaded items' }),
        'no such item'
      );
      expect(
        screen.queryByRole('checkbox', { name: /^Select all/ })
      ).not.toBeInTheDocument();
    });

    it('keeps the selection bar for a notice when no item matches', async () => {
      const { user } = renderCollection({
        localizedNotice: 'Failed.',
        isNoticeError: true,
      });
      await user.type(
        screen.getByRole('searchbox', { name: 'Filter items' }),
        'no such item'
      );
      expect(screen.getByRole('alert')).toHaveTextContent('Failed.');
    });

    it('says that the filter searches all of the items when no more are on the server', () => {
      renderCollection();
      expect(
        screen.getByText('The filter searches all of the items.')
      ).toBeInTheDocument();
    });

    it('stays after a delete makes the list short', async () => {
      const { user } = renderCollection({}, DeletingCollection);
      await user.click(screen.getByRole('button', { name: 'Delete Recipes' }));
      expect(screen.getAllByRole('listitem')).toHaveLength(5);
      expect(
        screen.getByRole('searchbox', { name: 'Filter items' })
      ).toBeInTheDocument();
    });

    it('is absent for a short list with no more to load', () => {
      renderCollection({ items: MOCK_BOOKMARK_ITEMS.slice(0, 3) });
      expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
    });

    it('says next to the filter how many items are loaded and what the filter searches', () => {
      renderCollection({ hasMore: true });
      expect(screen.getByRole('searchbox').parentElement).toHaveTextContent(
        '6 of 1,204 loaded · The filter searches only the items that are loaded.'
      );
    });

    it('leaves a selected item out of the delete when the filter hides it', async () => {
      const { onDeleteItems, user } = renderCollection();
      await user.click(screen.getByRole('checkbox', { name: 'Recipes' }));
      await user.click(screen.getByRole('checkbox', { name: 'Train times' }));
      await user.type(
        screen.getByRole('searchbox', { name: 'Filter items' }),
        'train'
      );
      await user.click(deleteSelected(1));
      expect(onDeleteItems).toHaveBeenCalledWith(['bm-4']);
    });

    it('says when no loaded item matches', async () => {
      const { user } = renderCollection();
      await user.type(
        screen.getByRole('searchbox', { name: 'Filter items' }),
        'no such page'
      );
      expect(
        screen.getByText('No items match your filter.')
      ).toBeInTheDocument();
    });
  });

  describe('secrets', () => {
    const renderPasswords = () =>
      renderCollection({
        collection: MOCK_PASSWORDS,
        items: MOCK_PASSWORD_ITEMS,
      });

    afterEach(() => jest.useRealTimers());

    it('masks a secret by default, and does not ask for it', () => {
      const { onReveal } = renderPasswords();
      expect(screen.getAllByText('••••••••')).toHaveLength(3);
      expect(onReveal).not.toHaveBeenCalled();
    });

    it('names the fields', () => {
      renderPasswords();
      expect(screen.getAllByText('Username')[0]).toBeInTheDocument();
      expect(screen.getAllByText('Password')[0]).toBeInTheDocument();
    });

    it('asks for the secret of one item and shows it on request', async () => {
      const { onReveal, user } = renderPasswords();
      await user.click(
        screen.getByRole('button', {
          name: 'Show password for accounts.example.com',
        })
      );
      expect(await screen.findByText('fake-password-one')).toBeInTheDocument();
      expect(onReveal).toHaveBeenCalledTimes(1);
      expect(onReveal).toHaveBeenCalledWith('pw-1');
    });

    it('says that it cannot show a secret that cannot be read', async () => {
      const { user } = renderCollection({
        collection: MOCK_PASSWORDS,
        items: MOCK_PASSWORD_ITEMS,
        onReveal: jest.fn().mockResolvedValue(undefined),
      });
      await user.click(
        screen.getByRole('button', {
          name: 'Show password for accounts.example.com',
        })
      );
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Can’t show this value'
      );
    });

    it('removes the message when the secret shows on the next request', async () => {
      const { user } = renderCollection({
        collection: MOCK_PASSWORDS,
        items: MOCK_PASSWORD_ITEMS,
        onReveal: jest
          .fn()
          .mockResolvedValueOnce(undefined)
          .mockResolvedValueOnce('fake-password-one'),
      });
      const show = screen.getByRole('button', {
        name: 'Show password for accounts.example.com',
      });
      await user.click(show);
      await screen.findByRole('alert');
      await user.click(show);
      await screen.findByText('fake-password-one');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('hides a revealed secret again', async () => {
      const { user } = renderPasswords();
      await user.click(
        screen.getByRole('button', {
          name: 'Show password for accounts.example.com',
        })
      );
      await user.click(
        await screen.findByRole('button', {
          name: 'Hide password for accounts.example.com',
        })
      );
      expect(screen.queryByText('fake-password-one')).not.toBeInTheDocument();
    });

    it('shows one secret at a time', async () => {
      const { user } = renderPasswords();
      await user.click(
        screen.getByRole('button', {
          name: 'Show password for accounts.example.com',
        })
      );
      await screen.findByText('fake-password-one');
      await user.click(
        screen.getByRole('button', {
          name: 'Show password for shop.example.org',
        })
      );
      expect(await screen.findByText('fake-password-two')).toBeInTheDocument();
      expect(screen.queryByText('fake-password-one')).not.toBeInTheDocument();
    });

    it('hides a revealed secret after 30 seconds', async () => {
      jest.useFakeTimers();
      renderPasswords();
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      await user.click(
        screen.getByRole('button', {
          name: 'Show password for accounts.example.com',
        })
      );
      await screen.findByText('fake-password-one');
      act(() => {
        jest.advanceTimersByTime(REVEAL_MS - 1);
      });
      expect(screen.getByText('fake-password-one')).toBeInTheDocument();
      act(() => {
        jest.advanceTimersByTime(1);
      });
      expect(screen.queryByText('fake-password-one')).not.toBeInTheDocument();
    });

    it('hides a revealed secret when the filter hides its item', async () => {
      const { user } = renderCollection({
        collection: MOCK_PASSWORDS,
        items: MOCK_PASSWORD_ITEMS.concat(
          MOCK_BOOKMARK_ITEMS.filter((item) => item.deletable)
        ),
      });
      await user.click(
        screen.getByRole('button', {
          name: 'Show password for accounts.example.com',
        })
      );
      await screen.findByText('fake-password-one');
      const filter = screen.getByRole('searchbox');
      await user.type(filter, 'shop');
      await user.clear(filter);
      expect(screen.queryByText('fake-password-one')).not.toBeInTheDocument();
    });

    it('names the card number in the reveal control of a payment method', () => {
      renderCollection({
        collection: { ...MOCK_PASSWORDS, name: 'creditcards' },
        items: [
          {
            id: 'cc-1',
            title: 'Fake Name',
            subtitle: '•••• 3333',
            hasSecret: true,
            deletable: true,
          },
        ],
      });
      expect(
        screen.getByRole('button', { name: 'Show card number for Fake Name' })
      ).toBeInTheDocument();
      expect(screen.getByText('•••• 3333')).toBeInTheDocument();
      expect(screen.queryByText('Username')).not.toBeInTheDocument();
    });
  });

  describe('text direction', () => {
    it('shows the website of a password left to right', () => {
      renderCollection({
        collection: MOCK_PASSWORDS,
        items: MOCK_PASSWORD_ITEMS,
      });
      expect(screen.getByText('مثال.example')).toHaveAttribute('dir', 'ltr');
    });

    it('shows the address of a bookmark left to right', () => {
      renderCollection();
      expect(screen.getByText('example.com/')).toHaveAttribute('dir', 'ltr');
    });
  });

  describe('the scheme of an address', () => {
    it('keeps https in a part of its own, which the row hides while the address is cut', () => {
      renderCollection();
      const address = screen.getByText('example.com/');
      expect(address).toHaveTextContent('https://example.com/');
      expect(address.querySelector('[data-scheme]')).toHaveTextContent(
        'https://'
      );
    });

    it('shows http as a part of the address', () => {
      renderCollection({
        items: [{ ...MOCK_BOOKMARK_ITEMS[0], subtitle: 'http://example.org/' }],
      });
      expect(screen.getByText('http://example.org/')).toBeInTheDocument();
    });

    it('hides https in the website of a password', () => {
      renderCollection({
        collection: MOCK_PASSWORDS,
        items: [
          { ...MOCK_PASSWORD_ITEMS[0], title: 'https://accounts.example.com' },
        ],
      });
      expect(
        screen.getByText('accounts.example.com').querySelector('[data-scheme]')
      ).toHaveTextContent('https://');
    });

    it('leaves the direction of a bookmark title to its text', () => {
      renderCollection();
      expect(screen.getByText('Example Domain').tagName).toBe('BDI');
    });
  });

  describe('unreadable records', () => {
    it('says how many loaded items the page cannot read', () => {
      renderCollection({ unreadable: 3 });
      expect(
        screen.getByText('3 items can’t be read on this page')
      ).toBeInTheDocument();
    });

    it('uses the singular for one unreadable item', () => {
      renderCollection({ unreadable: 1 });
      expect(
        screen.getByText('1 item can’t be read on this page')
      ).toBeInTheDocument();
    });

    it('says in the empty state that items exist when the page can read none of them', () => {
      renderCollection({ items: [], unreadable: 3 });
      expect(
        screen.getByText(
          '3 items are on Mozilla’s servers, but this page can’t read them.'
        )
      ).toBeInTheDocument();
      expect(
        screen.queryByText('3 items can’t be read on this page')
      ).not.toBeInTheDocument();
    });

    it('says nothing when each loaded item is readable', () => {
      renderCollection();
      expect(screen.queryByText(/can’t be read/)).not.toBeInTheDocument();
    });
  });

  describe('a collection without item delete', () => {
    it('shows no checkbox, no filter, no item delete and no delete-selected button', () => {
      renderCollection({ collection: MOCK_TABS, items: MOCK_TAB_ITEMS });
      expect(screen.getByText('Fake Laptop')).toBeInTheDocument();
      expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
      expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
      expect(
        screen.queryByText(/can’t be deleted here/)
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: /^Delete (selected|Fake)/ })
      ).not.toBeInTheDocument();
    });

    it('still asks to delete the collection from the server', async () => {
      const { onDeleteCollection, user } = renderCollection({
        collection: MOCK_TABS,
        items: MOCK_TAB_ITEMS,
      });
      await user.click(
        screen.getByRole('button', { name: 'Delete from server' })
      );
      expect(onDeleteCollection).toHaveBeenCalledTimes(1);
    });

    it('counts the open tabs data in devices', () => {
      renderCollection({ collection: MOCK_TABS, items: MOCK_TAB_ITEMS });
      expect(screen.getByText('2 devices')).toBeInTheDocument();
      expect(screen.queryByText('2 items')).not.toBeInTheDocument();
    });
  });

  describe('load more', () => {
    it('is absent when all items are loaded', () => {
      renderCollection();
      expect(
        screen.queryByRole('button', { name: 'Load more' })
      ).not.toBeInTheDocument();
    });

    it('calls onLoadMore', async () => {
      const { onLoadMore, user } = renderCollection({ hasMore: true });
      await user.click(screen.getByRole('button', { name: 'Load more' }));
      expect(onLoadMore).toHaveBeenCalledTimes(1);
    });

    it('is busy and disabled while more items of a list that is too large load', () => {
      renderCollection({
        collection: TOO_LARGE,
        hasMore: true,
        isLoadingMore: true,
      });
      const button = screen.getByRole('button', { name: /^Load more/ });
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute('aria-busy', 'true');
    });

    it('says that a list is too large to load in full', () => {
      renderCollection({ collection: TOO_LARGE, hasMore: true });
      expect(
        screen.getByText(
          'This list is too large to load in full. The filter searches only the items that are loaded.'
        )
      ).toBeInTheDocument();
    });

    it('does not say that a list is too large when the page can load it in full', () => {
      renderCollection({ hasMore: true });
      expect(screen.queryByText(/too large/)).not.toBeInTheDocument();
    });
  });

  describe('while the rest of the list loads without user action', () => {
    it('shows how many items are loaded', () => {
      renderCollection({ hasMore: true, isLoadingMore: true });
      expect(screen.getByText('Loading 6 of 1,204…')).toBeInTheDocument();
    });

    it('shows the load at the end of the list, outside of the list items', () => {
      renderCollection({ hasMore: true, isLoadingMore: true });
      expect(screen.getByText('Loading more…')).toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(6);
    });

    it('has no button to load more', () => {
      renderCollection({ hasMore: true, isLoadingMore: true });
      expect(
        screen.queryByRole('button', { name: /^Load more/ })
      ).not.toBeInTheDocument();
    });

    it('lets the user select the loaded items', async () => {
      const { user } = renderCollection({ hasMore: true, isLoadingMore: true });
      await user.click(
        screen.getByRole('checkbox', { name: 'Select all 6 loaded' })
      );
      expect(deleteSelected(5)).toBeEnabled();
    });
  });

  it('announces the loading state and hides the delete controls', () => {
    renderCollection({ items: [], status: 'loading' });
    expect(screen.getByRole('status')).toHaveTextContent(
      'Loading your synced data…'
    );
    expect(
      screen.queryByRole('button', { name: /^Delete/ })
    ).not.toBeInTheDocument();
  });

  it('shows the text about the delete while the items load', () => {
    renderCollection({ items: [], status: 'loading' });
    expect(
      screen.getByText(/each of your devices also deletes it/)
    ).toBeInTheDocument();
  });

  describe('with no items to show', () => {
    const EMPTY = { ...MOCK_BOOKMARKS, count: 0, usageKb: 0 };

    it('shows an empty state', () => {
      renderCollection({ items: [], collection: EMPTY });
      expect(
        screen.getByRole('heading', { name: 'Nothing to show' })
      ).toBeInTheDocument();
      expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
    });

    it('goes back from the button of the empty state', async () => {
      const { onBack, user } = renderCollection({
        items: [],
        collection: EMPTY,
      });
      await user.click(
        screen.getAllByRole('button', { name: 'Back to synced data' })[1]
      );
      expect(onBack).toHaveBeenCalledTimes(1);
    });

    it('offers no server delete when the server holds nothing', () => {
      renderCollection({ items: [], collection: EMPTY });
      expect(
        screen.queryByRole('button', { name: 'Delete from server' })
      ).not.toBeInTheDocument();
    });

    it.each([
      ['a count', { count: 3, usageKb: 0 }],
      ['usage', { count: 0, usageKb: 612 }],
    ])(
      'still offers the server delete when the server reports %s',
      (_, summary) => {
        renderCollection({
          items: [],
          collection: { ...MOCK_BOOKMARKS, ...summary },
        });
        expect(
          screen.getByRole('button', { name: 'Delete from server' })
        ).toBeInTheDocument();
      }
    );

    it('leaves the count out of the header when the server reports usage only', () => {
      renderCollection({
        items: [],
        collection: { ...MOCK_BOOKMARKS, count: 0 },
      });
      expect(screen.queryByText('0 items')).not.toBeInTheDocument();
      expect(screen.getByText('612 kB')).toBeInTheDocument();
    });

    it('shows a count of 0 in the header when the server holds nothing', () => {
      renderCollection({ items: [], collection: EMPTY });
      expect(screen.getByText('0 items')).toBeInTheDocument();
    });
  });

  it('keeps the selection bar below a header that changes its height', () => {
    const header = document.body.appendChild(document.createElement('header'));
    let height = 68;
    Object.defineProperty(header, 'offsetHeight', { get: () => height });
    let resize = () => {};
    const disconnect = jest.fn();
    const original = global.ResizeObserver;
    global.ResizeObserver = jest.fn((callback) => {
      resize = callback;
      return { observe: jest.fn(), disconnect };
    }) as unknown as typeof ResizeObserver;

    const { unmount } = renderWithRouter(
      <SyncDataCollection
        collection={MOCK_BOOKMARKS}
        items={MOCK_BOOKMARK_ITEMS}
        status="ready"
        hasMore={false}
        onBack={jest.fn()}
        onRetry={jest.fn()}
        onLoadMore={jest.fn()}
        onDeleteItems={jest.fn()}
        onDeleteCollection={jest.fn()}
        onReveal={mockReveal}
      />
    );
    const bar = screen
      .getByRole('checkbox', { name: 'Select all' })
      .closest('.sticky');
    expect(bar).toHaveStyle({ top: '68px' });

    height = 98;
    act(() => resize());
    expect(bar).toHaveStyle({ top: '98px' });

    unmount();
    expect(disconnect).toHaveBeenCalledTimes(1);
    global.ResizeObserver = original;
    header.remove();
  });

  it('shows the error as an alert', () => {
    renderCollection({ items: [], status: 'error' });
    expect(screen.getByRole('alert')).toHaveTextContent(
      'We couldn’t load these items'
    );
  });

  it('calls onRetry from the error state', async () => {
    const { onRetry, user } = renderCollection({ items: [], status: 'error' });
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
