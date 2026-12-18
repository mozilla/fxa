/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { routeInlineTotpSetupGuard } from './inline';

describe('routeInlineTotpSetupGuard', () => {
  it.each`
    isSignedIn | hasSigninState | totpVerified | sessionVerified | expected
    ${false}   | ${true}        | ${true}      | ${false}        | ${'/'}
    ${false}   | ${false}       | ${undefined} | ${undefined}    | ${'/'}
    ${true}    | ${false}       | ${true}      | ${false}        | ${'/'}
    ${true}    | ${false}       | ${undefined} | ${undefined}    | ${'/'}
    ${true}    | ${true}        | ${true}      | ${true}         | ${'/signin_totp_code'}
    ${true}    | ${true}        | ${true}      | ${false}        | ${'/signin_totp_code'}
    ${true}    | ${true}        | ${true}      | ${undefined}    | ${'/signin_totp_code'}
    ${true}    | ${true}        | ${false}     | ${false}        | ${'/signin_token_code'}
    ${true}    | ${true}        | ${undefined} | ${false}        | ${'/signin_token_code'}
    ${true}    | ${true}        | ${false}     | ${true}         | ${null}
    ${true}    | ${true}        | ${false}     | ${undefined}    | ${null}
    ${true}    | ${true}        | ${undefined} | ${true}         | ${null}
    ${true}    | ${true}        | ${undefined} | ${undefined}    | ${null}
  `(
    'isSignedIn=$isSignedIn, hasSigninState=$hasSigninState, totpVerified=$totpVerified, sessionVerified=$sessionVerified -> $expected',
    ({
      isSignedIn,
      hasSigninState,
      totpVerified,
      sessionVerified,
      expected,
    }) => {
      expect(
        routeInlineTotpSetupGuard({
          isSignedIn,
          hasSigninState,
          totpVerified,
          sessionVerified,
        })
      ).toBe(expected);
    }
  );
});
