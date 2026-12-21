/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type {
  PasskeyFallbackCause,
  PasskeyMetricsSurface,
} from './signin-flow';

export interface PasskeyAssertionFacts {
  keysRequired: boolean;
  wrapMaterialRequested: boolean;
  verified: boolean;
  hasPassword: boolean;
  surface: PasskeyMetricsSurface;
}

export type PasskeyPasswordRoute =
  | {
      kind: 'password-fallback';
      to: '/signin_passkey_fallback';
      state: {
        passkeySurface: PasskeyMetricsSurface;
        passkeyFallbackCause: PasskeyFallbackCause | undefined;
      };
    }
  | {
      kind: 'set-password';
      to: '/post_verify/set_password';
      state: {
        passkeySurface: PasskeyMetricsSurface;
        passwordCreationReason: 'passkey';
      };
    };

export type PasskeyAssertionRoute =
  | { kind: 'sign-in' }
  | { kind: 'try-wrap' }
  | PasskeyPasswordRoute;

/** Where a passkey sign-in goes after a successful assertion. */
export function routePasskeyAssertion(
  facts: PasskeyAssertionFacts
): PasskeyAssertionRoute {
  if (!facts.keysRequired) {
    return { kind: 'sign-in' };
  }
  if (facts.wrapMaterialRequested && facts.verified && facts.hasPassword) {
    return { kind: 'try-wrap' };
  }
  return passkeyPasswordRoute(facts, undefined);
}

/** The password step that supplies the keys the passkey could not. */
export function passkeyPasswordRoute(
  {
    hasPassword,
    surface,
  }: Pick<PasskeyAssertionFacts, 'hasPassword' | 'surface'>,
  fallbackCause: PasskeyFallbackCause | undefined
): PasskeyPasswordRoute {
  if (hasPassword) {
    return {
      kind: 'password-fallback',
      to: '/signin_passkey_fallback',
      state: { passkeySurface: surface, passkeyFallbackCause: fallbackCause },
    };
  }
  return {
    kind: 'set-password',
    to: '/post_verify/set_password',
    state: { passkeySurface: surface, passwordCreationReason: 'passkey' },
  };
}
