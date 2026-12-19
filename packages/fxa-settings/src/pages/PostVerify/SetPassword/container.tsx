/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useNavigate, useLocation } from 'react-router';
import SetPassword from '.';
import { currentAccount } from '../../../lib/cache';
import { persistAccount } from '../../../lib/storage-utils';
import type { UseFxAStatusResult } from '../../../lib/hooks';
import { useMounted, useNavigateWithQuery } from '../../../lib/hooks';
import { Integration, useAuthClient, useConfig } from '../../../models';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CreatePasswordHandler, SetPasswordLocationState } from './interfaces';
import { HandledError } from '../../../lib/error-utils';
import {
  AuthUiErrorNos,
  AuthUiErrors,
} from '../../../lib/auth-errors/auth-errors';
import { useFinishOAuthFlowHandler } from '../../../lib/oauth/hooks';
import OAuthDataError from '../../../components/OAuthDataError';
import { NavigationOptions } from '../../Signin/interfaces';
import { cachedSignIn, handleNavigation } from '../../Signin/utils';
import { toSigninFacts } from '../../Signin/routeSignin';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { isSigninMachineEnabled } from '../../../lib/auth-machine/flag';
import { buildPasskeyAuthSuccessReason } from '../../../lib/passkeys/signin-flow';
import GleanMetrics from '../../../lib/glean';
import { QueryParams } from '../../..';
import { queryParamsToMetricsContext } from '../../../lib/metrics';
import AppLayout from '../../../components/AppLayout';
import { AUTH_PROVIDER } from 'fxa-auth-client/browser';
import { thirdPartyAuthSessionMarker } from '../../../models/integrations/third-party-auth-callback-integration';

// Accounts that already have a password sign in instead; `origin` lets
// /signin say the sign-in is for Sync setup.
const SIGNIN_REDIRECT = {
  replace: true,
  state: { origin: 'post-verify-set-password' as const },
};

