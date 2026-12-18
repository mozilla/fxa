/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export interface AccountStatusFetchFacts {
  hasLinkedAccount?: boolean;
  hasPassword?: boolean;
  passwordlessSupported?: boolean;
  skipPasswordlessRedirect?: boolean;
}

export function needsAccountStatusFetch({
  hasLinkedAccount,
  hasPassword,
  passwordlessSupported,
  skipPasswordlessRedirect,
}: AccountStatusFetchFacts): boolean {
  return (
    hasLinkedAccount === undefined ||
    hasPassword === undefined ||
    // Without this, a passwordless account that arrives from email-first with
    // location state skips the fetch and falls through to the password page.
    (hasPassword === false &&
      passwordlessSupported === undefined &&
      !skipPasswordlessRedirect)
  );
}

/** accountStatusByEmail threw. */
export interface AccountStatusErrorFacts {
  email: string;
  status: 'error';
}

export interface AccountStatusRouteFacts {
  email: string;
  status: { exists: boolean; passwordlessSupported?: boolean };
  isValidEmail: boolean;
  passwordlessFlagEnabled: boolean;
  forcePasswordless?: boolean;
  isFirefoxNonSync: boolean;
  pathname: string;
  clientId?: string;
}

export type AccountStatusRoute =
  | { to: '/'; state: { prefillEmail: string; emailRequired?: true } }
  | {
      to: '/signin_passwordless_code';
      state: { email: string; isSignup: true; clientId?: string };
    }
  | {
      to: '/signup' | '/oauth/signup';
      state: { email: string; emailStatusChecked: true };
    };

export function routeAccountStatus(
  facts: AccountStatusErrorFacts
): AccountStatusRoute;
/** Returns null when the account exists and the page stays. */
export function routeAccountStatus(
  facts: AccountStatusRouteFacts
): AccountStatusRoute | null;
export function routeAccountStatus(
  facts: AccountStatusErrorFacts | AccountStatusRouteFacts
): AccountStatusRoute | null {
  const { email } = facts;
  if (facts.status === 'error') {
    return { to: '/', state: { prefillEmail: email } };
  }
  const { status } = facts;
  if (status.exists) {
    return null;
  }
  if (!facts.isValidEmail) {
    return { to: '/', state: { prefillEmail: email, emailRequired: true } };
  }
  // forcePasswordless=false turns the flag off; forcePasswordless=true turns it on.
  const passwordlessEnabled =
    (facts.passwordlessFlagEnabled && facts.forcePasswordless !== false) ||
    facts.forcePasswordless === true;
  if (
    passwordlessEnabled &&
    status.passwordlessSupported &&
    facts.isFirefoxNonSync
  ) {
    return {
      to: '/signin_passwordless_code',
      state: { email, isSignup: true, clientId: facts.clientId },
    };
  }
  return {
    to: facts.pathname.startsWith('/oauth') ? '/oauth/signup' : '/signup',
    state: { email, emailStatusChecked: true },
  };
}

export type SigninGuard = 'index' | 'update-firefox' | 'loading' | 'render';

export interface SigninGuardFacts {
  hasEmail: boolean;
  hasValidationError: boolean;
  hasLinkedAccount?: boolean;
  hasPassword?: boolean;
  sessionValidationComplete: boolean;
  isUnsupportedContext: boolean;
}

/** The caller checks oAuthDataError first; it wins over every guard. */
export function signinGuard(facts: SigninGuardFacts): SigninGuard {
  if (!facts.hasEmail || facts.hasValidationError) {
    return 'index';
  }
  if (
    facts.hasLinkedAccount === undefined ||
    facts.hasPassword === undefined ||
    !facts.sessionValidationComplete
  ) {
    return 'loading';
  }
  return facts.isUnsupportedContext ? 'update-firefox' : 'render';
}
