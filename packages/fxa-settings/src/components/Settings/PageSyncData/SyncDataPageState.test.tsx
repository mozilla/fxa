/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithRouter } from '../../../models/mocks';
import SyncDataPageState, { SyncDataPageStateProps } from './SyncDataPageState';

const renderState = (state: SyncDataPageStateProps['state']) => {
  const onBack = jest.fn();
  const onRetry = jest.fn();
  renderWithRouter(<SyncDataPageState {...{ state, onBack, onRetry }} />);
  return { onBack, onRetry, user: userEvent.setup() };
};

describe('SyncDataPageState', () => {
  it('moves focus to the page heading', () => {
    renderState('loading');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Manage synced data' })
    ).toHaveFocus();
  });

  it('announces the loading state', () => {
    renderState('loading');
    expect(screen.getByRole('status')).toHaveTextContent(
      'Loading your synced data…'
    );
  });

  it('calls onBack from the back button', async () => {
    const { onBack, user } = renderState('loading');
    await user.click(screen.getByRole('button', { name: 'Back to settings' }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('explains a key mismatch', () => {
    renderState('keyMismatch');
    expect(
      screen.getByText(
        'The Firefox Sync data on Mozilla’s servers was encrypted with a different key. This can happen after a password reset.'
      )
    ).toBeInTheDocument();
  });

  it('links a key mismatch to the delete-everything flow', () => {
    renderState('keyMismatch');
    expect(
      screen.getByRole('link', { name: 'Delete all synced data' })
    ).toHaveAttribute('href', '/settings/delete_sync_data');
  });

  it('shows the error as an alert', () => {
    renderState('error');
    expect(screen.getByRole('alert')).toHaveTextContent(
      'We couldn’t load your synced data'
    );
  });

  it('calls onRetry from the error state', async () => {
    const { onRetry, user } = renderState('error');
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
