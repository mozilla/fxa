/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export type EmailFirstFacts = {
  exists: boolean;
  hasPassword?: boolean;
  hasLinkedAccount?: boolean;
  passwordlessSupported?: boolean;
  hasCachedSession: boolean;
  passwordlessFlag?: boolean;
  forcePasswordless?: boolean;
  isOAuthWeb: boolean;
  isSync: boolean;
  // Passed through to the navigation state.
  email: string;
  service?: string;
  hasPasskey?: boolean;
  canLinkAccountOk?: boolean;
};

export type EmailFirstDestination =
  | {
      kind: 'passwordless-code';
      to: '/signin_passwordless_code' | '/oauth/signin_passwordless_code';
      // The caller adds codeSent after it sends the code.
      state: Record<string, unknown>;
    }
  | {
      kind: 'signin';
      to: '/signin' | '/oauth/signin';
      state: Record<string, unknown>;
    }
  | {
      kind: 'signup';
      to: '/signup' | '/oauth/signup';
      state: Record<string, unknown>;
    };

/** Picks the page after the email-first account status check. */
export function decideEmailFirstDestination(
  facts: EmailFirstFacts
): EmailFirstDestination {
  const { email, service, isOAuthWeb } = facts;
  const passwordlessTo = isOAuthWeb
    ? '/oauth/signin_passwordless_code'
    : '/signin_passwordless_code';

  if (facts.exists) {
    // The feature flag does not apply to existing passwordless accounts.
    if (
      facts.passwordlessSupported &&
      !facts.hasPassword &&
      !facts.hasLinkedAccount &&
      !facts.hasCachedSession
    ) {
      return {
        kind: 'passwordless-code',
        to: passwordlessTo,
        state: { hasPasskey: facts.hasPasskey, email, service },
      };
    }
    return {
      kind: 'signin',
      to: isOAuthWeb ? '/oauth/signin' : '/signin',
      state: {
        email,
        hasLinkedAccount: facts.hasLinkedAccount,
        hasPassword: facts.hasPassword,
        hasPasskey: facts.hasPasskey,
        canLinkAccountOk: facts.canLinkAccountOk,
      },
    };
  }

  const passwordlessEnabled =
    (facts.passwordlessFlag === true && facts.forcePasswordless !== false) ||
    facts.forcePasswordless === true;
  if (passwordlessEnabled && facts.passwordlessSupported && !facts.isSync) {
    return {
      kind: 'passwordless-code',
      to: passwordlessTo,
      state: { isSignup: true, email, service },
    };
  }
  return {
    kind: 'signup',
    to: isOAuthWeb ? '/oauth/signup' : '/signup',
    state: {
      email,
      emailStatusChecked: true,
      canLinkAccountOk: facts.canLinkAccountOk,
    },
  };
}
