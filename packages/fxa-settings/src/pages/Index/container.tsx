/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as Sentry from '@sentry/browser';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';

import { isSigninEmail } from '../../lib/validation';

import { firefox } from '../../lib/channels/firefox';
import {
  AuthUiError,
  AuthUiErrorNos,
  AuthUiErrors,
} from '../../lib/auth-errors/auth-errors';
import { useAuthMachineFlow } from '../../lib/auth-machine/flag';
import { useMounted } from '../../lib/hooks/useMounted';
import { useAuthMachine } from '../../lib/auth-machine/useAuthMachine';
import {
  currentAccount,
  findAccountByEmail,
  lastStoredAccount,
} from '../../lib/cache';
import { checkEmailDomain } from '../../lib/email-domain-validator';
import { getLocalizedErrorMessage } from '../../lib/error-utils';
import GleanMetrics from '../../lib/glean';
import { useValidatedQueryParams, useNavigateWithQuery } from '../../lib/hooks';
import { ModelValidationErrors } from '../../lib/model-data';
import { AuthError } from '../../lib/oauth';
import { queryParamsToMetricsContext } from '../../lib/metrics';

import {
  isOAuthNativeIntegration,
  isProbablyFirefox,
  PairingAuthorityIntegration,
  useAuthClient,
  useConfig,
  useFtlMsgResolver,
} from '../../models';
import { isOAuthWebIntegration } from '../../models/integrations/oauth-web-integration';
import { isUnsupportedContext } from '../../models/integrations/utils';
import { IndexQueryParams } from '../../models/pages/index';
import { persistAccount, setCurrentAccount } from '../../lib/storage-utils';

import Index from '.';
import { getLocalizedEmailValidationErrorMessage } from './errorMessageMapper';
import { IndexContainerProps, LocationState } from './interfaces';
import {
  decideEmailFirstDestination,
  decideIndexMount,
  emailFirstCanLinkPrompt,
  newAccountEmailError,
} from './routing';
import { hardNavigate } from 'fxa-react/lib/utils';
import { isMobileDevice } from '../../lib/utilities';
import AppLayout from '../../components/AppLayout';
import { IntegrationType } from '../../models/integrations/integration';
import { useFinishOAuthFlowHandler } from '../../lib/oauth/hooks';

