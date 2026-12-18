/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export type SignupCategory =
  | 'sync-desktop-v3'
  | 'oauth-totp-setup'
  | 'oauth-resolve'
  | 'web-redirect'
  | 'web-redirect-invalid'
  | 'web-settings'
  | 'none';

export interface SignupCategoryFacts {
  isSyncDesktopV3: boolean;
  /** isOAuthIntegration, not isOAuthWebIntegration: OAuth native with AAL2 also gets inline TOTP. */
  isOAuth: boolean;
  wantsTwoStepAuthentication: boolean;
  isWeb: boolean;
  hasRedirectTo: boolean;
  isRedirectToValid: boolean;
}

/** Picks the post-confirm branch after a signup code is verified. First match wins. */
export function routeSignupCategory(f: SignupCategoryFacts): SignupCategory {
  if (f.isSyncDesktopV3) {
    return 'sync-desktop-v3';
  }
  if (f.isOAuth) {
    return f.wantsTwoStepAuthentication ? 'oauth-totp-setup' : 'oauth-resolve';
  }
  if (f.isWeb) {
    if (!f.hasRedirectTo) {
      return 'web-settings';
    }
    return f.isRedirectToValid ? 'web-redirect' : 'web-redirect-invalid';
  }
  return 'none';
}

export type SignupOAuthResolved =
  | { kind: 'native-sync'; nav: 'signup-confirmed-sync' | 'pair' | 'none' }
  | { kind: 'native-service'; nav: 'service-welcome' | 'settings' | 'none' }
  | { kind: 'rp-redirect'; param: 'newAccount' | 'newAccountVerification' };

export interface SignupOAuthResolvedFacts {
  isSync: boolean;
  isFirefoxDesktopClient: boolean;
  isSendTabEntrypoint: boolean;
  isFirefoxNonSync: boolean;
  isFirefoxClientServiceVpn: boolean;
  isFirefoxMobileClient: boolean;
  origin: string | undefined;
}

/** Picks the step after a successful OAuth code exchange on signup. First match wins. */
export function routeSignupOAuthResolved(
  f: SignupOAuthResolvedFacts
): SignupOAuthResolved {
  if (f.isSync) {
    // Mobile Sync gets no navigation: the client closes the web view.
    if (!f.isFirefoxDesktopClient) {
      return { kind: 'native-sync', nav: 'none' };
    }
    return {
      kind: 'native-sync',
      nav: f.isSendTabEntrypoint ? 'pair' : 'signup-confirmed-sync',
    };
  }
  if (f.isFirefoxNonSync) {
    if (!f.isFirefoxClientServiceVpn) {
      return { kind: 'native-service', nav: 'settings' };
    }
    // Only VPN skips navigation on mobile, to avoid a blip before the client closes the view.
    return {
      kind: 'native-service',
      nav: f.isFirefoxMobileClient ? 'none' : 'service-welcome',
    };
  }
  return {
    kind: 'rp-redirect',
    param: f.origin === 'signup' ? 'newAccount' : 'newAccountVerification',
  };
}
