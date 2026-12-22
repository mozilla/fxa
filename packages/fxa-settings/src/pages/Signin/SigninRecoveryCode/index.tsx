/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useCallback, useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { FtlMsg } from 'fxa-react/lib/utils';
import {
  isWebIntegration,
  useAuthClient,
  useConfig,
  useFtlMsgResolver,
} from '../../../models';
import { BackupCodesImage } from '../../../components/images';
import LinkExternal from 'fxa-react/components/LinkExternal';
import FormVerifyCode, {
  FormAttributes,
  InputModeEnum,
} from '../../../components/FormVerifyCode';
import GleanMetrics from '../../../lib/glean';
import { useGleanView } from '../../../lib/glean/useGleanView';
import AppLayout from '../../../components/AppLayout';
import { SigninRecoveryCodeProps } from './interfaces';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { storeAccountData } from '../../../lib/storage-utils';
import { handleNavigation } from '../utils';
import { toSigninFacts } from '../routeSignin';
import { needsPasswordAfterSecondFactor } from '../needsPasswordAfterSecondFactor';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import { useWebRedirect, useNavigateWithQuery } from '../../../lib/hooks';
import { useMounted } from '../../../lib/hooks/useMounted';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { isSigninMachineEnabled } from '../../../lib/auth-machine/flag';
import { isBase32Crockford } from '../../../lib/utilities';
import Banner from '../../../components/Banner';
import { HeadingPrimary } from '../../../components/HeadingPrimary';
import ButtonBack from '../../../components/ButtonBack';
import classNames from 'classnames';
import { setStoredSignedInStatus } from '../../../models/Session';

export const viewName = 'signin-recovery-code';

