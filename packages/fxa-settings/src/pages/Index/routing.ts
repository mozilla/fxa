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

export type IndexMountFacts = {
  isPairingAuthority: boolean;
  pairingVersion?: number;
  browserUserChecked: boolean;
  isUnsupportedContext: boolean;
  suggestedEmail?: string;
  prefillEmail?: string;
  deleteSyncDataSuccess?: boolean;
  // False after an auto-submit attempt or a user interaction.
  canAutoSubmit: boolean;
  isSyncOrFirefoxNonSync: boolean;
  // Undefined until the browser answers fxa_status.
  supportsCanLinkAccountUid?: boolean;
};

export type IndexMountDecision =
  | 'pair-authority-v2'
  | 'pair-authority-v1'
  | 'wait-browser-user'
  | 'unsupported-context'
  | 'wait-fxa-status'
  | 'auto-submit'
  | 'show-form';

/** Picks what the email-first page does on mount. The first match wins. */
export function decideIndexMount(facts: IndexMountFacts): IndexMountDecision {
  if (facts.isPairingAuthority) {
    return facts.pairingVersion === 2
      ? 'pair-authority-v2'
      : 'pair-authority-v1';
  }
  // Wait for the WebChannel check; otherwise the email-first form flashes briefly.
  if (!facts.browserUserChecked) {
    return 'wait-browser-user';
  }
  if (facts.isUnsupportedContext) {
    return 'unsupported-context';
  }
  // If we just came from another Mozilla accounts page with a prefill email in location state,
  // ignore suggested email. Prefill email is used for clicks on "Use different account" or "Change email".
  // After signing out of the current device the success banner is the point
  // of this page, so a remaining stored account must not be auto-submitted.
  if (
    !facts.suggestedEmail ||
    facts.prefillEmail ||
    facts.deleteSyncDataSuccess ||
    !facts.canAutoSubmit
  ) {
    return 'show-form';
  }
  // A merge warning may show on email-first for newer Fx versions that support
  // "can link account" by UID, so wait until the support is known.
  if (
    facts.isSyncOrFirefoxNonSync &&
    facts.supportsCanLinkAccountUid === undefined
  ) {
    return 'wait-fxa-status';
  }
  return 'auto-submit';
}
