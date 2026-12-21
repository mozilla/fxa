/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import AppLayout from '../../AppLayout';
import Account from './index';
import { mockAccount } from './mocks';
import { accountActionStubs, stubAdminApi } from '../../../lib/storybook';

const meta: Meta<typeof Account> = {
  title: 'Components/Account',
  component: Account,
  loaders: [stubAdminApi(accountActionStubs)],
};

export default meta;
type Story = StoryObj<typeof Account>;

export const Default: Story = {
  args: { ...mockAccount, query: mockAccount.email, onCleared: () => {} },
};

const withAppLayout: Decorator = (Story) => (
  <AppLayout>
    <Story />
  </AppLayout>
);

export const InAppLayout: Story = {
  ...Default,
  decorators: [withAppLayout],
};

export const InAppLayoutLongEventName: Story = {
  ...InAppLayout,
  args: {
    ...Default.args,
    securityEvents: [
      {
        ...mockAccount.securityEvents![0],
        name: 'account.signin_confirm_bypass_known_ip',
        ipAddr: '2001:db8:85a3:8d3:1319:8a2e:370:7348',
        additionalInfo: JSON.stringify({
          userAgent:
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:130.0) Gecko/20100101 Firefox/130.0',
        }),
      },
    ],
  },
};