const IndexContainer = ({
  integration,
  serviceName,
  flowQueryParams,
  useFxAStatusResult,
  setCurrentSplitLayout,
}: IndexContainerProps) => {
  const authClient = useAuthClient();
  const config = useConfig();
  const ftlMsgResolver = useFtlMsgResolver();
  const navigateWithQuery = useNavigateWithQuery();
  const location = useLocation() as ReturnType<typeof useLocation> & {
    state?: LocationState;
  };
  const { finishOAuthFlowHandler } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );

  const [errorBannerMessage, setErrorBannerMessage] = useState(
    location.state?.localizedErrorFromLocationState || ''
  );
  const [successBannerMessage, setSuccessBannerMessage] = useState('');
  const [tooltipErrorMessage, setTooltipErrorMessage] = useState('');

  // Cancelled on first user interaction so an in-flight auto-submit can't
  // override the navigation the user chose. Ref (not state) — flipping
  // shouldn't trigger a re-render.
  const shouldAttemptAutoSubmit = useRef(true);
  const disableAutoSubmit = useCallback(() => {
    shouldAttemptAutoSubmit.current = false;
  }, []);
  const [isLoading, setIsLoading] = useState(true);

  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('entry');
  const machineSend = machineOn && machine?.state ? machine.send : undefined;
  // Stays 'idle' when the machine is off.
  const machineEmailCheck = useRef<'idle' | 'pending' | 'done'>('idle');
  const mounted = useMounted();
  // After ACCOUNT_STATUS or a page change the machine is in the state of another route, so use the legacy path.
  const isMachineOnPage = useCallback(
    () => machineEmailCheck.current !== 'done' && mounted.current,
    [mounted]
  );

  const { queryParamModel, validationError } = useValidatedQueryParams(
    IndexQueryParams,
    // There is some concern that RPs or sub plat might not be validating emails
    // before sending them to us. Rather than fail hard here, let's monitor the
    // situation. Users should still be able to correct a bad email via the UI.
    false
  );

  const clearEmailParams = () => {
    // Clean up the URL to avoid repeat validation, since we already know this param is invalid
    const url = new URL(window.location.href);
    url.searchParams.delete('email');
    url.searchParams.delete('login_hint');
    window.history.replaceState({}, '', url.toString());
  };

  useEffect(() => {
    // Since it's debatable as to whether or not we want to let potentially bogus
    // email / loginHints through... For now, let's log it so we can keep tabs on
    // the potential impact.
    if (validationError instanceof ModelValidationErrors) {
      console.warn(validationError);
      Sentry.captureException(validationError, {
        tags: {
          source: 'IndexContainer',
          condition: validationError.condition,
          clientId: integration.getClientId(),
        },
      });

      clearEmailParams();
    }
  }, [validationError, integration]);

  const {
    prefillEmail,
    deleteAccountSuccess,
    deleteSyncDataSuccess,
    deleteSyncDataDevicesStillSignedIn,
    hasBounced,
    emailRequired,
  } = location.state || {};

  // sessionToken is dropped unless verified===true; the browser's flag can be
  // stale (no follow-up fxaLogin after SyncOAuth token-code), so we re-prompt.
  const [browserUserChecked, setBrowserUserChecked] = useState(false);
  useEffect(() => {
    if (browserUserChecked) {
      return;
    }
    if (currentAccount() || lastStoredAccount() || !isProbablyFirefox()) {
      setBrowserUserChecked(true);
      return;
    }
    let cancelled = false;
    (async () => {
      const userFromBrowser = await firefox.requestSignedInUser(
        integration.data?.context || '',
        false,
        integration.data?.service || ''
      );
      if (cancelled) {
        return;
      }
      if (userFromBrowser?.uid && userFromBrowser.email) {
        const { uid, email, sessionToken, verified } = userFromBrowser;
        persistAccount({
          uid,
          email,
          lastLogin: Date.now(),
          ...(verified === true ? { sessionToken } : {}),
        });
        setCurrentAccount(uid);
      }
      setBrowserUserChecked(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [browserUserChecked, integration]);

  // Only used for suggestedEmail; handleSuccessNavigation reads fresh from
  // localStorage to avoid stale closures when checking session state.
  const cachedAccount = currentAccount() || lastStoredAccount();

  // Send the first OTP code here, so a blocked request is reported on the email
  // form instead of on the code page, which offers no way forward. Returns true
  // when the code was sent. Other failures return false and fall through to the
  // code page, which sends again and reports them.
  const sendPasswordlessCode = useCallback(
    async (email: string) => {
      const clientId = integration.getClientId();
      try {
        await authClient.passwordlessSendCode(email, {
          clientId,
          service: integration.getService(),
          metricsContext: {
            ...queryParamsToMetricsContext(flowQueryParams),
            clientId,
          },
        });
        return true;
      } catch (error: any) {
        if (error.errno === AuthUiErrors.REQUEST_BLOCKED.errno) {
          throw error;
        }
        return false;
      }
    },
    [authClient, flowQueryParams, integration]
  );

  const handleSuccessNavigation = useCallback(
    async (
      exists: boolean,
      hasLinkedAccount: boolean | undefined,
      hasPassword: boolean | undefined,
      email: string,
      canLinkAccountOk: boolean | undefined = undefined,
      passwordlessSupported: boolean | undefined = undefined,
      hasPasskey: boolean | undefined = undefined,
      canLinkAccountUid: string | undefined = undefined
    ) => {
      const storedAccount = currentAccount() || lastStoredAccount();
      const facts = {
        exists,
        hasPassword,
        hasLinkedAccount,
        passwordlessSupported,
        hasCachedSession: !!storedAccount?.sessionToken,
        passwordlessFlag: config.featureFlags?.passwordlessEnabled,
        forcePasswordless: queryParamModel.forcePasswordless,
        isOAuthWeb: isOAuthWebIntegration(integration),
        isSync: integration.isSync(),
        email,
        service: integration.getService(),
        hasPasskey,
        canLinkAccountOk,
      };
      const destination = decideEmailFirstDestination(facts);
      const codeSent =
        destination.kind === 'passwordless-code'
          ? await sendPasswordlessCode(email)
          : undefined;

      if (machineSend && isMachineOnPage()) {
        machineEmailCheck.current = 'done';
        const { error } = await machineSend({
          type: 'ACCOUNT_STATUS',
          facts,
          codeSent,
        });
        if (error) throw error;
      } else if (destination.kind === 'passwordless-code') {
        navigateWithQuery(destination.to, {
          state: { ...destination.state, codeSent },
        });
      } else if (destination.kind === 'signin') {
        navigateWithQuery(destination.to, {
          state: { ...destination.state, canLinkAccountUid },
        });
      } else {
        navigateWithQuery(destination.to, { state: destination.state });
      }
    },
    [
      integration,
      machineSend,
      isMachineOnPage,
      navigateWithQuery,
      queryParamModel,
      sendPasswordlessCode,
      config.featureFlags?.passwordlessEnabled,
    ]
  );

  const handleEmailSubmissionError = useCallback(
    (email: string, error: AuthUiError) => {
      const localizedError = getLocalizedEmailValidationErrorMessage(
        error as AuthError,
        ftlMsgResolver,
        email
      );
      switch (error.errno) {
        case AuthUiErrors.MX_LOOKUP_WARNING.errno:
        case AuthUiErrors.EMAIL_REQUIRED.errno:
        case AuthUiErrors.EMAIL_MASK_NEW_ACCOUNT.errno:
        case AuthUiErrors.DIFFERENT_EMAIL_REQUIRED_FIREFOX_DOMAIN.errno:
        case AuthUiErrors.INVALID_EMAIL_DOMAIN.errno:
          setTooltipErrorMessage(localizedError);
          setErrorBannerMessage('');
          break;
        default:
          setErrorBannerMessage(localizedError);
          setTooltipErrorMessage('');
          setSuccessBannerMessage('');
      }
    },
    [ftlMsgResolver]
  );

  const processEmailSubmission = useCallback(
    async (email: string, isManualSubmission = true) => {
      let accountExists;
      let canLinkAccountOk: boolean | undefined = undefined;
      let canLinkAccountUid: string | undefined = undefined;
      try {
        if (!isSigninEmail(email)) {
          throw AuthUiErrors.EMAIL_REQUIRED;
        }

        if (machineSend && isMachineOnPage()) {
          machineEmailCheck.current = 'pending';
          await machineSend({ type: 'EMAIL_SUBMITTED' });
        }

        const {
          exists,
          hasLinkedAccount,
          hasPassword,
          hasPasskey,
          passwordlessSupported,
        } = await authClient.accountStatusByEmail(email, {
          thirdPartyAuthStatus: true,
          clientId: integration.getClientId(),
          service: integration.getService(),
        });

        accountExists = exists;

        if (!exists) {
          const errno = newAccountEmailError(email);
          if (errno !== null) {
            throw AuthUiErrorNos[errno];
          }
          // DNS lookup for MX record
          await checkEmailDomain(email);
        }

        // Prompt now with the stored uid so signin and signin_unblock can skip
        // their prompt. Passwordless and third-party accounts prompt later.
        if (
          exists &&
          hasPassword &&
          !hasLinkedAccount &&
          isOAuthNativeIntegration(integration) &&
          useFxAStatusResult.supportsCanLinkAccountUid
        ) {
          const storedUid = findAccountByEmail(email)?.uid;
          if (storedUid) {
            const { ok } = await firefox.fxaCanLinkAccount({
              email,
              uid: storedUid,
            });
            if (!ok) {
              canLinkAccountOk = false;
              throw AuthUiErrors.USER_CANCELED_LOGIN;
            }
            canLinkAccountOk = true;
            canLinkAccountUid = storedUid;
          }
        }

        const prompt = emailFirstCanLinkPrompt({
          exists,
          hasLinkedAccount,
          isOAuthNative: isOAuthNativeIntegration(integration),
          isSyncOrFirefoxNonSync:
            integration.isSync() || integration.isFirefoxNonSync(),
          supportsCanLinkAccountUid:
            useFxAStatusResult.supportsCanLinkAccountUid,
        });
        if (prompt !== 'none') {
          const { ok } = await firefox.fxaCanLinkAccount(
            prompt === 'with-uid-slot' ? { email, uid: undefined } : { email }
          );
          if (!ok) {
            canLinkAccountOk = false;
            throw AuthUiErrors.USER_CANCELED_LOGIN;
          }
          canLinkAccountOk = true;
        }

        await handleSuccessNavigation(
          exists,
          hasLinkedAccount,
          hasPassword,
          email,
          canLinkAccountOk,
          passwordlessSupported,
          hasPasskey,
          canLinkAccountUid
        );

        GleanMetrics.emailFirst.submitSuccess({
          event: {
            reason: `${accountExists ? 'login' : 'registration'}${
              isManualSubmission ? '' : '-auto'
            }`,
          },
        });
      } catch (error) {
        if (machineSend && machineEmailCheck.current === 'pending') {
          machineEmailCheck.current = 'idle';
          if (mounted.current) {
            await machineSend({ type: 'ACCOUNT_STATUS_FAILED', error });
          }
        }
        // If we reach the catch before accountStatusByEmail resolved (e.g. a
        // network error), accountExists is undefined and we can't attribute
        // the failure to login vs registration. Skip the event in that case
        // rather than recording a misleading reason.
        if (typeof accountExists === 'boolean') {
          GleanMetrics.emailFirst.submitFail({
            event: {
              reason: `${accountExists ? 'login' : 'registration'}${
                isManualSubmission ? '' : '-auto'
              }`,
            },
          });
        }
        // if email verification fails, clear from params to avoid re-use
        if (!isManualSubmission) {
          clearEmailParams();
          // A failed auto-submit stays on email-first, so show the form.
          setIsLoading(false);
        }
        handleEmailSubmissionError(email, error);
      }
    },
    [
      authClient,
      handleEmailSubmissionError,
      handleSuccessNavigation,
      integration,
      machineSend,
      isMachineOnPage,
      mounted,
      useFxAStatusResult.supportsCanLinkAccountUid,
    ]
  );

  const suggestedEmail =
    queryParamModel.email || queryParamModel.loginHint || cachedAccount?.email;

  useEffect(() => {
    const decision = decideIndexMount({
      isPairingAuthority: integration.type === IntegrationType.PairingAuthority,
      pairingVersion:
        integration instanceof PairingAuthorityIntegration
          ? integration.pairingVersion
          : undefined,
      browserUserChecked,
      isUnsupportedContext: isUnsupportedContext(integration.data.context),
      suggestedEmail,
      prefillEmail,
      deleteSyncDataSuccess,
      canAutoSubmit: shouldAttemptAutoSubmit.current,
      // A getter, so the integration is asked only when an auto-submit is due.
      get isSyncOrFirefoxNonSync() {
        return integration.isSync() || integration.isFirefoxNonSync();
      },
      supportsCanLinkAccountUid: useFxAStatusResult.supportsCanLinkAccountUid,
    });

    switch (decision) {
      // Pairing authority flow: each protocol version has its own first screen.
      // Version 2 lives entirely under /pair/authority, so an authority that
      // lands here mid-flow restarts at the QR rather than dropping into the
      // legacy v1 screens. Version 1 mirrors Backbone's app-start.js
      // isDevicePairingAsAuthority() → 'pair/auth/allow'.
      case 'pair-authority-v2':
        navigateWithQuery('/pair/authority/scan_qr', { replace: true });
        break;
      case 'pair-authority-v1':
        navigateWithQuery('/pair/auth/allow');
        break;
      case 'unsupported-context':
        hardNavigate('/update_firefox', {}, true);
        break;
      case 'auto-submit':
        // Without this, can_link_account can fire multiple times due to calling it in a `useEffect`,
        // causing multiple sync warnings to be displayed. This ensures it is called once.
        shouldAttemptAutoSubmit.current = false;
        processEmailSubmission(suggestedEmail!, false);
        break;
      case 'show-form':
        // A machine event rerenders the page, which runs this effect again during an auto-submit.
        if (machineEmailCheck.current === 'idle') {
          setIsLoading(false);
        }
        break;
      // 'wait-browser-user' and 'wait-fxa-status' stay on the spinner.
    }
  }, [
    ftlMsgResolver,
    shouldAttemptAutoSubmit,
    browserUserChecked,
    navigateWithQuery,
    processEmailSubmission,
    suggestedEmail,
    prefillEmail,
    deleteSyncDataSuccess,
    integration.data.context,
    integration,
    useFxAStatusResult.supportsCanLinkAccountUid,
  ]);

  useEffect(() => {
    if (prefillEmail && hasBounced) {
      setTooltipErrorMessage(
        getLocalizedErrorMessage(
          ftlMsgResolver,
          AuthUiErrors.SIGNUP_EMAIL_BOUNCE
        )
      );
    }
  }, [ftlMsgResolver, hasBounced, prefillEmail]);

  useEffect(() => {
    if (prefillEmail && emailRequired) {
      setTooltipErrorMessage(
        getLocalizedErrorMessage(ftlMsgResolver, AuthUiErrors.EMAIL_REQUIRED)
      );
    }
  }, [ftlMsgResolver, emailRequired, prefillEmail]);

  useEffect(() => {
    if (deleteAccountSuccess) {
      setSuccessBannerMessage(
        ftlMsgResolver.getMsg(
          'index-account-delete-success',
          'Account deleted successfully'
        )
      );
    }
  }, [ftlMsgResolver, deleteAccountSuccess]);

  useEffect(() => {
    if (deleteSyncDataSuccess) {
      setSuccessBannerMessage(
        deleteSyncDataDevicesStillSignedIn
          ? ftlMsgResolver.getMsg(
              'index-delete-sync-data-success-still-signed-in',
              'Your synced data has been deleted from Mozilla’s servers. Data will sync back wherever you’re still signed in.'
            )
          : ftlMsgResolver.getMsg(
              'index-delete-sync-data-success',
              'Your synced data has been deleted from Mozilla’s servers.'
            )
      );
    }
  }, [
    ftlMsgResolver,
    deleteSyncDataSuccess,
    deleteSyncDataDevicesStillSignedIn,
  ]);

  const initialPrefill = prefillEmail || suggestedEmail;
  const isMobile = isMobileDevice();

  const cmsInfo = integration.getCmsInfo();
  const splitLayout = cmsInfo?.EmailFirstPage?.splitLayout;

  return isLoading ? (
    <AppLayout
      {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
    />
  ) : (
    <Index
      {...{
        integration,
        serviceName,
        processEmailSubmission,
        setErrorBannerMessage,
        setSuccessBannerMessage,
        setTooltipErrorMessage,
        errorBannerMessage,
        successBannerMessage,
        successBannerType: deleteSyncDataDevicesStillSignedIn
          ? 'warning'
          : 'success',
        tooltipErrorMessage,
        flowQueryParams,
        isMobile,
        useFxAStatusResult,
        setCurrentSplitLayout,
        authClient,
        finishOAuthFlowHandler,
        disableAutoSubmit,
      }}
      prefillEmail={initialPrefill}
    />
  );
};

export default IndexContainer;
