/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { FtlMsg } from 'fxa-react/lib/utils';

export const syncDataListClassName =
  'border rounded-lg border-default nova:border-deemphasized nova:rounded-xl overflow-hidden';
export const syncDataRowClassName =
  'border-t first:border-t-0 border-default nova:border-deemphasized';

const bar = 'block rounded bg-hover-tint motion-safe:animate-pulse';

export type SyncDataSkeletonProps = {
  view: 'overview' | 'collection';
  rows?: number;
  /** The collection view has a filter only for a long list. */
  hasFilter?: boolean;
  /** The collection view has a selection bar only when its items can be deleted. */
  hasToolbar?: boolean;
  /** Text of the loaded view that needs no data. It shows between the filter and the list. */
  children?: React.ReactNode;
};

/** Placeholder blocks with the sizes of the loaded view, so the page does not shift when the data arrives. */
export const SyncDataSkeleton = ({
  view,
  rows = 8,
  hasFilter = false,
  hasToolbar = false,
  children,
}: SyncDataSkeletonProps) => (
  <>
    <FtlMsg id="sync-data-loading">
      <span role="status" className="sr-only">
        Loading your synced data…
      </span>
    </FtlMsg>
    <div aria-hidden>
      {view === 'overview' ? (
        <>
          <span className="flex flex-col gap-2 py-1 mb-6">
            <span className={`${bar} h-4`} />
            <span className={`${bar} h-4 tablet:hidden`} />
            <span className={`${bar} h-4 tablet:hidden`} />
            <span className={`${bar} h-4 w-2/3`} />
          </span>
          <span className={`${bar} h-28 mb-6 rounded-lg`} />
        </>
      ) : (
        hasFilter && (
          <span className="block mb-3">
            <span className={`${bar} h-11`} />
            <span className={`${bar} h-4 w-1/2 mt-1`} />
          </span>
        )
      )}
    </div>
    {children}
    <div aria-hidden>
      {hasToolbar && (
        <span className="block pt-1 pb-2">
          <span className={`${bar} h-14 rounded-lg`} />
        </span>
      )}
      <ul className={syncDataListClassName}>
        {Array.from({ length: rows }, (_, i) => (
          <li
            key={i}
            className={`${syncDataRowClassName} flex items-center gap-3 px-4 py-3`}
          >
            <span
              className={`${bar} shrink-0 ${view === 'overview' ? 'w-10 h-10' : 'w-4 h-4'}`}
            />
            <span className="flex-1 flex flex-col gap-2 py-1">
              <span className={`${bar} h-4 w-1/3`} />
              <span className={`${bar} h-3 w-2/3`} />
            </span>
          </li>
        ))}
      </ul>
      <span className={`${bar} h-36 mt-8 rounded-lg`} />
    </div>
  </>
);

export default SyncDataSkeleton;
