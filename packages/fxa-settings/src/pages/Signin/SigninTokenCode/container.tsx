/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useLocation } from 'react-router';
import { useNavigateWithQuery, useOAuthFlowRecovery } from '../../../lib/hooks';
import SigninTokenCode from '.';
import AppLayout from '../../../components/AppLayout';
import {
  Integration,
  isOAuthNativeIntegration,
  useAuthClient,
  useConfig,
  useFtlMsgResolver,
  useSensitiveDataClient,
} from '../../../models';
import {
  useFinishOAuthFlowHandler,
  useOAuthKeysCheck,
} from '../../../lib/oauth/hooks';
import { SigninLocationState } from '../interfaces';
import { getSigninState } from '../utils';
import OAuthDataError from '../../../components/OAuthDataError';
import { useCallback, useEffect, useRef, useState } from 'react';
import { tryFinalizeUpgrade } from '../../../lib/auth-key-stretch-upgrade';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import type { AuthMachineContextValue } from '../../../lib/auth-machine/AuthMachineProvider';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { isSigninMachineEnabled } from '../../../lib/auth-machine/flag';
import type { FxAStatusState } from '../../../lib/hooks/useFxAStatus';

// The email with token code (verifyLoginCodeEmail) is sent on `/signin`
// submission if conditions are met.

