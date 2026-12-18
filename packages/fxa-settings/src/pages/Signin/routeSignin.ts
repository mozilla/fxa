/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import VerificationMethods from '../../constants/verification-methods';
import VerificationReasons from '../../constants/verification-reasons';
import type { PairGleanReason } from '../../lib/glean/pair-reasons';
import { isSendTabEntrypoint } from '../../lib/utilities';
import {
  isOAuthIntegration,
  isOAuthNativeIntegration,
} from '../../models/integrations/oauth-native-integration';
import { isOAuthWebIntegration } from '../../models/integrations/oauth-web-integration';
import type { PasswordCreationReason } from '../PostVerify/SetPassword/interfaces';
import type { NavigationOptions, SigninLocationState } from './interfaces';

// Holds only what stages P, U and V1 read; stages N and O add their facts when they move here.
export interface SigninFacts {
  integrationKind: 'web' | 'oauthWeb' | 'oauthNative' | 'pairing';
  isSync: boolean;
  isFirefoxNonSync: boolean;
  wantsKeys: boolean;
  wantsTwoStepAuthentication: boolean;
  cmsHidePromoAfterLogin: boolean;
  isSendTabEntrypoint: boolean;
  offersPasswordlessSyncSetup: boolean;
  emailVerified: boolean;
  sessionVerified: boolean;
  verificationMethod?: VerificationMethods;
  verificationReason?: VerificationReasons;
  hasSessionToken: boolean;
  isSessionAALUpgrade: boolean;
  isServiceWithEmailVerification: boolean;
  queryParams: string;
  isPromptNoneRequest: boolean;
  handleFxaLogin: boolean;
  performNavigation: boolean;
}

export type SigninCategory =
  | 'settings-aal-return'
  | 'verify-totp'
  | 'verify-signup-code'
  | 'verify-token-code'
  | 'force-password-change'
  | 'set-password'
  | 'inline-totp-setup'
  | 'inline-passwordless-sync-setup'
  | 'inline-recovery-key-setup'
  | 'signup-confirmed-sync'
  | 'pair'
  | 'settings'
  | 'service-welcome'
  | 'web-redirect'
  | 'rp-redirect';

export interface NavPlan {
  category: SigninCategory;
  to: string;
  hard: boolean;
  replace: boolean;
  // The executor builds the state object, so tokens never enter the decision.
  state: 'none' | 'signin' | 'signin+sync' | 'service-welcome';
  syncState?: {
    origin?: NonNullable<SigninLocationState['origin']>;
    pairReason?: PairGleanReason;
    passwordCreationReason?: PasswordCreationReason;
  };
  ignoresPerformNavigation: boolean;
}

export type SigninErrorCode =
  | 'PROMPT_NONE_UNVERIFIED'
  | 'PROMPT_NONE_CONSENT_REQUIRED'
  | 'UNMET_AUTHENTICATION_REQUIREMENTS';

export type SigninDecision =
  | {
      kind: 'navigate';
      sendFxaLogin: boolean;
      resendVerifyCode: boolean;
      nav: NavPlan;
    }
  | { kind: 'error'; sendFxaLogin: boolean; error: SigninErrorCode }
  | {
      kind: 'oauth-resolve';
      sendFxaLogin: boolean;
      mode: 'verified' | 'unverified-passthrough';
    }
  // Verified rows that still run on the legacy helpers in utils.ts.
  | { kind: 'legacy'; sendFxaLogin: boolean };

export type OAuthFinishResult =
  | { ok: true; redirect: string }
  | { ok: false; errno?: number };

export type OAuthDecision =
  | {
      kind: 'navigate';
      resendVerifyCode: boolean;
      sendFxaOAuthLogin: boolean;
      logLoginError: boolean;
      nav: NavPlan;
    }
  | {
      kind: 'error';
      logLoginError: boolean;
      error: SigninErrorCode | 'passthrough';
    };

/**
 * Whether the password-free passkey opt-in may follow this sign-in: the wrap
 * material has to belong to the account that just signed in, and the offer only
 * makes sense on the OAuth Sync destination it enrols for.
 */