const SigninRecoveryCode = ({
  finishOAuthFlowHandler,
  integration,
  keyFetchToken,
  lastFourPhoneDigits,
  navigateToRecoveryPhone,
  signinState,
  submitRecoveryCode,
  unwrapBKey,
  loading = false,
  setCurrentSplitLayout,
  supportsKeysOptionalLogin,
}: SigninRecoveryCodeProps) => {
  useGleanView(() => GleanMetrics.loginBackupCode.view());

  const navigateWithQuery = useNavigateWithQuery();

  const [codeErrorMessage, setCodeErrorMessage] = useState<string>('');
  const [bannerErrorMessage, setBannerErrorMessage] = useState<string>('');
  const [bannerErrorDescription, setBannerErrorDescription] =
    useState<string>('');
  const ftlMsgResolver = useFtlMsgResolver();
  const localizedCustomCodeRequiredMessage = ftlMsgResolver.getMsg(
    'signin-recovery-code-required-error',
    'Backup authentication code required'
  );
  const location = useLocation();
  const authClient = useAuthClient();
  const navigate = useNavigate();
  const config = useConfig();
  const machine = useAuthMachine();
  const machineOn =
    isSigninMachineEnabled(integration, location.search, config) &&
    machine?.state?.name === 'verify.recoveryCode';
  const mounted = useMounted();

  const webRedirectCheck = useWebRedirect(integration.data.redirectTo);

  const redirectTo =
    isWebIntegration(integration) && webRedirectCheck?.isValid
      ? integration.data.redirectTo
      : '';

  const formAttributes: FormAttributes = {
    inputFtlId: 'signin-recovery-code-input-label-v2',
    inputLabelText: 'Enter 10-character code',
    inputMode: InputModeEnum.text,
    pattern: '[a-zA-Z0-9]',
    maxLength: 10,
    submitButtonFtlId: 'signin-recovery-code-confirm-button',
    submitButtonText: 'Confirm',
  };

  const {
    email,
    sessionToken,
    uid,
    verificationMethod,
    verificationReason,
    isSessionAALUpgrade,
  } = signinState;

  const clearBanners = () => {
    setBannerErrorMessage('');
    setBannerErrorDescription('');
    setCodeErrorMessage('');
  };

  const onSuccessNavigate = useCallback(async () => {
    const requiresPasswordForLogin = integration.requiresPasswordForLogin(
      supportsKeysOptionalLogin
    );
    // Passwordless sign-in needing keys must set a password;
    // defer the browser login messages.
    // The slice applies this rule. After the user leaves, the machine ignores the event.
    const sendToMachine = machineOn && mounted.current;
    const passwordCreationReason =
      !sendToMachine &&
      needsPasswordAfterSecondFactor({
        isPasswordlessOtpSignin: !!signinState.isPasswordlessOtpSignin,
        isSignInWithThirdPartyAuth: !!signinState.isSignInWithThirdPartyAuth,
        requiresPasswordForLogin,
      });
    if (passwordCreationReason) {
      navigateWithQuery('/post_verify/set_password', {
        replace: true,
        state: { passwordCreationReason },
      });
      return;
    }

    const navigationOptions = {
      navigate,
      email,
      signinData: {
        uid,
        sessionToken,
        verificationReason,
        verificationMethod,
        emailVerified: true,
        sessionVerified: true,
        keyFetchToken,
      },
      unwrapBKey,
      integration,
      finishOAuthFlowHandler,
      redirectTo,
      queryParams: location.search,
      isSessionAALUpgrade,
      handleFxaLogin: true,
      handleFxaOAuthLogin: true,
      performNavigation: !integration.isFirefoxMobileClient(),
      isPasswordlessOtpSignin: signinState.isPasswordlessOtpSignin,
      authClient,
    };

    const { error } = sendToMachine
      ? await machine.send(
          {
            type: 'CODE_VERIFIED',
            facts: {
              ...toSigninFacts(navigationOptions),
              isSignInWithThirdPartyAuth:
                !!signinState.isSignInWithThirdPartyAuth,
              requiresPasswordForLogin,
            },
          },
          navigationOptions
        )
      : await handleNavigation(navigationOptions);
    if (error) {
      setBannerErrorMessage(getLocalizedErrorMessage(ftlMsgResolver, error));
    }
  }, [
    isSessionAALUpgrade,
    email,
    integration,
    finishOAuthFlowHandler,
    keyFetchToken,
    location.search,
    navigate,
    redirectTo,
    sessionToken,
    verificationMethod,
    verificationReason,
    uid,
    unwrapBKey,
    ftlMsgResolver,
    authClient,
    signinState,
    supportsKeysOptionalLogin,
    navigateWithQuery,
    machine,
    machineOn,
    mounted,
  ]);

  const localizedInvalidCodeError = getLocalizedErrorMessage(
    ftlMsgResolver,
    AuthUiErrors.INVALID_RECOVERY_CODE
  );

  const onSubmit = async (code: string) => {
    clearBanners();
    GleanMetrics.loginBackupCode.submit();

    if (code.length !== 10 || !isBase32Crockford(code)) {
      setCodeErrorMessage(localizedInvalidCodeError);
      return;
    }

    const response = await submitRecoveryCode(code.toLowerCase());

    if (response.data?.consumeRecoveryCode.remaining !== undefined) {
      GleanMetrics.loginBackupCode.success();
      storeAccountData({
        sessionToken,
        email,
        uid,
        // Update verification status of stored current account
        verified: true,
        sessionVerified: true,
        // OTP sign-in is the only genuinely passwordless case; a third-party
        // account may have a password, so leave it unset and let SetPassword verify.
        ...(signinState.isPasswordlessOtpSignin && { hasPassword: false }),
      });

      setStoredSignedInStatus(true);
      await new Promise((resolve) => setTimeout(resolve, 100));

      onSuccessNavigate();
    }

    if (response.error) {
      let localizedError: string;

      localizedError = getLocalizedErrorMessage(ftlMsgResolver, response.error);
      if (localizedError === localizedInvalidCodeError) {
        setCodeErrorMessage(localizedError);
        return;
      }
      setBannerErrorMessage(localizedError);
    }
  };

  const handleNavigateToRecoveryPhone = async () => {
    clearBanners();
    const handledError = await navigateToRecoveryPhone();
    if (!handledError) {
      return;
    }
    if (
      handledError.errno === AuthUiErrors.BACKEND_SERVICE_FAILURE.errno ||
      handledError.errno === AuthUiErrors.FEATURE_NOT_ENABLED.errno ||
      handledError.errno === AuthUiErrors.SMS_SEND_RATE_LIMIT_EXCEEDED.errno ||
      handledError.errno === AuthUiErrors.UNEXPECTED_ERROR.errno
    ) {
      setBannerErrorMessage(
        ftlMsgResolver.getMsg(
          'signin-recovery-code-use-phone-failure',
          'There was a problem sending a code to your recovery phone'
        )
      );
      setBannerErrorDescription(
        ftlMsgResolver.getMsg(
          'signin-recovery-code-use-phone-failure-description',
          'Please try again later.'
        )
      );
      return;
    }
    setBannerErrorMessage(
      getLocalizedErrorMessage(ftlMsgResolver, handledError)
    );
  };

  const cmsInfo = integration.getCmsInfo();
  const cmsPage = cmsInfo?.SigninRecoveryCodePage;
  const splitLayout = cmsPage?.splitLayout;
  const cmsPageTitle = cmsPage?.pageTitle;
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'signin-recovery-code-page-title',
    'Sign in with a backup code'
  );
  const additionalAccessibilityInfo =
    cmsInfo?.shared.additionalAccessibilityInfo;

  return (
    <AppLayout
      {...{ cmsInfo, cmsPageTitle, splitLayout, setCurrentSplitLayout }}
      title={localizedPageTitle}
      loading={loading}
    >
      <div className="relative flex items-center mb-5">
        <ButtonBack />
        <FtlMsg id="signin-recovery-code-heading">
          <HeadingPrimary marginClass="">Sign in</HeadingPrimary>
        </FtlMsg>
      </div>

      {bannerErrorMessage && (
        <Banner
          type="error"
          content={{
            localizedHeading: bannerErrorMessage,
            localizedDescription: bannerErrorDescription,
          }}
        />
      )}
      {cmsPage?.primaryImage?.url ? (
        <img
          src={cmsPage.primaryImage.url}
          alt={cmsPage.primaryImage.altText || ''}
          className="mx-auto my-4"
        />
      ) : (
        <BackupCodesImage
          illustrationsTheme={cmsInfo?.shared?.illustrationsTheme}
        />
      )}

      {cmsPage?.headline ? (
        <h2 className="card-header">{cmsPage.headline}</h2>
      ) : (
        <FtlMsg id="signin-recovery-code-sub-heading">
          <h2 className="card-header">Enter backup authentication code</h2>
        </FtlMsg>
      )}

      {cmsPage?.description ? (
        <p className="mt-2 text-sm">{cmsPage.description}</p>
      ) : (
        <FtlMsg id="signin-recovery-code-instruction-v3">
          <p className="mt-2 text-sm">
            Enter one of the one-time-use codes you saved when you set up
            two-step authentication.
          </p>
        </FtlMsg>
      )}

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
          cmsButton: {
            color: cmsInfo?.shared?.buttonColor,
            text: cmsPage?.primaryButtonText,
          },
        }}
        gleanDataAttrs={{ id: 'login_backup_codes_submit' }}
      />

      <div
        className={classNames(
          'mt-10 link-blue text-sm flex',
          lastFourPhoneDigits ? 'justify-between' : 'justify-center'
        )}
      >
        {lastFourPhoneDigits && (
          <FtlMsg id="signin-recovery-code-phone-link">
            <button
              className="link-blue"
              data-glean-id="login_backup_codes_phone_instead"
              onClick={handleNavigateToRecoveryPhone}
            >
              Use recovery phone
            </button>
          </FtlMsg>
        )}
        <FtlMsg id="signin-recovery-code-support-link">
          <LinkExternal
            href="https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication"
            gleanDataAttrs={{ id: 'login_backup_codes_locked_out_link' }}
          >
            Are you locked out?
          </LinkExternal>
        </FtlMsg>
      </div>
    </AppLayout>
  );
};

export default SigninRecoveryCode;
