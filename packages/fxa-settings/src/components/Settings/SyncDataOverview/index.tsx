/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { Link, useLocation } from 'react-router';
import { FtlMsg } from 'fxa-react/lib/utils';
import { canDeleteCollection } from '../../../lib/sync-data';
import { useFtlMsgResolver } from '../../../models';
import { ReactComponent as ChevronRight } from '../../Icons/nova/chevron-right.min.svg';
import { DELETE_SYNC_DATA_PATH } from '../PageDeleteSyncData/utils';
import CollectionIcon from '../PageSyncData/CollectionIcon';
import { formatDate, formatSize } from '../PageSyncData/format';
import SyncDataCard from '../PageSyncData/SyncDataCard';
import {
  syncDataListClassName,
  syncDataRowClassName,
} from '../PageSyncData/SyncDataSkeleton';
import {
  isKnownCollection,
  SyncDataCollectionSummary,
} from '../PageSyncData/types';
import {
  useCollectionName,
  useItemCount,
} from '../PageSyncData/useCollectionName';

export type SyncDataOverviewProps = {
  collections: SyncDataCollectionSummary[];
  /** The collection that the user came back from. Its row takes the focus. */
  returnFrom?: string;
  onBack: () => void;
  onOpenCollection: (name: string) => void;
  /** Asks to delete a collection that has no item view. The caller confirms. */
  onDeleteCollection: (name: string) => void;
};

const SECONDS_PER_DAY = 86_400;
const RETURN_ROW_ID = 'sync-data-overview-return-row';

