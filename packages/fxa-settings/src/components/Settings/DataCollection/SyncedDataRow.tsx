/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import LinkExternal from 'fxa-react/components/LinkExternal';
import { FtlMsg } from 'fxa-react/lib/utils';
import UnitRow from '../UnitRow';
import { useFtlMsgResolver } from '../../../models';
import { firefox } from '../../../lib/channels/firefox';
import {
  DELETE_SYNC_DATA_PATH,
  SYNC_DATA_PATH,
} from '../PageDeleteSyncData/utils';

export type SyncedDataRowProps = {
  /** True in Firefox Desktop, where the `fxaccounts:sync_preferences` web channel message opens about:preferences#sync. */
  canOpenSyncPreferences?: boolean;
  /** Links to the Manage synced data page, which also has the link to delete all synced data. */
  canManage?: boolean;
};

export const SyncedDataRow = ({
  canOpenSyncPreferences = false,
  canManage = false,
}: SyncedDataRowProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const ctaText = canManage
    ? ftlMsgResolver.getMsg(
        'dc-synced-data-manage-button',
        'Manage synced data'
      )
    : ftlMsgResolver.getMsg(
        'dc-synced-data-delete-button',
        'Delete synced data'
      );

  const accountAndSync = canOpenSyncPreferences ? (
    <button
      type="button"
      className="link-blue underline"
      onClick={() => firefox.fxaOpenSyncPreferences()}
      data-testid="synced-data-open-sync-preferences"
    >
      go to Account and sync
    </button>
  ) : (
    <span>go to Account and sync</span>
  );

  return (
    <UnitRow
      header={ftlMsgResolver.getMsg('dc-subheader-synced-data', 'Synced data')}
      hideHeaderValue
      route={canManage ? SYNC_DATA_PATH : DELETE_SYNC_DATA_PATH}
      ctaText={ctaText}
      // The visible text already names the row, so skip the appended heading.
      ctaAriaLabel={ctaText}
      prefixDataTestId="synced-data"
    >
      {canManage ? (
        <FtlMsg
          id="dc-synced-data-manage-content"
          elems={{ accountSettingsLink: accountAndSync }}
        >
          <p>
            View or delete synced data stored on Mozilla’s servers. To manage
            what syncs on this device, {accountAndSync} in Firefox Settings.
          </p>
        </FtlMsg>
      ) : (
        <FtlMsg
          id="dc-synced-data-content"
          elems={{ accountSettingsLink: accountAndSync }}
        >
          <p>
            Delete synced data stored on Mozilla’s servers. This won’t
            automatically delete data on your devices or turn off syncing. To
            manage what syncs on this device, {accountAndSync} in Firefox
            Settings.
          </p>
        </FtlMsg>
      )}
      <LinkExternal
        href="https://support.mozilla.org/kb/how-do-i-set-sync-my-computer"
        className="link-blue inline-block mt-2"
        data-testid="link-external-synced-data"
      >
        <FtlMsg id="dc-learn-more">Learn more</FtlMsg>
      </LinkExternal>
    </UnitRow>
  );
};

export default SyncedDataRow;
