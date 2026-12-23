/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import Signin from '../..';
import SigninCached from '../SigninCached';
import SigninAlternativeAuthOptions from '../SigninAlternativeAuthOptions';
import { isOAuthIntegration, isOAuthWebIntegration } from '../../../../models';
import {
  UseFxAStatusResult,
  useNavigateWithQuery,
} from '../../../../lib/hooks';
import { MozServices } from '../../../../lib/types';
import { useFinishOAuthFlowHandler } from '../../../../lib/oauth/hooks';
import type { QueryParams } from '../../../..';
import {
  AvatarResponse,
  BeginSigninHandler,
  CachedSigninHandler,
  SendUnblockEmailHandler,
  SigninIntegration,
} from '../../interfaces';
import { useAuthMachineFlow } from '../../../../lib/auth-machine/flag';
import { useAuthMachine } from '../../../../lib/auth-machine/useAuthMachine';
import { VIEW_STATES } from '../../../../lib/auth-machine/entry-slice';
import { isSigninAuthenticating } from '../../../../lib/auth-machine/signin-slice';
import { decideSigninView, passwordlessSigninPath, SigninView } from './decide';

const viewOfState = (name?: string) =>
  (Object.keys(VIEW_STATES) as (keyof typeof VIEW_STATES)[]).find(
    (view) => VIEW_STATES[view] === name
  );

export interface SigninDeciderProps {
  integration: SigninIntegration;
  serviceName: MozServices;
  email: string;
  beginSigninHandler: BeginSigninHandler;
  cachedSigninHandler: CachedSigninHandler;
  sendUnblockEmailHandler: SendUnblockEmailHandler;
  sessionToken?: hexstring;
  hasLinkedAccount: boolean;
  hasPassword: boolean;
  hasPasskey?: boolean;
  avatarData: AvatarResponse | undefined;
  avatarLoading: boolean;
  localizedErrorFromLocationState?: string;
  finishOAuthFlowHandler: ReturnType<
    typeof useFinishOAuthFlowHandler
  >['finishOAuthFlowHandler'];
  localizedSuccessBannerHeading?: string;
  localizedSuccessBannerDescription?: string;
  flowQueryParams?: QueryParams;
  useFxAStatusResult: UseFxAStatusResult;
  isSignedIntoFirefox?: boolean;
  hasBrowserAccount?: boolean;
  setCurrentSplitLayout?: (value: boolean) => void;
  /** Server-reported whether this account supports passwordless (OTP) signin.
   * Drives the redirect to `/signin_passwordless_code` for passwordless users
   * with no cached session. */
  passwordlessSupported?: boolean;
  /** Set in location state when redirecting away from the passwordless flow
   * (e.g. on TOTP_REQUIRED) to break the redirect loop back to passwordless. */
  skipPasswordlessRedirect?: boolean;
  /** True until the container has the account status it fetches. */
  accountStatusPending?: boolean;
}

/**
 * Decides which of the three signin views the user sees and
 * handles SESSION_EXPIRED by flipping to signin with password.
 */
