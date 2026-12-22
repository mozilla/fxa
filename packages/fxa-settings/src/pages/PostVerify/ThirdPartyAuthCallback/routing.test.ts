/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { thirdPartyCallbackPhase } from './routing';

describe('thirdPartyCallbackPhase', () => {
  describe('callback load', () => {
    it.each`
      hasCode  | storedNonce | stateNonce   | expected
      ${false} | ${'abc'}    | ${'abc'}     | ${'no-code'}
      ${false} | ${null}     | ${undefined} | ${'no-code'}
      ${true}  | ${null}     | ${'abc'}     | ${'bad-nonce'}
      ${true}  | ${''}       | ${''}        | ${'bad-nonce'}
      ${true}  | ${'abc'}    | ${'other'}   | ${'bad-nonce'}
      ${true}  | ${'abc'}    | ${undefined} | ${'bad-nonce'}
      ${true}  | ${'abc'}    | ${'abc'}     | ${'redeem'}
    `(
      'code=$hasCode, stored=$storedNonce, state=$stateNonce -> $expected',
      ({ hasCode, storedNonce, stateNonce, expected }) => {
        expect(
          thirdPartyCallbackPhase({
            isCallbackIntegration: true,
            hasCode,
            storedNonce,
            getStateNonce: () => stateNonce,
          })
        ).toBe(expected);
      }
    );

    // getStateNonce throws on a malformed state, so earlier phases must not read it.
    it.each`
      hasCode  | storedNonce | expected
      ${false} | ${'abc'}    | ${'no-code'}
      ${true}  | ${null}     | ${'bad-nonce'}
    `(
      'does not read the state nonce for $expected',
      ({ hasCode, storedNonce, expected }) => {
        const getStateNonce = jest.fn(() => {
          throw new URIError('malformed state');
        });
        expect(
          thirdPartyCallbackPhase({
            isCallbackIntegration: true,
            hasCode,
            storedNonce,
            getStateNonce,
          })
        ).toBe(expected);
        expect(getStateNonce).not.toHaveBeenCalled();
      }
    );
  });

  describe('second load', () => {
    // idle leaves the page on the spinner: there is no other branch.
    it.each`
      hasSessionToken | expected
      ${true}         | ${'navigate-next'}
      ${false}        | ${'idle'}
    `(
      'hasSessionToken=$hasSessionToken -> $expected',
      ({ hasSessionToken, expected }) => {
        expect(
          thirdPartyCallbackPhase({
            isCallbackIntegration: false,
            hasSessionToken,
          })
        ).toBe(expected);
      }
    );
  });
});
