/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useRef, useState } from 'react';
import { FtlMsg } from 'fxa-react/lib/utils';
import LoadingSpinner, {
  SpinnerType,
} from 'fxa-react/components/LoadingSpinner';
import { useFtlMsgResolver } from '../../../models';
import Modal from '../Modal';
import { formatCount } from '../PageSyncData/format';
import {
  SYNC_DATA_FOCUS_FALLBACK_ID,
  SYNC_DATA_HEADING_ID,
} from '../PageSyncData/SyncDataCard';
import { DELETE_MAX_ITEMS, isKnownCollection } from '../PageSyncData/types';
import {
  useCollectionName,
  useCountedName,
  useItemCount,
} from '../PageSyncData/useCollectionName';

export type SyncDataConfirmDeleteProps = {
  /** `items` deletes on all devices at their next sync. `collection` deletes the server copy only. */
  kind: 'items' | 'collection';
  /** The collection name from the server, for example `bookmarks`. */
  collection: string;
  /** The number of items to delete. For `collection`, the number of items in the collection. */
  count: number;
  /** The title of the item, when `items` deletes one item. */
  itemTitle?: string;
  isLoading?: boolean;
  /** The number of items that the delete in progress deleted so far. */
  deleted?: number;
  onConfirm: () => void;
  onDismiss: () => void;
};

const HEADER_ID = 'sync-data-confirm-delete-header';
const DESC_ID = 'sync-data-confirm-delete-description';
const MAX_TITLE_LENGTH = 60;

