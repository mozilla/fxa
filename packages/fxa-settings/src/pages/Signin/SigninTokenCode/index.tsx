/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { FtlMsg } from 'fxa-react/lib/utils';
import {
  isWebIntegration,
  useAuthClient,
  useConfig,
  useFtlMsgResolver,
  useSession,
} from '../../../models';
import { usePageViewEvent } from '../../../lib/metrics';
import { EmailCodeImage } from '../../../components/images';
import FormVerifyCode, {
  FormAttributes,
} from '../../../components/FormVerifyCode';
import { REACT_ENTRYPOINT } from '../../../constants';
import CardHeader from '../../../components/CardHeader';
import GleanMetrics from '../../../lib/glean';
import { useGleanView } from '../../../lib/glean/useGleanView';
import AppLayout from '../../../components/AppLayout';
import { SigninTokenCodeProps } from './interfaces';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { handleNavigation } from '../utils';
import { toSigninFacts } from '../routeSignin';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { isSigninMachineEnabled } from '../../../lib/auth-machine/flag';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import { setCurrentAccount } from '../../../lib/storage-utils';
import { useWebRedirect, useThrottle } from '../../../lib/hooks';
import { useMounted } from '../../../lib/hooks/useMounted';
import Banner, { ResendCodeSuccessBanner } from '../../../components/Banner';

export const viewName = 'signin-token-code';

const SIX_DIGIT_NUMBER_REGEX = /^\d{6}$/;
const RESEND_CODE_COUNTDOWN = 30;

