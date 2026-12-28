/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useLocation } from 'react-router';

import {
  useValidatedQueryParams,
  useNavigateWithQuery,
} from '../../../lib/hooks';
import {
  Integration,
  isOAuthIntegration,
  useAlertBar,
  useAuthClient,
  useConfig,
  useFtlMsgResolver,
  useSensitiveDataClient,
} from '../../../models';
import { KeyStretchExperiment } from '../../../models/experiments';

import CompleteResetPassword from '.';
import {
  AccountResetData,
  CompleteResetPasswordLocationState,
} from './interfaces';
import GleanMetrics from '../../../lib/glean';
import firefox, {
  FxALoginSignedInUserRequest,
} from '../../../lib/channels/firefox';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import { storeAccountData } from '../../../lib/storage-utils';
import { sessionToken } from '../../../lib/cache';
import {
  updateBasicAccountData,
  updateExtendedAccountState,
} from '../../../lib/account-storage';
import { createRecoveryKeyWithReauth } from '../../../lib/recovery-key';
import { getNewPasswordCredentials } from '../../../lib/crypto/password-credentials';
import { SETTINGS_PATH } from '../../../constants';
import { LocationState } from '../../Signin/interfaces';
import { useFinishOAuthFlowHandler } from '../../../lib/oauth/hooks';
import OAuthDataError from '../../../components/OAuthDataError';
import { shouldShowPasskeyResetOption } from '../../../lib/passkeys';
import { routeAfterResetComplete } from '../../../lib/auth-machine/reset';
import { useMounted } from '../../../lib/hooks/useMounted';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../../lib/auth-machine/flag';

// This component is used for both /complete_reset_password and /account_recovery_reset_password routes
// for easier maintenance

