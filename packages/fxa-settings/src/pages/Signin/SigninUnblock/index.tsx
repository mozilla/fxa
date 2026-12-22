/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useState } from 'react';
import { usePageViewEvent } from '../../../lib/metrics';
import { FtlMsg } from 'fxa-react/lib/utils';
import { useNavigate, useLocation } from 'react-router';
import { useNavigateWithQuery, useWebRedirect } from '../../../lib/hooks';
import { useMounted } from '../../../lib/hooks/useMounted';
import { REACT_ENTRYPOINT } from '../../../constants';
import CardHeader from '../../../components/CardHeader';
import AppLayout from '../../../components/AppLayout';
import FormVerifyCode, {
  FormAttributes,
  InputModeEnum,
} from '../../../components/FormVerifyCode';
import {
  isWebIntegration,
  useAlertBar,
  useAuthClient,
  useConfig,
  useFtlMsgResolver,
} from '../../../models';
import LinkExternal from 'fxa-react/components/LinkExternal';
import { SigninUnblockProps } from './interfaces';
import { EmailCodeImage } from '../../../components/images';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import GleanMetrics from '../../../lib/glean';
import {
  StoredAccountData,
  storeAccountData,
} from '../../../lib/storage-utils';
import { handleNavigation } from '../utils';
import { toSigninFacts } from '../routeSignin';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { isSigninMachineEnabled } from '../../../lib/auth-machine/flag';
import { ResendStatus } from '../../../lib/types';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import Banner, { ResendCodeSuccessBanner } from '../../../components/Banner';

export const viewName = 'signin-unblock';

