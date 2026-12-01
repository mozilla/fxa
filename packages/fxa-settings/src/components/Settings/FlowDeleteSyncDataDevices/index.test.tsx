/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithRouter } from '../../../models/mocks';
import { FlowDeleteSyncDataDevices } from '.';
import {
  MOCK_SYNC_CLIENTS,
  MOCK_SYNC_CAPABLE_DEVICES,
} from '../DataCollection/mocks';

const renderStep = (devices = MOCK_SYNC_CAPABLE_DEVICES, isLoading = false) => {
  const onConfirm = jest.fn();
  const onCancel = jest.fn();
  renderWithRouter(
    <FlowDeleteSyncDataDevices
      {...{ devices, isLoading }}
      localizedBackButtonTitle="Back to settings"
      localizedPageTitle="Delete synced data"
      navigateBackward={jest.fn()}
      {...{ onCancel, onConfirm }}
    />
  );
  return { onConfirm, onCancel, user: userEvent.setup() };
};

describe('FlowDeleteSyncDataDevices', () => {
  it('disables the confirm button while loading', async () => {
    const { onConfirm, user } = renderStep(MOCK_SYNC_CAPABLE_DEVICES, true);
    // The spinner's "Loading…" label joins the button name while it runs.
    const button = screen.getByRole('button', { name: /^Delete/ });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();
    for (const box of screen.getAllByRole('checkbox')) {
      expect(box).toBeDisabled();
    }
    await user.click(button);
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('lists every device, unchecked, with no select-all', () => {
    renderStep();
    const boxes = screen.getAllByRole('checkbox');
    expect(boxes).toHaveLength(MOCK_SYNC_CAPABLE_DEVICES.length);
    for (const box of boxes) {
      expect(box).not.toBeChecked();
    }
    expect(
      screen.queryByRole('checkbox', { name: 'Sign out of Firefox' })
    ).not.toBeInTheDocument();
  });

  it('focuses the step heading', () => {
    renderStep();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Delete synced data?' })
    ).toHaveFocus();
  });

  it('groups the device checkboxes under the sign-out legend', () => {
    renderStep();
    const group = screen.getByRole('group', {
      name: 'Sign out to stop syncing data',
    });
    expect(
      within(group).getByRole('checkbox', { name: 'Work laptop' })
    ).not.toHaveAccessibleDescription();
  });

  it('deletes without signing out when nothing is checked', async () => {
    const { onConfirm, user } = renderStep();
    await user.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onConfirm).toHaveBeenCalledWith([]);
  });

  it('shows "Sign out" only beside checked devices', async () => {
    const { user } = renderStep();
    expect(screen.queryByText('Sign out')).not.toBeInTheDocument();

    await user.click(screen.getByRole('checkbox', { name: 'Work laptop' }));

    expect(screen.getAllByText('Sign out')).toHaveLength(1);
    expect(screen.queryByText('Stay signed in')).not.toBeInTheDocument();
  });

  it('signs out the devices the user checks', async () => {
    const { onConfirm, user } = renderStep();

    screen.getByText('Laurel’s MacBook Pro (this device)');
    await user.click(screen.getByRole('checkbox', { name: 'Work laptop' }));
    await user.click(
      screen.getByRole('button', { name: 'Delete and sign out' })
    );
    expect(onConfirm).toHaveBeenCalledWith([MOCK_SYNC_CLIENTS[2]]);
  });

  it('labels a device with no name as unknown', () => {
    renderStep([{ ...MOCK_SYNC_CAPABLE_DEVICES[0], name: null }]);
    screen.getByRole('checkbox', { name: 'Unknown device (this device)' });
  });

  it('cancels without confirming', async () => {
    const { onConfirm, onCancel, user } = renderStep();

    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onCancel).toHaveBeenCalled();
    expect(onConfirm).not.toHaveBeenCalled();
  });
});
