/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useState } from 'react';
import {
  act,
  fireEvent,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import GleanMetrics from '../../../lib/glean';
import { AppContext } from '../../../models';
import { SettingsContext } from '../../../models/contexts/SettingsContext';
import {
  mockAppContext,
  mockSettingsContext,
  renderWithRouter,
} from '../../../models/mocks';
import { PageSyncData } from '.';
import { MOCK_BOOKMARKS, MOCK_MODIFIED, MOCK_TABS } from './mocks';
import { SyncDataCollectionSummary, SyncDataItem } from './types';
import { useSyncData } from './useSyncData';

// The hook has its own tests. These tests cover what the page does with its state and results.
jest.mock('./useSyncData');

const mockNavigateWithQuery = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigateWithQuery,
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    syncDataManage: {
      view: jest.fn(),
      collectionView: jest.fn(),
      deleteSuccess: jest.fn(),
      deleteError: jest.fn(),
    },
  },
}));

jest.mock('../../../models/AlertBarInfo');

type SyncData = ReturnType<typeof useSyncData>;

const MOCK_PREFS: SyncDataCollectionSummary = {
  name: 'prefs',
  count: 1,
  usageKb: 2,
  modified: MOCK_MODIFIED,
  canDeleteItems: false,
};

const MOCK_BOOKMARK: SyncDataItem = {
  id: 'bm-1',
  title: 'Example Domain',
  subtitle: 'https://example.com/',
  detail: 'bookmark',
  deletable: true,
};

const openCollection = (
  name: string,
  items: SyncDataItem[],
  nextOffset?: string
): SyncData['open'] => ({
  name,
  items,
  status: 'ready',
  nextOffset,
  isLoadingMore: false,
  unreadable: 0,
});

const renderPage = (
  state: Partial<SyncData> = {},
  // For a test that changes the hook state after the render.
  useData: (data: SyncData) => SyncData = (data) => data
) => {
  const data: SyncData = {
    status: 'ready',
    wasLocked: false,
    revealSecret: jest.fn().mockResolvedValue('mock-password-value'),
    collections: [MOCK_BOOKMARKS, MOCK_TABS, MOCK_PREFS],
    open: undefined,
    unlock: jest.fn().mockResolvedValue(undefined),
    load: jest.fn().mockResolvedValue(undefined),
    openCollection: jest.fn().mockResolvedValue('ok'),
    closeCollection: jest.fn(),
    loadMore: jest.fn().mockResolvedValue('ok'),
    deleteItems: jest.fn().mockResolvedValue('ok'),
    deleteCollection: jest.fn().mockResolvedValue('ok'),
    ...state,
  };
  (useSyncData as jest.Mock).mockImplementation(() => useData(data));
  const settingsContext = mockSettingsContext();
  renderWithRouter(
    <AppContext.Provider value={mockAppContext()}>
      <SettingsContext.Provider value={settingsContext}>
        <PageSyncData />
      </SettingsContext.Provider>
    </AppContext.Provider>
  );
  return {
    data,
    alertBar: settingsContext.alertBarInfo!,
    user: userEvent.setup(),
  };
};

const confirmDelete = async (user: ReturnType<typeof userEvent.setup>) =>
  user.click(
    within(screen.getByRole('dialog')).getByRole('button', { name: /^Delete/ })
  );

