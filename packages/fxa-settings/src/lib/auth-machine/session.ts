/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { StoredAccountData } from '../storage-utils';

export type SettingsAccessError = 'none' | 'invalid-token' | 'other';

export interface SettingsAccessFacts {
  loading: boolean;
  error: SettingsAccessError;
  signingOut: boolean;
  /** undefined = session status request still in flight */
  sessionVerified: boolean | undefined;
  /** undefined = in flight, or the server omitted the field; treated as met */
  sessionVerificationMeetsAAL: boolean | undefined;
  /** Called at most once, and only when not loading and error is 'none'. May throw. */
  readEmailVerified: () => boolean | undefined;
}

export type SettingsAccessDecision =
  | { kind: 'pending' }
  | { kind: 'allow' }
  | { kind: 'error' }
  | { kind: 'signing-out' }
  | { kind: 'redirect'; to: '/signin'; reason: 'invalid-token' }
  | { kind: 'redirect'; to: '/'; reason: 'unverified' | 'account-unavailable' }
  | { kind: 'redirect'; to: '/signin_totp_code'; reason: 'aal-upgrade' };

export function routeSettingsAccess(
  facts: SettingsAccessFacts
): SettingsAccessDecision {
  if (facts.loading || facts.sessionVerified === undefined) {
    return { kind: 'pending' };
  }

  if (facts.error === 'invalid-token') {
    return facts.signingOut
      ? { kind: 'signing-out' }
      : { kind: 'redirect', to: '/signin', reason: 'invalid-token' };
  }
  if (facts.error === 'other') {
    return { kind: 'error' };
  }

  // Read the account only here: the Account getter reports a missing account to Sentry.
  let emailVerified: boolean | undefined;
  try {
    emailVerified = facts.readEmailVerified();
  } catch {
    return { kind: 'redirect', to: '/', reason: 'account-unavailable' };
  }

  if (emailVerified === false || facts.sessionVerified === false) {
    return { kind: 'redirect', to: '/', reason: 'unverified' };
  }

  if (facts.sessionVerificationMeetsAAL === false) {
    return { kind: 'redirect', to: '/signin_totp_code', reason: 'aal-upgrade' };
  }

  return { kind: 'allow' };
}

export function buildAalUpgradeNavigation(
  stored: StoredAccountData | undefined
) {
  return {
    to: '/signin_totp_code' as const,
    options: {
      state: {
        email: stored?.email,
        sessionToken: stored?.sessionToken,
        uid: stored?.uid,
        verified: stored?.verified,
        isSessionAALUpgrade: true,
      },
    },
  };
}
