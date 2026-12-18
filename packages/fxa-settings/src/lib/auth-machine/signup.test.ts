/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { routeSignupCategory, routeSignupOAuthResolved } from './signup';

describe('routeSignupCategory', () => {
  it.each`
    isSyncDesktopV3 | isOAuth  | wantsTwoStepAuthentication | isWeb    | hasRedirectTo | isRedirectToValid | expected
    ${true}         | ${true}  | ${true}                    | ${true}  | ${true}       | ${true}           | ${'sync-desktop-v3'}
    ${false}        | ${true}  | ${true}                    | ${true}  | ${true}       | ${true}           | ${'oauth-totp-setup'}
    ${false}        | ${true}  | ${false}                   | ${true}  | ${true}       | ${true}           | ${'oauth-resolve'}
    ${false}        | ${false} | ${false}                   | ${true}  | ${true}       | ${true}           | ${'web-redirect'}
    ${false}        | ${false} | ${false}                   | ${true}  | ${true}       | ${false}          | ${'web-redirect-invalid'}
    ${false}        | ${false} | ${false}                   | ${true}  | ${false}      | ${true}           | ${'web-settings'}
    ${false}        | ${false} | ${false}                   | ${false} | ${true}       | ${true}           | ${'none'}
  `(
    'syncV3=$isSyncDesktopV3 oauth=$isOAuth 2fa=$wantsTwoStepAuthentication web=$isWeb redirectTo=$hasRedirectTo valid=$isRedirectToValid -> $expected',
    ({ expected, ...facts }) => {
      expect(routeSignupCategory(facts)).toBe(expected);
    }
  );
});

describe('routeSignupOAuthResolved', () => {
  it.each`
    isSync   | isFirefoxDesktopClient | isSendTabEntrypoint | isFirefoxNonSync | isFirefoxClientServiceVpn | isFirefoxMobileClient | origin       | expected
    ${true}  | ${true}                | ${false}            | ${true}          | ${true}                   | ${true}               | ${'signup'}  | ${{ kind: 'native-sync', nav: 'signup-confirmed-sync' }}
    ${true}  | ${true}                | ${true}             | ${true}          | ${true}                   | ${true}               | ${'signup'}  | ${{ kind: 'native-sync', nav: 'pair' }}
    ${true}  | ${false}               | ${true}             | ${true}          | ${true}                   | ${true}               | ${'signup'}  | ${{ kind: 'native-sync', nav: 'none' }}
    ${false} | ${true}                | ${true}             | ${true}          | ${true}                   | ${false}              | ${'signup'}  | ${{ kind: 'native-service', nav: 'service-welcome' }}
    ${false} | ${true}                | ${true}             | ${true}          | ${true}                   | ${true}               | ${'signup'}  | ${{ kind: 'native-service', nav: 'none' }}
    ${false} | ${true}                | ${true}             | ${true}          | ${false}                  | ${true}               | ${'signup'}  | ${{ kind: 'native-service', nav: 'settings' }}
    ${false} | ${true}                | ${true}             | ${false}         | ${true}                   | ${true}               | ${'signup'}  | ${{ kind: 'rp-redirect', param: 'newAccount' }}
    ${false} | ${true}                | ${true}             | ${false}         | ${true}                   | ${true}               | ${'signin'}  | ${{ kind: 'rp-redirect', param: 'newAccountVerification' }}
    ${false} | ${true}                | ${true}             | ${false}         | ${true}                   | ${true}               | ${undefined} | ${{ kind: 'rp-redirect', param: 'newAccountVerification' }}
  `(
    'sync=$isSync desktop=$isFirefoxDesktopClient sendTab=$isSendTabEntrypoint nonSync=$isFirefoxNonSync vpn=$isFirefoxClientServiceVpn mobile=$isFirefoxMobileClient origin=$origin -> $expected.kind',
    ({ expected, ...facts }) => {
      expect(routeSignupOAuthResolved(facts)).toEqual(expected);
    }
  );
});
