/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useRef, useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router';
import { FtlMsg } from 'fxa-react/lib/utils';
import {
  useAlertBar,
  useAuthClient,
  useConfig,
  useFtlMsgResolver,
  useSession,
} from '../../../models';
import { logViewEvent } from '../../../lib/metrics';
import { MozServices } from '../../../lib/types';
import firefox from '../../../lib/channels/firefox';
import AppLayout from '../../../components/AppLayout';
import GleanMetrics from '../../../lib/glean';
import { useGleanView } from '../../../lib/glean/useGleanView';
import { SigninIntegration, SigninLocationState } from '../interfaces';
import type { UseFxAStatusResult } from '../../../lib/hooks';
import { useNavigateWithQuery } from '../../../lib/hooks';
import { useMounted } from '../../../lib/hooks/useMounted';
import { handleNavigation } from '../utils';
import { toSigninFacts } from '../routeSignin';
import {
  isPlainClick,
  useAuthMachine,
} from '../../../lib/auth-machine/useAuthMachine';
import { isSigninMachineEnabled } from '../../../lib/auth-machine/flag';
import { needsPasswordAfterSecondFactor } from '../needsPasswordAfterSecondFactor';
import { FinishOAuthFlowHandler } from '../../../lib/oauth/hooks';
import { storeAccountData } from '../../../lib/storage-utils';
import {
  getLocalizedErrorMessage,
  HandledError,
} from '../../../lib/error-utils';
import protectionShieldIconLegacy from '@fxa/shared/assets/images/protection-shield.svg';
import { ReactComponent as CodeImage } from '../../../components/images/nova/code.min.svg';
import { isNovaTheme } from '../../../lib/nova';
import Banner from '../../../components/Banner';
import { SensitiveData } from '../../../lib/sensitive-data-client';
import { HeadingPrimary } from '../../../components/HeadingPrimary';
import FormVerifyTotp from '../../../components/FormVerifyTotp';

// TODO: show a banner success message if a user is coming from reset password
// in FXA-6491. This differs from content-server where currently, users only
// get an email confirmation with no success message.

export type SigninTotpCodeProps = {
  finishOAuthFlowHandler: FinishOAuthFlowHandler;
  integration: SigninIntegration;
  redirectTo?: string;
  signinState: SigninLocationState;
  submitTotpCode: (totpCode: string) => Promise<{ error?: HandledError }>;
  serviceName?: MozServices;
  setCurrentSplitLayout?: (value: boolean) => void;
  useFxAStatusResult: UseFxAStatusResult;
} & SensitiveData.AuthData;

export const viewName = 'signin-totp-code';

