/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useNavigate, Link, useLocation } from 'react-router';
import { useNavigateWithQuery, useWebRedirect } from '../../lib/hooks';
import { useMounted } from '../../lib/hooks/useMounted';
import { FtlMsg } from 'fxa-react/lib/utils';
import React, { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import AppLayout from '../../components/AppLayout';
import CardHeader from '../../components/CardHeader';
import InputPassword from '../../components/InputPassword';
import TermsPrivacyAgreement from '../../components/TermsPrivacyAgreement';
import AlternativeAuthOptions from '../../components/AlternativeAuthOptions';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import GleanMetrics from '../../lib/glean';
import { useGleanView } from '../../lib/glean/useGleanView';
import {
  useSensitiveDataClient,
  useFtlMsgResolver,
  isWebIntegration,
  isOAuthNativeIntegration,
  useAuthClient,
  useConfig,
} from '../../models';
import { usePasskeySignIn } from '../../lib/hooks/usePasskeySignIn';
import { shouldShowPasskeySignin } from '../../lib/passkeys';
import { isWebAuthnSupported } from '../../lib/passkeys/webauthn';
import { SigninFormData, SigninLocationState, SigninProps } from './interfaces';
import { handleNavigation } from './utils';
import { toSigninFacts } from './routeSignin';
import { useAuthMachine } from '../../lib/auth-machine/useAuthMachine';
import { isSigninMachineEnabled } from '../../lib/auth-machine/flag';
import { isSigninAuthenticating } from '../../lib/auth-machine/signin-slice';
import { isWafBlockedError } from 'fxa-auth-client/browser';
import {
  getLocalizedErrorMessage,
  isIncorrectPassword,
} from '../../lib/error-utils';
import Banner from '../../components/Banner';
import { BannerLinkProps } from '../../components/Banner/interfaces';
import CmsButtonWithFallback from '../../components/CmsButtonWithFallback';
import SigninUserLockup from './components/SigninUserLockup';

export const viewName = 'signin';

// Password-input signin. The container only renders this component when the
// flow needs a password.
const Signin = ({
  integration,
  email,
  hasLinkedAccount,
  beginSigninHandler,
  sendUnblockEmailHandler,
  hasPassword,
  hasPasskey,
  canLinkAccountUid,
  avatarData,
  avatarLoading,
  localizedErrorFromLocationState,
  finishOAuthFlowHandler,
  localizedSuccessBannerHeading,
  localizedSuccessBannerDescription,
  flowQueryParams,
  useFxAStatusResult: { supportsKeysOptionalLogin, fxaStatusState },
  hasBrowserAccount = false,
  setCurrentSplitLayout,
}: SigninProps) => {
  const config = useConfig();
  const location = useLocation();
  const sentFromSetPassword =
    (location.state as SigninLocationState | null)?.origin ===
    'post-verify-set-password';
  const navigate = useNavigate();
  const navigateWithQuery = useNavigateWithQuery();
  const ftlMsgResolver = useFtlMsgResolver();
  const webRedirectCheck = useWebRedirect(integration.data.redirectTo);
  const sensitiveDataClient = useSensitiveDataClient();
  const authClient = useAuthClient();
  const machine = useAuthMachine();
  const machineOn = isSigninMachineEnabled(
    integration,
    location.search,
    config
  );
  const mounted = useMounted();

  // Hide the CTA when we know WebAuthn is unsupported in this browser, rather
  // than showing a button that can only fail on click.
  const showPasskeySignin = shouldShowPasskeySignin(config, {
    hasPasskey,
    isWebAuthnSupported: isWebAuthnSupported(),
  });

  const passkey = usePasskeySignIn({
    integration,
    authClient,
    finishOAuthFlowHandler,
    ftlMsgResolver,
    navigateWithQuery,
    queryParams: location.search,
    flowQueryParams,
    surface: 'login',
    isButtonVisible: showPasskeySignin,
  });

  const { clearError: clearPasskeyError } = passkey;

  const [localizedBannerError, setLocalizedBannerError] = useState(
    localizedErrorFromLocationState || ''
  );
  const [localizedBannerErrorDescription, setLocalizedBannerErrorDescription] =
    useState<string>('');
  const [localizedBannerErrorLink, setLocalizedBannerErrorLink] = useState<
    BannerLinkProps | undefined
  >(undefined);
  const [passwordTooltipErrorText, setPasswordTooltipErrorText] =
    useState<string>('');
  const [signinLoading, setSigninLoading] = useState<boolean>(false);
  // Unlike signinLoading, which lingers after an error until the field is edited.
  const [signinAttemptInFlight, setSigninAttemptInFlight] =
    useState<boolean>(false);
  const [hasEngaged, setHasEngaged] = useState<boolean>(false);

  const isOAuthNative = isOAuthNativeIntegration(integration);
  const isSync = integration.isSync();
  const clientId = integration.getClientId();

  const legalTerms = integration.getLegalTerms();

  // Hide "Use a different account" when the user is signed into Firefox Desktop.
  // Users cannot choose another account due to the inability to merge
  // account/sync data (the "merge stop"/warning).
  const hideAccountSwitchLink =
    hasBrowserAccount && integration.isFirefoxDesktopClient();

  const isServiceWithEmailVerification =
    !!clientId && config.servicesWithEmailVerification.includes(clientId);

  const localizedPasswordFormLabel = ftlMsgResolver.getMsg(
    'signin-password-button-label',
    'Password'
  );
  const localizedValidPasswordError = ftlMsgResolver.getMsg(
    'auth-error-1010',
    'Valid password required'
  );

  const { handleSubmit, register } = useForm<SigninFormData>({
    mode: 'onTouched',
    criteriaMode: 'all',
    defaultValues: {
      email,
      password: '',
    },
  });

  // - Hide third-party auth if it's Sync and user has a password. Sync currently always
  // requires a PW for scoped keys. Passwordless users signing into Sync will be prompted
  // to create a PW at the end of the flow.
  // - Hide third party auth if it's an oauth native integration without passwordless support
  // Show for all other cases.
  const hideThirdPartyAuth = isSync
    ? hasPassword
    : isOAuthNative && !supportsKeysOptionalLogin;

  // `supportsKeysOptionalLogin` is false until the browser answers fxa_status,
  // so recording any earlier reports third-party links as hidden on a page that
  // goes on to show them.
  useGleanView(
    () =>
      GleanMetrics.login.view({
        event: { thirdPartyLinks: !hideThirdPartyAuth },
      }),
    fxaStatusState !== 'pending'
  );

  const signInWithPassword = useCallback(
    async (password: string) => {
      GleanMetrics.login.submit();

      setSigninLoading(true);
      setSigninAttemptInFlight(true);
      try {
        const { data, error } = await beginSigninHandler(email, password);

        if (data) {
          GleanMetrics.login.success();

          const isFullyVerified =
            data.signIn.emailVerified && data.signIn.sessionVerified;
          const navigationOptions = {
            navigate,
            email,
            signinData: data.signIn,
            unwrapBKey: data.unwrapBKey,
            integration,
            finishOAuthFlowHandler,
            redirectTo:
              isWebIntegration(integration) && webRedirectCheck?.isValid
                ? integration.data.redirectTo
                : '',
            queryParams: location.search,
            showInlineRecoveryKeySetup: data.showInlineRecoveryKeySetup,
            handleFxaLogin: true,
            handleFxaOAuthLogin: true,
            performNavigation: !(
              integration.isFirefoxMobileClient() && isFullyVerified
            ),
            isServiceWithEmailVerification,
            authClient,
          };

          const { error: navError } =
            // Only authenticating accepts SIGNIN_OK. After a thrown navigation the
            // state has moved on, so a retry takes the legacy path.
            machineOn && isSigninAuthenticating(machine?.state)
              ? await machine.send(
                  {
                    type: 'SIGNIN_OK',
                    facts: toSigninFacts(navigationOptions),
                  },
                  navigationOptions
                )
              : await handleNavigation(navigationOptions);
          if (navError) {
            setLocalizedBannerError(
              getLocalizedErrorMessage(ftlMsgResolver, navError)
            );
            setSigninAttemptInFlight(false);
          }
        }
        if (error) {
          setSigninAttemptInFlight(false);
          GleanMetrics.login.error({ event: { reason: error.message } });
          const { errno } = error;

          if (
            errno === AuthUiErrors.PASSWORD_REQUIRED.errno ||
            isIncorrectPassword(errno)
          ) {
            setLocalizedBannerError('');
            setLocalizedBannerErrorDescription('');
            setLocalizedBannerErrorLink(undefined);
            setPasswordTooltipErrorText(
              getLocalizedErrorMessage(ftlMsgResolver, error)
            );
          } else {
            switch (errno) {
              case AuthUiErrors.THROTTLED.errno:
              case AuthUiErrors.REQUEST_BLOCKED.errno:
                if (isWafBlockedError(error)) {
                  setLocalizedBannerError(
                    getLocalizedErrorMessage(ftlMsgResolver, error)
                  );
                  setSigninLoading(false);
                  break;
                }
                const { localizedErrorMessage } =
                  await sendUnblockEmailHandler(email);
                if (localizedErrorMessage) {
                  // Sending the unblock email could itself be rate limited.
                  // If it is, the error should be displayed on this screen
                  // and the user shouldn't even have the chance to continue.
                  setLocalizedBannerError(localizedErrorMessage);
                  setSigninLoading(false);
                  break;
                }

                // Store password to be used in another component
                sensitiveDataClient.Password = { plainTextPassword: password };
                // navigate only if sending the unblock code email is successful
                const unblockState = {
                  email,
                  // TODO: in FXA-9177, consider persisting hasLinkedAccount and hasPassword to localStorage
                  hasPassword,
                  hasLinkedAccount,
                  canLinkAccountUid,
                };
                // After the user leaves the page, the machine can ignore or misread the event, so the legacy call runs.
                if (
                  machineOn &&
                  isSigninAuthenticating(machine?.state) &&
                  mounted.current
                ) {
                  await machine.send({
                    type: 'SIGNIN_BLOCKED',
                    state: unblockState,
                  });
                } else {
                  navigateWithQuery('/signin_unblock', { state: unblockState });
                }
                break;
              case AuthUiErrors.EMAIL_HARD_BOUNCE.errno:
              case AuthUiErrors.EMAIL_SENT_COMPLAINT.errno:
                navigateWithQuery('/signin_bounced');
                break;
              case AuthUiErrors.ACCOUNT_RESET.errno:
                setLocalizedBannerError(
                  ftlMsgResolver.getMsg(
                    'signin-account-locked-banner-heading',
                    'Reset your password'
                  )
                );
                setLocalizedBannerErrorDescription(
                  ftlMsgResolver.getMsg(
                    'signin-account-locked-banner-description',
                    'We locked your account to keep it safe from suspicious activity.'
                  )
                );
                setLocalizedBannerErrorLink({
                  path: `/reset_password?email=${email}`,
                  localizedText: ftlMsgResolver.getMsg(
                    'signin-account-locked-banner-link',
                    'Reset your password to sign in'
                  ),
                  gleanId: 'login_locked_account_banner_link',
                });
                GleanMetrics.login.lockedAccountBannerView();
                break;
              default:
                setLocalizedBannerError(
                  getLocalizedErrorMessage(ftlMsgResolver, error)
                );
                setSigninLoading(false);
                break;
            }
          }
        }
      } catch (err) {
        // Either handler can reject rather than return `{ error }`; without this
        // the lock would strand the other options until a reload.
        GleanMetrics.login.error({
          event: { reason: (err as Error)?.message ?? 'unexpected' },
        });
        setSigninAttemptInFlight(false);
        setSigninLoading(false);
        setLocalizedBannerError(getLocalizedErrorMessage(ftlMsgResolver, err));
      }
    },
    [
      beginSigninHandler,
      email,
      ftlMsgResolver,
      hasLinkedAccount,
      hasPassword,
      canLinkAccountUid,
      navigate,
      navigateWithQuery,
      sendUnblockEmailHandler,
      setLocalizedBannerError,
      finishOAuthFlowHandler,
      integration,
      location.search,
      webRedirectCheck,
      sensitiveDataClient,
      isServiceWithEmailVerification,
      authClient,
      machine,
      machineOn,
      mounted,
    ]
  );

  const onSubmit = useCallback(
    async ({ password }: { password: string }) => {
      clearPasskeyError();
      if (password === '') {
        setPasswordTooltipErrorText(localizedValidPasswordError);
        return;
      }
      signInWithPassword(password);
    },
    [signInWithPassword, localizedValidPasswordError, clearPasskeyError]
  );

  // Only one error belongs on the card at a time: starting a sign-in method
  // dismisses the error left by the previous one.
  const clearErrors = () => {
    setLocalizedBannerError('');
    setLocalizedBannerErrorDescription('');
    setLocalizedBannerErrorLink(undefined);
    setPasswordTooltipErrorText('');
    clearPasskeyError();
  };

  const handlePasskeyClick = () => {
    clearErrors();
    passkey.onClick();
  };

  const cmsInfo = integration.getCmsInfo();
  const signinPageCms = cmsInfo?.SigninPage;
  const cmsPageTitle = signinPageCms?.pageTitle;
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'signin-password-page-title',
    'Enter your password'
  );
  const splitLayout = signinPageCms?.splitLayout;
  const additionalAccessibilityInfo =
    cmsInfo?.shared.additionalAccessibilityInfo;

  const signinButtonLocked = signinLoading || passkey.isLoading;
  const alternativesLocked = signinAttemptInFlight || passkey.isLoading;

  return (
    <AppLayout
      {...{ cmsInfo, cmsPageTitle, splitLayout, setCurrentSplitLayout }}
      title={localizedPageTitle}
      loading={passkey.isNavigating}
    >
      {(localizedSuccessBannerHeading || localizedSuccessBannerDescription) && (
        <Banner
          type="success"
          content={{
            localizedHeading: localizedSuccessBannerHeading || '',
            localizedDescription: localizedSuccessBannerDescription || '',
          }}
        />
      )}
      <CardHeader
        headingText="Enter your password"
        headingAndSubheadingFtlId="signin-password-needed-header-2"
        {...{
          cmsLogoUrl: cmsInfo?.shared.logoUrl,
          cmsLogoAltText: cmsInfo?.shared.logoAltText,
          cmsHeadline: signinPageCms?.headline,
          cmsDescription: signinPageCms?.description,
          cmsHeadlineFontSize: cmsInfo?.shared.headlineFontSize,
          cmsHeadlineTextColor: cmsInfo?.shared.headlineTextColor,
        }}
      />
      {localizedBannerError && (
        <Banner
          type="error"
          content={{
            localizedHeading: localizedBannerError,
            localizedDescription: localizedBannerErrorDescription,
          }}
          link={localizedBannerErrorLink}
        />
      )}
      {passwordTooltipErrorText && (
        <Banner
          type="error"
          bannerId="signin-password-error"
          content={{ localizedHeading: passwordTooltipErrorText }}
        />
      )}
      <SigninUserLockup
        {...{
          email,
          avatarData,
          avatarLoading,
          additionalAccessibilityInfo,
        }}
      />
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="email" className="hidden" value={email} disabled />

        <InputPassword
          className="mb-5"
          label={localizedPasswordFormLabel}
          errorText={passwordTooltipErrorText}
          ariaDescribedBy={
            passwordTooltipErrorText ? 'signin-password-error' : undefined
          }
          required
          autoFocus
          onChange={() => {
            // Only log the engage event once. Note that this text box is autofocused, so
            // using autofocus wouldn't be a good way to do this.
            if (hasEngaged === false) {
              setHasEngaged(true);
              GleanMetrics.login.engage();
            }

            // clear error tooltip if user types in the field
            if (passwordTooltipErrorText) {
              setPasswordTooltipErrorText('');
            }
            // if the request errored, loading state must be marked as false to reenable submission on input type
            setSigninLoading(false);
          }}
          registration={register('password')}
        />

        <div className="flex">
          {/* set_password sends an account that has a password here to sign
              in for Sync; completing it turns Sync on, so say so. */}
          {sentFromSetPassword ? (
            <FtlMsg id="signin-button-start-syncing">
              <CmsButtonWithFallback
                type="submit"
                disabled={signinButtonLocked}
                buttonColor={cmsInfo?.shared.buttonColor}
                buttonText={signinPageCms?.primaryButtonText}
              >
                Start syncing
              </CmsButtonWithFallback>
            </FtlMsg>
          ) : (
            <FtlMsg id="signin-button">
              <CmsButtonWithFallback
                type="submit"
                disabled={signinButtonLocked}
                buttonColor={cmsInfo?.shared.buttonColor}
                buttonText={signinPageCms?.primaryButtonText}
              >
                Sign in
              </CmsButtonWithFallback>
            </FtlMsg>
          )}
        </div>
      </form>

      <AlternativeAuthOptions
        showThirdPartyAuth={!hideThirdPartyAuth}
        showPasskeySignin={showPasskeySignin}
        passkeySignIn={
          showPasskeySignin
            ? { isLoading: passkey.isLoading, onClick: handlePasskeyClick }
            : undefined
        }
        errorBanner={
          showPasskeySignin && passkey.banner ? (
            <Banner {...passkey.banner} />
          ) : undefined
        }
        onContinueWithGoogle={clearErrors}
        onContinueWithApple={clearErrors}
        disabled={alternativesLocked}
        {...{ viewName, flowQueryParams }}
      />

      <TermsPrivacyAgreement legalTerms={legalTerms} />

      <div className="flex flex-col mt-8 tablet:justify-between tablet:flex-row">
        {!hideAccountSwitchLink && (
          <FtlMsg id="signin-use-a-different-account-link">
            <a
              href="/"
              className="text-sm link-blue cursor-pointer mb-4 mx-auto tablet:mx-0 tablet:mb-0"
              onClick={(e) => {
                e.preventDefault();
                GleanMetrics.login.diffAccountLinkClick();

                // Some RPs may specify an email address in the query params which
                // we prioritize. Users attempting to change their email address is a signal
                // that the email in query params is not correct.
                const searchParams = new URLSearchParams(
                  window.location.search
                );
                searchParams.delete('email');
                navigateWithQuery(`/?${searchParams.toString()}`, {
                  state: {
                    prefillEmail: email,
                  },
                });
              }}
            >
              Use a different account
            </a>
          </FtlMsg>
        )}
        <FtlMsg id="signin-forgot-password-link">
          <Link
            to={`/reset_password${
              location?.search ? `/${location?.search}` : ''
            }`}
            className="text-sm link-blue mx-auto tablet:mx-0"
            onClick={() => GleanMetrics.login.forgotPassword()}
          >
            Forgot password?
          </Link>
        </FtlMsg>
      </div>
    </AppLayout>
  );
};

export default Signin;