const SigninTokenCode = ({
  finishOAuthFlowHandler,
  integration,
  signinState,
  keyFetchToken,
  unwrapBKey,
  onSessionVerified,
  totpRedirected,
  setCurrentSplitLayout,
}: SigninTokenCodeProps) => {
  usePageViewEvent(viewName, REACT_ENTRYPOINT);
  const session = useSession();
  const location = useLocation();
  const navigate = useNavigate();
  const mounted = useMounted();

  const {
    email,
    uid,
    sessionToken,
    verificationReason,
    showInlineRecoveryKeySetup,
    isPasswordlessOtpSignin,
    isSignInWithThirdPartyAuth,
  } = signinState;

  const [localizedErrorBannerMessage, setLocalizedErrorBannerMessage] =
    useState('');
  const [showResendSuccessBanner, setShowResendSuccessBanner] = useState(false);
  const [animateBanner, setAnimateBanner] = useState(false);
  const [codeErrorMessage, setCodeErrorMessage] = useState<string>('');
  const [resendCodeLoading, setResendCodeLoading] = useState<boolean>(false);
  const [resendCountdown, setResendCountdown] = useState<number>(0);
  const { isThrottled, startThrottle } = useThrottle();

  const authClient = useAuthClient();
  const config = useConfig();
  const machine = useAuthMachine();
  const machineOn =
    isSigninMachineEnabled(integration, location.search, config) &&
    machine?.state?.name === 'verify.tokenCode';
  const webRedirectCheck = useWebRedirect(integration.data.redirectTo);
  const redirectTo =
    isWebIntegration(integration) && webRedirectCheck?.isValid
      ? integration.data.redirectTo
      : '';

  const ftlMsgResolver = useFtlMsgResolver();
  const localizedCustomCodeRequiredMessage = ftlMsgResolver.getMsg(
    'signin-token-code-required-error',
    'Confirmation code required'
  );
  const localizedInvalidCode = getLocalizedErrorMessage(
    ftlMsgResolver,
    AuthUiErrors.INVALID_VERIFICATION_CODE
  );

  const formAttributes: FormAttributes = {
    inputFtlId: 'signin-token-code-input-label-v2',
    inputLabelText: 'Enter 6-digit code',
    pattern: '[0-9]{6}',
    maxLength: 6,
    submitButtonFtlId: 'signin-token-code-confirm-button',
    submitButtonText: 'Confirm',
  };

  useGleanView(() => GleanMetrics.loginConfirmation.view());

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

  const handleAnimationEnd = () => {
    // We add the "shake" animation to bring attention to the success banner
    // when the success banner was already displayed. We have to remove the
    // class once the animation completes or the animation won't replay.
    setAnimateBanner(false);
  };

  const handleResendCode = async () => {
    setResendCodeLoading(true);
    try {
      await session.sendVerificationCode(sessionToken);

      if (showResendSuccessBanner) {
        // shake the banner if it is already displayed
        setAnimateBanner(true);
      } else {
        setShowResendSuccessBanner(true);
      }
    } catch (error) {
      setShowResendSuccessBanner(false);
      if (error.errno === AuthUiErrors.THROTTLED.errno) {
        startThrottle(error);
        setLocalizedErrorBannerMessage(
          getLocalizedErrorMessage(ftlMsgResolver, error)
        );
      } else {
        setLocalizedErrorBannerMessage(
          ftlMsgResolver.getMsg(
            'signin-token-code-resend-error',
            'Something went wrong. A new code could not be sent.'
          )
        );
      }
    } finally {
      setResendCodeLoading(false);
      // Start countdown
      setResendCountdown(RESEND_CODE_COUNTDOWN);
    }
  };

  const clearErrorMessages = () => {
    setLocalizedErrorBannerMessage('');
    setCodeErrorMessage('');
  };

  const onSubmit = useCallback(
    async (code: string) => {
      clearErrorMessages();
      if (!SIX_DIGIT_NUMBER_REGEX.test(code)) {
        setCodeErrorMessage(localizedInvalidCode);
        return;
      }

      GleanMetrics.loginConfirmation.submit();
      try {
        await session.verifySession(code, {}, { sessionToken, uid });
        // Settings opens the current account, which another tab can change.
        setCurrentAccount(uid);

        // Attempt to finish any key stretching upgrades
        await onSessionVerified(sessionToken);

        // TODO: Bounced email redirect to `/signin_bounced`. Try
        // reaching signin_token_code in one browser and deleting the account
        // in another. You reach the "Sorry. We've locked your account" screen
        GleanMetrics.loginConfirmation.success();

        const navigationOptions = {
          navigate,
          email,
          signinData: {
            uid,
            sessionToken,
            verificationReason,
            emailVerified: true,
            sessionVerified: true,
            keyFetchToken,
          },
          unwrapBKey,
          integration,
          finishOAuthFlowHandler,
          queryParams: location.search,
          redirectTo,
          showInlineRecoveryKeySetup,
          handleFxaLogin: false,
          handleFxaOAuthLogin: true,
          performNavigation: !integration.isFirefoxMobileClient(),
          isPasswordlessOtpSignin,
          isSignInWithThirdPartyAuth,
          authClient,
        };

        await GleanMetrics.isDone();

        // Only a TOTP redirect stops here; after any other unmount, such as Back, the legacy call finishes.
        if (machineOn && totpRedirected.current) {
          return;
        }

        const { error: navError } =
          machineOn && mounted.current
            ? await machine.send(
                {
                  type: 'CODE_VERIFIED',
                  facts: toSigninFacts(navigationOptions),
                },
                navigationOptions
              )
            : await handleNavigation(navigationOptions);
        if (navError) {
          setLocalizedErrorBannerMessage(
            getLocalizedErrorMessage(ftlMsgResolver, navError)
          );
        }
      } catch (error) {
        const localizedErrorMessage = getLocalizedErrorMessage(
          ftlMsgResolver,
          error
        );
        if (error.errno === AuthUiErrors.THROTTLED.errno) {
          setShowResendSuccessBanner(false);
          startThrottle(error);
          setLocalizedErrorBannerMessage(localizedErrorMessage);
        } else {
          // TODO in FXA-9714 - show in tooltip or banner? we might end up with unexpected errors shown in tooltip with current pattern
          setCodeErrorMessage(localizedErrorMessage);
        }
      }
    },
    [
      email,
      finishOAuthFlowHandler,
      ftlMsgResolver,
      integration,
      keyFetchToken,
      localizedInvalidCode,
      location.search,
      navigate,
      redirectTo,
      session,
      sessionToken,
      uid,
      unwrapBKey,
      verificationReason,
      showInlineRecoveryKeySetup,
      isPasswordlessOtpSignin,
      isSignInWithThirdPartyAuth,
      onSessionVerified,
      startThrottle,
      machine,
      machineOn,
      mounted,
      totpRedirected,
      authClient,
    ]
  );

  const cmsInfo = integration?.getCmsInfo();
  const cmsPageTitle = cmsInfo?.SigninTokenCodePage?.pageTitle;
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'signin-token-code-page-title',
    'Confirm sign-in with email code'
  );
  const splitLayout = cmsInfo?.SigninTokenCodePage?.splitLayout;
  const additionalAccessibilityInfo =
    cmsInfo?.shared.additionalAccessibilityInfo;

  return (
    <AppLayout
      {...{ cmsInfo, cmsPageTitle, splitLayout, setCurrentSplitLayout }}
      title={localizedPageTitle}
    >
      <CardHeader
        headingText="Enter confirmation code"
        headingAndSubheadingFtlId="signin-token-code-heading-2"
        {...{
          cmsLogoUrl: cmsInfo?.shared.logoUrl,
          cmsLogoAltText: cmsInfo?.shared.logoAltText,
          cmsHeadline: cmsInfo?.SigninTokenCodePage?.headline,
          cmsDescription: cmsInfo?.SigninTokenCodePage?.description,
          cmsHeadlineFontSize: cmsInfo?.shared.headlineFontSize,
          cmsHeadlineTextColor: cmsInfo?.shared.headlineTextColor,
        }}
      />
      {showResendSuccessBanner && !localizedErrorBannerMessage && (
        <ResendCodeSuccessBanner
          animation={{
            handleAnimationEnd,
            animate: animateBanner,
            className: 'animate-shake',
          }}
        />
      )}
      {localizedErrorBannerMessage && (
        <Banner
          type="error"
          content={{ localizedHeading: localizedErrorBannerMessage }}
        />
      )}

      <EmailCodeImage
        illustrationsTheme={cmsInfo?.shared?.illustrationsTheme}
      />

      <FtlMsg
        id="signin-token-code-instruction-v2"
        vars={{ email }}
        elems={{ email: <span className="font-bold break-all" /> }}
      >
        <p id="verification-email-message" className="my-4 text-sm">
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
          verifyCode: onSubmit,
          localizedCustomCodeRequiredMessage,
          codeErrorMessage,
          setCodeErrorMessage,
          cmsButton: {
            color: cmsInfo?.shared.buttonColor,
          },
          isThrottled,
        }}
      />

      <div className="animate-delayed-fade-in opacity-0 mt-5 text-grey-500 nova:text-deemphasized text-xs inline-flex gap-1">
        <FtlMsg id="signin-token-code-code-expired">
          <p>Code expired?</p>
        </FtlMsg>
        {resendCountdown > 0 ? (
          <FtlMsg
            id="signin-token-code-resend-code-countdown"
            vars={{ seconds: resendCountdown }}
          >
            <button
              className="link-blue cursor-not-allowed opacity-50"
              disabled
            >
              Email new code in {resendCountdown} seconds
            </button>
          </FtlMsg>
        ) : (
          <FtlMsg id="signin-token-code-resend-code-link">
            <button
              className="link-blue"
              onClick={handleResendCode}
              disabled={resendCodeLoading || isThrottled}
            >
              Email new code.
            </button>
          </FtlMsg>
        )}
      </div>
    </AppLayout>
  );
};

export default SigninTokenCode;
