/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import {
  useEmailBouncePolling,
  useNavigateWithQuery,
  useOAuthFlowRecovery,
} from '../../../lib/hooks';
import { currentAccount } from '../../../lib/cache';
import {
  useFinishOAuthFlowHandler,
  useOAuthKeysCheck,
} from '../../../lib/oauth/hooks';
import {
  Integration,
  isOAuthNativeIntegration,
  useAuthClient,
  useFtlMsgResolver,
  useSensitiveDataClient,
} from '../../../models';
import ConfirmSignupCode from '.';
import { LocationState } from './interfaces';
import OAuthDataError from '../../../components/OAuthDataError';
import { QueryParams } from '../../..';
import GleanMetrics from '../../../lib/glean';
import AppLayout from '../../../components/AppLayout';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../../lib/auth-machine/flag';
import { useMachineSend } from '../../../lib/auth-machine/useMachineSend';
import type { FxAStatusState } from '../../../lib/hooks/useFxAStatus';

function getAccountInfo(
  emailFromLocationState?: string,
  sessionTokenFromLocationState?: string,
  uidFromLocationState?: string
) {
  let email = emailFromLocationState;
  let sessionToken = sessionTokenFromLocationState;
  let uid = uidFromLocationState;
  // only read from local storage if email isn't provided via router state
  if (!email || !sessionToken || !uid) {
    const storedLocalAccount = currentAccount();
    email = storedLocalAccount?.email;
    sessionToken = storedLocalAccount?.sessionToken;
    uid = storedLocalAccount?.uid;
  }
  return { email, sessionToken, uid };
}

