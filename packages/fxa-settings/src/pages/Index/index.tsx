/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { useForm } from 'react-hook-form';
import { IndexFormData, IndexProps } from './interfaces';
import AppLayout from '../../components/AppLayout';
import CardHeader, {
  getCmsHeadlineClassName,
  getCmsHeadlineStyle,
} from '../../components/CardHeader';
import InputText from '../../components/InputText';
import { FtlMsg } from 'fxa-react/lib/utils';
import AlternativeAuthOptions from '../../components/AlternativeAuthOptions';
import TermsPrivacyAgreement from '../../components/TermsPrivacyAgreement';
import {
  isOAuthNativeIntegration,
  useConfig,
  useFtlMsgResolver,
} from '../../models';
import GleanMetrics from '../../lib/glean';
import { useGleanView } from '../../lib/glean/useGleanView';
import Banner from '../../components/Banner';
import CmsButtonWithFallback from '../../components/CmsButtonWithFallback';
import CmsLogo from '../../components/CmsLogo';
import { useNavigateWithQuery } from '../../lib/hooks';
import { usePasskeySignIn } from '../../lib/hooks/usePasskeySignIn';
import { passkeySigninFeatureEnabled } from '../../lib/passkeys';

export const Index = ({
  integration,
  serviceName,
  processEmailSubmission,
  prefillEmail,
  errorBannerMessage,
  successBannerMessage,
  successBannerType = 'success',
  tooltipErrorMessage,
  setErrorBannerMessage,
  setSuccessBannerMessage,
  setTooltipErrorMessage,
  flowQueryParams,
  isMobile,
  useFxAStatusResult,
  setCurrentSplitLayout,
  authClient,
  finishOAuthFlowHandler,
  disableAutoSubmit,
}: IndexProps) => {
  const config = useConfig();
  const ftlMsgResolver = useFtlMsgResolver();
  const navigateWithQuery = useNavigateWithQuery();
  const location = useLocation();
  const showPasskeySignin = passkeySigninFeatureEnabled(config);
  const clientId = integration.getClientId();
  const isSync = integration.isSync();
  const isFirefoxClientServiceRelay = integration.isFirefoxClientServiceRelay();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const passkey = usePasskeySignIn({
    integration,
    authClient,
    finishOAuthFlowHandler,
    ftlMsgResolver,
    navigateWithQuery,
    queryParams: location.search,
    flowQueryParams,
    surface: 'emailfirst',
    isButtonVisible: showPasskeySignin,
    supportsKeysOptionalLogin: useFxAStatusResult.supportsKeysOptionalLogin,
  });
  // Only one error belongs on the card at a time: starting a sign-in method
  // dismisses the error left by the previous one.
  const clearErrors = () => {
    setErrorBannerMessage('');
    setTooltipErrorMessage('');
    passkey.clearError();
  };

  const handlePasskeyClick = () => {
    clearErrors();
    // Cancel any pending suggested-email auto-submit so it can't override
    // our /settings navigation after the ceremony writes localStorage.
    disableAutoSubmit();
    passkey.onClick();
  };

  const authInProgress = isSubmitting || passkey.isLoading;

  const showPasskeyBanner = showPasskeySignin && !!passkey.banner;
  useEffect(() => {
    if (showPasskeyBanner) {
      setSuccessBannerMessage('');
    }
  }, [showPasskeyBanner, setSuccessBannerMessage]);

  const legalTerms = integration.getLegalTerms();

  const emailEngageEventEmitted = useRef(false);
  const emailInputRef = useRef<HTMLInputElement>(null);

  useGleanView(() => GleanMetrics.emailFirst.view());

  // Defer auto-focus once. If the container redirects an already-signed-in user
  // away, intermittently the browser's email autocomplete dropdown can be shown on
  // the next page, presumably from a redirect mid-render. See FXA-14009
  useEffect(() => {
    const timer = setTimeout(() => {
      emailInputRef.current?.focus();
    }, 10);
    return () => clearTimeout(timer);
  }, []);

  const onSubmit = async ({ email }: IndexFormData) => {
    passkey.clearError();
    setIsSubmitting(true);
    try {
      await processEmailSubmission(email.trim());
      // Error handling is in container component
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = () => {
    if (!emailEngageEventEmitted.current) {
      GleanMetrics.emailFirst.engage();
      emailEngageEventEmitted.current = true;
    }

    if (errorBannerMessage) {
      setErrorBannerMessage('');
    }
    if (tooltipErrorMessage) {
      setTooltipErrorMessage('');
    }
  };

  const { handleSubmit, register } = useForm<IndexFormData>({
    mode: 'onSubmit',
    defaultValues: {
      email: prefillEmail,
    },
  });

  const cmsInfo = integration.getCmsInfo();
  const cmsPageTitle = cmsInfo?.EmailFirstPage?.pageTitle;
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'index-page-title',
    'Sign in or create an account'
  );
  const splitLayout = cmsInfo?.EmailFirstPage?.splitLayout;

  return (
    <AppLayout
      {...{
        cmsInfo,
        cmsPageTitle,
        splitLayout,
        setCurrentSplitLayout,
      }}
      title={localizedPageTitle}
      loading={passkey.isNavigating}
    >
      {cmsInfo ? (
        <>
          <CmsLogo
            {...{
              isMobile,
              logos: [cmsInfo.EmailFirstPage, cmsInfo.shared],
              logoPosition: cmsInfo.EmailFirstPage.logoUrl ? 'center' : 'left',
            }}
          />
          <h1
            className={getCmsHeadlineClassName(cmsInfo.shared.headlineFontSize)}
            style={getCmsHeadlineStyle(cmsInfo.shared.headlineTextColor)}
          >
            {cmsInfo.EmailFirstPage.headline}
          </h1>
          <p className="mt-1 mb-9 text-sm">
            {cmsInfo.EmailFirstPage.description}
          </p>
        </>
      ) : isSync ? (
        <>
          <h1 className="card-header">
            <FtlMsg id="index-sync-header">
              Continue to your Mozilla account
            </FtlMsg>
          </h1>
          <p className="mt-1 mb-9 text-sm">
            <FtlMsg id="index-sync-subheader">
              Sync your passwords, tabs, and bookmarks everywhere you use
              Firefox.
            </FtlMsg>
          </p>
        </>
      ) : isFirefoxClientServiceRelay ? (
        <>
          <h1 className="card-header">
            <FtlMsg id="index-relay-header">Create an email mask</FtlMsg>
          </h1>
          <p className="mt-1 mb-9 text-sm">
            <FtlMsg id="index-relay-subheader">
              Please provide the email address where you’d like to forward
              emails from your masked email.
            </FtlMsg>
          </p>
        </>
      ) : (
        <CardHeader
          headingText="Enter your email"
          headingTextFtlId="index-header"
          subheadingWithDefaultServiceFtlId="index-subheader-default"
          subheadingWithCustomServiceFtlId="index-subheader-with-servicename"
          {...{ clientId, serviceName }}
        />
      )}
      {errorBannerMessage && (
        <Banner
          type="error"
          content={{ localizedHeading: errorBannerMessage }}
        />
      )}
      {tooltipErrorMessage && (
        <Banner
          type="error"
          bannerId="index-email-error"
          content={{ localizedHeading: tooltipErrorMessage }}
        />
      )}
      {successBannerMessage && (
        <Banner
          type={successBannerType}
          content={{ localizedHeading: successBannerMessage }}
        />
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <FtlMsg id="index-email-input" attrs={{ label: true }}>
          <InputText
            className="mt-8"
            inputMode="email"
            label="Enter your email"
            registration={register('email')}
            inputRefDOM={emailInputRef}
            errorText={tooltipErrorMessage}
            ariaDescribedBy={
              tooltipErrorMessage ? 'index-email-error' : undefined
            }
            onChange={handleInputChange}
            autoCapitalize="off"
            autoComplete="email"
            spellCheck={false}
          />
        </FtlMsg>
        <div className="flex mt-5">
          <FtlMsg id="index-cta">
            <CmsButtonWithFallback
              className="cta-primary cta-xl"
              type="submit"
              data-glean-id="email_first_submit"
              disabled={authInProgress}
              buttonColor={cmsInfo?.shared.buttonColor}
              buttonText={cmsInfo?.EmailFirstPage.primaryButtonText}
            >
              Sign up or sign in
            </CmsButtonWithFallback>
          </FtlMsg>
        </div>
      </form>

      {isSync && (
        <p className="mt-5 text-xs text-grey-500 nova:text-deemphasized">
          <FtlMsg id="index-account-info">
            A Mozilla account also unlocks access to more privacy-protecting
            products from Mozilla.
          </FtlMsg>
        </p>
      )}
      <AlternativeAuthOptions
        showThirdPartyAuth={
          !isOAuthNativeIntegration(integration) ||
          useFxAStatusResult.supportsKeysOptionalLogin
        }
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
        disabled={authInProgress}
        viewName="index"
        flowQueryParams={flowQueryParams}
      />
      <TermsPrivacyAgreement legalTerms={legalTerms} />
    </AppLayout>
  );
};

export default Index;
