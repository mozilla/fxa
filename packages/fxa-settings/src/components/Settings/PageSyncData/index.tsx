/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useRef, useState } from 'react';
import { SETTINGS_PATH } from '../../../constants';
import GleanMetrics from '../../../lib/glean';
import { useGleanView } from '../../../lib/glean/useGleanView';
import { useNavigateWithQuery } from '../../../lib/hooks';
import { MfaReason } from '../../../lib/types';
import { useAlertBar, useFtlMsgResolver } from '../../../models';
import FlowDeleteSyncDataConfirmPwd from '../FlowDeleteSyncDataConfirmPwd';
import { MfaGuard } from '../MfaGuard';
import SyncDataCollection from '../SyncDataCollection';
import SyncDataConfirmDelete from '../SyncDataConfirmDelete';
import SyncDataOverview from '../SyncDataOverview';
import { formatCount, formatVisit } from './format';
import SyncDataPageState from './SyncDataPageState';
import { isKnownCollection, SyncDataItem } from './types';
import { useCollectionName } from './useCollectionName';
import { SyncDataActionResult, useSyncData } from './useSyncData';

export const MfaGuardPageSyncData = () => (
  <MfaGuard requiredScope="sync_data" reason={MfaReason.manageSyncData}>
    <PageSyncData />
  </MfaGuard>
);

type Pending =
  | { kind: 'items'; collection: string; ids: string[]; title?: string }
  | { kind: 'collection'; collection: string };

const BOOKMARK_TYPES: Record<string, string> = {
  bookmark: 'Bookmark',
  folder: 'Folder',
  query: 'Saved search',
  separator: 'Separator',
};

// Glean gets a name from the fixed list only, because other names come from Sync clients.
const gleanName = (collection: string) =>
  isKnownCollection(collection) ? collection : 'other';

