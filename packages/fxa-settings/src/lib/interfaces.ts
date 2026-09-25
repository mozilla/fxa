/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { TotpExistsResponse } from '@fxa/accounts/dto';

// This file contains app-wide shared interfaces and types.

export interface AccountAvatar {
  id: string | null;
  url: string | null;
}

export type AccountTotp = TotpExistsResponse;

export interface AccountBackupCodes {
  hasBackupCodes?: boolean;
  count?: number;
}
