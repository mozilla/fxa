/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useLocation } from 'react-router';
import SigninRecoveryCode from '.';
import {
  Integration,
  useAuthClient,
  useConfig,
  useSensitiveDataClient,
} from '../../../models';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getSigninState } from '../utils';
import { SigninLocationState } from '../interfaces';
import {
  useFinishOAuthFlowHandler,
  useOAuthKeysCheck,
} from '../../../lib/oauth/hooks';
import { SubmitRecoveryCode, SubmitRecoveryCodeResult } from './interfaces';
import OAuthDataError from '../../../components/OAuthDataError';
import { getHandledError } from '../../../lib/error-utils';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { useNavigateWithQuery } from '../../../lib/hooks';
import { useMounted } from '../../../lib/hooks/useMounted';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { isSigninMachineEnabled } from '../../../lib/auth-machine/flag';
import AppLayout from '../../../components/AppLayout';
import type { FxAStatusState } from '../../../lib/hooks/useFxAStatus';

type SigninRecoveryCodeLocationState = {
  signinState: SigninLocationState;
  lastFourPhoneDigits: string;
};

export type SigninRecoveryCodeContainerProps = {
  integration: Integration;
  setCurrentSplitLayout?: (value: boolean) => void;
  fxaStatusState?: FxAStatusState;
};

export const SigninRecoveryCodeContainer = ({
  integration,
  setCurrentSplitLayout,
  fxaStatusState,
}: SigninRecoveryCodeContainerProps) => {
  const authClient = useAuthClient();
  const { finishOAuthFlowHandler, oAuthDataError } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );
  const location =
    (useLocation() as ReturnType<typeof useLocation> & {
      state: SigninRecoveryCodeLocationState;
    }) || {};
  const navigateWithQuery = useNavigateWithQuery();
  const signinState = getSigninState(location.state?.signinState);
  const lastFourPhoneDigits = location.state?.lastFourPhoneDigits;
  const config = useConfig();
  const machine = useAuthMachine();
  // A ref, because the machine can leave this state while a request is pending.
  const machineSend = useRef(machine?.send);
  machineSend.current =
    isSigninMachineEnabled(integration, location.search, config) &&
    machine?.state?.name === 'verify.recoveryCode'
      ? machine.send
      : undefined;
  const mounted = useMounted();
  const sensitiveDataClient = useSensitiveDataClient();
  const { keyFetchToken, unwrapBKey } = sensitiveDataClient.AuthData || {};

  const { oAuthKeysCheckError } = useOAuthKeysCheck(
    integration,
    keyFetchToken,
    unwrapBKey,
    signinState?.isSignInWithThirdPartyAuth ||
      signinState?.isPasswordlessOtpSignin
  );

  const submitRecoveryCode: SubmitRecoveryCode = useCallback(
    async (recoveryCode: string) => {
      if (!signinState?.sessionToken) {
        return {
          error: {
            errno: AuthUiErrors.INVALID_TOKEN.errno!,
            message: AuthUiErrors.INVALID_TOKEN.message,
          },
        } as SubmitRecoveryCodeResult;
      }

      try {
        // this call returns the number of remaining codes,
        // if remaining codes is 0, we may want to redirect to the new code set up
        // or show a message that the user has no more codes
        const result = await authClient.consumeRecoveryCode(
          signinState.sessionToken,
          recoveryCode
        );

        // Format response to match expected interface
        return {
          data: {
            consumeRecoveryCode: { remaining: result.remaining },
          },
        };
      } catch (error) {
        return getHandledError(error) as SubmitRecoveryCodeResult;
      }
    },
    [authClient, signinState?.sessionToken]
  );

  const [sendingPhoneCode, setSendingPhoneCode] = useState(false);

  const navigateToRecoveryPhone = async () => {
    if (!signinState) {
      return;
    }
    try {
      setSendingPhoneCode(true);
      await authClient.recoveryPhoneSigninSendCode(signinState.sessionToken);
      const state = { signinState, lastFourPhoneDigits };
      // After the user leaves the page, the machine ignores the event, so the legacy call runs.
      if (machineSend.current && mounted.current) {
        await machineSend.current(
          { type: 'USE_RECOVERY_PHONE' },
          { locationState: state }
        );
      } else {
        await navigateWithQuery('/signin_recovery_phone', { state });
      }
      return;
    } catch (error) {
      const { error: handledError } = getHandledError(error);
      if (handledError.errno === AuthUiErrors.INVALID_TOKEN.errno) {
        await navigateWithQuery('/signin');
        return;
      }
      return handledError;
    } finally {
      setSendingPhoneCode(false);
    }
  };

  // Redirect from an effect rather than during render. A concurrent root
  // commits asynchronously, so a render-phase navigation races the commit.
  // The error guards are mirrored here because they return first below.
  useEffect(() => {
    if (!signinState && !oAuthDataError && !oAuthKeysCheckError) {
      navigateWithQuery('/');
    }
  }, [signinState, oAuthDataError, oAuthKeysCheckError, navigateWithQuery]);

  if (oAuthDataError) {
    return <OAuthDataError error={oAuthDataError} />;
  }
  const cmsInfo = integration.getCmsInfo();
  const splitLayout = cmsInfo?.SigninRecoveryCodePage?.splitLayout;

  // After a reload, wantsKeys() can change when the browser answers fxa_status.
  if (oAuthKeysCheckError && fxaStatusState === 'pending') {
    return (
      <AppLayout
        {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
      />
    );
  }
  if (oAuthKeysCheckError) {
    return <OAuthDataError error={oAuthKeysCheckError} />;
  }

  if (!signinState) {
    // Redirect runs from the effect above.
    return (
      <AppLayout
        {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
      />
    );
  }

  return (
    <SigninRecoveryCode
      {...{
        finishOAuthFlowHandler,
        integration,
        keyFetchToken,
        lastFourPhoneDigits,
        navigateToRecoveryPhone,
        signinState,
        submitRecoveryCode,
        unwrapBKey,
        loading: sendingPhoneCode,
        setCurrentSplitLayout,
      }}
    />
  );
};

export default SigninRecoveryCodeContainer;