export function shouldShowPasswordlessSyncSetup(
  pendingWrap: { uid: hexstring } | undefined,
  signinData: Pick<
    NavigationOptions['signinData'],
    'uid' | 'emailVerified' | 'sessionVerified'
  >,
  integration: NavigationOptions['integration']
): boolean {
  return (
    pendingWrap?.uid === signinData.uid &&
    isOAuthIntegration(integration) &&
    integration.isSync() &&
    signinData.emailVerified &&
    signinData.sessionVerified
  );
}

function getIntegrationKind(
  integration: NavigationOptions['integration']
): SigninFacts['integrationKind'] {
  if (isOAuthWebIntegration(integration)) {
    return 'oauthWeb';
  }
  if (isOAuthNativeIntegration(integration)) {
    return 'oauthNative';
  }
  return isOAuthIntegration(integration) ? 'pairing' : 'web';
}

export function toSigninFacts(options: NavigationOptions): SigninFacts {
  const { integration, signinData } = options;
  return {
    integrationKind: getIntegrationKind(integration),
    isSync: integration.isSync(),
    isFirefoxNonSync: integration.isFirefoxNonSync(),
    wantsKeys: integration.wantsKeys(),
    wantsTwoStepAuthentication:
      isOAuthWebIntegration(integration) &&
      integration.wantsTwoStepAuthentication(),
    cmsHidePromoAfterLogin:
      !!integration?.getCmsInfo()?.shared.featureFlags?.syncHidePromoAfterLogin,
    isSendTabEntrypoint: isSendTabEntrypoint(integration.data?.entrypoint),
    offersPasswordlessSyncSetup: shouldShowPasswordlessSyncSetup(
      options.sensitiveDataClient?.PasskeyWrapData,
      signinData,
      integration
    ),
    emailVerified: signinData.emailVerified,
    sessionVerified: signinData.sessionVerified,
    verificationMethod: signinData.verificationMethod,
    verificationReason: signinData.verificationReason,
    hasSessionToken: !!signinData.sessionToken,
    isSessionAALUpgrade: !!options.isSessionAALUpgrade,
    isServiceWithEmailVerification: !!options.isServiceWithEmailVerification,
    queryParams: options.queryParams || '',
    isPromptNoneRequest: !!options.isPromptNoneRequest,
    handleFxaLogin: options.handleFxaLogin === true,
    performNavigation: options.performNavigation !== false,
  };
}

/**
 * Rows P2-P4: the promo flags the rest of the flow sees. Only the returned keys
 * change; the caller's own values stay for the others.
 */
export function getPromoOverrides(
  facts: SigninFacts
): Pick<
  NavigationOptions,
  | 'showInlinePasswordlessSyncSetup'
  | 'showInlineRecoveryKeySetup'
  | 'showSignupConfirmedSync'
  | 'syncHidePromoAfterLogin'
> {
  const cmsHidesPromos = facts.cmsHidePromoAfterLogin && facts.isSync;
  // Send Tab entrypoints skip the intermediate pages and go to /pair.
  const sendTabSkipsPromos = facts.isSendTabEntrypoint && facts.isSync;
  if (!cmsHidesPromos && !sendTabSkipsPromos) {
    return {
      showInlinePasswordlessSyncSetup: facts.offersPasswordlessSyncSetup,
    };
  }
  return {
    showInlinePasswordlessSyncSetup: false,
    showInlineRecoveryKeySetup: false,
    showSignupConfirmedSync: false,
    ...(cmsHidesPromos && { syncHidePromoAfterLogin: true }),
  };
}

/**
 * Row U5. The code page is the only send for /signin_token_code, so the email
 * goes with the navigation. prompt=none forbids mail as well as UI.
 */
export function shouldResendVerifyCode(
  facts: SigninFacts,
  destination: string | undefined
): boolean {
  return (
    !facts.isPromptNoneRequest &&
    (!!destination?.includes('signin_token_code') ||
      !!destination?.includes('confirm_signup_code')) &&
    facts.hasSessionToken &&
    facts.verificationMethod === VerificationMethods.EMAIL_OTP
  );
}

