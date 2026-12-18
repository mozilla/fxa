/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  routeInlineRecoverySetupGuard,
  routeInlineTotpSetupGuard,
} from './inline';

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

describe('routeInlineRecoverySetupGuard', () => {
  it.each`
    currentStep | isSignedIn | hasEmail | hasTotp  | totpVerified | expected
    ${0}        | ${false}   | ${false} | ${false} | ${true}      | ${'/inline_totp_setup'}
    ${0}        | ${true}    | ${true}  | ${true}  | ${undefined} | ${'/inline_totp_setup'}
    ${1}        | ${false}   | ${true}  | ${true}  | ${true}      | ${'/signup'}
    ${1}        | ${true}    | ${false} | ${true}  | ${true}      | ${'/signup'}
    ${2}        | ${true}    | ${true}  | ${false} | ${true}      | ${'/signup'}
    ${1}        | ${true}    | ${true}  | ${true}  | ${true}      | ${'/signin_totp_code'}
    ${1}        | ${true}    | ${true}  | ${true}  | ${false}     | ${null}
    ${1}        | ${true}    | ${true}  | ${true}  | ${undefined} | ${null}
  `(
    'currentStep=$currentStep, isSignedIn=$isSignedIn, hasEmail=$hasEmail, hasTotp=$hasTotp, totpVerified=$totpVerified -> $expected',
    ({
      currentStep,
      isSignedIn,
      hasEmail,
      hasTotp,
      totpVerified,
      expected,
    }) => {
      expect(
        routeInlineRecoverySetupGuard({
          currentStep,
          isSignedIn,
          hasEmail,
          hasTotp,
          totpVerified,
        })
      ).toBe(expected);
    }
  );
});
