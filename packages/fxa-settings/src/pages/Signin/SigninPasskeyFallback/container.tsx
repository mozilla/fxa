/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useNavigate, useLocation } from 'react-router';
import { useCallback, useEffect, useMemo } from 'react';
import {
  Integration,
  useAuthClient,
  useConfig,
  useFtlMsgResolver,
  useSensitiveDataClient,
} from '../../../models';
import { useFinishOAuthFlowHandler } from '../../../lib/oauth/hooks';
import { useSigninAvatar } from '../useSigninAvatar';
import { useNavigateWithQuery } from '../../../lib/hooks';
import {
  getLocalizedErrorMessage,
  isIncorrectPassword,
} from '../../../lib/error-utils';
import GleanMetrics from '../../../lib/glean';
import OAuthDataError from '../../../components/OAuthDataError';
import AppLayout from '../../../components/AppLayout';
import VerificationMethods from '../../../constants/verification-methods';
import { getSigninState, handleNavigation } from '../utils';
import { toSigninFacts } from '../routeSignin';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { isSigninMachineEnabled } from '../../../lib/auth-machine/flag';
import { SigninLocationState } from '../interfaces';
import { buildPasskeyAuthSuccessReason } from '../../../lib/passkeys/signin-flow';
import { queryParamsToMetricsContext } from '../../../lib/metrics';
import { QueryParams } from '../../..';
import SigninPasskeyFallback, { SigninPasskeyFallbackContinueError } from '.';

// Password step for accounts that signed in with a passkey but still need the
// account password to unwrap Sync encryption keys.
const SigninPasskeyFallbackContainer = ({
  integration,
  flowQueryParams,
}: {
  integration: Integration;
  flowQueryParams: QueryParams;
}) => {
  const authClient = useAuthClient();
  const ftlMsgResolver = useFtlMsgResolver();
  const navigateWithQuery = useNavigateWithQuery();
  const navigate = useNavigate();
  const sensitiveDataClient = useSensitiveDataClient();
  const location = useLocation() as ReturnType<typeof useLocation> & {
    state?: SigninLocationState;
  };
  const { finishOAuthFlowHandler, oAuthDataError } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );
  const machine = useAuthMachine();
  const config = useConfig();

  // Falls back to cached localStorage account so the page survives refresh.
  const signinState = getSigninState(location.state);

  const sessionToken = signinState?.sessionToken;
  const email = signinState?.email;
  const uid = signinState?.uid;
  const passkeySurface = location.state?.passkeySurface ?? 'emailfirst';
  const passkeyFallbackCause = location.state?.passkeyFallbackCause;
  const metricsContext = useMemo(
    () => queryParamsToMetricsContext(flowQueryParams),
    [flowQueryParams]
  );

  const { avatarData, avatarLoading } = useSigninAvatar(sessionToken);

  const onContinue = useCallback(
    async (
      password: string
    ): Promise<SigninPasskeyFallbackContinueError | undefined> => {
      if (!sessionToken || !email || !uid) {
        navigateWithQuery('/');
        return;
      }
      // Narrow try around sessionReauth only so a throw from
      // handleNavigation can't be misattributed as an incorrect-password
      // reauth failure.
      let keyFetchToken: string | undefined;
      let unwrapBKey: string | undefined;
      try {
        const emails = await authClient.accountEmails(sessionToken);
        ({ keyFetchToken, unwrapBKey } = await authClient.sessionReauth(
          sessionToken,
          emails,
          password,
          { keys: true, reason: 'signin', metricsContext }
        ));
      } catch (err) {
        const errno = (err as { errno?: number })?.errno;
        GleanMetrics.passkeyEnterPassword.submitFrontendError({
          event: {
            reason: isIncorrectPassword(errno)
              ? 'incorrect_password'
              : 'server_error',
          },
        });
        return {
          errno,
          localizedErrorMessage: getLocalizedErrorMessage(ftlMsgResolver, err),
        };
      }

      const navigationOptions = {
        navigate,
        email,
        signinData: {
          uid,
          sessionToken,
          emailVerified: true,
          sessionVerified: true,
          verificationMethod: VerificationMethods.PASSKEY,
          keyFetchToken,
        },
        unwrapBKey,
        integration,
        finishOAuthFlowHandler,
        queryParams: location.search,
        handleFxaLogin: true,
        handleFxaOAuthLogin: true,
        // On Firefox mobile, the browser finishes Sync sign-in via WebChannel
        // messages; navigating the WebView away would interrupt it and leave
        // Sync paused. Desktop finishes by navigating.
        performNavigation: !integration.isFirefoxMobileClient(),
        // The session was established by the passkey assertion; the password
        // entered here only unwraps keys. Keeps /pair's `choice_view` reason
        // attributed to the passkey flow rather than password sign-in.
        isPasskeySession: true,
        sensitiveDataClient,
        authClient,
      };
      const { error: navError } =
        machine?.state?.name === 'authenticating' &&
        isSigninMachineEnabled(integration, location.search, config)
          ? await machine.send(
              {
                type: 'SIGNIN_OK',
                facts: toSigninFacts(navigationOptions),
              },
              navigationOptions
            )
          : await handleNavigation(navigationOptions);
      if (navError) {
        GleanMetrics.passkeyEnterPassword.submitFrontendError({
          event: { reason: 'navigation_error' },
        });
        return {
          localizedErrorMessage: getLocalizedErrorMessage(
            ftlMsgResolver,
            navError
          ),
        };
      }
      GleanMetrics.passkeyEnterPassword.success({
        event: { reason: passkeySurface },
      });
      // Consolidated terminal-success signal for Looker funnels — fires
      // only once the full Sync sign-in (passkey + existing-password
      // reauth) has completed without error.
      GleanMetrics.passkey.authSuccess({
        event: {
          reason: buildPasskeyAuthSuccessReason(passkeySurface, 'withpassword'),
        },
      });
      return undefined;
    },
    [
      authClient,
      ftlMsgResolver,
      finishOAuthFlowHandler,
      integration,
      location.search,
      navigate,
      navigateWithQuery,
      sessionToken,
      email,
      uid,
      passkeySurface,
      metricsContext,
      sensitiveDataClient,
      machine,
      config,
    ]
  );

  const missingSigninState = !sessionToken || !email || !uid;
  const cmsInfo = integration.getCmsInfo();

  useEffect(() => {
    if (!oAuthDataError && missingSigninState) {
      navigateWithQuery('/');
    }
  }, [oAuthDataError, missingSigninState, navigateWithQuery]);

  if (oAuthDataError) {
    return <OAuthDataError error={oAuthDataError} />;
  }

  if (missingSigninState) {
    return <AppLayout loading cmsInfo={cmsInfo} />;
  }

  return (
    <SigninPasskeyFallback
      {...{
        email,
        onContinue,
        avatarData,
        avatarLoading,
        passkeySurface,
        cmsInfo,
        passkeyFallbackCause,
      }}
    />
  );
};

export default SigninPasskeyFallbackContainer;
