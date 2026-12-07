/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { withLocalization, withLocation } from 'fxa-react/lib/storybooks';
import { AppContext, useAlertBar } from '../../../models';
import { SettingsContext } from '../../../models/contexts/SettingsContext';
import { mockAppContext, mockSettingsContext } from '../../../models/mocks';
import SettingsLayout from '../SettingsLayout';
import SyncDataCollection from '../SyncDataCollection';
import SyncDataConfirmDelete from '../SyncDataConfirmDelete';
import SyncDataOverview from '../SyncDataOverview';
import {
  MOCK_BOOKMARK_ITEMS,
  MOCK_COLLECTIONS,
  MOCK_PASSWORD_ITEMS,
  MOCK_TAB_ITEMS,
  mockHistoryItems,
  mockReveal,
} from './mocks';
import SyncDataPageState, { SyncDataPageStateProps } from './SyncDataPageState';
import { isKnownCollection, SyncDataItem } from './types';

export default {
  title: 'Pages/Settings/SyncData',
  component: SyncDataPageState,
  decorators: [
    (Story) => (
      <AppContext.Provider value={mockAppContext()}>
        <SettingsContext.Provider value={settingsContext}>
          <SettingsLayout>
            <Story />
          </SettingsLayout>
        </SettingsContext.Provider>
      </AppContext.Provider>
    ),
    withLocalization,
    withLocation('/settings/sync_data'),
  ],
} as Meta;

type Story = StoryObj<typeof SyncDataPageState>;

const settingsContext = mockSettingsContext();

const stateStory = (state: SyncDataPageStateProps['state']) => () => (
  <SyncDataPageState
    {...{ state }}
    onBack={action('onBack')}
    onRetry={action('onRetry')}
  />
);

const ITEMS: Record<string, SyncDataItem[]> = {
  bookmarks: MOCK_BOOKMARK_ITEMS,
  history: mockHistoryItems(2000),
  passwords: MOCK_PASSWORD_ITEMS,
  tabs: MOCK_TAB_ITEMS,
};

type Pending =
  | { kind: 'items'; collection: string; ids: string[]; title?: string }
  | { kind: 'collection'; collection: string };

// Only the collections that have mock rows or no item view, so each count agrees with its rows.
const FLOW_COLLECTIONS = MOCK_COLLECTIONS.filter(
  (c) => ITEMS[c.name] || !isKnownCollection(c.name)
);

// The states wired together the way the container wires them, without a server.
const Flow = () => {
  const alertBar = useAlertBar();
  const [names, setNames] = useState(FLOW_COLLECTIONS.map((c) => c.name));
  const [items, setItems] = useState(ITEMS);
  const [open, setOpen] = useState<string>();
  const [lastOpened, setLastOpened] = useState<string>();
  const [pending, setPending] = useState<Pending>();
  const [isDeleting, setIsDeleting] = useState(false);
  const [notice, setNotice] = useState<string>();
  // The size shrinks with the rows, the way the server reports less usage after a delete.
  const collections = FLOW_COLLECTIONS.filter((c) =>
    names.includes(c.name)
  ).map((c) =>
    items[c.name]
      ? {
          ...c,
          count: items[c.name].length,
          usageKb: (c.usageKb * items[c.name].length) / ITEMS[c.name].length,
        }
      : c
  );
  const collection = collections.find((c) => c.name === open);
  // The first page, then a page at each interval, the way the hook loads the rest of a collection.
  const [loaded, setLoaded] = useState(50);
  const total = open ? (items[open]?.length ?? 0) : 0;
  useEffect(() => {
    if (loaded >= total) return;
    const timer = setTimeout(() => setLoaded(loaded + 100), 150);
    return () => clearTimeout(timer);
  }, [loaded, total]);

  const confirm = async () => {
    if (!pending) return;
    setIsDeleting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsDeleting(false);
    if (pending.kind === 'collection') {
      setNames((prev) => prev.filter((name) => name !== pending.collection));
      setOpen(undefined);
      alertBar.success(`Deleted ${pending.collection} from Mozilla’s servers.`);
    } else {
      setItems((prev) => ({
        ...prev,
        [pending.collection]: prev[pending.collection].filter(
          (item) => !pending.ids.includes(item.id)
        ),
      }));
      setNotice('Deleted. Your devices delete this at their next sync.');
    }
    setPending(undefined);
  };

  return (
    <>
      {collection ? (
        <SyncDataCollection
          {...{ collection }}
          items={(items[collection.name] || []).slice(0, loaded)}
          status="ready"
          hasMore={loaded < total}
          isLoadingMore={loaded < total}
          onBack={() => setOpen(undefined)}
          onRetry={action('onRetry')}
          onLoadMore={action('onLoadMore')}
          onReveal={mockReveal}
          localizedNotice={notice}
          onDismissNotice={() => setNotice(undefined)}
          onDeleteItems={(ids) => {
            setNotice(undefined);
            setPending({
              kind: 'items',
              collection: collection.name,
              ids,
              title:
                ids.length === 1
                  ? items[collection.name].find((item) => item.id === ids[0])
                      ?.title
                  : undefined,
            });
          }}
          onDeleteCollection={() =>
            setPending({ kind: 'collection', collection: collection.name })
          }
        />
      ) : (
        <SyncDataOverview
          {...{ collections }}
          returnFrom={lastOpened}
          onBack={action('onBack')}
          onOpenCollection={(name) => {
            setLastOpened(name);
            alertBar.hide();
            setLoaded(50);
            setOpen(name);
          }}
          onDeleteCollection={(name) =>
            setPending({ kind: 'collection', collection: name })
          }
        />
      )}
      {pending && (
        <SyncDataConfirmDelete
          kind={pending.kind}
          collection={pending.collection}
          count={
            pending.kind === 'items'
              ? pending.ids.length
              : (collections.find((c) => c.name === pending.collection)
                  ?.count ?? 0)
          }
          itemTitle={pending.kind === 'items' ? pending.title : undefined}
          isLoading={isDeleting}
          onConfirm={confirm}
          onDismiss={() => setPending(undefined)}
        />
      )}
    </>
  );
};

export const FullFlow: Story = {
  name: 'Overview, collection and delete (interactive)',
  render: () => <Flow />,
};

export const Loading: Story = { render: stateStory('loading') };

export const KeyMismatch: Story = {
  name: 'Key mismatch (for example after a password reset)',
  render: stateStory('keyMismatch'),
};

export const LoadError: Story = {
  name: 'Error with retry',
  render: stateStory('error'),
};

export const LoadingMobile: Story = {
  name: 'Loading, mobile width',
  render: stateStory('loading'),
  parameters: { viewport: { defaultViewport: 'mobile1' } },
};
