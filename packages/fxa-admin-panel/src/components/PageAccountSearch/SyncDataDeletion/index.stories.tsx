/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Meta, StoryObj } from '@storybook/react';
import { SyncDataDeletion } from './index';

const meta: Meta<typeof SyncDataDeletion> = {
  title: 'Components/SyncDataDeletion',
  component: SyncDataDeletion,
};

export default meta;
type Story = StoryObj<typeof SyncDataDeletion>;

export const Default: Story = {
  args: {
    clients: [
      {
        name: 'Firefox on macOS',
        deviceId: 'device-1',
        deviceType: 'desktop',
        isSyncCapable: true,
        lastAccessTime: 1_700_500_000_000,
      },
      {
        name: 'Firefox on macOS',
        sessionTokenId: 'session-2',
        isSyncCapable: false,
        lastAccessTime: 1_700_400_000_000,
      },
      {
        name: "Lauren's Pixel 9",
        deviceId: 'device-2',
        deviceType: 'mobile',
        isSyncCapable: true,
        lastAccessTime: 1_700_300_000_000,
      },
      {
        name: 'Firefox on iPad',
        deviceId: 'device-3',
        deviceType: 'tablet',
        isSyncCapable: true,
        lastAccessTime: 1_700_200_000_000,
      },
      {
        name: 'Firefox on Windows',
        deviceId: 'device-4',
        deviceType: 'desktop',
        isSyncCapable: false,
        lastAccessTime: 1_700_100_000_000,
      },
    ],
  },
};

export const None: Story = { args: { clients: [] } };
