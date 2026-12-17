/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Meta, StoryObj } from '@storybook/react';
import RiskBand from './index';
import { mockOverriddenRiskBand, mockRiskBand } from './mocks';
import { accountActionStubs, stubAdminApi } from '../../../lib/storybook';

const meta: Meta<typeof RiskBand> = {
  title: 'Components/RiskBand',
  component: RiskBand,
  loaders: [stubAdminApi(accountActionStubs)],
};

export default meta;
type Story = StoryObj<typeof RiskBand>;

export const Default: Story = {
  args: {
    uid: 'da810a1445533d4c4ba9e6fc5286372d',
    riskBand: mockRiskBand,
    onCleared: () => {},
  },
};

export const Medium: Story = {
  args: {
    ...Default.args,
    riskBand: {
      ...mockRiskBand,
      band: 'medium',
      breakdown: [mockRiskBand.breakdown[0]],
    },
  },
};

export const Overridden: Story = {
  args: { ...Default.args, riskBand: mockOverriddenRiskBand },
};

export const Clean: Story = {
  args: { ...Default.args, riskBand: null },
};
