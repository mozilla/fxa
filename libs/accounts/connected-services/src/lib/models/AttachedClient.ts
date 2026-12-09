/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import type { AttachedClient as AttachedClientResponse } from '@fxa/accounts/dto';
import { Location } from './Location';

// Keys that the factory sets in a later merge step.
type MergedLater = 'deviceType' | 'name' | 'createdTime' | 'lastAccessTime';

/** GET /account/attached_clients item, before the route renames sessionTokenId. */
export type AttachedClient = Omit<
  AttachedClientResponse,
  'sessionTokenHandle' | 'location' | MergedLater
> &
  Partial<Pick<AttachedClientResponse, MergedLater>> & {
    sessionTokenId: string | null;
    location: Partial<Location> | null;
  };

export const attachedClientsDefaults: AttachedClient = {
  clientId: null,
  deviceId: null,
  sessionTokenId: null,
  refreshTokenId: null,
  isCurrentSession: false,
  isSyncCapable: false,
  deviceType: null,
  name: null,
  createdTime: Infinity,
  lastAccessTime: 0,
  scope: null,
  location: null,
  userAgent: '',
  os: null,
  createdTimeFormatted: '',
  lastAccessTimeFormatted: '',
};