export const PageSyncData = () => {
  const alertBar = useAlertBar();
  const ftlMsgResolver = useFtlMsgResolver();
  const navigateWithQuery = useNavigateWithQuery();
  const collectionName = useCollectionName();
  const data = useSyncData();
  const [pending, setPending] = useState<Pending>();
  const [isDeleting, setIsDeleting] = useState(false);
  // The number of items that the delete in progress deleted so far.
  const [deleted, setDeleted] = useState(0);
  // A row renders again when its item is a new object, so each item is localized one time.
  const localized = useRef(new WeakMap<SyncDataItem, SyncDataItem>());
  const [lastOpened, setLastOpened] = useState<string>();
  // The result of an action in the collection view, where the alert bar covers the selection bar.
  const [notice, setNotice] = useState<{ text: string; isError?: boolean }>();

  useGleanView(GleanMetrics.syncDataManage.view, data.status === 'ready');

  // A dialog that was open when the page locked must not come back after the next unlock.
  const isLocked = data.status === 'locked';
  useEffect(() => {
    if (isLocked) {
      setPending(undefined);
      setLastOpened(undefined);
    }
  }, [isLocked]);

  const goHome = () =>
    navigateWithQuery(`${SETTINGS_PATH}#data-collection`, { replace: true });

  /** Replaces the values that the decoders leave as codes with localized text. */
  const localizeItem = (collection: string, item: SyncDataItem) => {
    const { detail, subtitle } = item;
    if (
      collection === 'bookmarks' &&
      detail &&
      Object.hasOwn(BOOKMARK_TYPES, detail)
    ) {
      return {
        ...item,
        detail: ftlMsgResolver.getMsg(
          `sync-data-bookmark-type-${detail}`,
          BOOKMARK_TYPES[detail]
        ),
      };
    }
    if (collection === 'addons') {
      return {
        ...item,
        detail:
          detail === 'enabled'
            ? ftlMsgResolver.getMsg('sync-data-addon-enabled', 'Enabled')
            : ftlMsgResolver.getMsg('sync-data-addon-disabled', 'Disabled'),
      };
    }
    if (collection === 'history' && detail) {
      const date = formatVisit(new Date(detail));
      return {
        ...item,
        detail: ftlMsgResolver.getMsg(
          'sync-data-history-last-visit',
          `Last visit ${date}`,
          { date }
        ),
      };
    }
    if (collection === 'tabs' && subtitle) {
      const count = Number(subtitle);
      return {
        ...item,
        subtitle: ftlMsgResolver.getMsg(
          'sync-data-tabs-count',
          count === 1 ? '1 open tab' : `${count} open tabs`,
          { count }
        ),
      };
    }
    return item;
  };

  // The hook gives `failed` only while the collection is open, so the notice has its place.
  const showLoadResult = (result: SyncDataActionResult) => {
    if (result === 'failed') {
      setNotice({
        text: ftlMsgResolver.getMsg(
          'sync-data-load-more-error',
          'We couldn’t load more items. Try again.'
        ),
        isError: true,
      });
    }
  };

  const loadCollection = (name: string) => {
    setNotice(undefined);
    data.openCollection(name).then(showLoadResult);
  };

  const openCollection = (name: string) => {
    GleanMetrics.syncDataManage.collectionView({
      event: { reason: gleanName(name) },
    });
    setLastOpened(name);
    alertBar.hide();
    loadCollection(name);
  };

  const showError = (text: string) =>
    data.open ? setNotice({ text, isError: true }) : alertBar.error(text);

  const loadMore = async () => {
    setNotice(undefined);
    showLoadResult(await data.loadMore());
  };

  const confirmDelete = async () => {
    if (!pending) return;
    const { kind, collection } = pending;
    const event = { reason: `${kind}_${gleanName(collection)}` };
    let done = 0;
    setDeleted(0);
    setIsDeleting(true);
    const result = await (kind === 'items'
      ? data.deleteItems(collection, pending.ids, (count) => {
          done = count;
          setDeleted(count);
        })
      : data.deleteCollection(collection));
    setIsDeleting(false);
    setPending(undefined);

    if (result === 'ok') {
      GleanMetrics.syncDataManage.deleteSuccess({ event });
      if (kind === 'items') {
        setNotice({
          text: ftlMsgResolver.getMsg(
            'sync-data-delete-items-success',
            'Deleted. Your devices delete this at their next sync.'
          ),
        });
      } else {
        alertBar.success(
          ftlMsgResolver.getMsg(
            'sync-data-delete-collection-success',
            `Deleted ${collectionName(collection)} from Mozilla’s servers.`,
            { collection: collectionName(collection) }
          )
        );
      }
    } else if (result === 'tooMany') {
      showError(
        ftlMsgResolver.getMsg(
          'sync-data-delete-too-many',
          'Nothing was deleted. Select fewer bookmarks.'
        )
      );
    } else if (result === 'failed') {
      GleanMetrics.syncDataManage.deleteError({ event });
      const total = kind === 'items' ? pending.ids.length : 0;
      showError(
        done > 0
          ? ftlMsgResolver.getMsg(
              'sync-data-delete-partial',
              `Deleted ${formatCount(done)} of ${formatCount(total)}. The rest stay selected.`,
              { deleted: done, total }
            )
          : ftlMsgResolver.getMsg(
              'sync-data-delete-error',
              'We couldn’t finish the delete. Try again later.'
            )
      );
    }
  };

  if (data.status === 'locked') {
    return (
      <FlowDeleteSyncDataConfirmPwd
        localizedPageTitle={ftlMsgResolver.getMsg(
          'sync-data-page-title',
          'Manage synced data'
        )}
        localizedBackButtonTitle={ftlMsgResolver.getMsg(
          'sync-data-back-to-settings',
          'Back to settings'
        )}
        navigateBackward={goHome}
        navigateForward={data.load}
        reauth={data.unlock}
        hideSteps
        localizedNotice={
          data.wasLocked
            ? ftlMsgResolver.getMsg(
                'sync-data-locked-notice',
                'This page locked to protect your data. Enter your password to continue.'
              )
            : undefined
        }
      />
    );
  }

  if (data.status !== 'ready') {
    return (
      <SyncDataPageState
        state={data.status}
        onBack={goHome}
        onRetry={data.load}
      />
    );
  }

  const { open } = data;
  const collection = data.collections.find((c) => c.name === open?.name);
  const askDeleteCollection = (name: string) =>
    setPending({ kind: 'collection', collection: name });

  return (
    <>
      {open && collection ? (
        <SyncDataCollection
          {...{ collection }}
          items={open.items.map((item) => {
            const cached =
              localized.current.get(item) ?? localizeItem(open.name, item);
            localized.current.set(item, cached);
            return cached;
          })}
          status={open.status}
          hasMore={!!open.nextOffset}
          isLoadingMore={open.isLoadingMore}
          unreadable={open.unreadable}
          onReveal={data.revealSecret}
          onBack={data.closeCollection}
          onRetry={() => loadCollection(open.name)}
          onLoadMore={loadMore}
          localizedNotice={notice?.text}
          isNoticeError={notice?.isError}
          onDismissNotice={() => setNotice(undefined)}
          onDeleteItems={(ids) => {
            setNotice(undefined);
            setPending({
              kind: 'items',
              collection: open.name,
              ids,
              title:
                ids.length === 1
                  ? open.items.find((item) => item.id === ids[0])?.title
                  : undefined,
            });
          }}
          onDeleteCollection={() => askDeleteCollection(open.name)}
        />
      ) : (
        <SyncDataOverview
          collections={data.collections}
          returnFrom={lastOpened}
          onBack={goHome}
          onOpenCollection={openCollection}
          onDeleteCollection={askDeleteCollection}
        />
      )}
      {pending && (
        <SyncDataConfirmDelete
          kind={pending.kind}
          collection={pending.collection}
          count={
            pending.kind === 'items'
              ? pending.ids.length
              : (data.collections.find((c) => c.name === pending.collection)
                  ?.count ?? 0)
          }
          itemTitle={pending.kind === 'items' ? pending.title : undefined}
          isLoading={isDeleting}
          {...{ deleted }}
          onConfirm={confirmDelete}
          onDismiss={() => setPending(undefined)}
        />
      )}
    </>
  );
};

export default PageSyncData;