function getUnverifiedTarget(
  facts: SigninFacts
): Pick<NavPlan, 'category' | 'to'> {
  if (facts.verificationMethod === VerificationMethods.TOTP_2FA) {
    return {
      category: 'verify-totp',
      to: `/signin_totp_code${facts.queryParams}`,
    };
  }
  if (
    facts.verificationReason === VerificationReasons.SIGN_UP ||
    !facts.emailVerified
  ) {
    return {
      category: 'verify-signup-code',
      to: `/confirm_signup_code${facts.queryParams}`,
    };
  }
  return {
    category: 'verify-token-code',
    to: `/signin_token_code${facts.queryParams}`,
  };
}

function routeUnverified(
  facts: SigninFacts,
  isWebChannel: boolean
): SigninDecision {
  const target = getUnverifiedTarget(facts);
  // Before the TOTP page this would send fxaLogin twice, first with
  // verified: false, which breaks the Sync sign-in.
  const sendFxaLogin =
    isWebChannel &&
    facts.handleFxaLogin &&
    !target.to.includes('signin_totp_code');

  const requiresVerificationPage =
    facts.verificationReason === VerificationReasons.SIGN_UP ||
    facts.verificationMethod === VerificationMethods.TOTP_2FA ||
    facts.verificationReason === VerificationReasons.CHANGE_PASSWORD ||
    facts.isServiceWithEmailVerification ||
    facts.wantsTwoStepAuthentication ||
    facts.wantsKeys;

  // prompt=none forbids interaction, and every page behind this flag asks for a code.
  if (requiresVerificationPage && facts.isPromptNoneRequest) {
    return { kind: 'error', sendFxaLogin, error: 'PROMPT_NONE_UNVERIFIED' };
  }

  // An RP outside servicesWithEmailVerification goes straight to the grant.
  // The server refuses it for a mustVerify session (errno 138), and the
  // destination becomes the code page instead.
  if (!requiresVerificationPage && facts.integrationKind === 'oauthWeb') {
    return {
      kind: 'oauth-resolve',
      sendFxaLogin,
      mode: 'unverified-passthrough',
    };
  }

  return {
    kind: 'navigate',
    sendFxaLogin,
    resendVerifyCode: shouldResendVerifyCode(facts, target.to),
    nav: {
      ...target,
      hard: false,
      replace: false,
      state: 'signin',
      ignoresPerformNavigation: requiresVerificationPage,
    },
  };
}

export function routeSignin(facts: SigninFacts): SigninDecision {
  // Settings-originated AAL upgrades return to /settings with no web channel
  // message. RP step-ups (acr_values, max_age) are not flagged and complete
  // the OAuth flow instead.
  if (facts.isSessionAALUpgrade) {
    return {
      kind: 'navigate',
      sendFxaLogin: false,
      resendVerifyCode: false,
      nav: {
        category: 'settings-aal-return',
        to: '/settings',
        hard: false,
        replace: false,
        state: 'none',
        ignoresPerformNavigation: true,
      },
    };
  }

  const isWebChannel = facts.isSync || facts.isFirefoxNonSync;
  if (!facts.emailVerified || !facts.sessionVerified) {
    return routeUnverified(facts, isWebChannel);
  }

  if (facts.verificationReason === VerificationReasons.CHANGE_PASSWORD) {
    return {
      kind: 'navigate',
      sendFxaLogin: false,
      resendVerifyCode: false,
      nav: {
        category: 'force-password-change',
        to: `/post_verify/password/force_password_change${facts.queryParams}`,
        hard: false,
        replace: false,
        state: 'none',
        ignoresPerformNavigation: true,
      },
    };
  }

  // fxaLogin must go before fxaOAuthLogin for the Desktop OAuth flow.
  return { kind: 'legacy', sendFxaLogin: isWebChannel && facts.handleFxaLogin };
}