export const SigninTotpCode = ({
  finishOAuthFlowHandler,
  integration,
  redirectTo,
  signinState,
  submitTotpCode,
  keyFetchToken,
  unwrapBKey,
  setCurrentSplitLayout,
  useFxAStatusResult,
}: SigninTotpCodeProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const location = useLocation();
  const navigate = useNavigate();
  const navigateWithQuery = useNavigateWithQuery();
  const session = useSession();
  const isSessionAALUpgrade = signinState.isSessionAALUpgrade;
  const alertBar = useAlertBar();
  const authClient = useAuthClient();
  const config = useConfig();
  const machine = useAuthMachine();
  const machineOn =
    isSigninMachineEnabled(integration, location.search, config) &&
    machine?.state?.name === 'verify.totp';
  // A ref, because the machine can leave this state while a request is pending.
  const machineSend = useRef(machine?.send);
  machineSend.current = machineOn ? machine.send : undefined;
  const mounted = useMounted();

  const [bannerError, setBannerError] = useState<string>('');

  const handleSignOut = async () => {
    try {
      setBannerError('');
      await session.destroy();
      // Send a logout event to Firefox even if the user is in a non-Sync flow.
      // If the user is signed into the browser, they need to drop the now
      // destroyed session token. Mobile users will have the web view closed
      // and can start the signin process from the menu.
      firefox.fxaLogout({ uid: signinState.uid });
      if (machineOn) {
        await machine.send({ type: 'SIGNED_OUT' });
      } else {
        navigateWithQuery('/');
      }
    } catch (error) {
      setBannerError(
        ftlMsgResolver.getMsg(
          'signin-totp-code-aal-sign-out-error',
          'Sorry, there was a problem signing you out'
        )
      );
    }
  };

  const localizedBannerAALUpgrade = isSessionAALUpgrade
    ? {
        header: ftlMsgResolver.getMsg(
          'signin-totp-code-aal-banner-header',
          'Why are you being asked to authenticate?'
        ),
        content: ftlMsgResolver.getMsg(
          'signin-totp-code-aal-banner-content',
          'You set up two-step authentication on your account, but haven’t signed in with a code on this device yet.'
        ),
      }
    : undefined;

  useGleanView(() => GleanMetrics.totpForm.view());

  const onSubmit = async (code: string) => {
    setBannerError('');

    const { error } = await submitTotpCode(code);
    GleanMetrics.totpForm.submit();
    logViewEvent('flow', `${viewName}.submit`);

    if (error) {
      setBannerError(getLocalizedErrorMessage(ftlMsgResolver, error));
      return;
    } else {
      // Clear lingering error alert caused by insufficient AAL error (see FXA-12707)
      if (isSessionAALUpgrade) {
        alertBar.hide();
      }

      GleanMetrics.totpForm.success();

      const {
        email,
        uid,
        sessionToken,
        verificationMethod,
        verificationReason,
        showInlineRecoveryKeySetup,
      } = signinState;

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

      const requiresPasswordForLogin = integration.requiresPasswordForLogin(
        useFxAStatusResult.supportsKeysOptionalLogin
      );
      // Passwordless sign-in needing keys: redirect to set_password.
      // Other flows continue through handleNavigation.
      // passwordCreationReason tags the Glean reason on the destination page.
      // With the machine on, the slice applies this rule. The legacy call runs when
      // the page is unmounted or the machine is not in verify.totp at this point.
      const sendToMachine = mounted.current ? machineSend.current : undefined;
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
        showInlineRecoveryKeySetup,
        isSessionAALUpgrade,
        handleFxaLogin: true,
        handleFxaOAuthLogin: true,
        performNavigation: !integration.isFirefoxMobileClient(),
        isPasswordlessOtpSignin: signinState.isPasswordlessOtpSignin,
        authClient,
      };

      const { error: navError } = sendToMachine
        ? await sendToMachine(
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
      if (navError) {
        setBannerError(getLocalizedErrorMessage(ftlMsgResolver, navError));
      }
    }
  };

  const cmsInfo = integration.getCmsInfo();
  const cmsPage = cmsInfo?.SigninTotpCodePage;
  const cmsPageTitle = cmsPage?.pageTitle;
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'signin-totp-code-page-title',
    'Sign in with two-step authentication'
  );
  const splitLayout = cmsPage?.splitLayout;
  const additionalAccessibilityInfo =
    cmsInfo?.shared.additionalAccessibilityInfo;
  return (
    <AppLayout
      {...{ cmsInfo, cmsPageTitle, splitLayout, setCurrentSplitLayout }}
      title={localizedPageTitle}
    >
      <FtlMsg id="signin-totp-code-header">
        <HeadingPrimary>Sign in</HeadingPrimary>
      </FtlMsg>

      {isSessionAALUpgrade && localizedBannerAALUpgrade && (
        <Banner
          type="info"
          content={{
            localizedHeading: localizedBannerAALUpgrade.header,
            localizedDescription: localizedBannerAALUpgrade.content,
          }}
        />
      )}

      {cmsPage?.headline ? (
        <h2 className="card-header nova:mb-4">{cmsPage.headline}</h2>
      ) : (
        <FtlMsg id="signin-totp-code-subheader-v2">
          <h2 className="card-header nova:mb-4">
            Enter two-step authentication code
          </h2>
        </FtlMsg>
      )}

      <div className="flex space-x-4 nova:gap-4">
        {/* Inline so the Nova art's color roles follow dark mode. */}
        {isNovaTheme() ? (
          <CodeImage aria-hidden className="h-auto w-20 shrink-0" />
        ) : (
          <img src={protectionShieldIconLegacy} alt="" />
        )}
        {cmsPage?.description ? (
          <p className="mt-5 text-md nova:mt-2 nova:ms-1">
            {cmsPage.description}
          </p>
        ) : (
          <FtlMsg id="signin-totp-code-instruction-v4">
            <p className="mt-5 text-md nova:mt-2 nova:ms-1">
              Check your <strong>authenticator app</strong> to confirm your
              sign-in.
            </p>
          </FtlMsg>
        )}
      </div>

      {additionalAccessibilityInfo && (
        <p className="mt-2 mb-4 text-sm">{additionalAccessibilityInfo}</p>
      )}

      {bannerError && (
        <Banner type="error" content={{ localizedHeading: bannerError }} />
      )}

      <FormVerifyTotp
        codeLength={6}
        codeType="numeric"
        errorMessage={bannerError}
        inputPrefixDataTestId="totp"
        localizedInputLabel={ftlMsgResolver.getMsg(
          'signin-totp-code-input-label-v4',
          'Enter 6-digit code'
        )}
        localizedSubmitButtonText={
          cmsPage?.primaryButtonText ||
          ftlMsgResolver.getMsg('signin-totp-code-confirm-button', 'Confirm')
        }
        setErrorMessage={setBannerError}
        verifyCode={onSubmit}
        className="my-6"
        cmsButton={{
          color: cmsInfo?.shared.buttonColor,
        }}
      />
      <div className="mt-8 link-blue text-sm flex justify-between">
        {!isSessionAALUpgrade ? (
          <FtlMsg id="signin-totp-code-other-account-link">
            {/* TODO in FXA-8636 replace with Link component once index reactified */}
            <a
              href="/"
              className="text-sm link-blue"
              data-glean-id="login_totp_code_different_account_link"
              onClick={(e) => {
                e.preventDefault();
                if (machineOn) {
                  machine.send({
                    type: 'USE_DIFFERENT_ACCOUNT',
                    email: signinState.email,
                  });
                } else {
                  navigateWithQuery('/', {
                    state: {
                      prefillEmail: signinState.email,
                    },
                  });
                }
              }}
            >
              Use a different account
            </a>
          </FtlMsg>
        ) : (
          <FtlMsg id="signin-totp-code-aal-sign-out">
            {/* If this is a session AAL upgrade, do not offer to use a different account, only
              sign out. This was a redirect from Settings and we do not reliably have Sync oauth
              query parameters in desktop or mobile to initiate a Sync login, or even be able to
              tell that it's a Sync integration */}
            <button
              className="link-blue"
              data-glean-id="login_totp_code_aal_sign_out"
              onClick={handleSignOut}
            >
              Sign out of this account
            </button>
          </FtlMsg>
        )}
        <FtlMsg id="signin-totp-code-recovery-code-link">
          <Link
            to={`/signin_recovery_choice${location.search}`}
            state={signinState}
            className="text-end"
            data-glean-id="login_totp_code_trouble_link"
            onClick={(e) => {
              if (machineOn && isPlainClick(e)) {
                e.preventDefault();
                machine.send({ type: 'TROUBLE' }, { signinState });
              }
            }}
          >
            Trouble entering code?
          </Link>
        </FtlMsg>
      </div>
    </AppLayout>
  );
};

export default SigninTotpCode;
