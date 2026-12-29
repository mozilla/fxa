/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  useNavigateWithQuery,
  useWebRedirect,
  useThrottle,
} from '../../../lib/hooks';
import { REACT_ENTRYPOINT } from '../../../constants';
import { isSendTabEntrypoint } from '../../../lib/utilities';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { ERRNO } from '@fxa/accounts/errors';
import { logViewEvent, usePageViewEvent } from '../../../lib/metrics';
import { FtlMsg, hardNavigate } from 'fxa-react/lib/utils';
import {
  useAlertBar,
  useAuthClient,
  useFtlMsgResolver,
  useSession,
} from '../../../models/hooks';
import AppLayout from '../../../components/AppLayout';
import CardHeader, {
  getCmsHeadlineClassName,
  getCmsHeadlineStyle,
} from '../../../components/CardHeader';
import FormVerifyCode, {
  FormAttributes,
} from '../../../components/FormVerifyCode';
import { EmailCodeImage } from '../../../components/images';
import { CmsLogoImage } from '../../../components/CmsLogo';
import { ResendStatus } from 'fxa-settings/src/lib/types';
import {
  isOAuthIntegration,
  isSyncDesktopV3Integration,
  isWebIntegration,
} from '../../../models';
import { ConfirmSignupCodeProps } from './interfaces';
import firefox from '../../../lib/channels/firefox';
import GleanMetrics from '../../../lib/glean';
import { useGleanView } from '../../../lib/glean/useGleanView';
import { storeAccountData } from '../../../lib/storage-utils';
import {
  getErrorFtlId,
  getLocalizedErrorMessage,
} from '../../../lib/error-utils';
import Banner, { ResendCodeSuccessBanner } from '../../../components/Banner';
import { isFirefoxService } from '../../../models/integrations/utils';
import { getSyncNavigate } from '../../Signin/utils';
import {
  routeSignupCategory,
  routeSignupOAuthResolved,
} from '../../../lib/auth-machine/signup';
import { useMounted } from '../../../lib/hooks/useMounted';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../../lib/auth-machine/flag';

export const viewName = 'confirm-signup-code';

const RESEND_CODE_COUNTDOWN = 30;

