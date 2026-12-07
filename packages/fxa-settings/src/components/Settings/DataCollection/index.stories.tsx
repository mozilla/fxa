/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { DataCollection } from '.';
import { Meta, StoryObj } from '@storybook/react';
import { withLocalization, withLocation } from 'fxa-react/lib/storybooks';
import { mockAppContext } from '../../../models/mocks';
import { getDefault } from '../../../lib/config';
import { Account, AppContext } from '../../../models';
import { MOCK_SYNC_CLIENTS } from './mocks';

export default {
  title: 'Components/Settings/DataCollection',
  component: DataCollection,
  decorators: [withLocalization, withLocation()],
} as Meta;

const accountWithMetrics = {
  metricsEnabled: true,
  attachedClients: [],
} as unknown as Account;

const accountWithoutMetrics = {
  metricsEnabled: false,
  attachedClients: [],
} as unknown as Account;

const accountWithSyncCapableDevices = {
  metricsEnabled: true,
  hasPassword: true,
  attachedClients: MOCK_SYNC_CLIENTS,
} as unknown as Account;

const defaultConfig = getDefault();
const config = {
  ...defaultConfig,
  featureFlags: {
    ...defaultConfig.featureFlags,
    syncDataDeletionEnabled: true,
  },
};

const storyWithContext =
  (account: Partial<Account>, storyConfig = config) =>
  () => (
    <AppContext.Provider
      value={mockAppContext({
        account: account as Account,
        config: storyConfig,
      })}
    >
      <DataCollection />
    </AppContext.Provider>
  );

export const CollectionOn = storyWithContext(accountWithMetrics);

export const CollectionOff = storyWithContext(accountWithoutMetrics);

type Story = StoryObj<typeof DataCollection>;

// The "Account and sync" link is active only once Firefox Desktop answers fxa_status, so it is plain text here.
export const SyncedData: Story = {
  name: 'Synced data row',
  render: storyWithContext(accountWithSyncCapableDevices),
};

export const SyncedDataWithManage: Story = {
  name: 'Synced data row with the manage link',
  render: storyWithContext(accountWithSyncCapableDevices, {
    ...config,
    featureFlags: { ...config.featureFlags, syncDataManagementEnabled: true },
  }),
};
