/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Meta, StoryObj } from '@storybook/react';
import Relay from './index';
import { mockAccount } from '../Account/mocks';

const meta: Meta<typeof Relay> = {
  title: 'Components/Relay',
  component: Relay,
};

export default meta;
type Story = StoryObj<typeof Relay>;

export const Default: Story = { args: mockAccount.relay! };

export const FreeTier: Story = {
  args: {
    status: 'found',
    createdAt: 1700000000000,
    state: 'active',
    totalMasks: 2,
    randomMasks: 2,
    domainMasks: 0,
    forwardedCount: 11,
    blockedCount: 0,
    repliedCount: 0,
    tier: 'free',
    hasPhoneMask: false,
  },
};

export const NoRelayAccount: Story = { args: { status: 'none' } };

export const NotEnabled: Story = { args: { status: 'disabled' } };

export const LookupFailed: Story = { args: { status: 'error' } };