export const SigninUnblock = ({
  email,
  hasLinkedAccount,
  hasPassword,
  signinWithUnblockCode,
  resendUnblockCodeHandler,
  integration,
  finishOAuthFlowHandler,
  setCurrentSplitLayout,
}: SigninUnblockProps) => {
  usePageViewEvent(viewName, REACT_ENTRYPOINT);

  const [bannerErrorMessage, setBannerErrorMessage] = useState('');
  const [codeErrorMessage, setCodeErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resendStatus, setResendStatus] = useState<ResendStatus>(
    ResendStatus.none
  );

  const alertBar = useAlertBar();
  const ftlMsgResolver = useFtlMsgResolver();
  const location = useLocation();
  const navigate = useNavigate();
  const navigateWithQuery = useNavigateWithQuery();
  const authClient = useAuthClient();
  const config = useConfig();
  const machine = useAuthMachine();
  const machineOn =
    isSigninMachineEnabled(integration, location.search, config) &&
    machine?.state?.name === 'unblock';
  const mounted = useMounted();

  const webRedirectCheck = useWebRedirect(integration.data.redirectTo);
  const redirectTo =
    isWebIntegration(integration) &&
    integration.data.redirectTo &&
    webRedirectCheck?.isValid
      ? integration.data.redirectTo
      : '';

  const formAttributes: FormAttributes = {
    inputFtlId: 'signin-unblock-code-input',
    inputLabelText: 'Enter authorization code',
    inputMode: InputModeEnum.text,
    pattern: '[a-zA-Z0-9]{8}',
    maxLength: 8,
    submitButtonFtlId: 'signin-unblock-submit-button',
    submitButtonText: 'Continue',
  };

  const localizedCustomCodeRequiredMessage = ftlMsgResolver.getMsg(
    'signin-unblock-code-required-error',
    'Authorization code required'
  );

  const isValidCodeFormat = (unblockCode: string) => {
    return /^[a-zA-Z0-9]+$/.test(unblockCode);
  };

  const isValidLength = (unblockCode: string) => {
    return unblockCode.length === 8;
  };

  const getCodeFormatErrorMessage = (unblockCode: string) => {
    if (!isValidLength(unblockCode)) {
      return ftlMsgResolver.getMsg(
        'signin-unblock-code-incorrect-length',
        'Authorization code must contain 8 characters'
      );
    }
    if (!isValidCodeFormat(unblockCode)) {
      return ftlMsgResolver.getMsg(
        'signin-unblock-code-incorrect-format-2',
        'Authorization code can only contain letters and/or numbers'
      );
    }
    return;
  };

  const onSubmit = async (unblockCode: string) => {
    setBannerErrorMessage('');
    setResendStatus(ResendStatus.none);

    // Check if code format is valid and abort submission if not
    const localizedCodeInputError = getCodeFormatErrorMessage(unblockCode);
    if (localizedCodeInputError) {
      setCodeErrorMessage(localizedCodeInputError);
      return;
    }

    setIsLoading(true);
    GleanMetrics.login.submit();
    const { data, error } = await signinWithUnblockCode(unblockCode);
    // After the user leaves the page, the machine can ignore or misread the event, so the legacy call runs.
    const sendToMachine = machineOn && mounted.current;
    if (data) {
      GleanMetrics.login.success();

      const isFullyVerified =
        data.signIn.emailVerified && data.signIn.sessionVerified;
      const accountData: StoredAccountData = {
        email,
        uid: data.signIn.uid,
        lastLogin: Date.now(),
        sessionToken: data.signIn.sessionToken,
        verified: isFullyVerified,
        sessionVerified: data.signIn.sessionVerified,
        metricsEnabled: data.signIn.metricsEnabled,
        hasPassword: true,
      };

      storeAccountData(accountData);

      const navigationOptions = {
        navigate,
        email,
        signinData: data.signIn,
        unwrapBKey: data.unwrapBKey,
        integration,
        finishOAuthFlowHandler,
        queryParams: location.search,
        handleFxaLogin: true,
        handleFxaOAuthLogin: true,
        redirectTo,
        performNavigation: !(
          integration.isFirefoxMobileClient() && isFullyVerified
        ),
        authClient,
      };

      // If the web redirect is invalid, this shows an "Invalid redirect" message in alertBar
      // after being redirected to account settings. We might want to review the displayed error
      // because the error interrupted the user's task. (e.g., subscribing to a product)
      if (
        webRedirectCheck?.isValid === false &&
        webRedirectCheck?.localizedInvalidRedirectError
      ) {
        alertBar.error(webRedirectCheck.localizedInvalidRedirectError);
      }

      const { error: navError } = sendToMachine
        ? await machine.send(
            { type: 'UNBLOCK_OK', facts: toSigninFacts(navigationOptions) },
            navigationOptions
          )
        : await handleNavigation(navigationOptions);
      if (navError) {
        setBannerErrorMessage(
          getLocalizedErrorMessage(ftlMsgResolver, navError)
        );
      }
    }
    if (error) {
      const localizedErrorMessage = getLocalizedErrorMessage(
        ftlMsgResolver,
        error
      );
      switch (error.errno) {
        case AuthUiErrors.INCORRECT_PASSWORD.errno:
        case AuthUiErrors.INCORRECT_EMAIL_CASE.errno:
          const signinState = {
            email,
            // TODO: in FXA-9177, consider retrieving hasLinkedAccount and hasPassword from localStorage
            hasLinkedAccount,
            hasPassword,
            localizedErrorMessage,
          };
          if (sendToMachine) {
            await machine.send({
              type: 'UNBLOCK_REJECTED',
              state: signinState,
            });
          } else {
            navigateWithQuery(`/signin`, { state: signinState });
          }
          break;
        case AuthUiErrors.INCORRECT_UNBLOCK_CODE.errno:
        case AuthUiErrors.INVALID_UNBLOCK_CODE.errno:
          setCodeErrorMessage(localizedErrorMessage);
          break;
        default:
          setBannerErrorMessage(localizedErrorMessage);
      }
    }
    setIsLoading(false);
  };

  const handleResend = async () => {
    const { success, localizedErrorMessage } = await resendUnblockCodeHandler();
    if (success) {
      setBannerErrorMessage('');
      setResendStatus(ResendStatus.sent);
    } else if (localizedErrorMessage) {
      setResendStatus(ResendStatus.error);
      setBannerErrorMessage(localizedErrorMessage);
    }
  };

  const cmsInfo = integration.getCmsInfo();
  const cmsPageTitle = cmsInfo?.SigninUnblockCodePage?.pageTitle;
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'signin-unblock-page-title',
    'Authorize this sign-in'
  );
  const splitLayout = cmsInfo?.SigninUnblockCodePage?.splitLayout;
  const additionalAccessibilityInfo =
    cmsInfo?.shared.additionalAccessibilityInfo;

  return (
    <AppLayout
      {...{ cmsInfo, cmsPageTitle, splitLayout, setCurrentSplitLayout }}
      title={localizedPageTitle}
    >
      <CardHeader
        headingText="Authorize this sign-in"
        headingTextFtlId="signin-unblock-header"
        {...{
          cmsLogoUrl: cmsInfo?.shared.logoUrl,
          cmsLogoAltText: cmsInfo?.shared.logoAltText,
          cmsHeadline: cmsInfo?.SigninUnblockCodePage?.headline,
          cmsDescription: cmsInfo?.SigninUnblockCodePage?.description,
          cmsHeadlineFontSize: cmsInfo?.shared.headlineFontSize,
          cmsHeadlineTextColor: cmsInfo?.shared.headlineTextColor,
        }}
      />
      {bannerErrorMessage && (
        <Banner
          type="error"
          content={{ localizedHeading: bannerErrorMessage }}
        />
      )}
      {resendStatus === ResendStatus.sent && <ResendCodeSuccessBanner />}
      <EmailCodeImage
        illustrationsTheme={cmsInfo?.shared?.illustrationsTheme}
      />
      <FtlMsg id="signin-unblock-body" vars={{ email }}>
        <p className="text-sm">
          Check your email for the authorization code sent to {email}.
        </p>
      </FtlMsg>

      {additionalAccessibilityInfo && (
        <p className="text-sm mt-2">{additionalAccessibilityInfo}</p>
      )}

      <FormVerifyCode
        {...{
          formAttributes,
          viewName,
          verifyCode: onSubmit,
          localizedCustomCodeRequiredMessage,
          codeErrorMessage,
          setCodeErrorMessage,
          isLoading,
          cmsButton: {
            color: cmsInfo?.shared.buttonColor,
            text: cmsInfo?.SigninUnblockCodePage?.primaryButtonText,
          },
        }}
      />
      <div className="flex flex-col items-center gap-3 mt-8">
        <FtlMsg id="signin-unblock-resend-code-button">
          <button className="link-blue text-sm" onClick={handleResend}>
            Not in inbox or spam folder? Resend
          </button>
        </FtlMsg>
        <FtlMsg id="signin-unblock-support-link">
          <LinkExternal
            href="https://support.mozilla.org/kb/accounts-blocked"
            className="link-blue text-sm"
          >
            Why is this happening?
          </LinkExternal>
        </FtlMsg>
      </div>
    </AppLayout>
  );
};

export default SigninUnblock;