const CompleteResetPasswordContainer = ({
  integration,
}: {
  integration: Integration;
}) => {
  const keyStretchExperiment = useValidatedQueryParams(KeyStretchExperiment);

  const alertBar = useAlertBar();
  const config = useConfig();
  const ftlMsgResolver = useFtlMsgResolver();
  const navigateWithQuery = useNavigateWithQuery();
  const location = useLocation();
  const sensitiveDataClient = useSensitiveDataClient();
  const authClient = useAuthClient();
  const { finishOAuthFlowHandler, oAuthDataError } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );
  const isOAuth = isOAuthIntegration(integration);
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('reset');
  const mounted = useMounted();

  // A submit keeps the state name of the render that started it; the ref holds the current one.
  const submitState = machineOn ? machine?.state?.name : undefined;
  const currentState = useRef(submitState);
  useLayoutEffect(() => {
    currentState.current = submitState;
  });
  const isOnSubmitState = () =>
    !!submitState && mounted.current && currentState.current === submitState;

  const [errorMessage, setErrorMessage] = useState('');

  // Navigate from an effect; a render-phase navigation races the commit.
  // Compute all redirect conditions before the early return so hooks
  // are always called in the same order.
  const stateFields = location.state as Record<string, any> | null;
  const hasConfirmedRecoveryKeyEarly = !!(
    stateFields?.accountResetToken &&
    stateFields?.email &&
    sensitiveDataClient.DecryptedRecoveryKeyData?.kB &&
    stateFields?.recoveryKeyId
  );
  const isResetWithoutRecoveryKeyEarly = !!(
    stateFields?.code && stateFields?.token
  );
  const shouldRedirectToReset =
    !location.state ||
    !(hasConfirmedRecoveryKeyEarly || isResetWithoutRecoveryKeyEarly);
  useEffect(() => {
    if (shouldRedirectToReset) {
      navigateWithQuery('/reset_password', { replace: true });
    }
  }, [shouldRedirectToReset, navigateWithQuery]);

  if (!location.state) {
    return null;
  }

  const {
    code,
    email,
    token,
    accountResetToken,
    emailToHashWith,
    recoveryKeyId,
    recoveryKeyExists,
    estimatedSyncDeviceCount,
    hasPasskey,
    hasPasskeyWraps,
  } = location.state as CompleteResetPasswordLocationState;

  const kB = sensitiveDataClient.DecryptedRecoveryKeyData?.kB;

  const hasConfirmedRecoveryKey = !!(
    accountResetToken &&
    email &&
    kB &&
    recoveryKeyId
  );

  const isResetWithoutRecoveryKey = !!(code && token);

  const isSyncUser =
    integration.isSync() ||
    (estimatedSyncDeviceCount && estimatedSyncDeviceCount > 0);

  // Gate the passkey footer on whether this flow is a Sync sign-in (the requested
  // service), not on sync-device history: a passkey is a valid alternative for a
  // non-Sync reset even when the account has Sync data on other devices.
  const showPasskeyOption = shouldShowPasskeyResetOption(config, {
    hasPasskey,
    hasPasskeyWraps,
    serviceRequiresKeys: integration.isSync(),
    requireHasPasskey: true,
  });

  const signinSuccessBanner = (
    usedRecoveryKey: boolean
  ): LocationState['successBanner'] => ({
    localizedSuccessBannerHeading: ftlMsgResolver.getMsg(
      'reset-password-complete-banner-heading',
      'Your password has been reset.'
    ),
    ...(usedRecoveryKey && {
      localizedSuccessBannerDescription: ftlMsgResolver.getMsg(
        'reset-password-complete-banner-message',
        'Don’t forget to generate a new account recovery key from your Mozilla account settings to prevent future sign-in issues.'
      ),
    }),
  });

  const integrationFacts = {
    isOAuth,
    isSync: integration.isSync(),
    isFirefoxNonSync: integration.isFirefoxNonSync(),
    isFirefoxMobileClient: integration.isFirefoxMobileClient(),
  };

  const getFxaLoginRequest = (
    accountResetData: AccountResetData
  ): FxALoginSignedInUserRequest => ({
    authAt: accountResetData.authAt,
    email,
    sessionToken: accountResetData.sessionToken,
    uid: accountResetData.uid,
    verified: accountResetData.sessionVerified,
    // Do not send these values if OAuth. Mobile doesn't care about this message, and
    // sending these values can cause intermittent sync disconnect issues in oauth desktop.
    ...(!isOAuth && {
      // keyFetchToken and unwrapBKey should always exist if Sync integration
      keyFetchToken: accountResetData.keyFetchToken,
      unwrapBKey: accountResetData.unwrapBKey,
    }),
    services: integration.getWebChannelServices(),
  });

  const finishReset = async (
    accountResetData: AccountResetData,
    usedRecoveryKey: boolean,
    emailToUse: string
  ) => {
    const route = routeAfterResetComplete({
      usedRecoveryKey,
      sessionVerified: accountResetData.sessionVerified,
      ...integrationFacts,
    });

    if (route === '/reset_password_verified') {
      sensitiveDataClient.AccountResetData = {
        keyFetchToken: accountResetData.keyFetchToken,
        unwrapBKey: accountResetData.unwrapBKey,
      };
    }

    if (machine && isOnSubmitState()) {
      await machine.send({
        type: 'PASSWORD_RESET_OK',
        sessionVerified: accountResetData.sessionVerified,
        ...integrationFacts,
        successBanner: signinSuccessBanner(usedRecoveryKey),
      });
      return;
    }

    switch (route) {
      case '/signin':
        // An unverified session (e.g., 2FA is required) must sign in again
        return navigateWithQuery('/signin', {
          replace: true,
          state: {
            email,
            successBanner: signinSuccessBanner(usedRecoveryKey),
          } as LocationState,
        });
      case '/reset_password_with_recovery_key_verified':
        return navigateWithQuery(route, {
          replace: true,
          state: { email: emailToUse },
        });
      case '/reset_password_verified':
        // For verified users with OAuth integration, navigate to confirmation page then to the relying party
        return navigateWithQuery(route, { replace: true });
      case '/settings':
        // For web integration and sync/relay/smart window navigate to settings
        // Sync users will see an account recovery key promotion banner in settings
        // if they don't have one configured
        alertBar.success(
          ftlMsgResolver.getMsg(
            'reset-password-complete-header',
            'Your password has been reset'
          )
        );
        return navigateWithQuery(SETTINGS_PATH, { replace: true });
    }
  };

  const resetPasswordWithRecoveryKey = async (
    accountResetToken: string,
    emailToUse: string,
    kB: string,
    newPassword: string,
    recoveryKeyId: string
  ): Promise<AccountResetData> => {
    const accountResetData = await authClient.resetPasswordWithRecoveryKey(
      accountResetToken,
      { primary: emailToUse, original: emailToUse },
      newPassword,
      recoveryKeyId,
      { kB },
      {
        sessionToken: true,
        keys: true,
        isFirefoxMobileClient: integration.isFirefoxMobileClient(),
      }
    );

    if (accountResetData.sessionToken) {
      sessionToken(accountResetData.sessionToken);
      updateBasicAccountData({
        sessionVerified: accountResetData.sessionVerified,
      });
    }

    return accountResetData;
  };

  const resetPasswordWithoutRecoveryKey = async (
    code: string,
    emailToUse: string,
    newPassword: string,
    token: string,
    includeRecoveryKeyPrompt: boolean
  ): Promise<AccountResetData> => {
    const { accountResetToken } = await authClient.passwordForgotVerifyCode(
      code,
      token
    );
    const { v1, v2Payload } = await getNewPasswordCredentials(
      emailToUse,
      newPassword,
      keyStretchExperiment.queryParamModel.isV2(config)
    );
    const accountReset = await authClient.accountResetAuthPW(
      v1.authPW,
      accountResetToken,
      v2Payload,
      { sessionToken: true, keys: true, includeRecoveryKeyPrompt }
    );

    return {
      ...accountReset,
      unwrapBKey: v1.unwrapBKey,
    };
  };

  const notifyClientOfSignin = async (accountResetData: AccountResetData) => {
    // Users will not be verified if they have 2FA. If this is the case, users are
    // taken back to `/signin`, where they can sign in with 2FA and login to Sync.
    if (!accountResetData.sessionVerified) {
      return;
    }

    storeAccountData({
      uid: accountResetData.uid,
      email,
      lastLogin: Date.now(),
      sessionToken: accountResetData.sessionToken,
      verified: accountResetData.sessionVerified,
      sessionVerified: accountResetData.sessionVerified,
    });

    // The machine finishes a reset only in the state that started it; otherwise the legacy code runs.
    if (machine && isOnSubmitState()) {
      const { uid, sessionToken, keyFetchToken, unwrapBKey } = accountResetData;
      const { error } = await machine.send(
        { type: 'RESET_SESSION_VERIFIED', ...integrationFacts },
        {
          uid,
          sessionToken,
          keyFetchToken,
          unwrapBKey,
          fxaLogin: getFxaLoginRequest(accountResetData),
        }
      );
      if (error) {
        setErrorMessage(getLocalizedErrorMessage(ftlMsgResolver, error));
      }
      return;
    }

    // This handles the sync desktop v3 case and the sync oauth_webchannel_v1 case.
    // Other oauth flows are handled in the next step.
    if (integration.isSync() || integration.isFirefoxNonSync()) {
      firefox.fxaLoginSignedInUser(getFxaLoginRequest(accountResetData));

      if (isOAuth) {
        // `scope` is the server-resolved scope per ADR 0049, only
        // forwarded to Firefox via fxaOAuthLogin; ignored otherwise.
        const { error, redirect, code, state, scope } =
          await finishOAuthFlowHandler(
            accountResetData.uid,
            accountResetData.sessionToken,
            accountResetData.keyFetchToken,
            accountResetData.unwrapBKey
          );

        if (error) {
          const localizedBannerMessage = getLocalizedErrorMessage(
            ftlMsgResolver,
            error
          );
          setErrorMessage(localizedBannerMessage);
          return;
        }
        // Mobile will close the web view
        firefox.fxaOAuthLogin({
          action: 'signin',
          code,
          redirect,
          state,
          scope,
          services: integration.getWebChannelServices(),
        });
      }
    }
  };

  const submitNewPassword = async (newPassword: string) => {
    try {
      // The `emailToHashWith` option is returned by the auth-server to let the front-end
      // know what to hash the new password with. This is important in the scenario where a user
      // has changed their primary email address. In this case, they must still hash with the
      // account's original email because this will maintain backwards compatibility with
      // how account password hashing works previously.
      const emailToUse = emailToHashWith || email;

      if (hasConfirmedRecoveryKey) {
        GleanMetrics.passwordReset.recoveryKeyCreatePasswordSubmit();
        const accountResetData = await resetPasswordWithRecoveryKey(
          accountResetToken,
          emailToUse,
          kB,
          newPassword,
          recoveryKeyId
        );

        // TODO add frontend Glean event for successful reset?
        await notifyClientOfSignin(accountResetData);

        // Mobile will automatically close the web view after notifyClientOfSignin
        // is called. We don't want to automatically generate a recovery key for these
        // users because they won't be able to see it.
        if (!integration.isFirefoxMobileClient()) {
          sensitiveDataClient.AccountResetData = accountResetData;

          // we cannot create a new recovery key if the session is not verified
          if (accountResetData.sessionVerified) {
            let recoveryKey: Uint8Array | undefined;
            try {
              recoveryKey = await createRecoveryKeyWithReauth(authClient, {
                uid: accountResetData.uid,
                sessionToken: accountResetData.sessionToken,
                credentials: { password: newPassword },
              });
            } catch {
              // The password is already reset; continue without a new key.
            }
            // Without NewRecoveryKeyData the next page skips the new-key step.
            sensitiveDataClient.NewRecoveryKeyData = recoveryKey && {
              recoveryKey,
            };
            // The reset deleted the key it used, so only a new key can exist.
            updateExtendedAccountState(
              {
                recoveryKey: {
                  exists: !!recoveryKey,
                  estimatedSyncDeviceCount,
                },
              },
              accountResetData.uid
            );
          }
        }
        await finishReset(accountResetData, true, emailToUse);
      } else if (isResetWithoutRecoveryKey) {
        const reason = recoveryKeyExists ? 'with key' : 'without key';
        GleanMetrics.passwordReset.createNewSubmit({ event: { reason } });
        const includeRecoveryKeyPrompt = !!isSyncUser;
        const accountResetData = await resetPasswordWithoutRecoveryKey(
          code,
          emailToUse,
          newPassword,
          token,
          includeRecoveryKeyPrompt
        );
        // TODO add frontend Glean event for successful reset?
        await notifyClientOfSignin(accountResetData);

        // DO NOT REMOVE THIS MAKES THE NAVIGATION WORK
        // Despite all the awaiting in the code path, the signed in state in
        // the apollo client cache does not seem to update before the re-render
        // from the navigate call.
        await new Promise((resolve) => setTimeout(resolve, 0));
        await finishReset(accountResetData, false, emailToUse);
      }
    } catch (err) {
      const localizedBannerMessage = getLocalizedErrorMessage(
        ftlMsgResolver,
        err
      );
      setErrorMessage(localizedBannerMessage);
    }
  };

  if (oAuthDataError) {
    return <OAuthDataError error={oAuthDataError} />;
  }

  // The redirect effect only runs after commit, so return rather than mount an
  // invalid reset form for a frame. Below the OAuth error, which outranked this
  // in the render order it replaced.
  if (shouldRedirectToReset) {
    return null;
  }

  return (
    <CompleteResetPassword
      {...{
        email,
        errorMessage,
        submitNewPassword,
        hasConfirmedRecoveryKey,
        recoveryKeyExists,
        estimatedSyncDeviceCount,
        showPasskeyOption,
      }}
      integration={integration}
      locationState={location.state as CompleteResetPasswordLocationState}
    />
  );
};

export default CompleteResetPasswordContainer;
