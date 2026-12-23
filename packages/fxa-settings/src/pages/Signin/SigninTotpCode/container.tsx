/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import {
  useValidatedQueryParams,
  useWebRedirect,
  useNavigateWithQuery,
} from '../../../lib/hooks';
import { SigninQueryParams } from '../../../models/pages/signin';
import { SigninTotpCode } from './index';
import { MozServices } from '../../../lib/types';
import VerificationMethods from '../../../constants/verification-methods';
import { getSigninState } from '../utils';
import { SigninLocationState } from '../interfaces';
import {
  Integration,
  isWebIntegration,
  useAuthClient,
  useSensitiveDataClient,
  useSession,
} from '../../../models';
import {
  useFinishOAuthFlowHandler,
  useOAuthKeysCheck,
} from '../../../lib/oauth/hooks';
import OAuthDataError from '../../../components/OAuthDataError';
import { getHandledError, HandledError } from '../../../lib/error-utils';
import { tryFinalizeUpgrade } from '../../../lib/auth-key-stretch-upgrade';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import AppLayout from '../../../components/AppLayout';
import type { FxAStatusState } from '../../../lib/hooks/useFxAStatus';
import { recordTotpVerified } from '../../../lib/account-storage';

export type SigninTotpCodeContainerProps = {
  integration: Integration;
  serviceName: MozServices;
  setCurrentSplitLayout?: (value: boolean) => void;
  fxaStatusState?: FxAStatusState;
};

export const SigninTotpCodeContainer = ({
  integration,
  serviceName,
  setCurrentSplitLayout,
  fxaStatusState,
}: SigninTotpCodeContainerProps) => {
  const authClient = useAuthClient();
  const session = useSession();

  const { finishOAuthFlowHandler, oAuthDataError } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );
  // TODO: FXA-9177, consider using localStorage instead of location state
  const location = useLocation() as ReturnType<typeof useLocation> & {
    state: SigninLocationState;
  };
  const signinState = getSigninState(location.state);

  const sensitiveDataClient = useSensitiveDataClient();
  const { keyFetchToken, unwrapBKey } = sensitiveDataClient.AuthData || {};

  const { queryParamModel } = useValidatedQueryParams(SigninQueryParams);
  const { service } = queryParamModel;
  const navigateWithQuery = useNavigateWithQuery();

  const webRedirectCheck = useWebRedirect(integration.data.redirectTo);

  // Skip OAuth keys check for passwordless flows (keys will be derived
  // after password creation on the set_password page) and third-party auth.
  const { oAuthKeysCheckError } = useOAuthKeysCheck(
    integration,
    keyFetchToken,
    unwrapBKey,
    signinState?.isSignInWithThirdPartyAuth ||
      signinState?.isPasswordlessOtpSignin
  );

  const redirectTo =
    isWebIntegration(integration) && webRedirectCheck?.isValid
      ? integration.data.redirectTo
      : '';

  const submitTotpCode = async (code: string) => {
    try {
      const sessionToken = signinState?.sessionToken;
      if (!sessionToken) {
        return { error: AuthUiErrors.INVALID_TOKEN as HandledError };
      }

      // Verify TOTP code using auth-client
      const result = await authClient.verifyTotpCode(sessionToken, code, {
        service,
      });

      // Check authentication
      if (!result.success) {
        return { error: AuthUiErrors.INVALID_TOTP_CODE as HandledError };
      }
      recordTotpVerified(signinState.uid);

      // Attempt to finish any pending key stretching upgrade. We cannot finalize
      // a key stretching upgrade until the session is verified, which the process
      // can only be finished after the account has been verified on accounts that
      // require totp.
      // Users accessing this page because they need a session token AAL upgrade will
      // not upgrade key stretching since they were redirected and didn't enter a password.
      if (
        !signinState?.isSessionAALUpgrade &&
        (await session.isSessionVerified())
      ) {
        await tryFinalizeUpgrade(
          sessionToken,
          sensitiveDataClient,
          'signin-totp',
          authClient
        );
      }
      return { error: undefined };
    } catch (error) {
      return { error: getHandledError(error).error as HandledError };
    }
  };

  // Only bounce users who arrived here without usable state. Latching on the
  // first valid signinState matters because the cache write that follows a
  // successful TOTP verification briefly clears it, and a live check would
  // read that as "no state" and redirect out of a flow that just succeeded.
  const hasValidSigninState =
    !!signinState &&
    (signinState.isSessionAALUpgrade === true ||
      !signinState.verificationMethod ||
      signinState.verificationMethod === VerificationMethods.TOTP_2FA);
  // Latch from an effect, not during render: a concurrent root can discard a
  // render, and a latch set there would survive from a render that never
  // committed, letting a later commit with invalid state skip the redirect.
  const hasHadValidSigninState = useRef(false);
  useEffect(() => {
    if (hasValidSigninState) {
      hasHadValidSigninState.current = true;
    }
  }, [hasValidSigninState]);

  // Navigate from an effect: a concurrent root commits asynchronously, so a
  // render-phase navigation races the commit.
  const shouldRedirectFromTotp =
    !hasValidSigninState && !hasHadValidSigninState.current;
  useEffect(() => {
    if (!oAuthDataError && shouldRedirectFromTotp) {
      navigateWithQuery('/');
    }
  }, [oAuthDataError, shouldRedirectFromTotp, navigateWithQuery]);

  if (oAuthDataError) {
    return <OAuthDataError error={oAuthDataError} />;
  }

  const cmsInfo = integration.getCmsInfo();
  const splitLayout = cmsInfo?.SigninTotpCodePage?.splitLayout;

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

  if (shouldRedirectFromTotp || !signinState) {
    return (
      <AppLayout
        {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
      />
    );
  }

  return (
    <SigninTotpCode
      {...{
        finishOAuthFlowHandler,
        integration,
        redirectTo,
        signinState,
        submitTotpCode,
        serviceName,
        keyFetchToken,
        unwrapBKey,
        setCurrentSplitLayout,
      }}
    />
  );
};

export default SigninTotpCodeContainer;
