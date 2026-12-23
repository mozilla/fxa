/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useNavigate, useLocation } from 'react-router';
import {
  INTEGRATION_ACTIONS,
  Integration,
  isDefault,
  isOAuthWebIntegration,
  OAuthWebIntegration,
  RelierAccount,
  useAuthClient,
  useConfig,
} from '../../models';

import { useCallback, useEffect, useState, useRef } from 'react';
import { currentAccount } from '../../lib/cache';
import { useFinishOAuthFlowHandler } from '../../lib/oauth/hooks';
import OAuthDataError from '../../components/OAuthDataError';
import { cachedSignIn, handleNavigation } from '../Signin/utils';
import { toSigninFacts } from '../Signin/routeSignin';
import { useAuthMachine } from '../../lib/auth-machine/useAuthMachine';
import {
  isSigninMachineEnabled,
  useAuthMachineFlow,
} from '../../lib/auth-machine/flag';
import { isSigninAuthenticating } from '../../lib/auth-machine/signin-slice';
import {
  AuthError,
  OAUTH_ERRORS,
  OAuthError,
} from '../../lib/oauth/oauth-errors';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import { hardNavigate } from 'fxa-react/lib/utils';
import { useMounted, useNavigateWithQuery } from '../../lib/hooks';
import { decideAuthorizationEntry, routePromptNoneError } from './routing';

const convertToRelierAccount = (
  account: ReturnType<typeof currentAccount>,
  authClient: ReturnType<typeof useAuthClient>
) => {
  const relierAccount: RelierAccount = {
    uid: account?.uid!,
    email: account?.email!,
    sessionToken: account?.sessionToken!,
    verifyIdToken: authClient.verifyIdToken,
    isDefault: () => isDefault(account || {}),
  };
  return relierAccount;
};

/**
 * Unlike the other containers, this one does not attempt to render anything.
 * It handles a 'prompt=none' authorization or hand off to the signin routes.
 */
const AuthorizationContainer = ({
  integration,
}: {
  integration: Integration;
}) => {
  const [oauthError, setOauthError] = useState<AuthError | OAuthError | null>(
    null
  );
  const authClient = useAuthClient();
  const config = useConfig();
  const location = useLocation();
  const navigate = useNavigate();
  const navigateWithQuery = useNavigateWithQuery();
  const { finishOAuthFlowHandler, oAuthDataError } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );
  const machine = useAuthMachine();
  const machineOn =
    isSigninAuthenticating(machine?.state) &&
    isSigninMachineEnabled(integration, location.search, config);
  const entryFlowOn = useAuthMachineFlow('entry');
  const entryMachineOn =
    entryFlowOn && machine?.state?.name === 'authenticating.promptNone';
  const mounted = useMounted();
  const promptNoneCallCount = useRef(0);

  const promptNoneHandler = useCallback(async () => {
    promptNoneCallCount.current += 1;

    const account = currentAccount();
    const relierAccount = convertToRelierAccount(account, authClient);
    let signinOkSent = false;

    try {
      await (integration as OAuthWebIntegration).validatePromptNoneRequest(
        relierAccount
      );

      const { data, error } = await cachedSignIn(
        account?.sessionToken!,
        authClient
      );

      if (error === AuthUiErrors.SESSION_EXPIRED) {
        throw new OAuthError('PROMPT_NONE_NOT_SIGNED_IN');
      }

      if (error) {
        throw error;
      }

      if (!data?.emailVerified) {
        throw new OAuthError('PROMPT_NONE_UNVERIFIED');
      }

      // For services that require the non-2FA non-Sync email verification, also check
      // that the session is verified when going through prompt=none.
      const clientId = integration.getClientId();
      if (
        clientId &&
        config.servicesWithEmailVerification.includes(clientId) &&
        data.sessionVerified !== true
      ) {
        throw new OAuthError('PROMPT_NONE_UNVERIFIED');
      }

      if (data) {
        const navigationOptions = {
          navigate,
          email: account?.email!,
          signinData: {
            emailVerified: data.emailVerified,
            sessionVerified: data.sessionVerified,
            verificationMethod: data.verificationMethod,
            verificationReason: data.verificationReason,
            uid: data.uid,
            sessionToken: account?.sessionToken!,
          },
          integration,
          redirectTo: integration.data.redirectTo,
          finishOAuthFlowHandler,
          queryParams: location.search,
          authClient,
          canRelayPromptNoneError:
            isOAuthWebIntegration(integration) &&
            integration.wantsPromptNone() &&
            integration.returnOnError(),
          isPromptNoneRequest:
            isOAuthWebIntegration(integration) && integration.wantsPromptNone(),
        };

        signinOkSent = machineOn && mounted.current;
        // After the user leaves the page, the machine can ignore or misread the event, so the legacy call runs.
        const { error: navError } =
          machineOn && mounted.current
            ? await machine.send(
                { type: 'SIGNIN_OK', facts: toSigninFacts(navigationOptions) },
                navigationOptions
              )
            : await handleNavigation(navigationOptions);

        if (navError) {
          throw navError;
        }
      }
    } catch (err) {
      const oauthIntegration = integration as OAuthWebIntegration;
      const facts = {
        returnOnError: oauthIntegration.returnOnError(),
        isNotSignedInError:
          err?.errno === OAUTH_ERRORS['PROMPT_NONE_NOT_SIGNED_IN'].errno,
      };
      const redirectTo = facts.returnOnError
        ? oauthIntegration.getRedirectWithErrorUrl(err)
        : undefined;
      // After SIGNIN_OK the machine can still be resolving and drop the event.
      if (entryMachineOn && mounted.current && !signinOkSent) {
        try {
          const { error } = await machine.send({
            type: 'PROMPT_NONE_FAILED',
            facts,
            redirectTo,
            error: err,
          });
          if (error) {
            setOauthError(error as AuthError);
          }
          return;
        } catch {
          // A rejected send would leave an empty page, so the legacy switch runs.
        }
      }
      switch (routePromptNoneError(facts)) {
        case 'redirect-to-rp':
          hardNavigate(redirectTo!);
          return;
        case 'oauth-index':
          navigateWithQuery('/oauth');
          return;
        case 'show-error':
          setOauthError(err);
      }
    }
  }, [
    authClient,
    config,
    finishOAuthFlowHandler,
    integration,
    location.search,
    navigate,
    navigateWithQuery,
    machine,
    machineOn,
    entryMachineOn,
    mounted,
  ]);

  useEffect(() => {
    if (oauthError) {
      return;
    }

    if (promptNoneCallCount.current > 0) {
      return;
    }

    const entry = decideAuthorizationEntry({
      wantsPromptNone:
        isOAuthWebIntegration(integration) && integration.wantsPromptNone(),
      action: integration.data.action,
      allowedActions: INTEGRATION_ACTIONS,
    });

    if (entry === 'prompt-none') {
      promptNoneHandler();
      return;
    }

    if (entry === 'oauth-index') {
      navigateWithQuery('/oauth');
      return;
    }

    const urlSearchParams = new URLSearchParams(location.search);
    urlSearchParams.delete('showReactApp');
    // we'll keep the hard navigate here to support backbone and react pages
    hardNavigate(`/${entry.hardNavigate}?${urlSearchParams.toString()}`);
  }, [
    integration,
    location.search,
    oauthError,
    navigateWithQuery,
    promptNoneHandler,
  ]);

  if (oAuthDataError) {
    return <OAuthDataError error={oAuthDataError} />;
  }

  if (oauthError) {
    return <OAuthDataError error={oauthError} />;
  }

  return <></>;
};

export default AuthorizationContainer;
