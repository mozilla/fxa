/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type AuthClient from 'fxa-auth-client/browser';
import { hexToUint8 } from 'fxa-auth-client/lib/utils';
import { reauthForKeys } from '../../recovery-key';

/** Reauthenticates with the password and returns kB. The caller zeroes it. */
export async function kbFromPassword(
  authClient: Pick<
    AuthClient,
    | 'accountEmails'
    | 'sessionReauth'
    | 'sessionReauthWithAuthPW'
    | 'accountKeys'
  >,
  sessionToken: hexstring,
  password: string
): Promise<Uint8Array> {
  const { keyFetchToken, unwrapBKey } = await reauthForKeys(
    authClient,
    sessionToken,
    { password },
    'passkey_wrap'
  );
  const { kB } = await authClient.accountKeys(keyFetchToken, unwrapBKey);
  return hexToUint8(kB);
}