const SigninTokenCodeContainer = ({
  integration,
  setCurrentSplitLayout,
  fxaStatusState,
}: {
  integration: Integration;
  setCurrentSplitLayout?: (value: boolean) => void;
  fxaStatusState?: FxAStatusState;
}) => {
  const navigateWithQuery = useNavigateWithQuery();
  const ftlMsgResolver = useFtlMsgResolver();
  const location = useLocation() as ReturnType<typeof useLocation> & {
    state?: SigninLocationState;
  };

  const signinState = getSigninState(location.state);
  const config = useConfig();
  const machine = useAuthMachine();
  // A ref, because a send changes the machine state and must not rerun the effects below.
  const machineSend = useRef(machine?.send);
  machineSend.current =
    isSigninMachineEnabled(integration, location.search, config) &&
    machine?.state?.name === 'verify.tokenCode'
      ? machine.send
      : undefined;
  const redirectSent = useRef(false);
  const totpRedirected = useRef(false);
  /** Sends at most one redirect. False means the machine cannot take it, so the caller navigates. */
  const sendRedirect = useCallback(
    (...args: Parameters<AuthMachineContextValue['send']>) => {
      if (machineSend.current && !redirectSent.current) {
        redirectSent.current = true;
        machineSend.current(...args);
      }
      return redirectSent.current;
    },
    []
  );
  const sensitiveDataClient = useSensitiveDataClient();
  const { keyFetchToken, unwrapBKey } = sensitiveDataClient.AuthData || {};

  const authClient = useAuthClient();
  const { finishOAuthFlowHandler, oAuthDataError } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );
  // A passwordless session has no keys yet; it sets a password after this page.
  const { oAuthKeysCheckError } = useOAuthKeysCheck(
    integration,
    keyFetchToken,
    unwrapBKey,
    signinState?.isSignInWithThirdPartyAuth
  );

  // Hook to recover OAuth flow after page refresh or browser crash
  const { isRecovering, recoveryFailed, attemptOAuthFlowRecovery } =
    useOAuthFlowRecovery(integration);

  const [totpVerified, setTotpVerified] = useState<boolean>(false);
  const [recoveryAttempted, setRecoveryAttempted] = useState<boolean>(false);
  const [sessionTokenInvalid, setSessionTokenInvalid] =
    useState<boolean>(false);

  // Attempt OAuth flow recovery for Sync when state is missing or keys are lost
  useEffect(() => {
    const shouldAttemptRecovery =
      !recoveryAttempted &&
      isOAuthNativeIntegration(integration) &&
      (!signinState ||
        !signinState.sessionToken ||
        // After a reload, wantsKeys() can change when the browser answers fxa_status.
        (oAuthKeysCheckError && fxaStatusState !== 'pending') ||
        sessionTokenInvalid);

    if (shouldAttemptRecovery) {
      setRecoveryAttempted(true);
      attemptOAuthFlowRecovery();
    }
  }, [
    recoveryAttempted,
    integration,
    signinState,
    oAuthKeysCheckError,
    fxaStatusState,
    sessionTokenInvalid,
    attemptOAuthFlowRecovery,
  ]);

  // Handle recovery failure - navigate to signin with error message
  useEffect(() => {
    if (recoveryFailed) {
      const localizedErrorMessage = ftlMsgResolver.getMsg(
        'signin-recovery-error',
        'Something went wrong. Please sign in again.'
      );
      const state = { localizedErrorMessage };
      if (!sendRedirect({ type: 'STATE_LOST', to: '/signin', state })) {
        navigateWithQuery('/signin', { state });
      }
    }
  }, [recoveryFailed, ftlMsgResolver, navigateWithQuery, sendRedirect]);

  useEffect(() => {
    if (!signinState || !signinState.sessionToken) {
      // case handled after the useEffect
      return;
    }
    const getTotpStatus = async () => {
      // We only care about "verified" here, not "exists"
      // because "exists" only tells us that totp setup was started.
      // Prior to using Redis during setup, tokens were directly stored in the database,
      // but may never be marked as enabled/verified if setup is aborted or unsuccessful.
      try {
        const { verified } = await authClient.checkTotpTokenExists(
          signinState.sessionToken
        );
        setTotpVerified(verified);
      } catch (err) {
        // An invalid token means the session is dead. The OAuth recovery
        // effect and the redirect-to-root effect act on this flag.
        if (err?.errno === AuthUiErrors.INVALID_TOKEN.errno) {
          setSessionTokenInvalid(true);
        }
      }
    };
    getTotpStatus();
  }, [authClient, signinState]);

  // For non-OAuth Native flows, redirect to root when state is missing or dead
  useEffect(() => {
    if (
      (!signinState || !signinState.sessionToken || sessionTokenInvalid) &&
      !isOAuthNativeIntegration(integration)
    ) {
      if (!sendRedirect({ type: 'STATE_LOST', to: '/' })) {
        navigateWithQuery('/');
      }
    }
  }, [
    signinState,
    sessionTokenInvalid,
    integration,
    navigateWithQuery,
    sendRedirect,
  ]);

  // Redirect if 2FA is set up for the account but session is not TOTP verified
  useEffect(() => {
    if (totpVerified && signinState) {
      totpRedirected.current = true;
      if (!sendRedirect({ type: 'TOTP_DETECTED' }, { signinState })) {
        navigateWithQuery('/signin_totp_code', {
          state: signinState,
        });
      }
    }
  }, [totpVerified, signinState, navigateWithQuery, sendRedirect]);

  const cmsInfo = integration.getCmsInfo();
  const splitLayout = cmsInfo?.SigninTokenCodePage?.splitLayout;

  // Show loading while attempting OAuth flow recovery
  if (isRecovering) {
    return (
      <AppLayout
        {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
      />
    );
  }

  if (!signinState || !signinState.sessionToken) {
    return (
      <AppLayout
        {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
      />
    );
  }

  if (totpVerified) {
    return (
      <AppLayout
        {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
      />
    );
  }

  if (oAuthDataError) {
    return <OAuthDataError error={oAuthDataError} />;
  }
  // For OAuth Native, recovery should have been attempted; for others, show error
  if (oAuthKeysCheckError && !isOAuthNativeIntegration(integration)) {
    return <OAuthDataError error={oAuthKeysCheckError} />;
  }
  // Recovery waits for fxa_status, so don't offer the form meanwhile.
  if (oAuthKeysCheckError && fxaStatusState === 'pending') {
    return (
      <AppLayout
        {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
      />
    );
  }

  const onSessionVerified = async (sessionId: string) => {
    // This will attempt to complete any blocked key stretching upgrades
    await tryFinalizeUpgrade(
      sessionId,
      sensitiveDataClient,
      'signin-token-code',
      authClient
    );
  };

  return (
    <SigninTokenCode
      {...{
        finishOAuthFlowHandler,
        integration,
        signinState,
        keyFetchToken,
        unwrapBKey,
        onSessionVerified,
        totpRedirected,
        setCurrentSplitLayout,
      }}
    />
  );
};

export default SigninTokenCodeContainer;