describe('PageSyncData', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('password step', () => {
    it('shows the password step with the page title while locked', () => {
      renderPage({ status: 'locked' });
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Re-enter your password for security',
        })
      ).toBeInTheDocument();
      expect(screen.getByText('Manage synced data')).toBeInTheDocument();
      expect(screen.queryByText('Step 1 of 2')).not.toBeInTheDocument();
    });

    it('unlocks with the password, then loads', async () => {
      const { data, user } = renderPage({ status: 'locked' });
      await user.type(screen.getByLabelText('Enter your password'), 'hunter22');
      await user.click(screen.getByRole('button', { name: 'Continue' }));
      await waitFor(() => expect(data.load).toHaveBeenCalledTimes(1));
      expect(data.unlock).toHaveBeenCalledWith('hunter22');
    });

    it('does not load when the unlock fails', async () => {
      const { data, user } = renderPage({
        status: 'locked',
        unlock: jest.fn().mockRejectedValue({ errno: 103 }),
      });
      await user.type(screen.getByLabelText('Enter your password'), 'wrong');
      await user.click(screen.getByRole('button', { name: 'Continue' }));
      await screen.findByText('Incorrect password');
      expect(data.load).not.toHaveBeenCalled();
    });

    it('does not record the page view', () => {
      renderPage({ status: 'locked' });
      expect(GleanMetrics.syncDataManage.view).not.toHaveBeenCalled();
    });

    it('says that the page locked when it comes back to this step', () => {
      renderPage({ status: 'locked', wasLocked: true });
      expect(
        screen.getByText(
          'This page locked to protect your data. Enter your password to continue.'
        )
      ).toBeInTheDocument();
    });

    it('does not say that the page locked on the first visit', () => {
      renderPage({ status: 'locked' });
      expect(screen.queryByText(/This page locked/)).not.toBeInTheDocument();
    });

    it('does not show a confirmation again that was open when the page locked', async () => {
      let setStatus: (status: SyncData['status']) => void = () => {};
      const { user } = renderPage(
        { open: openCollection('bookmarks', [MOCK_BOOKMARK]) },
        (data) => {
          const [status, set] = useState(data.status);
          setStatus = set;
          return { ...data, status };
        }
      );
      await user.click(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      );
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      act(() => setStatus('locked'));
      act(() => setStatus('ready'));
      expect(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      ).toBeInTheDocument();
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  describe('before the data shows', () => {
    it('shows the key mismatch state', () => {
      renderPage({ status: 'keyMismatch' });
      expect(screen.getByText('We can’t show this data')).toBeInTheDocument();
    });

    it('retries the load from the error state', async () => {
      const { data, user } = renderPage({ status: 'error' });
      await user.click(screen.getByRole('button', { name: 'Try again' }));
      expect(data.load).toHaveBeenCalledTimes(1);
    });
  });

  describe('overview', () => {
    it('records the page view once the data shows', () => {
      renderPage();
      expect(GleanMetrics.syncDataManage.view).toHaveBeenCalledTimes(1);
    });

    it('opens a collection', async () => {
      const { data, user } = renderPage();
      await user.click(screen.getByRole('button', { name: /^Bookmarks/ }));
      expect(data.openCollection).toHaveBeenCalledWith('bookmarks');
    });

    it('records the collection view with the collection name', async () => {
      const { user } = renderPage();
      await user.click(screen.getByRole('button', { name: /^Bookmarks/ }));
      expect(GleanMetrics.syncDataManage.collectionView).toHaveBeenCalledWith({
        event: { reason: 'bookmarks' },
      });
    });

    it('deletes a collection with no item view after the confirmation', async () => {
      const { data, alertBar, user } = renderPage();
      await user.click(screen.getByRole('button', { name: /Delete.*prefs/ }));
      expect(data.deleteCollection).not.toHaveBeenCalled();
      await confirmDelete(user);
      await waitFor(() =>
        expect(alertBar.success).toHaveBeenCalledWith(
          'Deleted prefs from Mozilla’s servers.'
        )
      );
      expect(data.deleteCollection).toHaveBeenCalledWith('prefs');
    });

    it('records a collection delete with a name that is not from the fixed list as other', async () => {
      const { user } = renderPage();
      await user.click(screen.getByRole('button', { name: /Delete.*prefs/ }));
      await confirmDelete(user);
      await waitFor(() =>
        expect(GleanMetrics.syncDataManage.deleteSuccess).toHaveBeenCalledWith({
          event: { reason: 'collection_other' },
        })
      );
    });
  });

  describe('collection', () => {
    it.each([
      ['bookmarks', { detail: 'bookmark' }, 'Bookmark'],
      ['bookmarks', { detail: 'query' }, 'Saved search'],
      ['addons', { detail: 'enabled' }, 'Enabled'],
      ['addons', { detail: 'disabled' }, 'Disabled'],
      ['addons', { detail: 'constructor' }, 'Disabled'],
      ['bookmarks', { detail: 'constructor' }, 'constructor'],
      ['tabs', { subtitle: '4' }, '4 open tabs'],
      ['tabs', { subtitle: '1' }, '1 open tab'],
    ])('shows a %s item with %o as "%s"', (name, fields, expected) => {
      renderPage({
        collections: [{ ...MOCK_BOOKMARKS, name }],
        open: openCollection(name, [
          { id: 'item-1', title: 'Fake item', deletable: false, ...fields },
        ]),
      });
      expect(screen.getByText(expected)).toBeInTheDocument();
    });

    it('shows the last visit of a history item as a local date and time', () => {
      renderPage({
        collections: [{ ...MOCK_BOOKMARKS, name: 'history' }],
        open: openCollection('history', [
          {
            id: 'h-1',
            title: 'Fake page',
            detail: '2026-01-15T12:00:00.000Z',
            deletable: true,
          },
        ]),
      });
      // The mock time is noon UTC, so the local date is the 15th or the 16th. The year shows in place of the time after 2026.
      expect(
        screen.getByText(/^Last visit Jan 1[56], (\d{1,2}:00|2026$)/)
      ).toBeInTheDocument();
    });

    it('deletes an item after the confirmation and shows the result', async () => {
      const { data, alertBar, user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK]),
      });
      await user.click(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      );
      expect(data.deleteItems).not.toHaveBeenCalled();
      await confirmDelete(user);
      // The alert bar covers the selection bar, so the result shows in the view.
      const result = await screen.findByText(
        'Deleted. Your devices delete this at their next sync.'
      );
      expect(result.closest('p')).toHaveAttribute('role', 'status');
      expect(alertBar.success).not.toHaveBeenCalled();
      expect(data.deleteItems).toHaveBeenCalledWith(
        'bookmarks',
        ['bm-1'],
        expect.any(Function)
      );
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('names the item in the confirmation', async () => {
      const { user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK]),
      });
      await user.click(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      );
      expect(
        screen.getByRole('dialog', { name: 'Delete “Example Domain”?' })
      ).toBeInTheDocument();
    });

    it('returns focus to the delete button when the confirmation is cancelled', async () => {
      const { user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK]),
      });
      const button = screen.getByRole('button', {
        name: 'Delete Example Domain',
      });
      await user.click(button);
      await user.click(screen.getByRole('button', { name: 'Cancel' }));
      expect(button).toHaveFocus();
    });

    it('moves focus to the heading when the delete removes the item', async () => {
      const { data, user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK]),
      });
      (data.deleteItems as jest.Mock).mockImplementation(async () => {
        (useSyncData as jest.Mock).mockReturnValue({
          ...data,
          open: openCollection('bookmarks', []),
        });
        return 'ok';
      });
      await user.click(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      );
      await confirmDelete(user);
      await waitFor(() =>
        expect(
          screen.getByRole('heading', { level: 1, name: 'Bookmarks' })
        ).toHaveFocus()
      );
    });

    it('moves focus to the delete button of the next item when the delete removes one of several', async () => {
      const second = { ...MOCK_BOOKMARK, id: 'bm-2', title: 'Recipes' };
      const { data, user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK, second]),
      });
      (data.deleteItems as jest.Mock).mockImplementation(async () => {
        (useSyncData as jest.Mock).mockReturnValue({
          ...data,
          open: openCollection('bookmarks', [second]),
        });
        return 'ok';
      });
      await user.click(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      );
      await confirmDelete(user);
      await waitFor(() =>
        expect(
          screen.getByRole('button', { name: 'Delete Recipes' })
        ).toHaveFocus()
      );
    });

    it('moves focus to the next item when the click did not focus the delete button', async () => {
      const second = { ...MOCK_BOOKMARK, id: 'bm-2', title: 'Recipes' };
      const { data, user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK, second]),
      });
      (data.deleteItems as jest.Mock).mockImplementation(async () => {
        (useSyncData as jest.Mock).mockReturnValue({
          ...data,
          open: openCollection('bookmarks', [second]),
        });
        return 'ok';
      });
      fireEvent.click(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      );
      await confirmDelete(user);
      await waitFor(() =>
        expect(
          screen.getByRole('button', { name: 'Delete Recipes' })
        ).toHaveFocus()
      );
    });

    it('asks the hook for the secret that the user reveals', async () => {
      const { data, user } = renderPage({
        collections: [{ ...MOCK_BOOKMARKS, name: 'passwords' }],
        open: openCollection('passwords', [
          {
            id: 'pw-1',
            title: 'accounts.example.com',
            hasSecret: true,
            deletable: true,
          },
        ]),
      });
      await user.click(
        screen.getByRole('button', {
          name: 'Show password for accounts.example.com',
        })
      );
      expect(
        await screen.findByText('mock-password-value')
      ).toBeInTheDocument();
      expect(data.revealSecret).toHaveBeenCalledWith('pw-1');
    });

    it('shows how many items of the open collection the page cannot read', () => {
      renderPage({
        open: {
          ...openCollection('bookmarks', [MOCK_BOOKMARK])!,
          unreadable: 2,
        },
      });
      expect(
        screen.getByText('2 items can’t be read on this page')
      ).toBeInTheDocument();
    });

    it('records an item delete with the kind and the collection name only', async () => {
      const { user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK]),
      });
      await user.click(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      );
      await confirmDelete(user);
      await waitFor(() =>
        expect(GleanMetrics.syncDataManage.deleteSuccess).toHaveBeenCalledWith({
          event: { reason: 'items_bookmarks' },
        })
      );
    });

    it('hides the alert bar when a collection opens', async () => {
      const { alertBar, user } = renderPage();
      await user.click(screen.getByRole('button', { name: /^Bookmarks/ }));
      expect(alertBar.hide).toHaveBeenCalledTimes(1);
    });

    it('clears the result of a delete when the selection changes', async () => {
      const { user } = renderPage({
        open: openCollection('bookmarks', [
          MOCK_BOOKMARK,
          { ...MOCK_BOOKMARK, id: 'bm-2', title: 'Fake page' },
        ]),
      });
      await user.click(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      );
      await confirmDelete(user);
      await screen.findByText(/^Deleted\./);
      await user.click(screen.getByRole('checkbox', { name: 'Fake page' }));
      expect(screen.queryByText(/^Deleted\./)).not.toBeInTheDocument();
    });

    it('shows and records an error when the delete fails', async () => {
      const { alertBar, user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK]),
        deleteItems: jest.fn().mockResolvedValue('failed'),
      });
      await user.click(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      );
      await confirmDelete(user);
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'We couldn’t finish the delete. Try again later.'
      );
      expect(alertBar.error).not.toHaveBeenCalled();
      expect(GleanMetrics.syncDataManage.deleteError).toHaveBeenCalledWith({
        event: { reason: 'items_bookmarks' },
      });
      expect(GleanMetrics.syncDataManage.deleteSuccess).not.toHaveBeenCalled();
    });

    it('asks for fewer bookmarks when the delete does not fit one write', async () => {
      const { alertBar, user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK]),
        deleteItems: jest.fn().mockResolvedValue('tooMany'),
      });
      await user.click(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      );
      await confirmDelete(user);
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Nothing was deleted. Select fewer bookmarks.'
      );
      expect(alertBar.error).not.toHaveBeenCalled();
    });

    it('shows no result when the delete sent the user back to a gate', async () => {
      const { alertBar, user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK]),
        deleteItems: jest.fn().mockResolvedValue('gated'),
      });
      await user.click(
        screen.getByRole('button', { name: 'Delete Example Domain' })
      );
      await confirmDelete(user);
      await waitFor(() =>
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      );
      expect(alertBar.error).not.toHaveBeenCalled();
      expect(alertBar.success).not.toHaveBeenCalled();
      expect(GleanMetrics.syncDataManage.deleteError).not.toHaveBeenCalled();
    });

    it('loads the next page', async () => {
      const { data, user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK], '50'),
      });
      await user.click(screen.getByRole('button', { name: 'Load more' }));
      expect(data.loadMore).toHaveBeenCalledTimes(1);
    });

    it('shows an error when the next page does not load', async () => {
      const { alertBar, user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK], '50'),
        loadMore: jest.fn().mockResolvedValue('failed'),
      });
      await user.click(screen.getByRole('button', { name: 'Load more' }));
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'We couldn’t load more items. Try again.'
      );
      expect(alertBar.error).not.toHaveBeenCalled();
    });

    it('shows an error when the load of the rest of a collection fails', async () => {
      let setOpen: (open: SyncData['open']) => void = () => {};
      const { user } = renderPage(
        { openCollection: jest.fn().mockResolvedValue('failed') },
        (data) => {
          const [open, set] = useState(data.open);
          setOpen = set;
          return { ...data, open };
        }
      );
      await user.click(screen.getByRole('button', { name: /^Bookmarks/ }));
      act(() => setOpen(openCollection('bookmarks', [MOCK_BOOKMARK], '50')));
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'We couldn’t load more items. Try again.'
      );
    });

    describe('a delete of a selection that stops before the end', () => {
      const TWO_BOOKMARKS = [
        MOCK_BOOKMARK,
        { ...MOCK_BOOKMARK, id: 'bm-2', title: 'Fake page' },
      ];
      const deleteBoth = async (user: ReturnType<typeof userEvent.setup>) => {
        await user.click(screen.getByRole('checkbox', { name: 'Select all' }));
        await user.click(
          screen.getByRole('button', { name: 'Delete selected (2)' })
        );
        await confirmDelete(user);
      };

      it('says how many items were deleted', async () => {
        const { user } = renderPage({
          open: openCollection('bookmarks', TWO_BOOKMARKS),
          deleteItems: jest.fn(async (_name, _ids, onProgress) => {
            onProgress?.(1);
            return 'failed' as const;
          }),
        });
        await deleteBoth(user);
        expect(await screen.findByRole('alert')).toHaveTextContent(
          'Deleted 1 of 2. The rest stay selected.'
        );
        // The item that the delete did not reach keeps its selection, so the retry is one click.
        expect(
          screen.getByRole('button', { name: 'Delete selected (2)' })
        ).toBeInTheDocument();
      });

      it('shows the number of deleted items in the dialog while the delete runs', async () => {
        let finish: (result: 'ok') => void = () => {};
        const { user } = renderPage({
          open: openCollection('bookmarks', TWO_BOOKMARKS),
          deleteItems: jest.fn((_name, _ids, onProgress) => {
            onProgress?.(1);
            return new Promise<'ok'>((resolve) => (finish = resolve));
          }),
        });
        await deleteBoth(user);
        expect(await screen.findByText('Deleted 1 of 2…')).toBeInTheDocument();
        await act(async () => finish('ok'));
      });
    });

    it('localizes each item one time, so a new page does not change the rows that show', () => {
      const format = jest.spyOn(Intl, 'DateTimeFormat');
      const visitFormats = () =>
        format.mock.calls.filter(([, options]) => options?.hour).length;
      let setOpen: (open: SyncData['open']) => void = () => {};
      const history: SyncDataItem = {
        id: 'h1',
        title: 'Fake page',
        // A visit in this year, so the text has the time.
        detail: new Date().toISOString(),
        deletable: true,
      };
      const first = openCollection('history', [history], '50')!;
      renderPage(
        {
          collections: [{ ...MOCK_BOOKMARKS, name: 'history' }],
          open: first,
        },
        (data) => {
          const [open, set] = useState(data.open);
          setOpen = set;
          return { ...data, open };
        }
      );
      expect(visitFormats()).toBe(1);
      act(() =>
        setOpen({ ...first, items: [history, { ...history, id: 'h2' }] })
      );
      expect(visitFormats()).toBe(2);
      format.mockRestore();
    });

    it('moves focus to the row of the collection when the user goes back to the overview', async () => {
      let setOpen: (open: SyncData['open']) => void = () => {};
      const { user } = renderPage({}, (data) => {
        const [open, set] = useState(data.open);
        setOpen = set;
        return { ...data, open };
      });
      await user.click(screen.getByRole('button', { name: /^Bookmarks/ }));
      act(() => setOpen(openCollection('bookmarks', [MOCK_BOOKMARK])));
      act(() => setOpen(undefined));
      expect(screen.getByRole('button', { name: /^Bookmarks/ })).toHaveFocus();
    });

    it('goes back to the overview', async () => {
      const { data, user } = renderPage({
        open: openCollection('bookmarks', [MOCK_BOOKMARK]),
      });
      await user.click(
        screen.getByRole('button', { name: 'Back to synced data' })
      );
      expect(data.closeCollection).toHaveBeenCalledTimes(1);
    });
  });
});