export const SyncDataConfirmDelete = ({
  kind,
  collection,
  count,
  itemTitle,
  isLoading = false,
  deleted = 0,
  onConfirm,
  onDismiss,
}: SyncDataConfirmDeleteProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const items = useCountedName()(collection, count);
  const name = useCollectionName()(collection);
  const isKnown = isKnownCollection(collection);
  const isTooMany = kind === 'items' && count > DELETE_MAX_ITEMS;
  const itemCount = useItemCount();
  const title =
    itemTitle && itemTitle.length > MAX_TITLE_LENGTH
      ? `${itemTitle.slice(0, MAX_TITLE_LENGTH)}…`
      : itemTitle;
  const [opener] = useState(() => document.activeElement);
  const cancelRef = useRef<HTMLButtonElement>(null);

  // The safe choice has the focus first. Modal focuses its container in an effect that runs before this one.
  useEffect(() => cancelRef.current?.focus(), []);

  // Modal does not return focus when it closes. A delete can remove the control that opened it.
  useEffect(
    () => () => {
      const target = opener?.isConnected
        ? opener
        : (document.getElementById(SYNC_DATA_FOCUS_FALLBACK_ID) ??
          document.getElementById(SYNC_DATA_HEADING_ID));
      (target as HTMLElement | null)?.focus();
    },
    [opener]
  );

  const headingClassName = 'font-bold text-xl text-center mb-4 break-words';

  return (
    <Modal
      headerId={HEADER_ID}
      descId={DESC_ID}
      // A delete that runs must not lose its dialog, so the close controls wait.
      onDismiss={isLoading ? () => {} : onDismiss}
      dismissDisabled={isLoading}
      hasButtons={false}
      data-testid="sync-data-confirm-delete"
    >
      {isTooMany ? (
        <>
          <FtlMsg id="sync-data-confirm-too-many-heading">
            <h2 id={HEADER_ID} className={headingClassName}>
              Too many items selected
            </h2>
          </FtlMsg>
          <FtlMsg
            id="sync-data-confirm-too-many-description"
            vars={{ max: DELETE_MAX_ITEMS }}
          >
            <p id={DESC_ID} className="text-center">
              {`You can delete ${formatCount(DELETE_MAX_ITEMS)} items at one time. Select fewer items. To delete all of the server copy, use “Delete from server” below the list.`}
            </p>
          </FtlMsg>
        </>
      ) : kind === 'items' ? (
        <>
          {title && count === 1 ? (
            <FtlMsg id="sync-data-confirm-item-heading" vars={{ title }}>
              <h2 id={HEADER_ID} className={headingClassName}>
                {`Delete “${title}”?`}
              </h2>
            </FtlMsg>
          ) : (
            <FtlMsg id="sync-data-confirm-items-heading" vars={{ items }}>
              <h2 id={HEADER_ID} className={headingClassName}>
                {`Delete ${items}?`}
              </h2>
            </FtlMsg>
          )}
          <div id={DESC_ID} className="text-center">
            <FtlMsg id="sync-data-confirm-items-description" vars={{ count }}>
              <p>
                {count === 1
                  ? 'This deletes the item from Mozilla’s servers. Each of your devices also deletes it the next time that it syncs.'
                  : 'This deletes the items from Mozilla’s servers. Each of your devices also deletes them the next time that it syncs.'}
              </p>
            </FtlMsg>
            <FtlMsg id="sync-data-confirm-no-undo">
              <p className="mt-3 font-semibold">You can’t undo this.</p>
            </FtlMsg>
          </div>
        </>
      ) : (
        <>
          {/* A name from a Sync client is not a word, so it shows as a quoted name, the way the counts show it. */}
          <FtlMsg
            id={
              isKnown
                ? 'sync-data-confirm-collection-heading'
                : 'sync-data-confirm-collection-heading-other'
            }
            vars={{ collection: name }}
          >
            <h2 id={HEADER_ID} className={headingClassName}>
              {isKnown
                ? `Delete ${name} from the server?`
                : `Delete “${name}” data from the server?`}
            </h2>
          </FtlMsg>
          {/* The same count that the overview and the collection view show. */}
          {count > 0 && (
            <p className="-mt-2 mb-4 text-sm text-deemphasized text-center">
              {itemCount(count, collection)}
            </p>
          )}
          <FtlMsg id="sync-data-confirm-collection-description">
            <p id={DESC_ID} className="text-center">
              This deletes only the copy on Mozilla’s servers. Your devices keep
              their data. Devices that still sync can upload this data again, so
              sign out of Sync on them first.
            </p>
          </FtlMsg>
        </>
      )}

      {/* The line is in the space above the buttons, so the dialog keeps its height when the count shows. */}
      <p
        role="status"
        className="h-4 mt-2 -mb-3 text-xs leading-4 text-deemphasized text-center"
      >
        {isLoading && deleted > 0 && deleted < count && (
          <FtlMsg
            id="sync-data-confirm-deleted-progress"
            vars={{ deleted, total: count }}
          >
            <span>{`Deleted ${formatCount(deleted)} of ${formatCount(count)}…`}</span>
          </FtlMsg>
        )}
      </p>

      {/* One above the other on a small screen, where "Delete from server" does not fit half of the dialog. */}
      <div className="flex flex-col mobileLandscape:flex-row gap-3 mt-6">
        <FtlMsg id="modal-cancel-button">
          <button
            ref={cancelRef}
            type="button"
            className="cta-neutral cta-base-p min-h-11 flex-1"
            onClick={onDismiss}
            disabled={isLoading}
          >
            Cancel
          </button>
        </FtlMsg>
        {/* aria-disabled keeps the focus and the solid color while the delete runs. */}
        <button
          type="button"
          hidden={isTooMany}
          className={`cta-caution cta-base-p relative min-h-11 flex-1 ${isLoading ? 'cursor-wait' : ''} ${isTooMany ? 'hidden' : ''}`}
          onClick={isLoading ? undefined : onConfirm}
          aria-disabled={isLoading}
          aria-busy={isLoading}
        >
          {/* The hidden label keeps the width of the button. */}
          <span
            className={isLoading ? 'invisible' : ''}
            aria-hidden={isLoading}
          >
            {kind === 'items'
              ? ftlMsgResolver.getMsg(
                  'sync-data-confirm-delete-button',
                  'Delete'
                )
              : ftlMsgResolver.getMsg(
                  'sync-data-delete-from-server',
                  'Delete from server'
                )}
          </span>
          {isLoading && (
            <span className="absolute inset-0 flex items-center justify-center gap-2">
              <LoadingSpinner
                imageClassName="w-4 h-4 animate-spin"
                spinnerType={SpinnerType.White}
              />
              <FtlMsg id="sync-data-confirm-deleting">
                <span>Deleting…</span>
              </FtlMsg>
            </span>
          )}
        </button>
      </div>
    </Modal>
  );
};

export default SyncDataConfirmDelete;
