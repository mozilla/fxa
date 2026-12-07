/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { Link, useLocation } from 'react-router';
import { FtlMsg } from 'fxa-react/lib/utils';
import { useFtlMsgResolver } from '../../../models';
import Banner from '../../Banner';
import { DELETE_SYNC_DATA_PATH } from '../PageDeleteSyncData/utils';
import SyncDataCard from './SyncDataCard';
import SyncDataSkeleton from './SyncDataSkeleton';

export type SyncDataPageStateProps = {
  state: 'loading' | 'keyMismatch' | 'error';
  onBack: () => void;
  onRetry: () => void;
};

/** The Sync data page before it has data to show. */
export const SyncDataPageState = ({
  state,
  onBack,
  onRetry,
}: SyncDataPageStateProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const location = useLocation();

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
      {...{ onBack }}
    >
      {state === 'loading' && <SyncDataSkeleton view="overview" />}

      {state === 'keyMismatch' && (
        <>
          <Banner
            type="warning"
            className="mt-0"
            iconAlignClassName="self-start"
            content={{
              localizedHeading: ftlMsgResolver.getMsg(
                'sync-data-key-mismatch-heading',
                'We can’t show this data'
              ),
              localizedDescription: ftlMsgResolver.getMsg(
                'sync-data-key-mismatch-description',
                'The Firefox Sync data on Mozilla’s servers was encrypted with a different key. This can happen after a password reset.'
              ),
            }}
          />
          <FtlMsg id="sync-data-key-mismatch-next">
            <p>
              To upload your data with the current key, sign in to Firefox on a
              device and sync. You can also delete the data that is on Mozilla’s
              servers now.
            </p>
          </FtlMsg>
          <div className="flex flex-wrap gap-3 mt-6">
            <FtlMsg id="sync-data-back-to-settings">
              <button
                type="button"
                className="cta-primary cta-base-p mobileLandscape:w-auto"
                onClick={onBack}
              >
                Back to settings
              </button>
            </FtlMsg>
            <FtlMsg id="sync-data-delete-all-link">
              <Link
                className="cta-caution cta-base-p mobileLandscape:w-auto"
                to={`${DELETE_SYNC_DATA_PATH}${location.search}`}
              >
                Delete all synced data
              </Link>
            </FtlMsg>
          </div>
        </>
      )}

      {state === 'error' && (
        <>
          <Banner
            type="error"
            className="mt-0"
            iconAlignClassName="self-start"
            content={{
              localizedHeading: ftlMsgResolver.getMsg(
                'sync-data-error-heading',
                'We couldn’t load your synced data'
              ),
              localizedDescription: ftlMsgResolver.getMsg(
                'sync-data-error-description',
                'Nothing was changed. Try again in a moment.'
              ),
            }}
          />
          <div className="flex mt-2">
            <FtlMsg id="sync-data-retry">
              <button
                type="button"
                className="cta-primary cta-base-p mobileLandscape:w-auto"
                onClick={onRetry}
              >
                Try again
              </button>
            </FtlMsg>
          </div>
        </>
      )}
    </SyncDataCard>
  );
};

export default SyncDataPageState;
