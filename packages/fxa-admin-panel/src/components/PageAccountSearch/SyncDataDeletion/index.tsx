/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { AttachedClient } from 'fxa-admin-server/src/dto';
import { getFormattedDate } from '../../../lib/utils';

/**
 * Mirrors getSyncDevices in fxa-settings: one row per client name, kept when
 * any client with that name is Sync-capable. Expects clients sorted by last
 * use, newest first, as the admin server returns them.
 */
export const getSyncDevices = (clients: AttachedClient[]) => {
  const groupedByName = new Map<string, AttachedClient[]>();
  for (const client of clients) {
    const key = String(client.name);
    groupedByName.set(key, [...(groupedByName.get(key) ?? []), client]);
  }
  return [...groupedByName.entries()].flatMap(([name, group]) => {
    const syncCapable = group.find((c) => c.isSyncCapable);
    return syncCapable
      ? [{ name, deviceType: syncCapable.deviceType, clients: group }]
      : [];
  });
};

export const SyncDataDeletion = ({
  clients,
}: {
  clients?: Nullable<AttachedClient[]>;
}) => {
  const devices = getSyncDevices(clients ?? []);
  return (
    <>
      <details className="mb-4">
        <summary className="hover:cursor-pointer text-violet-900 font-semibold">
          Info about the Sync-capable device list
        </summary>
        <div className="mt-2 flex flex-col gap-2">
          <p>
            These are the devices the user sees in Settings when deleting synced
            data. The Settings option only appears when this list isn't empty.
          </p>
          <p>
            We can't currently tell whether the user has Sync data, whether a
            device is actively syncing, or whether Sync is turned off (possible
            on Desktop, and on Android in the near future). We only know which
            Firefox sign-ins hold the Sync key, and those are listed. Firefox
            signed in without a password, such as VPN with a passwordless
            account, isn't Sync-capable and isn't listed.
          </p>
          <p>
            Connected services with the same name are merged into one entry.
            Signing out an entry signs out every service with that name. This
            matches the current Connected Services behavior in Settings. In
            Settings, the device the user is on is marked "(this device)".
          </p>
        </div>
      </details>
      {devices.length > 0 ? (
        <ul
          className="max-w-xl border border-grey-100 rounded-lg divide-y divide-grey-100 mb-4"
          data-testid="sync-data-deletion-devices"
        >
          {devices.map(({ name, deviceType, clients }) => (
            <li key={name} className="flex items-center gap-3 px-4 py-3">
              <div className="flex-1">
                <p className="font-semibold">{name}</p>
                {clients[0].lastAccessTime ? (
                  <p className="text-sm text-grey-500">
                    Last used {getFormattedDate(clients[0].lastAccessTime)}
                  </p>
                ) : null}
              </div>
              {deviceType && (
                <span className="px-2 py-0.5 rounded text-xs bg-grey-100 text-grey-900 capitalize">
                  {deviceType}
                </span>
              )}
              {clients.length > 1 && (
                <span className="px-2 py-0.5 rounded text-xs bg-violet-50 text-violet-900">
                  {clients.length} merged
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="result-none">This account has no Sync-capable devices.</p>
      )}
    </>
  );
};

export default SyncDataDeletion;
