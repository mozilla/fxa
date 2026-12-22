/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useNavigateWithQuery } from '../../../lib/hooks';
import ResetPasswordConfirmed from '.';
import { MozServices } from '../../../lib/types';
import {
  Integration,
  isOAuthIntegration,
  useAuthClient,
  useSensitiveDataClient,
} from '../../../models';
import { useFinishOAuthFlowHandler } from '../../../lib/oauth/hooks';
import OAuthDataError from '../../../components/OAuthDataError';
import { hardNavigate } from 'fxa-react/lib/utils';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { AuthError } from '../../../lib/oauth';
import { useEffect, useState } from 'react';
import GleanMetrics from '../../../lib/glean';
import { currentAccount } from '../../../lib/cache';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../../lib/auth-machine/flag';

const ResetPasswordConfirmedContainer = ({
  integration,
  serviceName,
}: {
  integration: Integration;
  serviceName: MozServices;
}) => {
  const authClient = useAuthClient();
  const { finishOAuthFlowHandler, oAuthDataError } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );
  const navigateWithQuery = useNavigateWithQuery();
  const sensitiveDataClient = useSensitiveDataClient();
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('reset');
  const [errorMessage, setErrorMessage] = useState('');
  const { uid, sessionToken, email, verified } = currentAccount() || {};
  const { keyFetchToken, unwrapBKey } =
    sensitiveDataClient.AccountResetData || {};

  // If we have lost the required bits for OAuth handling, we have to start
  // again. Both redirects below run from the effect rather than during render,
  // where the navigation would race the commit.
  const shouldRedirectToSignin = !uid || !sessionToken;
  // An OAuth error outranks the root redirect, as it did in the render order
  // this replaced; missing auth state still redirects either way.
  const shouldRedirectToRoot =
    !shouldRedirectToSignin && !oAuthDataError && !verified;
  useEffect(() => {
    if (shouldRedirectToSignin) {
      navigateWithQuery('/signin', { replace: true });
    } else if (shouldRedirectToRoot) {
      navigateWithQuery('/');
    }
  }, [shouldRedirectToSignin, shouldRedirectToRoot, navigateWithQuery]);

  if (shouldRedirectToSignin) {
    return null;
  }

  const handleOAuthRedirectError = (error: AuthError) => {
    if (
      error.errno === AuthUiErrors.TOTP_REQUIRED.errno ||
      error.errno === AuthUiErrors.INSUFFICIENT_ACR_VALUES.errno
    ) {
      // in most cases, this error will be returned because the account doesn't have TOTP enabled
      // in the case where the account has TOTP enabled, it will be redirected to signin_totp_code
      // from inline_totp_setup
      navigateWithQuery(`/inline_totp_setup`, {
        state: {
          email,
          uid,
          sessionToken,
          verified,
          keyFetchToken,
          unwrapBKey,
        },
      });
    } else {
      GleanMetrics.login.error({ event: { reason: error.message } });
      setErrorMessage(error.message);
    }
  };

  const getOauthRedirect = async () => {
    const { error, redirect } = await finishOAuthFlowHandler(
      uid,
      sessionToken,
      keyFetchToken,
      unwrapBKey
    );

    return { redirect, error };
  };

  const continueWithVerifiedSession = async () => {
    if (machineOn && machine?.state) {
      const { error } = await machine.send(
        {
          type: 'CONTINUE',
          isOAuth: isOAuthIntegration(integration),
          email,
          uid,
          verified,
        },
        { uid, sessionToken, keyFetchToken, unwrapBKey }
      );
      if (error) setErrorMessage(error.message);
      return;
    }
    if (isOAuthIntegration(integration)) {
      const { redirect, error } = await getOauthRedirect();
      if (error) {
        handleOAuthRedirectError(error);
        return;
      }
      if (redirect) {
        hardNavigate(redirect);
        return;
      }
    }
    navigateWithQuery(`/settings`);
  };

  if (oAuthDataError) {
    return <OAuthDataError error={oAuthDataError} />;
  }

  if (shouldRedirectToRoot) {
    return null;
  }

  return (
    <ResetPasswordConfirmed
      continueHandler={continueWithVerifiedSession}
      {...{ errorMessage, serviceName }}
    />
  );
};

export default ResetPasswordConfirmedContainer;
