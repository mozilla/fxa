/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithRouter } from '../../../models/mocks';
import { SyncDataOverview } from '.';
import { MOCK_MODIFIED } from '../PageSyncData/mocks';
import { SyncDataCollectionSummary } from '../PageSyncData/types';

const COLLECTIONS: SyncDataCollectionSummary[] = [
  {
    name: 'bookmarks',
    count: 1204,
    usageKb: 612,
    modified: MOCK_MODIFIED,
    canDeleteItems: true,
  },
  {
    name: 'passwords',
    count: 1,
    usageKb: 412,
    modified: MOCK_MODIFIED,
    canDeleteItems: true,
  },
  {
    name: 'prefs',
    count: 3,
    usageKb: 512,
    modified: MOCK_MODIFIED,
    canDeleteItems: false,
  },
];

const renderOverview = (collections = COLLECTIONS, returnFrom?: string) => {
  const onBack = jest.fn();
  const onOpenCollection = jest.fn();
  const onDeleteCollection = jest.fn();
  renderWithRouter(
    <SyncDataOverview
      {...{
        collections,
        returnFrom,
        onBack,
        onOpenCollection,
        onDeleteCollection,
      }}
    />
  );
  return {
    onBack,
    onOpenCollection,
    onDeleteCollection,
    user: userEvent.setup(),
  };
};

describe('SyncDataOverview', () => {
  it('shows the name, count and size of a known collection', () => {
    renderOverview();
    const row = screen.getByRole('button', { name: /^Bookmarks/ });
    expect(row).toHaveTextContent('1,204 items');
    expect(row).toHaveTextContent('612 kB');
    expect(row).not.toHaveTextContent('Last synced');
  });

  it('shows the last sync date on a row only when it is more than a day before the most recent', () => {
    renderOverview([
      COLLECTIONS[0],
      { ...COLLECTIONS[1], modified: MOCK_MODIFIED - 40 * 86_400 },
    ]);
    expect(
      screen.getByRole('button', { name: /^Bookmarks/ })
    ).not.toHaveTextContent('Last synced');
    expect(
      screen.getByRole('button', { name: /^Passwords/ })
    ).toHaveTextContent(/Last synced Dec [67], 2025/);
  });

  it('uses the singular for one item', () => {
    renderOverview();
    expect(
      screen.getByRole('button', { name: /^Passwords/ })
    ).toHaveTextContent('1 item');
  });

  it('shows the total count and size of all collections', () => {
    renderOverview();
    const total = screen.getByRole('region', {
      name: 'Total on Mozilla’s servers',
    });
    expect(total).toHaveTextContent('1,208 items');
    expect(total).toHaveTextContent('1.5 MB');
    // The mock time is noon UTC, so the local date is the 15th or the 16th.
    expect(total).toHaveTextContent(/Last synced Jan 1[56], 2026/);
  });

  it('opens a known collection by its server name', async () => {
    const { onOpenCollection, user } = renderOverview();
    await user.click(screen.getByRole('button', { name: /^Bookmarks/ }));
    expect(onOpenCollection).toHaveBeenCalledWith('bookmarks');
  });

  it('lists an unknown collection as other data with no way in', () => {
    renderOverview();
    const row = screen.getByText('prefs').closest('li') as HTMLElement;
    expect(row).toHaveTextContent('prefs3 items512 kB');
    expect(within(row).getAllByRole('button')).toHaveLength(1);
  });

  it('keeps the name of an unknown collection out of the attributes of its delete button', () => {
    renderOverview();
    const button = screen.getByRole('button', {
      name: 'Delete prefs from server',
    });
    expect(button).not.toHaveAttribute('aria-label');
    expect(button).not.toHaveAttribute('title');
  });

  it('hides a collection that has no items and no data', () => {
    renderOverview([
      COLLECTIONS[0],
      { ...COLLECTIONS[1], count: 0, usageKb: 0 },
    ]);
    expect(
      screen.queryByRole('button', { name: /^Passwords/ })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('region', { name: 'Total on Mozilla’s servers' })
    ).toHaveTextContent('1,204 items');
  });

  it('shows the empty state when each collection is empty', () => {
    renderOverview([{ ...COLLECTIONS[0], count: 0, usageKb: 0 }]);
    expect(
      screen.getByRole('heading', { name: 'No synced data' })
    ).toBeInTheDocument();
  });

  it('moves focus to the heading on the first visit', () => {
    renderOverview();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Manage synced data' })
    ).toHaveFocus();
  });

  it('moves focus to the row of the collection that the user came back from', () => {
    renderOverview(COLLECTIONS, 'passwords');
    expect(screen.getByRole('button', { name: /^Passwords/ })).toHaveFocus();
  });

  it('moves focus to the heading when the collection that the user came back from is gone', () => {
    renderOverview(COLLECTIONS, 'history');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Manage synced data' })
    ).toHaveFocus();
  });

  it.each(['clients', 'Prefs'])(
    'offers no delete for "%s", which the server refuses to delete',
    (name) => {
      renderOverview([{ ...COLLECTIONS[2], name }]);
      const row = screen.getByText(name).closest('li') as HTMLElement;
      expect(within(row).queryByRole('button')).not.toBeInTheDocument();
      expect(row).toHaveTextContent('Needed by your devices to sync');
    }
  );

  it('counts the open tabs data in devices', () => {
    renderOverview([{ ...COLLECTIONS[1], name: 'tabs', count: 2 }]);
    expect(
      screen.getByRole('button', { name: /^Open tabs/ })
    ).toHaveTextContent('2 devices');
  });

  it('asks to delete an unknown collection by its server name', async () => {
    const { onDeleteCollection, user } = renderOverview();
    await user.click(
      screen.getByRole('button', { name: 'Delete prefs from server' })
    );
    expect(onDeleteCollection).toHaveBeenCalledWith('prefs');
  });

  it('links to the delete-everything flow', () => {
    renderOverview();
    expect(
      screen.getByRole('link', { name: 'Delete all synced data' })
    ).toHaveAttribute('href', '/settings/delete_sync_data');
  });

  it('shows an empty state when the user has no synced data', () => {
    renderOverview([]);
    expect(
      screen.getByRole('heading', { name: 'No synced data' })
    ).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('goes back to settings from the empty state', async () => {
    const { onBack, user } = renderOverview([]);
    await user.click(
      screen.getAllByRole('button', { name: 'Back to settings' })[1]
    );
    expect(onBack).toHaveBeenCalledTimes(1);
  });
});