export const SyncDataOverview = ({
  collections: allCollections,
  returnFrom,
  onBack,
  onOpenCollection,
  onDeleteCollection,
}: SyncDataOverviewProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const location = useLocation();
  const collectionName = useCollectionName();
  const itemCount = useItemCount();

  // The server keeps the name of a collection after its last item is deleted.
  const collections = allCollections.filter(
    (c) => c.count > 0 || c.usageKb > 0
  );
  const known = collections.filter((c) => isKnownCollection(c.name));
  const other = collections.filter((c) => !isKnownCollection(c.name));
  const totalCount = collections.reduce((sum, c) => sum + c.count, 0);
  const totalSize = formatSize(
    collections.reduce((sum, c) => sum + c.usageKb, 0)
  );
  const lastSynced = Math.max(0, ...collections.map((c) => c.modified));
  const lastSyncedDate = formatDate(lastSynced);

  return (
    <SyncDataCard
      localizedTitle={ftlMsgResolver.getMsg(
        'sync-data-page-title',
        'Manage synced data'
      )}
      localizedBackButtonTitle={ftlMsgResolver.getMsg(
        'sync-data-back-to-settings',
        'Back to settings'
      )}
      initialFocusId={RETURN_ROW_ID}
      {...{ onBack }}
    >
      {collections.length === 0 ? (
        <div className="py-10 text-center">
          <CollectionIcon
            name=""
            className="w-10 h-10 mx-auto mb-4 text-deemphasized"
          />
          <FtlMsg id="sync-data-overview-empty-heading">
            <h2 className="font-header font-heading text-lg mb-2">
              No synced data
            </h2>
          </FtlMsg>
          <FtlMsg id="sync-data-overview-empty-description">
            <p className="text-deemphasized max-w-md mx-auto mb-6">
              Mozilla’s servers hold no Sync data for your account. Data shows
              here after a device signs in and syncs.
            </p>
          </FtlMsg>
          <FtlMsg id="sync-data-back-to-settings">
            <button
              type="button"
              className="cta-neutral cta-base-p min-h-11 mobileLandscape:w-auto"
              onClick={onBack}
            >
              Back to settings
            </button>
          </FtlMsg>
        </div>
      ) : (
        <>
          <FtlMsg id="sync-data-overview-intro">
            <p className="mb-6">
              This is the data that Firefox Sync stores on Mozilla’s servers for
              your account. It is encrypted, and only your browser can decrypt
              it.
            </p>
          </FtlMsg>

          <section
            aria-labelledby="sync-data-overview-total"
            className="mb-6 p-4 rounded-lg nova:rounded-xl bg-canvas"
          >
            <FtlMsg id="sync-data-overview-total-label">
              <h2 id="sync-data-overview-total" className="font-semibold">
                Total on Mozilla’s servers
              </h2>
            </FtlMsg>
            <p className="flex flex-wrap gap-x-6 font-header font-heading text-lg">
              <span>{itemCount(totalCount)}</span>
              <span>{totalSize}</span>
            </p>
            <FtlMsg id="sync-data-last-synced" vars={{ date: lastSyncedDate }}>
              <p className="text-sm text-deemphasized">{`Last synced ${lastSyncedDate}`}</p>
            </FtlMsg>
          </section>

          {known.length > 0 && (
            <ul className={syncDataListClassName}>
              {known.map((c) => (
                <li key={c.name} className={syncDataRowClassName}>
                  <button
                    type="button"
                    id={c.name === returnFrom ? RETURN_ROW_ID : undefined}
                    className="w-full flex items-center gap-3 px-4 py-3 text-start hover:bg-hover-tint focus-visible-default focus-visible:-outline-offset-2"
                    onClick={() => onOpenCollection(c.name)}
                  >
                    <span className="flex shrink-0 w-10 h-10 items-center justify-center rounded bg-canvas">
                      <CollectionIcon name={c.name} className="w-5 h-5" />
                    </span>
                    <span className="flex-1 min-w-0 flex flex-col">
                      <span className="font-semibold">
                        {collectionName(c.name)}
                      </span>
                      <span className="flex flex-wrap gap-x-3 text-sm text-deemphasized">
                        <span>{itemCount(c.count, c.name)}</span>
                        <span>{formatSize(c.usageKb)}</span>
                        {lastSynced - c.modified > SECONDS_PER_DAY && (
                          <FtlMsg
                            id="sync-data-last-synced"
                            vars={{ date: formatDate(c.modified) }}
                          >
                            <span className="hidden mobileLandscape:inline">{`Last synced ${formatDate(c.modified)}`}</span>
                          </FtlMsg>
                        )}
                      </span>
                    </span>
                    <ChevronRight
                      className="w-4 h-4 shrink-0 text-deemphasized rtl:-scale-x-100"
                      aria-hidden
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {other.length > 0 && (
            <section className="mt-8">
              <FtlMsg id="sync-data-overview-other-heading">
                <h2 className="font-header font-heading text-lg">Other data</h2>
              </FtlMsg>
              <FtlMsg id="sync-data-overview-other-description">
                <p className="text-sm text-deemphasized mb-3">
                  Data that Firefox uses to keep your devices in sync, such as
                  settings. This page can’t show the items.
                </p>
              </FtlMsg>
              <ul className={syncDataListClassName}>
                {other.map((c) => (
                  <li
                    key={c.name}
                    className={`${syncDataRowClassName} flex flex-col gap-2 px-4 py-3 mobileLandscape:flex-row mobileLandscape:items-center mobileLandscape:gap-3`}
                  >
                    <span className="flex-1 min-w-0 flex flex-col">
                      <span className="font-mono font-semibold break-all">
                        <bdi>{c.name}</bdi>
                      </span>
                      <span className="flex flex-wrap gap-x-3 text-sm text-deemphasized">
                        <span>{itemCount(c.count)}</span>
                        <span>{formatSize(c.usageKb)}</span>
                      </span>
                    </span>
                    {canDeleteCollection(c.name) ? (
                      // The accessible name is text inside the button, so that no attribute holds a name from a Sync client.
                      <button
                        type="button"
                        className="cta-neutral cta-base-p self-start mobileLandscape:self-center min-h-11 w-auto shrink-0"
                        onClick={() => onDeleteCollection(c.name)}
                      >
                        <FtlMsg id="sync-data-delete-from-server">
                          <span aria-hidden>Delete from server</span>
                        </FtlMsg>
                        <span className="sr-only">
                          {ftlMsgResolver.getMsg(
                            'sync-data-overview-other-delete-label',
                            `Delete ${c.name} from server`,
                            { collection: c.name }
                          )}
                        </span>
                      </button>
                    ) : (
                      <FtlMsg id="sync-data-overview-other-needed">
                        <span className="shrink-0 text-sm text-deemphasized">
                          Needed by your devices to sync
                        </span>
                      </FtlMsg>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-8 p-4 rounded-lg nova:rounded-xl border border-error">
            <FtlMsg id="sync-data-overview-delete-all-heading">
              <h2 className="font-header font-heading text-lg">
                Delete everything
              </h2>
            </FtlMsg>
            <FtlMsg id="sync-data-overview-delete-all-description">
              <p className="mt-1 mb-4 text-sm text-deemphasized">
                This removes all of your synced data from Mozilla’s servers in
                one step.
              </p>
            </FtlMsg>
            <FtlMsg id="sync-data-delete-all-link">
              <Link
                className="cta-caution cta-base-p inline-flex items-center justify-center min-h-11 mobileLandscape:w-auto"
                to={`${DELETE_SYNC_DATA_PATH}${location.search}`}
              >
                Delete all synced data
              </Link>
            </FtlMsg>
          </section>
        </>
      )}
    </SyncDataCard>
  );
};

export default SyncDataOverview;
