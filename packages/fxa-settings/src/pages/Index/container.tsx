/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as Sentry from '@sentry/browser';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { isEmail } from 'class-validator';

import { isEmailMask } from '@fxa/shared/email';
import { isSigninEmail } from '../../lib/validation';

import { firefox } from '../../lib/channels/firefox';
import { AuthUiError, AuthUiErrors } from '../../lib/auth-errors/auth-errors';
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
import { PasswordlessLocationState } from '../Signin/SigninPasswordlessCode/interfaces';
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
      const isOAuth = isOAuthWebIntegration(integration);

      // Passwordless eligibility (enabled via config or query param for testing):
      // - For EXISTING accounts: use passwordless if passwordlessSupported && !hasPassword
      //   (Sync users with existing passwordless accounts will verify via OTP, then set password)
      // - For NEW accounts: use passwordless if passwordlessSupported && integration.isFirefoxNonSync()
      //   (Firefox non-Sync flows can use passwordless OTP; Sync users should go through traditional password-first signup)
      const passwordlessEnabled =
        (config.featureFlags?.passwordlessEnabled === true &&
          queryParamModel.forcePasswordless !== false) ||
        queryParamModel.forcePasswordless === true;
      // Skip passwordless redirect if the user has a cached session
      const storedAccount = currentAccount() || lastStoredAccount();
      const hasCachedSession = !!storedAccount?.sessionToken;
      const canUsePasswordlessExisting =
        passwordlessSupported &&
        !hasPassword &&
        !hasLinkedAccount &&
        !hasCachedSession;
      const canUsePasswordlessNew =
        passwordlessEnabled && passwordlessSupported && !integration.isSync();

      const goToPasswordlessCode = async (
        extraState: Partial<PasswordlessLocationState>
      ) => {
        const codeSent = await sendPasswordlessCode(email);
        navigateWithQuery(
          isOAuth
            ? '/oauth/signin_passwordless_code'
            : '/signin_passwordless_code',
          {
            state: {
              ...extraState,
              email,
              service: integration.getService(),
              codeSent,
            },
          }
        );
      };

      if (exists) {
        if (canUsePasswordlessExisting) {
          // Existing passwordless account - go to passwordless code page
          // For Sync, SigninPasswordlessCode will redirect to SetPassword after OTP
          await goToPasswordlessCode({ hasPasskey });
        } else {
          const signinRoute = isOAuthWebIntegration(integration)
            ? '/oauth/signin'
            : '/signin';
          navigateWithQuery(signinRoute, {
            state: {
              email,
              hasLinkedAccount,
              hasPassword,
              hasPasskey,
              canLinkAccountOk,
              canLinkAccountUid,
            },
          });
        }
      } else {
        if (canUsePasswordlessNew) {
          // New account with passwordless support (non-Sync only)
          await goToPasswordlessCode({ isSignup: true });
        } else {
          const signupRoute = isOAuthWebIntegration(integration)
            ? '/oauth/signup'
            : '/signup';
          navigateWithQuery(signupRoute, {
            state: {
              email,
              emailStatusChecked: true,
              canLinkAccountOk,
            },
          });
        }
      }
    },
    [
      integration,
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
          if (!isEmail(email)) {
            throw AuthUiErrors.EMAIL_REQUIRED;
          }
          if (isEmailMask(email)) {
            throw AuthUiErrors.EMAIL_MASK_NEW_ACCOUNT;
            // "@firefox" or "@firefox.com" email addresses are not valid
            // at this time, therefore block the attempt.
            // the added 'i' disallows uppercase letters
          } else if (new RegExp('@firefox(\\.com)?$', 'i').test(email)) {
            throw AuthUiErrors.DIFFERENT_EMAIL_REQUIRED_FIREFOX_DOMAIN;
          }
          // DNS lookup for MX record
          await checkEmailDomain(email);

          if (
            isOAuthNativeIntegration(integration) &&
            useFxAStatusResult.supportsCanLinkAccountUid
          ) {
            // For newer Firefox versions allowing secondary email sign-in.
            // The merge warning will be unconditionally shown if anyone was previously
            // logged in to the existing Profile since the account does not exist. The
            // 'email' we pass will only be used to display the email in the alert.
            const { ok } = await firefox.fxaCanLinkAccount({
              email,
              uid: undefined,
            });
            if (!ok) {
              canLinkAccountOk = false;
              throw AuthUiErrors.USER_CANCELED_LOGIN;
            }
            canLinkAccountOk = true;
          }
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

        // For older versions of Fx, send can_link_account with email regardless of
        // if the account exists or not
        if (
          (integration.isSync() || integration.isFirefoxNonSync()) &&
          !useFxAStatusResult.supportsCanLinkAccountUid &&
          // If the account exists and is already linked to a third‑party provider,
          // defer can_link_account until after the user completes Google/Apple auth
          // or submits a password. Prompting here can cause a duplicate prompt and is
          // unsafe because the user may choose a different email during the provider
          // flow. Signin/ThirdPartyAuthCallback will run the prompt at the correct time.
          !(exists && hasLinkedAccount)
        ) {
          const { ok } = await firefox.fxaCanLinkAccount({ email });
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
      useFxAStatusResult.supportsCanLinkAccountUid,
    ]
  );

  const suggestedEmail =
    queryParamModel.email || queryParamModel.loginHint || cachedAccount?.email;

  // If we just came from another Mozilla accounts page with a prefill email in location state,
  // ignore suggested email. Prefill email is used for clicks on "Use different account" or "Change email".
  // After signing out of the current device the success banner is the point
  // of this page, so a remaining stored account must not be auto-submitted.
  const shouldTrySuggestedEmail =
    suggestedEmail && !prefillEmail && !deleteSyncDataSuccess;

  useEffect(() => {
    // Pairing authority flow: each protocol version has its own first screen.
    // Version 2 lives entirely under /pair/authority, so an authority that
    // lands here mid-flow restarts at the QR rather than dropping into the
    // legacy v1 screens. Version 1 mirrors Backbone's app-start.js
    // isDevicePairingAsAuthority() → 'pair/auth/allow'.
    if (integration.type === IntegrationType.PairingAuthority) {
      if (
        integration instanceof PairingAuthorityIntegration &&
        integration.pairingVersion === 2
      ) {
        navigateWithQuery('/pair/authority/scan_qr', { replace: true });
      } else {
        navigateWithQuery('/pair/auth/allow');
      }
      return;
    }

    // Wait for the WebChannel check; otherwise the email-first form flashes briefly.
    if (!browserUserChecked) {
      return;
    }

    if (isUnsupportedContext(integration.data.context)) {
      hardNavigate('/update_firefox', {}, true);
    } else if (shouldTrySuggestedEmail && shouldAttemptAutoSubmit.current) {
      // Must be in an async function or else `setIsLoading(false)` can be called prematurely with
      // the next render, before async actions in `processEmailSubmission` have finished
      (async () => {
        if (integration.isSync() || integration.isFirefoxNonSync()) {
          // Wait for this to resolve before calling 'processEmailSubmission'.
          // Otherwise, a merge warning may show on email-first for newer Fx versions
          // that support "can link account" by UID.
          if (useFxAStatusResult.supportsCanLinkAccountUid === undefined) {
            return;
          }
        }
        // Without this, can_link_account can fire multiple times due to calling it in a `useEffect`,
        // causing multiple sync warnings to be displayed. This ensures it is called once.
        shouldAttemptAutoSubmit.current = false;
        await processEmailSubmission(suggestedEmail, false);
      })();
    } else {
      setIsLoading(false);
    }
  }, [
    ftlMsgResolver,
    shouldAttemptAutoSubmit,
    browserUserChecked,
    navigateWithQuery,
    processEmailSubmission,
    suggestedEmail,
    shouldTrySuggestedEmail,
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
