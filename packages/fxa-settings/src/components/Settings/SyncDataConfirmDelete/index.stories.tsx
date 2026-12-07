/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { withLocalization, withLocation } from 'fxa-react/lib/storybooks';
import { SyncDataConfirmDelete, SyncDataConfirmDeleteProps } from '.';

export default {
  title: 'Components/Settings/SyncDataConfirmDelete',
  component: SyncDataConfirmDelete,
  decorators: [withLocalization, withLocation('/settings/sync_data')],
} as Meta;

type Story = StoryObj<typeof SyncDataConfirmDelete>;

const storyWith =
  (
    props: Pick<
      SyncDataConfirmDeleteProps,
      'kind' | 'count' | 'itemTitle' | 'isLoading' | 'deleted'
    > & { collection?: string }
  ) =>
  () => (
    <SyncDataConfirmDelete
      collection="bookmarks"
      onConfirm={action('onConfirm')}
      onDismiss={action('onDismiss')}
      {...props}
    />
  );

export const OneItem: Story = {
  name: 'Delete one item',
  render: storyWith({ kind: 'items', count: 1, itemTitle: 'Example Domain' }),
};

export const OneItemLongTitle: Story = {
  name: 'Delete one item with a long title',
  render: storyWith({
    kind: 'items',
    count: 1,
    itemTitle:
      'A page title that is much longer than the dialog and has to be cut before the end',
  }),
};

export const Selection: Story = {
  name: 'Delete a selection of items',
  render: storyWith({ kind: 'items', count: 12 }),
};

export const Collection: Story = {
  name: 'Delete a collection from the server',
  render: storyWith({ kind: 'collection', count: 1204 }),
};

export const BusyCollection: Story = {
  name: 'Collection delete in progress',
  render: storyWith({ kind: 'collection', count: 1204, isLoading: true }),
};

export const Busy: Story = {
  name: 'Delete in progress',
  render: storyWith({ kind: 'items', count: 12, isLoading: true }),
};

export const BusyManyItems: Story = {
  name: 'Delete of many items in progress',
  render: storyWith({
    kind: 'items',
    count: 2000,
    isLoading: true,
    deleted: 1900,
  }),
};

export const TooMany: Story = {
  name: 'More items than one delete takes',
  render: storyWith({ kind: 'items', count: 5000 }),
};

export const OtherCollection: Story = {
  name: 'Delete a collection that has no display name',
  render: storyWith({ kind: 'collection', collection: 'prefs', count: 1 }),
};
