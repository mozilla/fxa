/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { isMobileDevice } from '../../../lib/utilities';
import { Account } from '../../../models';
import { MOCK_ACCOUNT, mockEmail } from '../../../models/mocks';
import { MOCK_SERVICES, OAUTH_SERVICE_MOCKS } from '../ConnectedServices/mocks';
import { MOCK_LINKED_ACCOUNTS } from '../LinkedAccounts/mocks';
import { MOCK_AVATAR_NON_DEFAULT } from '../../../pages/mocks';

const SERVICES_NON_MOBILE = MOCK_SERVICES.filter((d) => !isMobileDevice(d));

export const coldStartAccount = {
  ...MOCK_ACCOUNT,
  displayName: null,
  avatar: { id: null, url: null },
  recoveryKey: { exists: false },
  totp: { exists: false, verified: false },
  attachedClients: [SERVICES_NON_MOBILE[0]],
} as unknown as Account;

export const partiallyFilledOutAccount = {
  ...MOCK_ACCOUNT,
  displayName: null,
  totp: { exists: true, verified: false },
  attachedClients: SERVICES_NON_MOBILE,
  linkedAccounts: MOCK_LINKED_ACCOUNTS,
} as unknown as Account;

export const accountEligibleForRecoveryKey = {
  ...MOCK_ACCOUNT,
  displayName: null,
  recoveryKey: { exists: false, estimatedSyncDeviceCount: 2 },
  totp: { exists: false, verified: false },
  attachedClients: MOCK_SERVICES,
  linkedAccounts: MOCK_LINKED_ACCOUNTS,
  hasPassword: true,
} as unknown as Account;

export const linkedAccountNoPassword = {
  ...MOCK_ACCOUNT,
  displayName: null,
  recoveryKey: { exists: false, estimatedSyncDeviceCount: 0 },
  totp: { exists: false, verified: false },
  attachedClients: OAUTH_SERVICE_MOCKS,
  linkedAccounts: MOCK_LINKED_ACCOUNTS,
  hasPassword: false,
} as unknown as Account;

export const completelyFilledOutAccount = {
  ...MOCK_ACCOUNT,
  hasPassword: true,
  avatar: MOCK_AVATAR_NON_DEFAULT,
  emails: [mockEmail(), mockEmail('johndope2@example.com', false)],
  // Firefox devices are Sync-capable, so the "Synced data" row shows.
  attachedClients: SERVICES_NON_MOBILE.map((client) => ({
    ...client,
    isSyncCapable: !!client.deviceId,
  })),
  linkedAccounts: MOCK_LINKED_ACCOUNTS,
  totp: { exists: true, verified: true },
  backupCodes: {
    hasBackupCodes: true,
    count: 3,
  },
  recoveryPhone: {
    exists: true,
    phoneNumber: '1234',
    available: true,
    nationalFormat: '',
  },
} as unknown as Account;

export const accountEligibleForRecoveryPhoneOnly = {
  ...MOCK_ACCOUNT,
  recoveryKey: { exists: false, estimatedSyncDeviceCount: 0 },
  totp: { exists: true, verified: true },
  backupCodes: {
    hasBackupCodes: true,
    count: 3,
  },
  recoveryPhone: {
    exists: false,
    phoneNumber: null,
    available: true,
    nationalFormat: null,
  },
} as unknown as Account;

export const accountEligibleForRecoveryPhoneAndKey = {
  ...MOCK_ACCOUNT,
  recoveryKey: { exists: false, estimatedSyncDeviceCount: 2 },
  totp: { exists: true, verified: true },
  backupCodes: {
    hasBackupCodes: true,
    count: 3,
  },
  recoveryPhone: {
    exists: false,
    phoneNumber: null,
    available: true,
    nationalFormat: null,
  },
} as unknown as Account;