const SetPasswordContainer = ({
  integration,
  flowQueryParams,
  useFxAStatusResult: {
    offeredSyncEngines,
    offeredSyncEngineConfigs,
    declinedSyncEngines,
    selectedEnginesForGlean,
  },
}: {
  integration: Integration;
  flowQueryParams: QueryParams;
  useFxAStatusResult: UseFxAStatusResult;
}) => {
  const navigateWithQuery = useNavigateWithQuery();
  const navigate = useNavigate();
  const authClient = useAuthClient();
  const storedLocalAccount = currentAccount();
  const email = storedLocalAccount?.email;
  const sessionToken = storedLocalAccount?.sessionToken;
  const uid = storedLocalAccount?.uid;

  const location = useLocation() as ReturnType<typeof useLocation> & {
    state?: SetPasswordLocationState;
  };
  // All known navigation paths set this explicitly (`getSyncNavigate` for
  // third-party-auth, `SigninPasswordlessCode` for OTP, `signin-flow` for
  // passkey). The default is a safety net for direct URL hits or page
  // refreshes that drop router state.
  //
  // Known metric attribution bias: a refresh while on this page after an
  // OTP or passkey flow will tag the success event as `third_party_auth`
  // since router state is gone. Third-party-auth is the highest-volume
  // path through this page, so the default biases toward the historically
  // dominant flow. Refresh on this page is rare in practice.
  const passwordCreationReason =
    location.state?.passwordCreationReason ?? 'third_party_auth';
  const passkeySurface = location.state?.passkeySurface;
  // For the passkey flow, tag the reason with the originating surface (e.g.
  // `signin_passkey`) so this shared page's funnel can be split per surface.
  const gleanReason =
    passwordCreationReason === 'passkey'
      ? `${passkeySurface ?? 'emailfirst'}_passkey`
      : passwordCreationReason;
  const metricsContext = queryParamsToMetricsContext(flowQueryParams);

  // Trust the stored password state; fall back to a one-time accountStatus
  // check only when it's unknown (e.g. third-party sign-in, stale/direct hit).
  const knownHasPassword = storedLocalAccount?.hasPassword;
  const passwordStateKnown = knownHasPassword !== undefined;

  const [passwordStatus, setPasswordStatus] = useState<{
    isLoading: boolean;
    hasPassword: boolean;
  }>({
    isLoading: !passwordStateKnown,
    hasPassword: knownHasPassword ?? false,
  });
  const didCheckRef = useRef(false);
  useEffect(() => {
    if (passwordStateKnown || !sessionToken || didCheckRef.current) return;
    didCheckRef.current = true;
    authClient
      .accountStatus(undefined, sessionToken)
      .then((status) =>
        setPasswordStatus({
          isLoading: false,
          hasPassword: !!status.hasPassword,
        })
      )
      // On failure, treat as no password; the server rejects if one exists.
      .catch(() => setPasswordStatus({ isLoading: false, hasPassword: false }));
  }, [authClient, sessionToken, passwordStateKnown]);

  const { finishOAuthFlowHandler, oAuthDataError } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );
  const machine = useAuthMachine();
  const config = useConfig();
  const machineOn =
    machine?.state?.name === 'authenticating' &&
    isSigninMachineEnabled(integration, location.search, config);

  // The copy names the oidc provider when the current account's session
  // came from signing in with it.
  const thirdPartyAuth = storedLocalAccount?.thirdPartyAuth;
  const oidcProvider =
    thirdPartyAuth?.provider === AUTH_PROVIDER.OIDC &&
    !!sessionToken &&
    thirdPartyAuth.session === thirdPartyAuthSessionMarker(sessionToken)
      ? { name: config.oidcAuthConfig?.name?.trim() || '' }
      : undefined;

  const getKeyFetchToken = useCallback(
    async (authPW: string, email: string, sessionToken: string) => {
      // We must reauth for another `keyFetchToken` because it was used in
      // the oauth flow
      const { keyFetchToken } = await authClient.sessionReauthWithAuthPW(
        sessionToken,
        { primary: email },
        authPW,
        {
          keys: true,
          reason: 'signin',
          metricsContext,
        }
      );
      return keyFetchToken;
    },
    [authClient, metricsContext]
  );

  const createPassword = useCallback(
    (uid: string, email: string, sessionToken: string): CreatePasswordHandler =>
      async (newPassword: string) => {
        try {
          const emails = await authClient.accountEmails(sessionToken);
          const { authPW, unwrapBKey } = await authClient.createPassword(
            sessionToken,
            // TODO: This could be a nasty bug. The serverside code assumes that
            //       authPW is salted with the original email for the account...
            //       but in this case weren't actually checking or ensuring
            //       the email provided was the original email. Therefore we could
            //       have been setting passwords that were NOT hashed with the original
            //       account email.
            { original: emails.original },
            newPassword
          );

          const keyFetchToken = await getKeyFetchToken(
            authPW,
            email,
            sessionToken
          );
          persistAccount({ uid, hasPassword: true });

          GleanMetrics.postVerifySetPassword.success({
            event: { reason: gleanReason },
          });

          // For passkey flow, fire the consolidated terminal-success event
          // so Looker funnels can attribute this end-state directly without
          // joining across the per-surface ceremony event and this one.
          // `passkeySurface` is set by signin-flow.ts when it routes here;
          // defaults to 'emailfirst' for refresh / direct-URL hits.
          if (passwordCreationReason === 'passkey') {
            GleanMetrics.passkey.authSuccess({
              event: {
                reason: buildPasskeyAuthSuccessReason(
                  passkeySurface ?? 'emailfirst',
                  'createdpassword'
                ),
              },
            });
          }

          const navigationOptions: NavigationOptions = {
            navigate,
            email,
            signinData: {
              uid,
              sessionToken,
              emailVerified: true,
              sessionVerified: true,
              keyFetchToken,
            },
            unwrapBKey,
            integration,
            finishOAuthFlowHandler,
            queryParams: location.search,
            handleFxaLogin: true,
            handleFxaOAuthLogin: true,
            showSignupConfirmedSync: true,
            origin: 'post-verify-set-password',
            // Sync needs keys, so every passwordless OTP/passkey sign-in lands
            // here before it can reach /pair. This is the only place that still
            // knows how the session was established, so it drives the /pair
            // `choice_view` reason.
            passwordCreationReason,
            syncEngines: {
              offeredEngines: offeredSyncEngines,
              declinedEngines: declinedSyncEngines,
            },
            // Don't navigate mobile users. The client controls the web view and
            // users will see a "flash" of whatever page we navigate them to
            // before the client closes the view. See FXA-11944
            performNavigation: !integration.isFirefoxMobileClient(),
            authClient,
          };

          const { error } = machineOn
            ? await machine.send(
                {
                  type: 'SIGNIN_OK',
                  facts: toSigninFacts(navigationOptions),
                },
                // The copy has the index signature that AuthSecrets needs.
                { ...navigationOptions }
              )
            : await handleNavigation(navigationOptions);
          return { error };
        } catch (error) {
          const { errno } = error as HandledError;
          if (errno && AuthUiErrorNos[errno]) {
            return { error };
          }
          return { error: AuthUiErrors.UNEXPECTED_ERROR as HandledError };
        }
      },
    [
      authClient,
      declinedSyncEngines,
      integration,
      finishOAuthFlowHandler,
      getKeyFetchToken,
      navigate,
      passwordCreationReason,
      passkeySurface,
      gleanReason,
      offeredSyncEngines,
      location.search,
      machine,
      machineOn,
    ]
  );

  // Users must already be authenticated on this page.
  // This page only applies to flows where a passwordless account must
  // set a password for key derivation, including non-Sync Firefox flows that
  // require keys because the browser hasn't decoupled Sync (desktop before
  // Fx 147, and Mobile presently as of Fx 153).
  // Anyone else is sent to sign-in, from the effect below rather than
  // during render, where the navigation would race the commit.
  const missingAuthState =
    !email || !sessionToken || !uid || !integration.wantsKeys();
  // Missing auth state redirected ahead of the OAuth error return; the
  // already-has-a-password case sat after it, so an OAuth error outranks it.
  const shouldRedirectToSignin =
    missingAuthState ||
    (!oAuthDataError &&
      !passwordStatus.isLoading &&
      passwordStatus.hasPassword);
  useEffect(() => {
    if (shouldRedirectToSignin) {
      navigateWithQuery('/signin', SIGNIN_REDIRECT);
    }
  }, [shouldRedirectToSignin, navigateWithQuery]);

  // Firefox deep-links here, so unlike the cached sign-in path nothing has
  // verified the session yet, and /password/create needs a verified one.
  // An unverified session takes the sign-in code page first; handleNavigation
  // brings it back here afterwards.
  const [sessionVerified, setSessionVerified] = useState(false);
  const sessionCheckRef = useRef(false);
  const mounted = useMounted();
  useEffect(() => {
    if (
      !email ||
      !sessionToken ||
      shouldRedirectToSignin ||
      passwordStatus.isLoading ||
      sessionCheckRef.current
    ) {
      return;
    }
    sessionCheckRef.current = true;
    (async () => {
      const { data, error } = await cachedSignIn(sessionToken, authClient);
      if (error || !data) {
        navigateWithQuery('/signin', SIGNIN_REDIRECT);
        return;
      }
      if (data.emailVerified && data.sessionVerified) {
        setSessionVerified(true);
        return;
      }
      try {
        const navigationOptions: NavigationOptions = {
          navigate,
          email,
          signinData: { ...data, sessionToken },
          integration,
          finishOAuthFlowHandler,
          queryParams: location.search,
          handleFxaLogin: false,
          handleFxaOAuthLogin: false,
          isSignInWithThirdPartyAuth: true,
          authClient,
        };
        // After the user leaves the page, the machine can ignore or misread the event, so the legacy call runs.
        const { error: navError } =
          machineOn && mounted.current
            ? await machine.send(
                { type: 'SIGNIN_OK', facts: toSigninFacts(navigationOptions) },
                { ...navigationOptions }
              )
            : await handleNavigation(navigationOptions);
        if (!navError) return;
      } catch {
        // Sending the code failed (e.g. throttled); sign-in can resend it.
      }
      navigateWithQuery('/signin', SIGNIN_REDIRECT);
    })();
  }, [
    email,
    sessionToken,
    shouldRedirectToSignin,
    passwordStatus.isLoading,
    authClient,
    navigate,
    navigateWithQuery,
    integration,
    finishOAuthFlowHandler,
    location.search,
    machine,
    machineOn,
    mounted,
  ]);

  if (missingAuthState) {
    return <AppLayout cmsInfo={integration.getCmsInfo()} loading />;
  }
  if (oAuthDataError) {
    return <OAuthDataError error={oAuthDataError} />;
  }
  if (!sessionVerified) {
    return <AppLayout cmsInfo={integration.getCmsInfo()} loading />;
  }

  // Don't render SetPassword until this check is finished, otherwise
  // some users might see a flash of that page before redirecting.
  if (passwordStatus.isLoading) {
    return <AppLayout cmsInfo={integration.getCmsInfo()} loading />;
  }

  // Already has a password (re-entry): sign in instead.
  if (passwordStatus.hasPassword) {
    return <AppLayout cmsInfo={integration.getCmsInfo()} loading />;
  }

  // Curry already checked values
  const createPasswordHandler = createPassword(uid, email, sessionToken);

  return (
    <SetPassword
      {...{
        email,
        createPasswordHandler,
        offeredSyncEngineConfigs,
        integration,
        passwordCreationReason,
        gleanReason,
        oidcProvider,
      }}
    />
  );
};

export default SetPasswordContainer;
