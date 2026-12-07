/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Kept apart from the page so the Settings page can use these without loading the lazy delete flow.
import { ERRNO } from '@fxa/accounts/errors';
import { SETTINGS_PATH } from '../../../constants';
import type { AttachedClient } from '../../../models';
import { sortAndFilterConnectedClients } from '../ConnectedServices';
import type { SyncCapableDevice } from '../FlowDeleteSyncDataDevices';

export const DELETE_SYNC_DATA_PATH = `${SETTINGS_PATH}/delete_sync_data`;
export const SYNC_DATA_PATH = `${SETTINGS_PATH}/sync_data`;

/**
 * One row per device name, like Connected Services, keeping names where any
 * client holds the Sync key. Signing a row out disconnects every client in it.
 */
export const getSyncCapableDevices = (
  clients: AttachedClient[]
): SyncCapableDevice[] => {
  const { groupedByName, sortedAndUniqueClients } =
    sortAndFilterConnectedClients(clients);
  return sortedAndUniqueClients.flatMap(({ name }) => {
    const group = groupedByName[String(name)];
    const syncCapable = group.find((c) => c.isSyncCapable);
    return syncCapable
      ? [
          {
            name,
            deviceType: syncCapable.deviceType,
            isCurrentSession: group.some((c) => c.isCurrentSession),
            clients: group,
          },
        ]
      : [];
  });
};

/** Whether any sync-capable device keeps a client the user didn't choose to sign out. */
export const leavesDevicesSignedIn = (
  devices: SyncCapableDevice[],
  signOutClients: AttachedClient[]
) => devices.some((d) => d.clients.some((c) => !signOutClients.includes(c)));

/** Retried once so a transient network error doesn't leave the device syncing. */
export const disconnectWithRetry = async (
  disconnect: (client: AttachedClient) => Promise<void>,
  client: AttachedClient
) => {
  try {
    await disconnect(client);
  } catch (firstErr) {
    // This session can't sign anything out, so a retry would fail the same way.
    if (firstErr?.errno === ERRNO.INVALID_TOKEN) throw firstErr;
    try {
      await disconnect(client);
    } catch (err) {
      if (err?.errno === ERRNO.DEVICE_UNKNOWN) {
        // The first attempt deleted the device record, but the server revokes
        // its refresh token afterwards, so that may still be live.
        if (client.refreshTokenId) {
          await disconnect({
            ...client,
            deviceId: null,
            sessionTokenHandle: null,
          });
        }
        return;
      }
      // The first attempt reached the server, and signing this device out ends
      // the session the retry was sent with.
      if (client.isCurrentSession && err?.errno === ERRNO.INVALID_TOKEN) return;
      throw err;
    }
  }
};
