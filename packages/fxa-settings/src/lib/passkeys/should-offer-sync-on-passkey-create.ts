/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  PasskeySigninFlags,
  passwordlessSyncEnabled,
} from './should-show-passkey-signin';
import type { PrfEvalInput } from './webauthn';

/**
 * Whether to offer passwordless sync right after a passkey is created in
 * Settings. The offer needs the account password to get kB, and the PRF salt
 * from the registration options to evaluate PRF again.
 */
export function shouldOfferSyncOnPasskeyCreate({
  config,
  hasPassword,
  prfEnabled,
  prfEval,
}: {
  config: {
    featureFlags?: PasskeySigninFlags['featureFlags'] & {
      passkeyCreateSyncOfferEnabled?: boolean;
    };
  };
  hasPassword: boolean;
  prfEnabled: boolean;
  prfEval: PrfEvalInput | undefined;
}): boolean {
  return (
    passwordlessSyncEnabled(config) &&
    !!config.featureFlags?.passkeyCreateSyncOfferEnabled &&
    hasPassword &&
    prfEnabled &&
    !!prfEval?.first
  );
}
