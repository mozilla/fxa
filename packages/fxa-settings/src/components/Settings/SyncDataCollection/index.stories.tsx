/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useRef, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { withLocalization } from 'fxa-react/lib/storybooks';
import { SyncDataCollection, SyncDataCollectionProps } from '.';
import {
  MOCK_BOOKMARK_ITEMS,
  MOCK_BOOKMARKS,
  MOCK_LONG_TEXT_ITEMS,
  MOCK_MANY_ITEMS,
  MOCK_PASSWORD_ITEMS,
  MOCK_PASSWORDS,
  MOCK_TAB_ITEMS,
  MOCK_TABS,
  mockHistoryItems,
  mockPasswordItems,
  mockReveal,
} from '../PageSyncData/mocks';

export default {
  title: 'Components/Settings/SyncDataCollection',
  component: SyncDataCollection,
  decorators: [withLocalization],
} as Meta;

type Story = StoryObj<typeof SyncDataCollection>;

const storyWith =
  (props: Partial<SyncDataCollectionProps> = {}, dir?: 'rtl') =>
  () => {
    const {
      collection = MOCK_BOOKMARKS,
      items = MOCK_BOOKMARK_ITEMS,
      status = 'ready',
      hasMore = false,
    } = props;
    return (
      <div {...{ dir }}>
        <SyncDataCollection
          onBack={action('onBack')}
          onRetry={action('onRetry')}
          onLoadMore={action('onLoadMore')}
          onDeleteItems={action('onDeleteItems')}
          onDeleteCollection={action('onDeleteCollection')}
          onReveal={mockReveal}
          {...props}
          {...{ items, status, hasMore }}
          // The count is the number of rows unless the story has more to load.
          collection={
            hasMore || status !== 'ready'
              ? collection
              : { ...collection, count: items.length }
          }
        />
      </div>
    );
  };

export const Bookmarks: Story = {
  name: 'Bookmarks, with a folder that cannot be deleted',
  render: storyWith(),
};

export const Passwords: Story = {
  name: 'Passwords, masked with a reveal control',
  render: storyWith({
    collection: MOCK_PASSWORDS,
    items: MOCK_PASSWORD_ITEMS,
  }),
};

export const ManyPasswords: Story = {
  name: '300 passwords',
  render: storyWith({
    collection: MOCK_PASSWORDS,
    items: mockPasswordItems(300),
  }),
};

export const CollectionDeleteOnly: Story = {
  name: 'Open tabs, collection delete only',
  render: storyWith({ collection: MOCK_TABS, items: MOCK_TAB_ITEMS }),
};

export const LongList: Story = {
  name: 'Long list with more to load',
  render: storyWith({ items: MOCK_MANY_ITEMS, hasMore: true }),
};

const HISTORY = mockHistoryItems(12_000);

// A delete and a load end at once, so a timing shows only the cost of the list.
const FiveThousandRows = () => {
  const [items, setItems] = useState(HISTORY.slice(0, 5000));
  const [loaded, setLoaded] = useState(5000);
  return (
    <SyncDataCollection
      collection={{
        name: 'history',
        count: HISTORY.length,
        usageKb: 2400,
        modified: MOCK_BOOKMARKS.modified,
        canDeleteItems: true,
      }}
      {...{ items }}
      status="ready"
      hasMore
      onBack={action('onBack')}
      onRetry={action('onRetry')}
      onLoadMore={() => {
        setItems((prev) => prev.concat(HISTORY.slice(loaded, loaded + 100)));
        setLoaded(loaded + 100);
      }}
      onDeleteItems={(ids) =>
        setItems((prev) => prev.filter((item) => !ids.includes(item.id)))
      }
      onDeleteCollection={action('onDeleteCollection')}
      onReveal={mockReveal}
    />
  );
};

export const FiveThousand: Story = {
  name: '5,000 loaded rows of a list that is too large to load in full',
  render: () => <FiveThousandRows />,
};

export const LoadingAll: Story = {
  name: 'Long list, loading the rest without user action',
  render: storyWith({
    items: MOCK_MANY_ITEMS,
    hasMore: true,
    isLoadingMore: true,
  }),
};

export const LoadingMore: Story = {
  name: 'List that is too large to load in full, loading more',
  render: storyWith({
    collection: { ...MOCK_BOOKMARKS, count: 48_210 },
    items: MOCK_MANY_ITEMS,
    hasMore: true,
    isLoadingMore: true,
  }),
};

export const DeleteError: Story = {
  name: 'Delete error in the selection bar',
  render: storyWith({
    localizedNotice: 'We couldn’t finish the delete. Try again later.',
    isNoticeError: true,
  }),
};

const PARTIAL = storyWith({
  localizedNotice: 'Deleted 1,900 of 2,000. The rest stay selected.',
  isNoticeError: true,
});

// The notice is about a selection, so the story selects all of the rows.
const SelectedRows = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('input[type="checkbox"]')?.click();
  }, []);
  return <div {...{ ref }}>{PARTIAL()}</div>;
};

export const DeletePartial: Story = {
  name: 'Delete that stopped before the end, in the selection bar',
  render: () => <SelectedRows />,
};

export const LoadMoreError: Story = {
  name: 'Long list, load more error',
  render: storyWith({
    items: MOCK_MANY_ITEMS,
    hasMore: true,
    localizedNotice: 'We couldn’t load more items. Try again in a moment.',
    isNoticeError: true,
  }),
};

export const LongText: Story = {
  name: 'Long and right-to-left text',
  render: storyWith({ items: MOCK_LONG_TEXT_ITEMS }),
};

export const Loading: Story = {
  render: storyWith({ items: [], status: 'loading' }),
};

export const Empty: Story = {
  name: 'Nothing listable, with data on the server',
  render: storyWith({
    items: [],
    collection: { ...MOCK_BOOKMARKS, count: 0 },
    unreadable: 3,
  }),
};

export const LoadError: Story = {
  name: 'Error with retry',
  render: storyWith({ items: [], status: 'error' }),
};

export const RightToLeft: Story = {
  name: 'Right-to-left layout',
  render: storyWith(
    { collection: MOCK_PASSWORDS, items: MOCK_PASSWORD_ITEMS },
    'rtl'
  ),
};

export const Mobile: Story = {
  name: 'Mobile width',
  render: storyWith({
    items: MOCK_LONG_TEXT_ITEMS.concat(MOCK_BOOKMARK_ITEMS),
  }),
  parameters: { viewport: { defaultViewport: 'mobile1' } },
};
