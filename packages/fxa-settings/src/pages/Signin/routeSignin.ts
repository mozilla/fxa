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
import type {
  PasswordCreationReason,
  SetPasswordLocationState,
} from '../PostVerify/SetPassword/interfaces';
import type { NavigationOptions, SigninLocationState } from './interfaces';

export type PairOrigin = NonNullable<SigninLocationState['origin']>;

interface SyncNavigateOptions {
  showInlineRecoveryKeySetup?: boolean;
  isSignInWithThirdPartyAuth?: boolean;
  showSignupConfirmedSync?: boolean;
  syncHidePromoAfterLogin?: boolean;
  signupSuccess?: boolean;
  origin?: PairOrigin;
  isPasswordlessOtpSignin?: boolean;
  isPasskeySession?: boolean;
  passwordCreationReason?: PasswordCreationReason;
}

/**
 * Resolves the flow that landed the user on the /pair choice screen so
 * `cad_firefox.choice_view` can be split by originating flow.
 *
 * `passwordCreationReason` is the authoritative signal for anything arriving
 * via /post_verify/set_password. Sync always requires encryption keys, so a
 * passwordless OTP or passkey sign-in is routed through that page to create a
 * password before it can ever reach /pair — meaning the raw session flags below
 * are only observable on the flows that skip it.
 *
 * Registration wins over the method flags: a Sync sign-up always ends with a
 * password, and there the method flags describe a step *inside* registration.
 *
 * Returns undefined for flows with no sanctioned bucket (third-party auth), so
 * they record an empty reason rather than inflating `password_login`.
 */
function getPairGleanReason({
  signupSuccess,
  origin,
  isPasskeySession,
  isPasswordlessOtpSignin,
  isSignInWithThirdPartyAuth,
  passwordCreationReason,
}: Pick<
  SyncNavigateOptions,
  | 'signupSuccess'
  | 'origin'
  | 'isPasskeySession'
  | 'isPasswordlessOtpSignin'
  | 'isSignInWithThirdPartyAuth'
  | 'passwordCreationReason'
>): PairGleanReason | undefined {
  if (signupSuccess || origin === 'signup') {
    return 'password_reg';
  }
  if (passwordCreationReason === 'passkey' || isPasskeySession) {
    return 'passkey_login';
  }
  if (passwordCreationReason === 'otp' || isPasswordlessOtpSignin) {
    return 'otp_login';
  }
  if (
    passwordCreationReason === 'third_party_auth' ||
    isSignInWithThirdPartyAuth
  ) {
    return undefined;
  }
  return 'password_login';
}

export function getSyncNavigate(
  queryParams: string,
  {
    showInlineRecoveryKeySetup,
    isSignInWithThirdPartyAuth,
    showSignupConfirmedSync,
    syncHidePromoAfterLogin,
    signupSuccess,
    origin,
    isPasswordlessOtpSignin,
    isPasskeySession,
    passwordCreationReason,
  }: SyncNavigateOptions = {}
): {
  to: string;
  shouldHardNavigate: boolean;
  locationState?: Pick<SigninLocationState, 'origin' | 'pairReason'> &
    Pick<SetPasswordLocationState, 'passwordCreationReason'>;
} {
  const searchParams = new URLSearchParams(queryParams);

  // This is used for pages that reach /pair via `navigateWithQuery('/pair')`,
  // which forwards the current query string — without this the reason would be lost.
  const pairReason = getPairGleanReason({
    signupSuccess,
    origin,
    isPasskeySession,
    isPasswordlessOtpSignin,
    isSignInWithThirdPartyAuth,
    passwordCreationReason,
  });

  // Only applied to interstitials, which pass their query string to /pair but
  // not router state. The direct /pair soft-nav deliberately keeps the reason
  // out of the URL.
  const withPairReason = () => {
    if (!pairReason) {
      return searchParams;
    }
    const params = new URLSearchParams(searchParams);
    params.set('pairReason', pairReason);
    return params;
  };

  if (isSignInWithThirdPartyAuth) {
    return {
      to: `/post_verify/set_password?${searchParams}`,
      shouldHardNavigate: false,
      // Explicit so the destination page doesn't have to infer the flow from
      // a missing field. Mirrors the explicit reason set by the OTP and
      // passkey callers in SigninPasswordlessCode and signin-flow.
      locationState: { passwordCreationReason: 'third_party_auth' },
    };
  }

  if (showInlineRecoveryKeySetup) {
    return {
      to: `/inline_recovery_key_setup?${withPairReason()}`,
      shouldHardNavigate: false,
    };
  }

  if (showSignupConfirmedSync) {
    return {
      to: `/signup_confirmed_sync?${withPairReason()}`,
      shouldHardNavigate: false,
    };
  }

  if (syncHidePromoAfterLogin) {
    return {
      to: `/settings?${searchParams}`,
      shouldHardNavigate: false,
    };
  }

  // Backbone-era callers may pass `signupSuccess: true` instead of
  // `origin: 'signup'` — honor both. Otherwise fall back to 'signin'.
  const pairOrigin: PairOrigin = signupSuccess
    ? 'signup'
    : (origin ?? 'signin');

  const to = searchParams.toString() ? `/pair?${searchParams}` : '/pair';
  return {
    to,
    shouldHardNavigate: false,
    locationState: { origin: pairOrigin, pairReason },
  };
}