export const SigninDecider = ({
  integration,
  serviceName,
  email,
  beginSigninHandler,
  cachedSigninHandler,
  sendUnblockEmailHandler,
  sessionToken,
  hasLinkedAccount,
  hasPassword,
  hasPasskey,
  avatarData,
  avatarLoading,
  localizedErrorFromLocationState,
  finishOAuthFlowHandler,
  localizedSuccessBannerHeading,
  localizedSuccessBannerDescription,
  flowQueryParams,
  useFxAStatusResult,
  isSignedIntoFirefox,
  hasBrowserAccount,
  setCurrentSplitLayout,
  passwordlessSupported,
  skipPasswordlessRedirect,
  accountStatusPending = false,
}: SigninDeciderProps) => {
  const location = useLocation();
  const navigateWithQuery = useNavigateWithQuery();

  // Tracks whether the cached session is still considered valid. Initialized
  // from `!!sessionToken`; flipped to false by SigninCached when it receives
  // a SESSION_EXPIRED error from the server.
  const [hasCachedSession, setHasCachedSession] =
    useState<boolean>(!!sessionToken);

  const sessionExpiredErrorRef = useRef<string | null>(null);

  const onSessionExpired = useCallback((localizedErrorMessage: string) => {
    sessionExpiredErrorRef.current = localizedErrorMessage;
    setHasCachedSession(false);
  }, []);

  const viewFacts = {
    email,
    clientId: integration.getClientId(),
    hasPasskey,
    hasCachedSession,
    hasPassword,
    hasLinkedAccount,
    passwordlessSupported: !!passwordlessSupported,
    skipPasswordlessRedirect: !!skipPasswordlessRedirect,
    supportsKeysOptionalLogin: useFxAStatusResult.supportsKeysOptionalLogin,
    isSignedIntoFirefox: !!isSignedIntoFirefox,
    isFirefoxMobileClient: integration.isFirefoxMobileClient(),
    wantsKeysIfPasswordEntered: integration.wantsKeysIfPasswordEntered(),
    requiresKeys: integration.requiresKeys(),
    redirectRpRequiresKeys:
      isOAuthWebIntegration(integration) && integration.wantsKeys(),
    oauthWantsLogin:
      isOAuthIntegration(integration) && integration.wantsLogin(),
  };
  const decidedView = decideSigninView(viewFacts);

  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('entry');
  const machineState = machineOn ? machine?.state : null;
  const machineView = viewOfState(machineState?.name);
  // Before the account status and after the sign-in, the machine names no view.
  const view: SigninView = machineView ?? decidedView;

  let machineEvent: string | undefined;
  if (machineView) {
    if (machineView !== decidedView) machineEvent = 'FXA_STATUS_CHANGED';
  } else if (isSigninAuthenticating(machineState) && !accountStatusPending) {
    machineEvent = 'ACCOUNT_STATUS';
  }
  // No layout effect: the provider sets the new location in its own, which runs later.
  useEffect(() => {
    if (!machineEvent) return;
    machine!.send({
      type: machineEvent,
      facts: { ...viewFacts, status: { exists: true } },
    });
  });

  const shouldRedirectToPasswordless = view === 'redirect-passwordless';
  // The executor does this redirect, except after a sign-in that left the entry states.
  const machineRedirects =
    isSigninAuthenticating(machineState) ||
    machineState?.name === 'authenticating.passwordlessCode';

  useEffect(() => {
    if (!shouldRedirectToPasswordless || machineRedirects) return;
    navigateWithQuery(passwordlessSigninPath(location.pathname), {
      state: { email, clientId: integration.getClientId(), hasPasskey },
    });
  }, [
    shouldRedirectToPasswordless,
    machineRedirects,
    navigateWithQuery,
    location.pathname,
    email,
    integration,
    hasPasskey,
  ]);

  if (shouldRedirectToPasswordless) {
    return null;
  }

  if (view === 'cached') {
    return (
      <SigninCached
        {...{
          integration,
          serviceName,
          email,
          sessionToken: sessionToken!,
          cachedSigninHandler,
          hasLinkedAccount,
          hasPassword,
          avatarData,
          avatarLoading,
          localizedErrorFromLocationState,
          finishOAuthFlowHandler,
          localizedSuccessBannerHeading,
          localizedSuccessBannerDescription,
          flowQueryParams,
          hasBrowserAccount,
          setCurrentSplitLayout,
          onSessionExpired,
          signinViewFacts: viewFacts,
          supportsKeysOptionalLogin:
            useFxAStatusResult.supportsKeysOptionalLogin,
        }}
      />
    );
  }

  // When falling through from cached → another view (SESSION_EXPIRED), surface
  // the carried-over error message as the initial banner. The ref is read
  // once on the child's mount; subsequent re-renders don't reset the child's
  // banner state because each child owns its own useState.
  const initialBannerError =
    sessionExpiredErrorRef.current ?? localizedErrorFromLocationState;

  if (view === 'alternative-auth') {
    return (
      <SigninAlternativeAuthOptions
        {...{
          integration,
          serviceName,
          email,
          hasLinkedAccount,
          hasPassword,
          hasPasskey,
          avatarData,
          avatarLoading,
          localizedErrorFromLocationState: initialBannerError,
          finishOAuthFlowHandler,
          localizedSuccessBannerHeading,
          localizedSuccessBannerDescription,
          flowQueryParams,
          hasBrowserAccount,
          setCurrentSplitLayout,
          supportsKeysOptionalLogin:
            useFxAStatusResult.supportsKeysOptionalLogin,
        }}
      />
    );
  }

  return (
    <Signin
      {...{
        integration,
        serviceName,
        email,
        beginSigninHandler,
        sendUnblockEmailHandler,
        hasLinkedAccount,
        hasPassword,
        hasPasskey,
        avatarData,
        avatarLoading,
        localizedErrorFromLocationState: initialBannerError,
        finishOAuthFlowHandler,
        localizedSuccessBannerHeading,
        localizedSuccessBannerDescription,
        flowQueryParams,
        useFxAStatusResult,
        hasBrowserAccount,
        setCurrentSplitLayout,
      }}
    />
  );
};

export default SigninDecider;