const ConfirmSignupCode = ({
  email,
  sessionToken,
  uid,
  integration,
  finishOAuthFlowHandler,
  newsletterSlugs: newsletters,
  offeredSyncEngines,
  declinedSyncEngines,
  keyFetchToken,
  unwrapBKey,
  flowQueryParams,
  origin,
  setCurrentSplitLayout,
}: ConfirmSignupCodeProps) => {
  usePageViewEvent(viewName, REACT_ENTRYPOINT);

  const ftlMsgResolver = useFtlMsgResolver();
  const location = useLocation();
  const navigate = useNavigate();
  const alertBar = useAlertBar();
  const session = useSession();
  const authClient = useAuthClient();
  const [codeErrorMessage, setCodeErrorMessage] = useState<string>('');
  const [resendStatus, setResendStatus] = useState<ResendStatus>(
    ResendStatus.none
  );
  const [resendCodeLoading, setResendCodeLoading] = useState<boolean>(false);
  const [resendCountdown, setResendCountdown] = useState<number>(0);
  // The code is single-use, so block a submit once the session is confirmed.
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  // Paste auto-submit can start a second attempt while the first is pending.
  const verifyInFlight = useRef(false);
  const confirmedDuringVerify = useRef(false);
  const throttle = useThrottle();

  const navigateWithQuery = useNavigateWithQuery();
  const webRedirectCheck = useWebRedirect(integration.data.redirectTo);
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('signup');
  const mounted = useMounted();
  const isSync = integration.isSync();
  const submitFormOnPaste = !isSync;

  // Make sure data is valid. If it isn't fail fast.
  integration.data.validate();

  const reason = origin === 'signup' ? 'signup' : 'signin';

  useGleanView(() =>
    GleanMetrics.signupConfirmation.view({ event: { reason } })
  );

  // Countdown timer for resend code
  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(() => {
        setResendCountdown(resendCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [resendCountdown]);

  const [localizedErrorBannerHeading, setLocalizedErrorBannerHeading] =
    useState('');

  const formAttributes: FormAttributes = {
    inputFtlId: 'confirm-signup-code-input-label',
    inputLabelText: 'Enter 6-digit code',
    pattern: '[0-9]{6}',
    maxLength: 6,
    submitButtonFtlId: isSync
      ? 'confirm-signup-code-sync-button'
      : 'confirm-signup-code-confirm-button',
    submitButtonText: isSync ? 'Start syncing' : 'Confirm',
  };

  const localizedCustomCodeRequiredMessage = ftlMsgResolver.getMsg(
    'confirm-signup-code-is-required-error',
    'Confirmation code is required'
  );

  function goToSettingsWithAlertSuccess() {
    alertBar.success(
      ftlMsgResolver.getMsg(
        'confirm-signup-code-success-alert',
        'Account confirmed successfully'
      )
    );
    navigateWithQuery('/settings', { replace: true });
  }

  // The auth-server deletes this session when another tab signs up again with the same email.
  function isSessionLost(error: { errno?: number }) {
    return error?.errno === AuthUiErrors.INVALID_TOKEN.errno && mounted.current;
  }

  function goToSigninWithError() {
    const localizedErrorMessage = ftlMsgResolver.getMsg(
      'signin-recovery-error',
      'Something went wrong. Please sign in again.'
    );
    // The machine ignores this event in any other state.
    if (machineOn && machine?.state?.name === 'verifying.signupCode') {
      machine.send({ type: 'OAUTH_RECOVERY_FAILED', localizedErrorMessage });
    } else {
      navigateWithQuery('/signin', { state: { localizedErrorMessage } });
    }
  }

  // The resend also succeeds for a confirmed session, but then the auth-server sends no email.
  async function isSessionConfirmed() {
    try {
      const { details } = await authClient.sessionStatus(sessionToken);
      return details?.verified === true;
    } catch (error) {
      if (error?.errno === AuthUiErrors.INVALID_TOKEN.errno) {
        throw error;
      }
      return false;
    }
  }

  async function continueConfirmedSession() {
    if (!mounted.current) {
      return;
    }
    // A code check in progress does its own routing, and calls this again if the check itself fails.
    if (verifyInFlight.current) {
      confirmedDuringVerify.current = true;
      return;
    }
    verifyInFlight.current = true;
    setIsNavigating(true);
    clearErrorMessages();
    setResendStatus(ResendStatus.none);
    try {
      await goToNextStep();
    } catch (error) {
      unlockForm();
      setLocalizedErrorBannerHeading(
        getLocalizedErrorMessage(ftlMsgResolver, error)
      );
    }
  }

  async function handleResendCode() {
    setResendCodeLoading(true);
    try {
      await session.sendVerificationCode(sessionToken);
      if (await isSessionConfirmed()) {
        await continueConfirmedSession();
        return;
      }

      // if resending a code is successful, clear any banner already present on screen
      setLocalizedErrorBannerHeading('');
      setResendStatus(ResendStatus.sent);
    } catch (error) {
      if (isSessionLost(error)) {
        goToSigninWithError();
        return;
      }
      setResendStatus(ResendStatus.error);
      if (error?.errno === AuthUiErrors.THROTTLED.errno) {
        throttle.startThrottle(error);
      }
      setLocalizedErrorBannerHeading(
        getLocalizedErrorMessage(ftlMsgResolver, error)
      );
    } finally {
      setResendCodeLoading(false);
      setResendCountdown(RESEND_CODE_COUNTDOWN);
    }
  }

  function unlockForm() {
    setIsNavigating(false);
    verifyInFlight.current = false;
  }

  function clearErrorMessages() {
    setLocalizedErrorBannerHeading('');
    setCodeErrorMessage('');
  }

  async function goToNextStep() {
    storeAccountData({
      sessionToken,
      email,
      uid,
      // Update verification status of stored current account
      verified: true,
      sessionVerified: true,
    });

    const category = routeSignupCategory({
      isSyncDesktopV3: isSyncDesktopV3Integration(integration),
      isOAuth: isOAuthIntegration(integration),
      wantsTwoStepAuthentication:
        isOAuthIntegration(integration) &&
        integration.wantsTwoStepAuthentication(),
      isWeb: isWebIntegration(integration),
      hasRedirectTo:
        isWebIntegration(integration) && !!integration.data.redirectTo,
      isRedirectToValid: webRedirectCheck.isValid,
    });

    if (
      machineOn &&
      // After the user leaves the page, the machine ignores the event, so the legacy code runs.
      mounted.current &&
      // A finish that throws leaves the machine in finalizing.resolvingOAuth.
      machine?.state?.name === 'verifying.signupCode'
    ) {
      const { error } = await machine.send(
        {
          type:
            category === 'web-redirect-invalid'
              ? 'REDIRECT_INVALID'
              : 'SIGNUP_CODE_OK',
          email,
          uid,
        },
        {
          uid,
          sessionToken,
          keyFetchToken,
          unwrapBKey,
          syncEngines: {
            offeredEngines: offeredSyncEngines,
            declinedEngines: declinedSyncEngines,
          },
        }
      );
      if (error) {
        unlockForm();
        setLocalizedErrorBannerHeading(
          getLocalizedErrorMessage(ftlMsgResolver, error)
        );
      } else if (category === 'web-redirect-invalid') {
        unlockForm();
        setLocalizedErrorBannerHeading(
          webRedirectCheck.localizedInvalidRedirectError
        );
      }
      return;
    }

    switch (category) {
      case 'sync-desktop-v3': {
        const { to } = getSyncNavigate(location.search, {
          showSignupConfirmedSync: true,
          origin: 'signup',
        });
        navigate(to);
        return;
      }
      case 'oauth-totp-setup':
        // Certain reliers (currently AMO only) may require users to set up 2FA / TOTP
        // before they can be redirected back to the RP.
        // Newly created accounts wouldn't have this so let's redirect them to inline_totp_setup.
        navigateWithQuery('/inline_totp_setup', {
          state: {
            email,
            uid,
            sessionToken,
            keyFetchToken,
            unwrapBKey,
            verificationReason: 'signup',
            verified: true,
          },
        });
        return;
      case 'oauth-resolve': {
        // Narrows the type; the router already checked it.
        if (!isOAuthIntegration(integration)) {
          return;
        }
        // `scope` is the server-resolved scope per ADR 0049, only
        // forwarded to Firefox via fxaOAuthLogin; ignored otherwise.
        const { redirect, code, state, scope, error } =
          await finishOAuthFlowHandler(
            uid,
            sessionToken,
            keyFetchToken,
            unwrapBKey
          );
        if (error) {
          unlockForm();
          setLocalizedErrorBannerHeading(
            getLocalizedErrorMessage(ftlMsgResolver, error)
          );
          return;
        }

        const resolved = routeSignupOAuthResolved({
          isSync: integration.isSync(),
          isFirefoxDesktopClient: integration.isFirefoxDesktopClient(),
          isSendTabEntrypoint: isSendTabEntrypoint(integration.data.entrypoint),
          isFirefoxNonSync: integration.isFirefoxNonSync(),
          isFirefoxClientServiceVpn: integration.isFirefoxClientServiceVpn(),
          isFirefoxMobileClient: integration.isFirefoxMobileClient(),
          origin,
        });
        switch (resolved.kind) {
          case 'native-sync': {
            firefox.fxaOAuthLogin({
              // Read by OAuth mobile. OAuth desktop reads sync engines from fxaLogin.
              // See comment above OAuthLogin services.
              declinedSyncEngines,
              offeredSyncEngines,
              action: 'signup',
              code,
              redirect,
              state,
              scope,
              services: integration.getWebChannelServices(),
            });
            // Mobile sync will close the web view, OAuth Desktop mimics DesktopV3 behavior
            if (resolved.nav !== 'none') {
              const isSendTab = resolved.nav === 'pair';
              const { to, shouldHardNavigate, locationState } = getSyncNavigate(
                location.search,
                {
                  showSignupConfirmedSync: !isSendTab,
                  signupSuccess: isSendTab,
                  // Needed for the !isSendTab branch: signupSuccess is false
                  // there, so without this the /pair reason would fall through
                  // to password_login instead of password_reg.
                  origin: 'signup',
                }
              );
              if (shouldHardNavigate) {
                hardNavigate(to);
              } else if (locationState) {
                navigate(to, { state: locationState });
              } else {
                navigate(to);
              }
            }
            return;
          }
          case 'native-service':
            firefox.fxaOAuthLogin({
              action: 'signup',
              code,
              redirect,
              state,
              scope,
              services: integration.getWebChannelServices(),
            });
            // Don't navigate mobile VPN users. The client controls the web view
            // and users will see a "blip" of the service welcome page before
            // the client closes the view in response to the fxaOAuthLogin web
            // channel message. See FXA-11944.
            if (resolved.nav === 'service-welcome') {
              navigate('/post_verify/service_welcome', {
                state: { origin: 'signup' },
              });
            } else if (resolved.nav === 'settings') {
              goToSettingsWithAlertSuccess();
            }
            return;
          case 'rp-redirect':
            if (resolved.param === 'newAccount') {
              hardNavigate(redirect, { newAccount: 'true' });
            } else {
              hardNavigate(redirect, {
                newAccountVerification: 'true',
              });
            }
            return;
        }
        return;
      }
      case 'web-redirect':
        // Narrows the type; the router already checked it.
        if (integration.data.redirectTo) {
          hardNavigate(integration.data.redirectTo);
        }
        return;
      case 'web-redirect-invalid':
        // Even if the code submission is successful, show the user this error
        // message if the redirect is invalid to match parity with content-server.
        // This may but may be revisited when we look at our signup flows as a whole.
        if (webRedirectCheck?.localizedInvalidRedirectError) {
          unlockForm();
          setLocalizedErrorBannerHeading(
            webRedirectCheck.localizedInvalidRedirectError
          );
        }
        return;
      case 'web-settings':
        goToSettingsWithAlertSuccess();
        return;
      case 'none':
        return;
    }
  }

  async function verifySession(code: string) {
    if (verifyInFlight.current) {
      return;
    }
    verifyInFlight.current = true;
    confirmedDuringVerify.current = false;
    clearErrorMessages();
    logViewEvent(`flow.${viewName}`, 'submit', REACT_ENTRYPOINT);
    GleanMetrics.signupConfirmation.submit({ event: { reason } });
    let codeAccepted = false;
    try {
      const hasSelectedNewsletters = newsletters && newsletters.length > 0;
      const service = integration.getService();
      const clientId = integration.getClientId();

      const options = {
        ...(hasSelectedNewsletters && { ...{ newsletters } }),
        ...(isOAuthIntegration(integration) && {
          scopes: integration.getPermissions(),
        }),
        // The auth-server expects an RP's client id in `service`; see resolveServiceOrClientId.
        ...(isFirefoxService(service) ? { service } : { service: clientId }),
      };

      await session.verifySession(code, options, { sessionToken, uid });
      codeAccepted = true;
      setIsNavigating(true);

      logViewEvent(
        `flow.${viewName}`,
        'verification.success',
        REACT_ENTRYPOINT
      );

      GleanMetrics.registration.successView({ event: { reason } });
      // since many of the branches below lead to a redirect, we'll wait for
      // the Glean requests
      await GleanMetrics.isDone();

      if (hasSelectedNewsletters) {
        logViewEvent(`flow`, 'newsletter.subscribed', REACT_ENTRYPOINT);
      }

      await goToNextStep();
    } catch (error) {
      unlockForm();
      GleanMetrics.signupConfirmation.error({
        event: { reason: error.errno?.toString() },
      });
      if (!codeAccepted && isSessionLost(error)) {
        goToSigninWithError();
        return;
      }
      if (!codeAccepted && confirmedDuringVerify.current) {
        await continueConfirmedSession();
        return;
      }
      let localizedErrorMessage: string;
      // Intercept invalid parameter error and set the error message to INVALID_EXPIRED_OTP_CODE
      // This error occurs when the submitted code does not pass validation for the code param
      // e.g., if the submitted code contains spaces or characters other than numbers
      if (error.errno === ERRNO.INVALID_PARAMETER) {
        localizedErrorMessage = ftlMsgResolver.getMsg(
          getErrorFtlId(AuthUiErrors.INVALID_EXPIRED_OTP_CODE),
          AuthUiErrors.INVALID_EXPIRED_OTP_CODE.message
        );
      } else {
        localizedErrorMessage = getLocalizedErrorMessage(ftlMsgResolver, error);
      }

      // In any case where the submitted code is invalid/expired, show the error message in a tooltip
      if (
        error.errno === AuthUiErrors.INVALID_EXPIRED_OTP_CODE.errno ||
        error.errno === AuthUiErrors.OTP_CODE_REQUIRED.errno ||
        error.errno === AuthUiErrors.INVALID_OTP_CODE.errno ||
        error.errno === ERRNO.INVALID_PARAMETER
      ) {
        setCodeErrorMessage(localizedErrorMessage);
      } else {
        if (error.errno === AuthUiErrors.THROTTLED.errno) {
          throttle.startThrottle(error);
        }
        // Clear resend link success banner (if displayed) before rendering an error banner
        setResendStatus(ResendStatus.none);
        // Any other error messages should be displayed in an error banner
        setLocalizedErrorBannerHeading(localizedErrorMessage);
      }
    }
  }

  const cmsInfo = integration.getCmsInfo();
  const additionalAccessibilityInfo =
    cmsInfo?.shared.additionalAccessibilityInfo;

  const cmsPageTitle = cmsInfo?.SignupConfirmCodePage?.pageTitle;
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'confirm-signup-code-page-title-2',
    'Confirm your email'
  );
  const splitLayout = cmsInfo?.SignupConfirmCodePage?.splitLayout;

  return (
    <AppLayout
      {...{ cmsInfo, cmsPageTitle, splitLayout, setCurrentSplitLayout }}
      title={localizedPageTitle}
    >
      {cmsInfo ? (
        <>
          {cmsInfo.shared.logoUrl && cmsInfo.shared.logoAltText && (
            <CmsLogoImage
              data-testid="cms-logo"
              src={cmsInfo.shared.logoUrl}
              alt={cmsInfo.shared.logoAltText}
              className="justify-start mb-4 max-h-[40px]"
            />
          )}
          <h1
            className={getCmsHeadlineClassName(cmsInfo.shared.headlineFontSize)}
            style={getCmsHeadlineStyle(cmsInfo.shared.headlineTextColor)}
          >
            {cmsInfo.SignupConfirmCodePage.headline}
          </h1>
          <p className="mt-1 text-sm">
            {cmsInfo.SignupConfirmCodePage.description}
          </p>
        </>
      ) : (
        <CardHeader
          headingText="Enter confirmation code"
          headingAndSubheadingFtlId="confirm-signup-code-heading-2"
        />
      )}

      {localizedErrorBannerHeading && (
        <Banner
          type="error"
          content={{ localizedHeading: localizedErrorBannerHeading }}
        />
      )}

      {resendStatus === ResendStatus.sent && <ResendCodeSuccessBanner />}

      <EmailCodeImage
        illustrationsTheme={cmsInfo?.shared?.illustrationsTheme}
      />

      <FtlMsg
        id="confirm-signup-code-instruction-v2"
        vars={{ email: email! }}
        elems={{ email: <span className="font-bold break-all" /> }}
      >
        <p className="mt-2 text-sm">
          Enter the code that was sent to{' '}
          <span className="font-bold break-all">{email}</span> within 5 minutes.
        </p>
      </FtlMsg>

      {additionalAccessibilityInfo && (
        <p className="mt-2 text-sm">{additionalAccessibilityInfo}</p>
      )}

      <FormVerifyCode
        {...{
          formAttributes,
          viewName,
          verifyCode: verifySession,
          localizedCustomCodeRequiredMessage,
          codeErrorMessage,
          setCodeErrorMessage,
          submitFormOnPaste,
          cmsButton: {
            text: cmsInfo?.SignupConfirmCodePage.primaryButtonText,
            color: cmsInfo?.shared.buttonColor,
          },
          isThrottled: throttle.isThrottled,
          disabled: isNavigating,
        }}
      />

      <div className="animate-delayed-fade-in opacity-0 text-grey-500 nova:text-deemphasized text-sm inline-flex gap-1">
        <FtlMsg id="confirm-signup-code-code-expired">
          <p>Code expired?</p>
        </FtlMsg>
        {resendCountdown > 0 ? (
          <FtlMsg
            id="confirm-signup-code-resend-code-countdown"
            vars={{ seconds: resendCountdown }}
          >
            <button
              id="resend"
              className="link-blue cursor-not-allowed opacity-50"
              disabled
            >
              Email new code in {resendCountdown} seconds
            </button>
          </FtlMsg>
        ) : (
          <FtlMsg id="confirm-signup-code-resend-code-link">
            <button
              id="resend"
              className="link-blue"
              onClick={handleResendCode}
              disabled={resendCodeLoading || throttle.isThrottled}
            >
              Email new code.
            </button>
          </FtlMsg>
        )}
      </div>
    </AppLayout>
  );
};

export default ConfirmSignupCode;
