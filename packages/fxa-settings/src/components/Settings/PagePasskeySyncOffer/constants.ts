/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { SETTINGS_PATH } from '../../../constants';
import type { PrfEvalInput } from '../../../lib/passkeys/webauthn';

export const PASSKEY_SYNC_OFFER_PATH = `${SETTINGS_PATH}/passkeys/sync_offer`;

/** Neither field is secret: the salt is a server constant sent to every client. */
export type PasskeySyncOfferLocationState = {
  credentialId: string;
  prfEval: PrfEvalInput;
};