// Holds what stages P, U, V and N read.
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
  // The caller's values, before getPromoOverrides.
  showInlineRecoveryKeySetup: boolean;
  showSignupConfirmedSync: boolean;
  isSignInWithThirdPartyAuth: boolean;
  isPasswordlessOtpSignin: boolean;
  isPasskeySession: boolean;
  passwordCreationReason?: PasswordCreationReason;
  origin?: NavigationOptions['origin'];
  redirectTo?: string;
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
  // 'none' calls navigate(to) with no options; 'no-state' calls performNavigation with no state.
  state: 'none' | 'no-state' | 'signin' | 'signin+sync' | 'service-welcome';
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
    showInlineRecoveryKeySetup: !!options.showInlineRecoveryKeySetup,
    showSignupConfirmedSync: !!options.showSignupConfirmedSync,
    isSignInWithThirdPartyAuth: !!options.isSignInWithThirdPartyAuth,
    isPasswordlessOtpSignin: !!options.isPasswordlessOtpSignin,
    isPasskeySession: !!options.isPasskeySession,
    passwordCreationReason: options.passwordCreationReason,
    origin: options.origin,
    redirectTo: options.redirectTo,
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

const SYNC_CATEGORIES: Record<string, SigninCategory> = {
  '/post_verify/set_password': 'set-password',
  '/inline_recovery_key_setup': 'inline-recovery-key-setup',
  '/signup_confirmed_sync': 'signup-confirmed-sync',
  '/settings': 'settings',
  '/pair': 'pair',
};

// Rows N1-N3.
function getNonOAuthNav(facts: SigninFacts): NavPlan {
  const base = {
    replace: facts.origin === 'post-verify-set-password',
    ignoresPerformNavigation: false,
  };
  if (facts.isSync) {
    const promos = getPromoOverrides(facts);
    // Quirk: unlike OAuth Sync, this omits syncHidePromoAfterLogin.
    const syncNav = getSyncNavigate(facts.queryParams, {
      showInlineRecoveryKeySetup:
        promos.showInlineRecoveryKeySetup ?? facts.showInlineRecoveryKeySetup,
      isSignInWithThirdPartyAuth: facts.isSignInWithThirdPartyAuth,
      showSignupConfirmedSync:
        promos.showSignupConfirmedSync ?? facts.showSignupConfirmedSync,
      origin: facts.origin,
      isPasswordlessOtpSignin: facts.isPasswordlessOtpSignin,
      isPasskeySession: facts.isPasskeySession,
      passwordCreationReason: facts.passwordCreationReason,
    });
    return {
      ...base,
      category: SYNC_CATEGORIES[syncNav.to.split('?')[0]],
      to: syncNav.to,
      hard: syncNav.shouldHardNavigate,
      state: 'signin+sync',
      syncState: syncNav.locationState,
    };
  }
  // A hard navigate to /settings would clear the integration.
  if (facts.redirectTo && facts.redirectTo !== '/settings') {
    return {
      ...base,
      category: 'web-redirect',
      to: facts.redirectTo,
      hard: true,
      state: 'no-state',
    };
  }
  return {
    ...base,
    category: 'settings',
    to: '/settings',
    hard: false,
    state: 'no-state',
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
  const sendFxaLogin = isWebChannel && facts.handleFxaLogin;
  if (facts.integrationKind === 'web') {
    return {
      kind: 'navigate',
      sendFxaLogin,
      resendVerifyCode: false,
      nav: getNonOAuthNav(facts),
    };
  }
  return { kind: 'legacy', sendFxaLogin };
}
