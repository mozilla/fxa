/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { NavigateFunction } from 'react-router';
import VerificationMethods from '../../constants/verification-methods';
import VerificationReasons from '../../constants/verification-reasons';
import { NavigationOptions, SigninLocationState } from './interfaces';
import { AuthUiError, AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import { isOAuthIntegration, useAuthClient } from '../../models';
import { FtlMsgResolver } from 'fxa-react/lib/utils';
import { useNavigateWithQuery } from '../../lib/hooks';
import { hardNavigate } from 'fxa-react/lib/utils';
import {
  currentAccount,
  discardSessionToken,
  findAccountBySessionToken,
} from '../../lib/cache';
import firefox from '../../lib/channels/firefox';
import { AuthError, OAuthError } from '../../lib/oauth';
import GleanMetrics from '../../lib/glean';
import AuthenticationMethods from '../../constants/authentication-methods';
import {
  getPromoOverrides,
  NavPlan,
  routeOAuthResult,
  routeSignin,
  SigninDecision,
  SigninFacts,
  toSigninFacts,
} from './routeSignin';

interface NavigationTarget {
  to: string;
  locationState?: SigninLocationState;
  shouldHardNavigate?: boolean;
  replace?: boolean;
}

export const cachedSignIn = async (
  sessionToken: string,
  authClient: ReturnType<typeof useAuthClient>
) => {
  // Another tab can remove the stored token while the page is open.
  if (!sessionToken) {
    return { error: AuthUiErrors.SESSION_EXPIRED };
  }
  try {
    // retrieves the account's authentication methods only
    // authenticatorAssuranceLevel reflects account AAL
    // and does not reflect the token's AAL (==> not useful here)
    const { authenticationMethods, metricsEnabled } =
      await authClient.accountProfile(sessionToken);

    // A session token has every profile scope, so the server always sends it.
    const totpIsActive = authenticationMethods!.includes(
      AuthenticationMethods.OTP
    );

    // after accountProfile data is retrieved we must check verified status
    const { uid, details } = await authClient.sessionStatus(sessionToken);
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

    return {
      data: {
        verificationMethod,
        verificationReason,
        // From the server, because another tab can change the current account.
        uid,
        sessionVerified,
        emailVerified,
        // Return TOTP status for components that need it
        totpIsActive,
        ...(metricsEnabled !== undefined && { metricsEnabled }),
      },
    };
  } catch (error) {
    // If 'invalid token' is received from profile server, it means
    // the session token has expired
    const { errno } = error as AuthUiError;
    if (errno === AuthUiErrors.INVALID_TOKEN.errno) {
      const expiredAccount = findAccountBySessionToken(sessionToken);
      if (expiredAccount) {
        discardSessionToken(expiredAccount);
      }
      return { error: AuthUiErrors.SESSION_EXPIRED };
    }
    return { error };
  }
};

// Keeps the old import path for callers and tests.
export {
  getSyncNavigate,
  shouldShowPasswordlessSyncSetup,
} from './routeSignin';
export type { PairOrigin } from './routeSignin';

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
  // A copy keeps the caller's object as it was; the location state reads the overrides.
  const options = { ...navigationOptions, ...getPromoOverrides(facts) };
  return executeSigninDecision(options, facts, routeSignin(facts));
}

// Effect order: fxaLogin, finishOAuthFlowHandler (with its Glean error),
// sessionResendVerifyCode, fxaOAuthLogin, then navigation.
export async function executeSigninDecision(
  options: NavigationOptions,
  facts: SigninFacts,
  decision: SigninDecision
): Promise<{ error?: AuthError }> {
  if (decision.sendFxaLogin) {
    sendFxaLogin(options);
  }

  switch (decision.kind) {
    case 'error':
      return { error: new OAuthError(decision.error) };

    case 'navigate':
      if (decision.resendVerifyCode) {
        await options.authClient.sessionResendVerifyCode(
          options.signinData.sessionToken
        );
      }
      runNavPlan(options, facts, decision.nav);
      return { error: undefined };

    case 'oauth-resolve': {
      // The grant needs a verified session; the passthrough mode lets the
      // server refuse it and routes to the code page instead.
      const { integration, signinData } = options;
      const finish = await options.finishOAuthFlowHandler(
        signinData.uid,
        signinData.sessionToken,
        signinData.keyFetchToken,
        options.unwrapBKey,
        options.kB
      );
      const oauth = routeOAuthResult(
        facts,
        decision.mode,
        finish.error
          ? { ok: false, errno: finish.error.errno }
          : { ok: true, redirect: finish.redirect }
      );
      const { error } = finish;
      if (error && oauth.logLoginError) {
        GleanMetrics.login.error({ event: { reason: error.message } });
      }
      if (oauth.kind === 'error') {
        return {
          error:
            oauth.error === 'passthrough' ? error : new OAuthError(oauth.error),
        };
      }
      if (oauth.resendVerifyCode) {
        await options.authClient.sessionResendVerifyCode(
          signinData.sessionToken
        );
      }
      if (oauth.sendFxaOAuthLogin && !finish.error) {
        // Sync scoped keys come bundled with the code. `scope` is the
        // server-resolved scope (ADR 0049).
        firefox.fxaOAuthLogin({
          action: 'signin',
          code: finish.code,
          redirect: finish.redirect,
          state: finish.state,
          scope: finish.scope,
          services: integration.getWebChannelServices(),
        });
      }
      runNavPlan(options, facts, oauth.nav);
      return { error: undefined };
    }
  }
}

function runNavPlan(
  options: NavigationOptions,
  facts: SigninFacts,
  nav: NavPlan
) {
  const { navigate } = options;
  if (!nav.ignoresPerformNavigation && !facts.performNavigation) {
    return;
  }
  if (nav.state === 'none') {
    navigate(nav.to);
  } else if (nav.state === 'service-welcome') {
    navigate(nav.to, { state: { origin: 'signin' }, replace: nav.replace });
  } else {
    performNavigation({
      navigate,
      to: nav.to,
      locationState:
        nav.state === 'no-state'
          ? undefined
          : { ...createSigninLocationState(options), ...nav.syncState },
      shouldHardNavigate: nav.hard,
      replace: nav.replace,
    });
  }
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
