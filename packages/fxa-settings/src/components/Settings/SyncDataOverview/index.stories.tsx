/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { withLocalization, withLocation } from 'fxa-react/lib/storybooks';
import { SyncDataOverview } from '.';
import { MOCK_COLLECTIONS, MOCK_MODIFIED } from '../PageSyncData/mocks';
import { SyncDataCollectionSummary } from '../PageSyncData/types';

export default {
  title: 'Components/Settings/SyncDataOverview',
  component: SyncDataOverview,
  decorators: [withLocalization, withLocation('/settings/sync_data')],
} as Meta;

type Story = StoryObj<typeof SyncDataOverview>;

const storyWith =
  (collections: SyncDataCollectionSummary[], dir?: 'rtl') => () => (
    <div {...{ dir }}>
      <SyncDataOverview
        {...{ collections }}
        onBack={action('onBack')}
        onOpenCollection={action('onOpenCollection')}
        onDeleteCollection={action('onDeleteCollection')}
      />
    </div>
  );

const known = MOCK_COLLECTIONS.filter(
  (c) => !['prefs', 'clients'].includes(c.name)
);

export const Default: Story = {
  name: 'All data types, with other data',
  render: storyWith(MOCK_COLLECTIONS),
};

export const KnownOnly: Story = {
  name: 'Known data types only',
  render: storyWith(known),
};

export const OneCollection: Story = {
  name: 'One data type, one item',
  render: storyWith([{ ...known[0], count: 1, usageKb: 0.4 }]),
};

export const ManyOther: Story = {
  name: 'Long list of other data with long names',
  render: storyWith([
    ...known,
    ...Array.from({ length: 12 }, (_, i) => ({
      name: `extension-storage-with-a-long-name-${i}`,
      count: i + 1,
      usageKb: 2048 * (i + 1),
      modified: MOCK_MODIFIED,
      canDeleteItems: false,
    })),
  ]),
};

export const Empty: Story = {
  name: 'No synced data',
  render: storyWith([]),
};

export const RightToLeft: Story = {
  name: 'Right-to-left layout',
  render: storyWith(MOCK_COLLECTIONS, 'rtl'),
};

export const Mobile: Story = {
  name: 'Mobile width',
  render: storyWith(MOCK_COLLECTIONS),
  parameters: { viewport: { defaultViewport: 'mobile1' } },
};
