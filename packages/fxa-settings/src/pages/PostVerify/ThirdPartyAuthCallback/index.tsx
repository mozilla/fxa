/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useRef, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { AppLayout } from '../../../components/AppLayout';
import {
  useAccount,
  useAuthClient,
  useConfig,
  Integration,
  isWebIntegration,
  useFtlMsgResolver,
  useSwitchIntegration,
} from '../../../models';
import {
  handleNavigation,
  ensureCanLinkAcountOrRedirect,
} from '../../Signin/utils';
import { toSigninFacts } from '../../Signin/routeSignin';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import {
  isSigninMachineEnabled,
  useAuthMachineFlow,
} from '../../../lib/auth-machine/flag';
import { isSigninAuthenticating } from '../../../lib/auth-machine/signin-slice';
import type { UseFxAStatusResult } from '../../../lib/hooks';
import {
  useMounted,
  useWebRedirect,
  useNavigateWithQuery,
} from '../../../lib/hooks';
import { useFinishOAuthFlowHandler } from '../../../lib/oauth/hooks';
import {
  StoredAccountData,
  storeAccountData,
  setCurrentAccount,
} from '../../../lib/storage-utils';
import { QueryParams } from '../../..';
import { queryParamsToMetricsContext } from '../../../lib/metrics';
import {
  isThirdPartyAuthCallbackIntegration,
  THIRD_PARTY_AUTH_CODE_VERIFIER_KEY,
  THIRD_PARTY_AUTH_NONCE_KEY,
  thirdPartyAuthSessionMarker,
} from '../../../models/integrations/third-party-auth-callback-integration';
import { AUTH_PROVIDER } from 'fxa-auth-client/browser';
import VerificationMethods from '../../../constants/verification-methods';
import VerificationReasons from '../../../constants/verification-reasons';
import { currentAccount } from '../../../lib/cache';
import { thirdPartyCallbackPhase } from './routing';

type LinkedAccountData = {
  uid: hexstring;
  sessionToken: hexstring;
  providerUid: hexstring;
  email: string;
  verificationMethod?: string;
};

