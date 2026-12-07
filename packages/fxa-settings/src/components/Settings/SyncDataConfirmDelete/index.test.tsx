/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithRouter } from '../../../models/mocks';
import { SyncDataConfirmDelete, SyncDataConfirmDeleteProps } from '.';

const renderDialog = (
  props: Pick<
    SyncDataConfirmDeleteProps,
    'kind' | 'count' | 'itemTitle' | 'isLoading' | 'deleted'
  > & { collection?: string }
) => {
  const onConfirm = jest.fn();
  const onDismiss = jest.fn();
  renderWithRouter(
    <SyncDataConfirmDelete
      collection="bookmarks"
      {...{ onConfirm, onDismiss }}
      {...props}
    />
  );
  return { onConfirm, onDismiss, user: userEvent.setup() };
};

describe('SyncDataConfirmDelete', () => {
  it('names the item when it deletes one item', () => {
    renderDialog({ kind: 'items', count: 1, itemTitle: 'Example Domain' });
    const dialog = screen.getByRole('dialog', {
      name: 'Delete “Example Domain”?',
    });
    expect(dialog).toHaveAccessibleDescription(
      /^This deletes the item from Mozilla’s servers\. Each of your devices also deletes it the next time that it syncs\.\s*You can’t undo this\.$/
    );
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
  });

  it('cuts a long item title', () => {
    renderDialog({ kind: 'items', count: 1, itemTitle: 'x'.repeat(200) });
    expect(
      screen.getByRole('dialog', { name: `Delete “${'x'.repeat(60)}…”?` })
    ).toBeInTheDocument();
  });

  it('gives the count and the collection when it deletes a selection', () => {
    renderDialog({ kind: 'items', count: 12 });
    const dialog = screen.getByRole('dialog', { name: 'Delete 12 bookmarks?' });
    expect(dialog).toHaveAccessibleDescription(
      /^This deletes the items from Mozilla’s servers\. Each of your devices also deletes them the next time that it syncs\.\s*You can’t undo this\.$/
    );
  });

  it('says on a separate line that an item delete cannot be undone', () => {
    renderDialog({ kind: 'items', count: 12 });
    expect(screen.getByText('You can’t undo this.')).toBeInTheDocument();
  });

  it('says that a collection delete removes the server copy only, and gives the next step', () => {
    renderDialog({ kind: 'collection', count: 1204 });
    const dialog = screen.getByRole('dialog', {
      name: 'Delete Bookmarks from the server?',
    });
    expect(dialog).toHaveAccessibleDescription(
      'This deletes only the copy on Mozilla’s servers. Your devices keep their data. Devices that still sync can upload this data again, so sign out of Sync on them first.'
    );
    expect(screen.queryByText(/You can’t undo this/)).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Delete from server' })
    ).toBeInTheDocument();
  });

  it('puts the first focus on the cancel button', () => {
    renderDialog({ kind: 'collection', count: 3 });
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
  });

  it('counts a collection in items, the way the views count it', () => {
    renderDialog({ kind: 'collection', count: 1204 });
    expect(screen.getByText('1,204 items')).toBeInTheDocument();
  });

  it('shows no count for a collection whose items the server does not count', () => {
    renderDialog({ kind: 'collection', count: 0 });
    expect(screen.queryByText('0 items')).not.toBeInTheDocument();
  });

  it('calls onConfirm from the delete button', async () => {
    const { onConfirm, user } = renderDialog({ kind: 'items', count: 2 });
    await user.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('calls onDismiss from the cancel button', async () => {
    const { onDismiss, user } = renderDialog({ kind: 'collection', count: 3 });
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('names a known collection with its display name', () => {
    renderDialog({ kind: 'collection', count: 3, collection: 'creditcards' });
    expect(
      screen.getByRole('dialog', {
        name: 'Delete Payment methods from the server?',
      })
    ).toBeInTheDocument();
  });

  it('shows the name of a collection without a display name as a quoted name', () => {
    renderDialog({ kind: 'collection', count: 3, collection: 'prefs' });
    expect(
      screen.getByRole('dialog', {
        name: 'Delete “prefs” data from the server?',
      })
    ).toBeInTheDocument();
  });

  describe('with more items than one delete takes', () => {
    it('explains the limit and points to the server delete', () => {
      renderDialog({ kind: 'items', count: 2001 });
      expect(
        screen.getByRole('dialog', { name: 'Too many items selected' })
      ).toHaveAccessibleDescription(
        'You can delete 2,000 items at one time. Select fewer items. To delete all of the server copy, use “Delete from server” below the list.'
      );
    });

    it('has no button that confirms the delete', () => {
      renderDialog({ kind: 'items', count: 2001 });
      expect(
        screen.queryByRole('button', { name: 'Delete' })
      ).not.toBeInTheDocument();
    });

    it('confirms a delete of exactly the largest number of items', () => {
      renderDialog({ kind: 'items', count: 2000 });
      expect(
        screen.getByRole('button', { name: 'Delete' })
      ).toBeInTheDocument();
    });
  });

  describe('while the delete runs', () => {
    it('shows a busy confirm button that does not confirm again', async () => {
      const { onConfirm, user } = renderDialog({
        kind: 'items',
        count: 2,
        isLoading: true,
      });
      const button = screen.getByRole('button', { name: /Deleting…/ });
      expect(button).toHaveAttribute('aria-busy', 'true');
      expect(button).toHaveAttribute('aria-disabled', 'true');
      await user.click(button);
      expect(onConfirm).not.toHaveBeenCalled();
    });

    it('shows how many items of a long delete are deleted so far', () => {
      renderDialog({
        kind: 'items',
        count: 250,
        isLoading: true,
        deleted: 100,
      });
      expect(screen.getByRole('status')).toHaveTextContent(
        'Deleted 100 of 250…'
      );
      // The label stays short, so it fits one line of the button.
      expect(
        screen.getByRole('button', { name: /Deleting…$/ })
      ).toHaveAttribute('aria-busy', 'true');
    });

    it('disables the cancel and the close buttons', () => {
      renderDialog({ kind: 'collection', count: 3, isLoading: true });
      expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();
      expect(screen.getByTitle('Close')).toBeDisabled();
    });

    it('keeps the dialog open on the Escape key', async () => {
      const { onDismiss, user } = renderDialog({
        kind: 'collection',
        count: 3,
        isLoading: true,
      });
      await user.keyboard('{Escape}');
      expect(onDismiss).not.toHaveBeenCalled();
    });
  });
});
