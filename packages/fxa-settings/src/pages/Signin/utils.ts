/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { NavigateFunction } from 'react-router';
import VerificationMethods from '../../constants/verification-methods';
import VerificationReasons from '../../constants/verification-reasons';
import { NavigationOptions, SigninLocationState } from './interfaces';
import type { PairGleanReason } from '../../lib/glean/pair-reasons';
import type {
  PasswordCreationReason,
  SetPasswordLocationState,
} from '../PostVerify/SetPassword/interfaces';
import { AuthUiError, AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import {
  isOAuthIntegration,
  isOAuthNativeIntegration,
  useAuthClient,
  isOAuthWebIntegration,
} from '../../models';
import { FtlMsgResolver } from 'fxa-react/lib/utils';
import { useNavigateWithQuery } from '../../lib/hooks';
import { hardNavigate } from 'fxa-react/lib/utils';
import { currentAccount, discardSessionToken } from '../../lib/cache';
import firefox from '../../lib/channels/firefox';
import { AuthError, OAuthError } from '../../lib/oauth';
import { integrationNeedsPermissions } from '../../lib/oauth/permissions';
import GleanMetrics from '../../lib/glean';
import { OAuthData } from '../../lib/oauth/hooks';
import AuthenticationMethods from '../../constants/authentication-methods';
import {
  getPromoOverrides,
  routeSignin,
  shouldResendVerifyCode,
  SigninDecision,
  SigninFacts,
  toSigninFacts,
} from './routeSignin';

interface NavigationTarget {
  to: string;
  locationState?: SigninLocationState;
  shouldHardNavigate?: boolean;
  oauthData?: OAuthData;
  error?: undefined;
  replace?: boolean;
}
interface NavigationTargetError {
  to?: undefined;
  locationState?: undefined;
  shouldHardNavigate?: undefined;
  oauthData?: undefined;
  error: AuthError;
}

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

export const cachedSignIn = async (
  sessionToken: string,
  authClient: ReturnType<typeof useAuthClient>
) => {
  try {
    // retrieves the account's authentication methods only
    // authenticatorAssuranceLevel reflects account AAL
    // and does not reflect the token's AAL (==> not useful here)
    const { authenticationMethods } =
      await authClient.accountProfile(sessionToken);

    // A session token has every profile scope, so the server always sends it.
    const totpIsActive = authenticationMethods!.includes(
      AuthenticationMethods.OTP
    );

    // after accountProfile data is retrieved we must check verified status
    const { details } = await authClient.sessionStatus(sessionToken);
    const sessionVerified = !!details?.sessionVerified;
    const emailVerified = !!details?.accountEmailVerified;

    let verificationMethod;
    let verificationReason;

    if (!emailVerified) {
      verificationReason = VerificationReasons.SIGN_UP;
      verificationMethod = VerificationMethods.EMAIL_OTP;
      // We should send the code prior to nav. That couples with an actual navigation action, where it belongs.
      // !isOauthPromptNone && (await session.sendVerificationCode());
    } else if (!sessionVerified) {
      // we are inferring verification method and verification reason here
      // ideally we would check the server directly to allow for more verification reasons
      verificationReason = VerificationReasons.SIGN_IN;
      if (totpIsActive) {
        verificationMethod = VerificationMethods.TOTP_2FA;
      } else {
        // Note when using this method, the expectation is that we will send the user
        // a verification code, if and only if the navigation handler directs them to
        // a verification code page. There are some RPs that require email_otp verification,
        // so for these RPs, we can just pass the user straight through.
        verificationMethod = VerificationMethods.EMAIL_OTP;
      }
    }

    const storedLocalAccount = currentAccount();

    return {
      data: {
        verificationMethod,
        verificationReason,
        // Because the cached signin was a success, we know 'uid' exists
        uid: storedLocalAccount!.uid,
        sessionVerified,
        emailVerified,
        // Return TOTP status for components that need it
        totpIsActive,
      },
    };
  } catch (error) {
    // If 'invalid token' is received from profile server, it means
    // the session token has expired
    const { errno } = error as AuthUiError;
    if (errno === AuthUiErrors.INVALID_TOKEN.errno) {
      discardSessionToken();
      return { error: AuthUiErrors.SESSION_EXPIRED };
    }
    return { error };
  }
};

// utils.test.ts imports it from here.
export { shouldShowPasswordlessSyncSetup } from './routeSignin';

// In Backbone and React, 'confirm_signup_code' and 'signin_token_code' send key
// and token data up to Sync with fxa_login and then the CAD/pair page (currently
// Backbone) completes the signin with fxa_status.
//
// In Backbone happy path signin (session is verified after signin) as well as
// Backbone 'signin_totp_code' and `signin_unblock`, we send key/token data up on
// the CAD/pair page itself with an fxa_status message. We don't want to do this with
// React signin until CAD/pair is converted to React because we'd need to pass this
// data back to Backbone. This means temporarily we need to send the sync data up
// _before_ we hard navigate to CAD/pair in these flows.
export async function handleNavigation(navigationOptions: NavigationOptions) {
  const facts = toSigninFacts(navigationOptions);
  // A copy keeps the caller's object as it was; the legacy helpers read the overrides.
  const options = { ...navigationOptions, ...getPromoOverrides(facts) };
  return executeSigninDecision(options, facts, routeSignin(facts));
}

// Effect order: fxaLogin, finishOAuthFlowHandler (with its Glean error),
// sessionResendVerifyCode, fxaOAuthLogin, then navigation.
async function executeSigninDecision(
  options: NavigationOptions,
  facts: SigninFacts,
  decision: SigninDecision
): Promise<{ error?: AuthError }> {
  const { navigate } = options;
  if (decision.sendFxaLogin) {
    sendFxaLogin(options);
  }

  switch (decision.kind) {
    case 'error':
      return { error: new OAuthError(decision.error) };

    case 'navigate': {
      const { nav } = decision;
      if (decision.resendVerifyCode) {
        await options.authClient.sessionResendVerifyCode(
          options.signinData.sessionToken
        );
      }
      if (nav.ignoresPerformNavigation || facts.performNavigation) {
        // routeSignin produces only 'none' and 'signin' until stages N and O move there.
        if (nav.state === 'none') {
          navigate(nav.to);
        } else {
          performNavigation({
            navigate,
            to: nav.to,
            locationState: createSigninLocationState(options),
            shouldHardNavigate: nav.hard,
            replace: nav.replace,
          });
        }
      }
      return { error: undefined };
    }

    case 'oauth-resolve': {
      const oauthTarget = await getOAuthNavigationTarget(options);
      if (oauthTarget.error) {
        return { error: oauthTarget.error };
      }
      if (shouldResendVerifyCode(facts, oauthTarget.to)) {
        await options.authClient.sessionResendVerifyCode(
          options.signinData.sessionToken
        );
      }
      if (oauthTarget.to) {
        performNavigation({ navigate, ...oauthTarget, replace: true });
      }
      return { error: undefined };
    }

    case 'legacy':
      return navigateVerifiedLegacy(options);
  }
}

async function navigateVerifiedLegacy(
  navigationOptions: NavigationOptions
): Promise<{ error?: AuthError }> {
  const { navigate, integration } = navigationOptions;

  if (!isOAuthIntegration(integration)) {
    if (navigationOptions.performNavigation !== false) {
      const { to, locationState, shouldHardNavigate } =
        await getNonOAuthNavigationTarget(navigationOptions);
      performNavigation({
        navigate,
        to,
        locationState,
        shouldHardNavigate,
        replace: navigationOptions.origin === 'post-verify-set-password',
      });
    }
    return { error: undefined };
  }

  // Note that OAuth redirect can only be obtained when the session is verified,
  // otherwise oauth/authorization endpoint throws an "unconfirmed session" error.
  // The only exception is the unverified-passthrough decision in routeSignin.
  const { to, locationState, oauthData, shouldHardNavigate, error } =
    await getOAuthNavigationTarget(navigationOptions);

  if (error) {
    return { error };
  }
  if (
    isOAuthNativeIntegration(integration) &&
    navigationOptions.handleFxaOAuthLogin === true &&
    oauthData
  ) {
    // If this is a Sync (with password) sign-in, the scoped keys will be bundled
    // with the 'code'.
    // If this is a third party auth sign-in prior to setting a password,
    // the oauthLogin will be deferred until after the password is set.
    firefox.fxaOAuthLogin({
      action: 'signin',
      code: oauthData.code,
      redirect: oauthData.redirect,
      state: oauthData.state,
      scope: oauthData.scope,
      services: integration.getWebChannelServices(),
    });
  }
  if (navigationOptions.performNavigation !== false) {
    if (to === '/post_verify/service_welcome') {
      navigate(to, { state: { origin: 'signin' }, replace: true });
    } else {
      performNavigation({
        navigate,
        to,
        locationState,
        shouldHardNavigate,
        replace: true,
      });
    }
  }
  return { error: undefined };
}

const createSigninLocationState = (
  navigationOptions: NavigationOptions
): SigninLocationState => {
  const {
    email,
    signinData: {
      uid,
      sessionToken,
      emailVerified,
      sessionVerified,
      verificationMethod,
      verificationReason,
    },
    showInlineRecoveryKeySetup,
    isSignInWithThirdPartyAuth,
    isPasswordlessOtpSignin,
    isPasskeySession,
    origin,
  } = navigationOptions;
  return {
    email,
    uid,
    sessionToken,
    emailVerified,
    sessionVerified,
    verificationMethod,
    verificationReason,
    showInlineRecoveryKeySetup,
    isSignInWithThirdPartyAuth,
    isPasswordlessOtpSignin,
    isPasskeySession,
    origin,
  };
};

function sendFxaLogin(navigationOptions: NavigationOptions) {
  const isOAuth = isOAuthIntegration(navigationOptions.integration);
  const isFullyVerified =
    navigationOptions.signinData.emailVerified &&
    navigationOptions.signinData.sessionVerified;

  firefox.fxaLogin({
    email: navigationOptions.email,
    sessionToken: navigationOptions.signinData.sessionToken,
    uid: navigationOptions.signinData.uid,
    verified: isFullyVerified,
    // Do not send these values if OAuth. Mobile doesn't care about this message, and
    // sending these values can cause intermittent sync disconnect issues in oauth desktop.
    ...(!isOAuth && {
      // keyFetchToken and unwrapBKey should always exist if Sync integration
      keyFetchToken: navigationOptions.signinData.keyFetchToken,
      unwrapBKey: navigationOptions.unwrapBKey,
    }),
    services: navigationOptions.integration.getWebChannelServices(
      navigationOptions.syncEngines
    ),
  });
}

function performNavigation({
  navigate,
  to,
  shouldHardNavigate = false,
  locationState,
  replace = false,
}: Pick<
  NavigationTarget,
  'to' | 'locationState' | 'shouldHardNavigate' | 'replace'
> & { navigate: NavigateFunction }) {
  if (shouldHardNavigate) {
    // Hard navigate to RP, or (temp until CAD/pair is Reactified)
    hardNavigate(to, undefined, undefined, replace);
  } else if (locationState) {
    navigate(to, { state: locationState, replace });
  } else {
    navigate(to, { replace });
  }
}

const getNonOAuthNavigationTarget = async (
  navigationOptions: NavigationOptions
): Promise<NavigationTarget> => {
  const {
    integration,
    queryParams,
    showInlineRecoveryKeySetup,
    redirectTo,
    isSignInWithThirdPartyAuth,
    showSignupConfirmedSync,
    origin,
    isPasswordlessOtpSignin,
    isPasskeySession,
    passwordCreationReason,
  } = navigationOptions;
  if (integration.isSync()) {
    const syncNav = getSyncNavigate(queryParams, {
      showInlineRecoveryKeySetup,
      isSignInWithThirdPartyAuth,
      showSignupConfirmedSync,
      origin,
      isPasswordlessOtpSignin,
      isPasskeySession,
      passwordCreationReason,
    });
    const locationState = createSigninLocationState(navigationOptions);
    return {
      ...syncNav,
      locationState: { ...locationState, ...(syncNav.locationState ?? {}) },
    };
  }
  // We don't want a hard navigate to `/settings` as it
  // clears out the initially created integration.
  if (redirectTo && redirectTo !== '/settings') {
    return { to: redirectTo, shouldHardNavigate: true };
  }
  return { to: '/settings' };
};

const getOAuthNavigationTarget = async (
  navigationOptions: NavigationOptions
): Promise<NavigationTarget | NavigationTargetError> => {
  const locationState = createSigninLocationState(navigationOptions);

  // Passwordless (third-party-auth) sign-ins that need keys must set a password
  // first. For Sync this is always the case; for non-Sync Firefox clients that
  // want keys it only applies when the browser hasn't decoupled Sync.
  // Returning here, before `finishOAuthFlowHandler` runs, ensures no keyless
  // `oauthData` is produced and no premature fxaOAuthLogin fires.
  if (
    navigationOptions.isSignInWithThirdPartyAuth &&
    navigationOptions.integration.requiresPasswordForLogin(
      navigationOptions.supportsKeysOptionalLogin
    )
  ) {
    const syncNav = getSyncNavigate(navigationOptions.queryParams, {
      showInlineRecoveryKeySetup: locationState.showInlineRecoveryKeySetup,
      isSignInWithThirdPartyAuth: navigationOptions.isSignInWithThirdPartyAuth,
      showSignupConfirmedSync: navigationOptions.showSignupConfirmedSync,
      syncHidePromoAfterLogin: navigationOptions.syncHidePromoAfterLogin,
      origin: navigationOptions.origin,
    });
    return {
      ...syncNav,
      locationState: { ...locationState, ...(syncNav.locationState ?? {}) },
    };
  }

  // A passkey/passwordless session is session-AAL2 but has no account 2FA, so
  // an AAL2 RP (AMO) loops unless we force TOTP enrollment when none is set.
  if (
    isOAuthWebIntegration(navigationOptions.integration) &&
    navigationOptions.integration.wantsTwoStepAuthentication() &&
    navigationOptions.accountHasTotp === false
  ) {
    return {
      to: `/inline_totp_setup${navigationOptions.queryParams || ''}`,
      locationState,
    };
  }

  // The permissions screen is interactive, which prompt=none forbids. The RP
  // gets an error redirect instead, so a silent flow fails rather than hangs.
  if (
    navigationOptions.canRelayPromptNoneError &&
    integrationNeedsPermissions(
      navigationOptions.integration,
      navigationOptions.signinData.uid
    )
  ) {
    return { error: new OAuthError('PROMPT_NONE_CONSENT_REQUIRED') };
  }

  // `scope` is the server-resolved scope per ADR 0049, only forwarded
  // to Firefox via fxaOAuthLogin; ignored otherwise.
  const { error, redirect, code, state, scope } =
    await navigationOptions.finishOAuthFlowHandler(
      navigationOptions.signinData.uid,
      navigationOptions.signinData.sessionToken,
      navigationOptions.signinData.keyFetchToken,
      navigationOptions.unwrapBKey,
      navigationOptions.kB
    );
  if (error) {
    if (
      error.errno === AuthUiErrors.UNVERIFIED_SESSION.errno ||
      error.errno === AuthUiErrors.TOTP_REQUIRED.errno ||
      error.errno === AuthUiErrors.INSUFFICIENT_ACR_VALUES.errno
    ) {
      GleanMetrics.login.error({ event: { reason: error.message } });

      // Every destination below is interactive, which prompt=none forbids. On
      // the caller's flags, not the integration: prompt=none can outlive the
      // authorization route in the query string. The unmet level is errno 170
      // only, and only when the RP takes error redirects; TOTP_REQUIRED still
      // routes to a challenge, because the server would grant once it is
      // answered.
      if (
        navigationOptions.canRelayPromptNoneError &&
        error.errno === AuthUiErrors.INSUFFICIENT_ACR_VALUES.errno
      ) {
        return { error: new OAuthError('UNMET_AUTHENTICATION_REQUIREMENTS') };
      }
      if (
        navigationOptions.isPromptNoneRequest &&
        error.errno === AuthUiErrors.UNVERIFIED_SESSION.errno
      ) {
        return { error: new OAuthError('PROMPT_NONE_UNVERIFIED') };
      }

      const to = (() => {
        // If the user doesn't have totp, and encountered an unverified_session error, send them
        // to signin_token_code, this is a 'mustVerify' case
        if (
          locationState.verificationMethod !== VerificationMethods.TOTP_2FA &&
          error.errno === AuthUiErrors.UNVERIFIED_SESSION.errno
        ) {
          return `/signin_token_code${navigationOptions.queryParams || ''}`;
        }

        // If user already has TOTP enabled, send them to enter their code instead of setup
        if (locationState.verificationMethod === VerificationMethods.TOTP_2FA) {
          return `/signin_totp_code${navigationOptions.queryParams || ''}`;
        }

        // Otherwise, we are dealing with an RP that requires totp setup. Send them there.
        return `/inline_totp_setup${navigationOptions.queryParams || ''}`;
      })();

      return {
        to,
        locationState,
      };
    }
    return { error };
  }

  const oauthData = { code, redirect, state, scope };

  if (navigationOptions.showInlinePasswordlessSyncSetup) {
    return {
      to: `/inline_passwordless_sync_setup${navigationOptions.queryParams || ''}`,
      oauthData,
    };
  }

  if (navigationOptions.integration.isSync()) {
    const syncNav = getSyncNavigate(navigationOptions.queryParams, {
      showInlineRecoveryKeySetup: locationState.showInlineRecoveryKeySetup,
      isSignInWithThirdPartyAuth: navigationOptions.isSignInWithThirdPartyAuth,
      showSignupConfirmedSync: navigationOptions.showSignupConfirmedSync,
      syncHidePromoAfterLogin: navigationOptions.syncHidePromoAfterLogin,
      origin: navigationOptions.origin,
      isPasswordlessOtpSignin: navigationOptions.isPasswordlessOtpSignin,
      isPasskeySession: navigationOptions.isPasskeySession,
      passwordCreationReason: navigationOptions.passwordCreationReason,
    });
    return {
      ...syncNav,
      oauthData,
      locationState: { ...locationState, ...(syncNav.locationState ?? {}) },
    };
  } else if (navigationOptions.integration.isFirefoxNonSync()) {
    return {
      to: navigationOptions.integration.isFirefoxClientServiceVpn()
        ? '/post_verify/service_welcome'
        : '/settings',
      oauthData,
    };
  }
  return { to: redirect, shouldHardNavigate: true };
};

export function getSigninState(
  locationState?: SigninLocationState
): SigninLocationState | null {
  // When location state isn't passed, reach-router still gives us an object
  // that contains a 'key', e.g. { key: 123456 }
  // So check for a required key in signin state and if it exists then use it.
  // Otherwise, pull from local storage.
  return locationState && locationState.sessionToken
    ? locationState
    : getStoredAccountInfo();
}

// When SigninLocationState is not available from the router state,
// this method can be used to check local storage
function getStoredAccountInfo(): SigninLocationState | null {
  const { email, sessionToken, uid, verified } = currentAccount() || {};
  if (email && sessionToken && uid && verified !== undefined) {
    // Storage, and Sync web channel messages, have a combined 'verified' field, which
    // we've left combined for now, for backwards compatibility.
    return {
      email,
      sessionToken,
      uid,
      emailVerified: verified,
      sessionVerified: verified,
    };
  }
  return null;
}

/**
 * Sends `can_link_account` with email and UID and handles navigation if cancelled.
 */
export async function ensureCanLinkAcountOrRedirect({
  email,
  uid,
  ftlMsgResolver,
  navigateWithQuery,
}: {
  email: string;
  uid?: hexstring;
  ftlMsgResolver: FtlMsgResolver;
  navigateWithQuery: ReturnType<typeof useNavigateWithQuery>;
}): Promise<boolean> {
  const { ok } = await firefox.fxaCanLinkAccount({
    email,
    uid,
  });
  if (!ok) {
    // User cancelled the login, redirect back to Index with error banner.
    // Prefill the email with this account to prevent a redirect to '/signin'
    // so they can see the error and decide what to do.
    navigateWithQuery('/', {
      replace: true,
      state: {
        localizedErrorFromLocationState: ftlMsgResolver.getMsg(
          'auth-error-1001',
          'Login attempt cancelled'
        ),
        prefillEmail: email,
      },
    });
  }
  return ok;
}