const ThirdPartyAuthCallback = ({
  integration,
  flowQueryParams,
  useFxAStatusResult,
}: {
  integration: Integration;
  flowQueryParams?: QueryParams;
  useFxAStatusResult: UseFxAStatusResult;
}) => {
  const account = useAccount();
  const authClient = useAuthClient();
  const webRedirectCheck = useWebRedirect(integration.data.redirectTo);
  const location = useLocation();
  const navigate = useNavigate();
  const navigateWithQuery = useNavigateWithQuery();
  const switchIntegration = useSwitchIntegration();
  const ftlMsgResolver = useFtlMsgResolver();

  const { finishOAuthFlowHandler } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );

  const config = useConfig();
  const machine = useAuthMachine();
  const machineOn =
    isSigninAuthenticating(machine?.state) &&
    isSigninMachineEnabled(integration, location.search, config);
  const entryFlowOn = useAuthMachineFlow('entry');
  const entryMachineOn =
    entryFlowOn && machine?.state?.name === 'authenticating.thirdPartyCallback';
  const mounted = useMounted();

  const storeLinkedAccountData = useCallback(
    async (
      linkedAccount: LinkedAccountData,
      provider: AUTH_PROVIDER,
      needsVerification = false
    ) => {
      const accountData: StoredAccountData = {
        email: linkedAccount.email,
        uid: linkedAccount.uid,
        lastLogin: Date.now(),
        sessionToken: linkedAccount.sessionToken,
        verified: !needsVerification,
        sessionVerified: !needsVerification,
        metricsEnabled: true,
        // Lets the set-password page name the provider for this session
        thirdPartyAuth: {
          provider,
          session: thirdPartyAuthSessionMarker(linkedAccount.sessionToken),
        },
      };
      return storeAccountData(accountData);
    },
    []
  );

  /**
   * Navigate to the next page
   * if Sync based integration -> navigate to set password or sign-in
   * If browser login without keys -> navigate to settings
   * if OAuth web based integration -> verify OAuth and navigate to RP
   * if web redirect (SubPlat) -> navigate back to SubPlat
   * if neither -> navigate to settings
   */
  const performNavigation = useCallback(
    async (linkedAccount: LinkedAccountData, needsVerification = false) => {
      const isFirefoxNonSync = integration.isFirefoxNonSync();
      // Passwordless accounts that need keys (the request includes the Sync
      // scope) need to defer the browser login/OAuth messages
      // and let handleNavigation route to set_password.
      const deferKeysUntilPasswordSet = integration.wantsKeys();

      if (integration.isFirefoxNonSync() || integration.isSync()) {
        const ok = await ensureCanLinkAcountOrRedirect({
          email: linkedAccount.email,
          uid: linkedAccount.uid,
          ftlMsgResolver,
          navigateWithQuery,
        });
        if (!ok) {
          return;
        }
      }

      const navigationOptions = {
        navigate,
        email: linkedAccount.email,
        signinData: {
          uid: linkedAccount.uid,
          sessionToken: linkedAccount.sessionToken,
          emailVerified: !needsVerification,
          sessionVerified: !needsVerification,
          verificationMethod: needsVerification
            ? VerificationMethods.TOTP_2FA
            : undefined,
          verificationReason: needsVerification
            ? VerificationReasons.SIGN_IN
            : undefined,
        },
        integration,
        redirectTo:
          isWebIntegration(integration) && webRedirectCheck?.isValid
            ? integration.data.redirectTo
            : '',
        finishOAuthFlowHandler,
        queryParams: location.search,
        isSignInWithThirdPartyAuth: true,
        // Non-Sync browser services that don't request the Sync scope sign in to
        // the browser immediately because they don't need keys. For passwordless accounts, we must
        // defer browser login/OAuth messages until after the user sets a
        // password and keys are available.
        handleFxaLogin: isFirefoxNonSync && !deferKeysUntilPasswordSet,
        handleFxaOAuthLogin: isFirefoxNonSync && !deferKeysUntilPasswordSet,
        authClient,
      };

      // After the user leaves the page, the machine can ignore or misread the event, so the legacy call runs.
      const { error: navError } =
        machineOn && mounted.current
          ? await machine.send(
              { type: 'SIGNIN_OK', facts: toSigninFacts(navigationOptions) },
              navigationOptions
            )
          : await handleNavigation(navigationOptions);

      if (navError) {
        // TODO validate what should happen here
        navigateWithQuery('/');
      }
    },
    [
      finishOAuthFlowHandler,
      integration,
      location.search,
      navigate,
      navigateWithQuery,
      webRedirectCheck,
      ftlMsgResolver,
      authClient,
      machine,
      machineOn,
      mounted,
    ]
  );

  const verifyThirdPartyAuthResponse = useCallback(async () => {
    if (!isThirdPartyAuthCallbackIntegration(integration)) {
      return;
    }

    const {
      code: thirdPartyOAuthCode,
      provider,
      iss,
    } = integration.thirdPartyAuthParams();

    // Redeem only a code from a flow this tab started (login CSRF).
    const nonce = sessionStorage.getItem(THIRD_PARTY_AUTH_NONCE_KEY);
    sessionStorage.removeItem(THIRD_PARTY_AUTH_NONCE_KEY);
    // The oidc flow also left its PKCE code_verifier in this tab. An oidc
    // code is redeemed only with it, and it only with an oidc code.
    const codeVerifier =
      sessionStorage.getItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY) ?? undefined;
    sessionStorage.removeItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY);

    const phase = thirdPartyCallbackPhase({
      isCallbackIntegration: true,
      hasCode: !!thirdPartyOAuthCode,
      storedNonce: nonce,
      getStateNonce: () => integration.getStateNonce(),
    });

    if (phase === 'bad-nonce') {
      navigateWithQuery('/');
      return;
    }

    if (phase !== 'redeem' || !thirdPartyOAuthCode) {
      return;
    }

    if ((provider === AUTH_PROVIDER.OIDC) !== !!codeVerifier) {
      navigateWithQuery('/');
      return;
    }

    try {
      const fxaParams = integration.getFxAParams();

      // Extract relayed fxa parameters
      const params = new URLSearchParams(fxaParams || '');
      const flowId = params.get('flowId') || params.get('flow_id') || undefined;
      const flowBeginTime =
        params.get('flowBeginTime') ||
        params.get('flow_begin_time') ||
        undefined;
      const originalService =
        params.get('service') || params.get('client_id') || undefined;
      const linkedAccount: LinkedAccountData =
        await account.verifyAccountThirdParty(
          thirdPartyOAuthCode,
          provider,
          originalService,
          queryParamsToMetricsContext({
            ...((flowQueryParams as Record<string, string>) || {}),
            ...Object.fromEntries(params.entries()),
            // Important be sure to overwrite current flowQueryParams with provided fxa parameters.
            // If we don't do this, we will lose metrics.
            flowId,
            flowBeginTime,
          }),
          provider === AUTH_PROVIDER.OIDC ? { codeVerifier, iss } : undefined
        );

      const totpRequired =
        linkedAccount.verificationMethod === VerificationMethods.TOTP_2FA;

      await storeLinkedAccountData(linkedAccount, provider, totpRequired);

      setCurrentAccount(linkedAccount.uid);

      if (entryMachineOn && mounted.current) {
        // The event has no effects, so a failure must not stop the sign-in.
        await machine.send({ type: 'THIRD_PARTY_VERIFIED' }).catch(() => {});
      }

      // Switch from the ThirdPartyAuthCallbackIntegration to the one the relayed params describe.
      switchIntegration(
        `/post_verify/third_party_auth/callback${fxaParams.toString()}`
      );
    } catch (error) {
      // TODO validate what should happen here
      navigateWithQuery('/');
    }
  }, [
    account,
    entryMachineOn,
    flowQueryParams,
    integration,
    machine,
    mounted,
    navigateWithQuery,
    storeLinkedAccountData,
    switchIntegration,
  ]);

  const navigateNext = useCallback(
    async (linkedAccount: LinkedAccountData) => {
      let totp;
      try {
        totp = await authClient.checkTotpTokenExists(
          linkedAccount.sessionToken
        );
      } catch (error) {
        // The stored session token can be invalid by now (errno 110). Send
        // the user back to sign in rather than leaving them on the spinner.
        navigateWithQuery('/');
        return;
      }

      performNavigation(linkedAccount, totp.verified);
    },
    [performNavigation, authClient, navigateWithQuery]
  );

  // Ensure we only attempt to verify third party auth creds once
  const isVerifyThirdPartyAuth = useRef(false);
  useEffect(() => {
    if (isVerifyThirdPartyAuth.current) {
      return;
    }
    if (isThirdPartyAuthCallbackIntegration(integration)) {
      isVerifyThirdPartyAuth.current = true;

      // Synchronous, so a malformed state throws to the error boundary.
      if (integration.getError()) {
        sessionStorage.removeItem(THIRD_PARTY_AUTH_NONCE_KEY);
        sessionStorage.removeItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY);
        const fxaParams = integration.getFxAParams();
        return switchIntegration(`/${fxaParams.toString()}`);
      }

      verifyThirdPartyAuthResponse();
    }
  }, [integration, verifyThirdPartyAuthResponse, switchIntegration]);

  // Once we have verified the third party auth, navigate to the next page
  const isVerifyFxAAuth = useRef(false);
  useEffect(() => {
    // wantsKeys() can change when the browser answers fxa_status.
    if (
      isVerifyFxAAuth.current ||
      useFxAStatusResult.fxaStatusState === 'pending'
    ) {
      return;
    }

    const currentData = currentAccount() as LinkedAccountData;
    if (
      integration &&
      !isThirdPartyAuthCallbackIntegration(integration) &&
      thirdPartyCallbackPhase({
        isCallbackIntegration: false,
        hasSessionToken: !!currentData?.sessionToken,
      }) === 'navigate-next'
    ) {
      isVerifyFxAAuth.current = true;
      navigateNext(currentData);
    }
  }, [integration, navigateNext, useFxAStatusResult.fxaStatusState]);

  return <AppLayout cmsInfo={integration.getCmsInfo()} loading />;
};

export default ThirdPartyAuthCallback;
