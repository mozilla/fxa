/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { render, screen, within } from '@testing-library/react';
import { SyncDataDeletion, getSyncDevices } from '.';
import { getFormattedDate } from '../../../lib/utils';

const DESKTOP = {
  name: 'Firefox on macOS',
  deviceId: 'device-1',
  deviceType: 'desktop',
  isSyncCapable: true,
  lastAccessTime: 1_700_500_000_000,
};
const DESKTOP_WEB_SESSION = {
  name: 'Firefox on macOS',
  sessionTokenId: 'session-2',
  isSyncCapable: false,
  lastAccessTime: 1_700_400_000_000,
};
const VPN = {
  name: 'Firefox on Windows',
  deviceId: 'device-2',
  isSyncCapable: false,
  lastAccessTime: 1_700_300_000_000,
};

describe('getSyncDevices', () => {
  it('merges clients with the same name into one device', () => {
    expect(getSyncDevices([DESKTOP, DESKTOP_WEB_SESSION])).toEqual([
      {
        name: 'Firefox on macOS',
        deviceType: 'desktop',
        clients: [DESKTOP, DESKTOP_WEB_SESSION],
      },
    ]);
  });

  it('takes the device type from the Sync-capable client, not the newest one', () => {
    const newerWebSession = {
      ...DESKTOP_WEB_SESSION,
      deviceType: 'mobile',
      lastAccessTime: 1_700_600_000_000,
    };
    expect(getSyncDevices([newerWebSession, DESKTOP])[0].deviceType).toBe(
      'desktop'
    );
  });

  it('drops names with no Sync-capable client', () => {
    expect(getSyncDevices([DESKTOP, VPN])).toEqual([
      { name: 'Firefox on macOS', deviceType: 'desktop', clients: [DESKTOP] },
    ]);
  });
});

describe('SyncDataDeletion', () => {
  it('lists Sync-capable devices with a merged count', () => {
    render(<SyncDataDeletion clients={[DESKTOP, DESKTOP_WEB_SESSION, VPN]} />);

    const items = within(
      screen.getByTestId('sync-data-deletion-devices')
    ).getAllByRole('listitem');
    expect(items).toHaveLength(1);
    expect(items[0]).toHaveTextContent('Firefox on macOS');
    expect(items[0]).toHaveTextContent('2 merged');
  });

  it('shows the last-used date of the most recently used client in a merged entry', () => {
    render(<SyncDataDeletion clients={[DESKTOP, DESKTOP_WEB_SESSION]} />);

    screen.getByText(`Last used ${getFormattedDate(DESKTOP.lastAccessTime)}`, {
      exact: false,
    });
  });

  it('shows an empty state when no device is Sync-capable', () => {
    render(<SyncDataDeletion clients={[VPN]} />);

    screen.getByText('This account has no Sync-capable devices.');
  });
});
