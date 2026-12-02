/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { withLocalization, withLocation } from 'fxa-react/lib/storybooks';
import { MfaContext } from '../../../lib/hooks';
import { PageDeleteSyncData } from '.';
import { Account, AppContext, AttachedClient } from '../../../models';
import { MOCK_ACCOUNT, mockAppContext } from '../../../models/mocks';
import SettingsLayout from '../SettingsLayout';
import { MOCK_SYNC_CAPABLE_DEVICES } from '../DataCollection/mocks';
import { mockDeleteSyncDataAuthClient } from '../FlowDeleteSyncDataConfirmPwd/mocks';
import { SyncCapableDevice } from '../FlowDeleteSyncDataDevices';

const fail = (name: string) => async () => {
  action(name)();
  throw new Error(`${name} failed`);
};

const storyWith = ({
  deleteSyncData = async () => action('deleteSyncData')(),
  disconnectClient = async (client: AttachedClient) =>
    action('disconnectClient')(client),
  devices = MOCK_SYNC_CAPABLE_DEVICES,
}: {
  deleteSyncData?: () => Promise<void>;
  disconnectClient?: (client: AttachedClient) => Promise<void>;
  devices?: SyncCapableDevice[];
} = {}) => {
  const account = {
    ...MOCK_ACCOUNT,
    deleteSyncData,
    disconnectClient,
  } as unknown as Account;
  return () => (
    <AppContext.Provider
      value={mockAppContext({
        account,
        authClient: mockDeleteSyncDataAuthClient(),
      })}
    >
      <SettingsLayout>
        <MfaContext.Provider value="sync_data">
          <PageDeleteSyncData syncCapableDevices={devices} />
        </MfaContext.Provider>
      </SettingsLayout>
    </AppContext.Provider>
  );
};

export default {
  title: 'Pages/Settings/DeleteSyncData',
  component: PageDeleteSyncData,
  decorators: [withLocalization, withLocation('/settings/delete_sync_data')],
} as Meta;

type Story = StoryObj<typeof PageDeleteSyncData>;

// Any password continues. Step stories live with FlowDeleteSyncDataConfirmPwd
// and FlowDeleteSyncDataDevices; these show the alert each outcome ends on.
export const Default: Story = {
  name: 'Delete succeeds (warns while any device stays signed in)',
  render: storyWith(),
};

export const AllSignedOut: Story = {
  name: 'Delete succeeds, every device signed out (check all)',
  render: storyWith({
    devices: MOCK_SYNC_CAPABLE_DEVICES.filter((d) => !d.isCurrentSession),
  }),
};

export const SignOutFails: Story = {
  name: 'Delete succeeds, sign-out fails (check a device)',
  render: storyWith({ disconnectClient: fail('disconnectClient') }),
};

export const DeleteFails: Story = {
  name: 'Delete fails',
  render: storyWith({ deleteSyncData: fail('deleteSyncData') }),
};