const SignupConfirmCodeContainer = ({
  integration,
  flowQueryParams,
  setCurrentSplitLayout,
  fxaStatusState,
}: {
  integration: Integration;
  flowQueryParams: QueryParams;
  setCurrentSplitLayout?: (value: boolean) => void;
  fxaStatusState?: FxAStatusState;
}) => {
  const authClient = useAuthClient();
  const sensitiveDataClient = useSensitiveDataClient();
  const ftlMsg = useFtlMsgResolver();
  const { keyFetchToken, unwrapBKey } = sensitiveDataClient.AuthData || {};

  const { oAuthKeysCheckError } = useOAuthKeysCheck(
    integration,
    keyFetchToken,
    unwrapBKey
  );

  // Hook to recover OAuth flow after page refresh or browser crash
  const { isRecovering, recoveryFailed, attemptOAuthFlowRecovery } =
    useOAuthFlowRecovery(integration);

  const location = useLocation() as ReturnType<typeof useLocation> & {
    state: LocationState;
  };
  const {
    origin,
    selectedNewsletterSlugs: newsletterSlugs,
    offeredSyncEngines,
    declinedSyncEngines,
    sessionToken: sessionTokenFromLocationState,
    email: emailFromLocationState,
    uid: uidFromLocationState,
  } = location.state || {};
  const navigateWithQuery = useNavigateWithQuery();
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('signup');
  // Stable, so an effect does not run again when its own send changes the state.
  const sendToMachine = useMachineSend(machineOn && !!machine?.state);

  // If a user tries to signin and they haven't verified their account yet, we pass
  // this state through router state and redirect here. Otherwise, we read from localStorage.
  const { email, sessionToken, uid } = getAccountInfo(
    emailFromLocationState,
    sessionTokenFromLocationState,
    uidFromLocationState
  );

  const { finishOAuthFlowHandler, oAuthDataError } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );

  // Poll for hard bounces registered in database for the entered email.
  // Previously, we checked if the account was deleted, and assumed
  // that implied the email bounced/was invalid.
  const hasHardBounce = useEmailBouncePolling(email, authClient);

  const [recoveryAttempted, setRecoveryAttempted] = useState<boolean>(false);

  // Attempt OAuth flow recovery for Firefox/Sync when state is missing or keys are lost
  useEffect(() => {
    const shouldAttemptRecovery =
      !recoveryAttempted &&
      isOAuthNativeIntegration(integration) &&
      (!uid ||
        !sessionToken ||
        !email ||
        // After a reload, wantsKeys() can change when the browser answers fxa_status.
        (oAuthKeysCheckError && fxaStatusState !== 'pending'));

    if (shouldAttemptRecovery) {
      setRecoveryAttempted(true);
      attemptOAuthFlowRecovery();
    }
  }, [
    recoveryAttempted,
    integration,
    uid,
    sessionToken,
    email,
    oAuthKeysCheckError,
    fxaStatusState,
    attemptOAuthFlowRecovery,
  ]);

  // Handle recovery failure - navigate to signin with error message
  useEffect(() => {
    if (recoveryFailed) {
      const localizedErrorMessage = ftlMsg.getMsg(
        'signin-recovery-error',
        'Something went wrong. Please sign in again.'
      );
      sendToMachine({
        type: 'OAUTH_RECOVERY_FAILED',
        localizedErrorMessage,
      }).then(({ handled }) => {
        if (!handled) {
          navigateWithQuery('/signin', {
            state: { localizedErrorMessage },
          });
        }
      });
    }
  }, [recoveryFailed, ftlMsg, navigateWithQuery, sendToMachine]);

  // Handle email bounces
  useEffect(() => {
    if (hasHardBounce) {
      sendToMachine({ type: 'EMAIL_BOUNCED', email }).then(({ handled }) => {
        if (handled) return;
        const hasBounced = true;
        // if arriving from signup, return to '/' and allow user to signup with another email
        if (origin === 'signup') {
          navigateWithQuery('/', {
            state: {
              hasBounced,
              prefillEmail: email,
            },
          });
        } else {
          // if not arriving from signup, redirect to signin_bounced for support info
          navigateWithQuery('/signin_bounced');
        }
      });
    }
  }, [hasHardBounce, origin, navigateWithQuery, email, sendToMachine]);

  // Redirect from an effect rather than during render. A concurrent root
  // commits asynchronously, so a render-phase navigation races the commit.
  // Each guard below mirrors the early-return chain in the render body so the
  // two effects stay mutually exclusive, as the sequential returns were.
  useEffect(() => {
    if (
      integration &&
      !isRecovering &&
      (!uid || !sessionToken || !email) &&
      !isOAuthNativeIntegration(integration)
    ) {
      // For OAuth Native flows, recovery is attempted instead.
      sendToMachine({ type: 'ACCOUNT_MISSING' }).then(({ handled }) => {
        if (!handled) navigateWithQuery('/');
      });
    }
  }, [
    integration,
    isRecovering,
    uid,
    sessionToken,
    email,
    navigateWithQuery,
    sendToMachine,
  ]);

  useEffect(() => {
    if (
      integration &&
      !isRecovering &&
      uid &&
      sessionToken &&
      email &&
      !oAuthDataError &&
      oAuthKeysCheckError &&
      !isOAuthNativeIntegration(integration) &&
      (!keyFetchToken || !unwrapBKey)
    ) {
      const localizedErrorMessage = ftlMsg.getMsg(
        'signin-code-expired-error',
        'Code expired. Please sign in again.'
      );
      sendToMachine({ type: 'KEYS_LOST', localizedErrorMessage }).then(
        ({ handled }) => {
          if (!handled) {
            navigateWithQuery('/signin', { state: { localizedErrorMessage } });
          }
        }
      );
    }
  }, [
    integration,
    isRecovering,
    uid,
    sessionToken,
    email,
    oAuthDataError,
    oAuthKeysCheckError,
    keyFetchToken,
    unwrapBKey,
    ftlMsg,
    navigateWithQuery,
    sendToMachine,
  ]);

  const cmsInfo = integration?.getCmsInfo();
  const splitLayout = cmsInfo?.SignupConfirmCodePage?.splitLayout;

  // Show loading while attempting OAuth flow recovery
  if (isRecovering) {
    return (
      <AppLayout
        {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
      />
    );
  }

  if (!uid || !sessionToken || !email) {
    // Redirect (non-OAuth Native) and recovery (OAuth Native) both run from
    // effects above; render loading until one of them lands.
    return (
      <AppLayout
        {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
      />
    );
  }

  if (oAuthDataError) {
    return (
      <OAuthDataError
        error={oAuthDataError}
        gleanMetric={GleanMetrics.signupConfirmation.error}
      />
    );
  }
  if (oAuthKeysCheckError) {
    // For OAuth Native flows, recovery was already attempted above
    if (isOAuthNativeIntegration(integration)) {
      // Recovery should have redirected; show loading while that happens
      return (
        <AppLayout
          {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
        />
      );
    }
    if (!keyFetchToken || !unwrapBKey) {
      // Redirect to /signin runs from an effect above.
      return (
        <AppLayout
          {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
        />
      );
    }
    return (
      <OAuthDataError
        error={oAuthKeysCheckError}
        gleanMetric={GleanMetrics.signupConfirmation.error}
      />
    );
  }

  return (
    <ConfirmSignupCode
      {...{
        uid,
        email,
        sessionToken,
        integration,
        finishOAuthFlowHandler,
        newsletterSlugs,
        offeredSyncEngines,
        declinedSyncEngines,
        keyFetchToken,
        unwrapBKey,
        flowQueryParams,
        origin,
        setCurrentSplitLayout,
      }}
    />
  );
};
export default SignupConfirmCodeContainer;
