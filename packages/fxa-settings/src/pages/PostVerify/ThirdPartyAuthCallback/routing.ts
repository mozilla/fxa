/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export type ThirdPartyCallbackPhase =
  | 'no-code'
  | 'bad-nonce'
  | 'redeem'
  | 'navigate-next'
  | 'idle';

export type ThirdPartyCallbackFacts =
  | {
      isCallbackIntegration: true;
      hasCode: boolean;
      storedNonce: string | null;
      /** A getter, because a malformed state makes the read throw. */
      getStateNonce: () => string | undefined;
    }
  | { isCallbackIntegration: false; hasSessionToken: boolean };

/** Picks the third-party callback phase. First match wins. */
export function thirdPartyCallbackPhase(
  facts: ThirdPartyCallbackFacts
): ThirdPartyCallbackPhase {
  if (!facts.isCallbackIntegration) {
    return facts.hasSessionToken ? 'navigate-next' : 'idle';
  }
  if (!facts.hasCode) {
    return 'no-code';
  }
  if (!facts.storedNonce || facts.storedNonce !== facts.getStateNonce()) {
    return 'bad-nonce';
  }
  return 'redeem';
}
