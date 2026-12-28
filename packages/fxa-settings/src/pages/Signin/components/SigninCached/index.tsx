/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useNavigate, useLocation } from 'react-router';
import { useNavigateWithQuery, useWebRedirect } from '../../../../lib/hooks';
import { useMounted } from '../../../../lib/hooks/useMounted';
import { FtlMsg } from 'fxa-react/lib/utils';
import React, { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import AppLayout from '../../../../components/AppLayout';
import CardHeader from '../../../../components/CardHeader';
import TermsPrivacyAgreement from '../../../../components/TermsPrivacyAgreement';
import { AuthUiErrors } from '../../../../lib/auth-errors/auth-errors';
import { getAccountByUid } from '../../../../lib/cache';
import GleanMetrics from '../../../../lib/glean';
import { useGleanView } from '../../../../lib/glean/useGleanView';
import {
  useFtlMsgResolver,
  isWebIntegration,
  useAuthClient,
} from '../../../../models';
import { SigninCachedProps } from '../../interfaces';
import { handleNavigation, ensureCanLinkAcountOrRedirect } from '../../utils';
import { toSigninFacts } from '../../routeSignin';
import { useAuthMachine } from '../../../../lib/auth-machine/useAuthMachine';
import {
  isSigninMachineEnabled,
  useAuthMachineFlow,
} from '../../../../lib/auth-machine/flag';
import { isSigninAuthenticating } from '../../../../lib/auth-machine/signin-slice';
import { getLocalizedErrorMessage } from '../../../../lib/error-utils';
import {
  persistAccount,
  setCurrentAccount,
} from '../../../../lib/storage-utils';
import Banner from '../../../../components/Banner';
import CmsButtonWithFallback from '../../../../components/CmsButtonWithFallback';
import { useConfig } from '../../../../models';
import SigninUserLockup from '../SigninUserLockup';
import { useCachedSigninLockup } from '../../useCachedSigninLockup';

export const viewName = 'signin';

const SigninCached = ({
  integration,
  email,
  sessionToken,
  serviceName,
  hasLinkedAccount,
  hasPassword,
  avatarData,
  avatarLoading,
  cachedSigninHandler,
  localizedErrorFromLocationState,
  finishOAuthFlowHandler,
  localizedSuccessBannerHeading,
  localizedSuccessBannerDescription,
  hasBrowserAccount = false,
  setCurrentSplitLayout,
  onSessionExpired,
  signinViewFacts,
}: SigninCachedProps) => {
  const authClient = useAuthClient();
  const config = useConfig();
  const location = useLocation();
  const navigate = useNavigate();
  const navigateWithQuery = useNavigateWithQuery();
  const ftlMsgResolver = useFtlMsgResolver();
  const webRedirectCheck = useWebRedirect(integration.data.redirectTo);

  const machine = useAuthMachine();
  const machineOn =
    isSigninMachineEnabled(integration, location.search, config) &&
    isSigninAuthenticating(machine?.state);
  const entryOn = useAuthMachineFlow('entry');
  const mounted = useMounted();

  const [signinLoading, setSigninLoading] = useState<boolean>(false);

  const {
    clientId,
    legalTerms,
    cmsInfo,
    cachedPageCms,
    cmsPageTitle,
    splitLayout,
    additionalAccessibilityInfo,
    localizedBannerError,
    setLocalizedBannerError,
  } = useCachedSigninLockup({ integration, localizedErrorFromLocationState });

  // Hide "Use a different account" when the user is signed into Firefox already
  // and they're in a Firefox login/authorization flow. On Desktop, users cannot
  // choose another account due to the inability to merge account/sync data (the
  // "merge stop"/warning) and on Mobile if cached sign-in is shown (Fx 151+),
  // they're already signed into Sync and are authorizing a new service, like
  // `service=vpn`, and Sync has not been decoupled yet, meaning in that flow
  // the Sync scope is not requested, so Mobile cannot use another account because
  // they cannot sign in without Sync.
  const hideAccountSwitchLink =
    hasBrowserAccount &&
    integration.isFirefoxClient() &&
    !!integration.getService();

  const isServiceWithEmailVerification =
    !!clientId && config.servicesWithEmailVerification.includes(clientId);

  const { handleSubmit } = useForm({
    mode: 'onTouched',
    criteriaMode: 'all',
    defaultValues: { email },
  });

  useGleanView(() =>
    GleanMetrics.cachedLogin.view({ event: { thirdPartyLinks: false } })
  );

  const onSubmit = useCallback(async () => {
    setSigninLoading(true);
    GleanMetrics.cachedLogin.submit();

    const { data, error } = await cachedSigninHandler(sessionToken);

    if (data) {
      GleanMetrics.cachedLogin.success();

      // Sync merge check for cached signin
      // Pattern matches SigninPasswordlessCode
      if (
        (integration.isSync() || integration.isFirefoxNonSync()) &&
        !hasPassword &&
        !hasLinkedAccount
      ) {
        const canLink = await ensureCanLinkAcountOrRedirect({
          email,
          uid: data.uid,
          ftlMsgResolver,
          navigateWithQuery,
        });
        if (!canLink) {
          // User cancelled the merge - abort signin
          setSigninLoading(false);
          return;
        }
      }

      // Another tab may have removed this account's token or changed the current account.
      if (!getAccountByUid(data.uid)?.sessionToken) {
        persistAccount({
          uid: data.uid,
          email,
          sessionToken,
          lastLogin: Date.now(),
          verified: data.emailVerified && data.sessionVerified,
          sessionVerified: data.sessionVerified,
          // An undefined value would erase a stored opt-out.
          ...(data.metricsEnabled !== undefined && {
            metricsEnabled: data.metricsEnabled,
          }),
        });
      }
      setCurrentAccount(data.uid);

      // Passwordless accounts that need keys (the request includes the Sync
      // scope) need to defer the browser login/OAuth messages and let
      // handleNavigation route to set_password. Read after the awaits, as
      // routing does, because fxa_status can change wantsKeys() meanwhile.
      const deferKeysUntilPasswordSet = !hasPassword && integration.wantsKeys();

      const navigationOptions = {
        navigate,
        email,
        signinData: {
          emailVerified: data.emailVerified,
          sessionVerified: data.sessionVerified,
          verificationMethod: data.verificationMethod,
          verificationReason: data.verificationReason,
          uid: data.uid,
          sessionToken,
        },
        // Lets handleNavigation divert an AAL2 RP to inline TOTP setup; without
        // it a passkey-AAL2 cached session with no TOTP would loop.
        accountHasTotp: data.totpIsActive,
        integration,
        redirectTo:
          isWebIntegration(integration) && webRedirectCheck?.isValid
            ? integration.data.redirectTo
            : '',
        finishOAuthFlowHandler,
        queryParams: location.search,
        // Passwordless accounts that need keys (the request includes the Sync
        // scope) need to navigate to set_password within the
        // webview, even on mobile clients. No webchannel messages are sent (deferred
        // until after password creation), so the webview must handle navigation
        // internally.
        performNavigation:
          (deferKeysUntilPasswordSet && !hasPassword) ||
          !integration.isFirefoxMobileClient(),
        isServiceWithEmailVerification,
        // Passwordless users in the cached path that still need keys (third-party
        // auth or OTP) defer web channel messages until after password creation.
        handleFxaLogin: !deferKeysUntilPasswordSet,
        handleFxaOAuthLogin: !deferKeysUntilPasswordSet,
        // Redirect these passwordless users to set_password after session
        // verification.
        isSignInWithThirdPartyAuth: deferKeysUntilPasswordSet,
        authClient,
      };
      // After the user leaves the page, the machine can ignore or misread the event, so the legacy call runs.
      const { error: navError } =
        machineOn && mounted.current
          ? await machine.send(
              {
                type: 'CACHED_SIGNIN_OK',
                facts: toSigninFacts(navigationOptions),
              },
              navigationOptions
            )
          : await handleNavigation(navigationOptions);
      if (navError) {
        setLocalizedBannerError(
          getLocalizedErrorMessage(ftlMsgResolver, navError)
        );
      }
    }
    if (error) {
      const localizedErrorMessage = getLocalizedErrorMessage(
        ftlMsgResolver,
        error
      );
      if (error.errno === AuthUiErrors.SESSION_EXPIRED.errno) {
        // Container hoists us out of cached signin and carries this message
        // forward as the initial banner error.
        onSessionExpired(localizedErrorMessage);
        if (entryOn && machine && mounted.current) {
          await machine.send({
            type: 'CACHED_SESSION_EXPIRED',
            facts: signinViewFacts,
          });
        }
        return;
      }
      setLocalizedBannerError(localizedErrorMessage);
      setSigninLoading(false);
    }
  }, [
    cachedSigninHandler,
    sessionToken,
    email,
    ftlMsgResolver,
    navigate,
    navigateWithQuery,
    integration,
    finishOAuthFlowHandler,
    location.search,
    webRedirectCheck,
    isServiceWithEmailVerification,
    hasLinkedAccount,
    setLocalizedBannerError,
    hasPassword,
    onSessionExpired,
    signinViewFacts,
    entryOn,
    authClient,
    machine,
    machineOn,
    mounted,
  ]);

  const localizedPageTitle = ftlMsgResolver.getMsg(
    'signin-cached-page-title',
    'Sign in'
  );

  return (
    <AppLayout
      {...{ cmsInfo, cmsPageTitle, splitLayout, setCurrentSplitLayout }}
      title={localizedPageTitle}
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
        headingText="Sign in"
        headingTextFtlId="signin-header"
        subheadingWithDefaultServiceFtlId="signin-subheader-without-logo-default"
        subheadingWithCustomServiceFtlId="signin-subheader-without-logo-with-servicename"
        {...{
          clientId,
          serviceName,
          cmsLogoUrl: cmsInfo?.shared.logoUrl,
          cmsLogoAltText: cmsInfo?.shared.logoAltText,
          cmsHeadline: cachedPageCms?.headline,
          cmsDescription: cachedPageCms?.description,
          cmsHeadlineFontSize: cmsInfo?.shared.headlineFontSize,
          cmsHeadlineTextColor: cmsInfo?.shared.headlineTextColor,
        }}
      />
      {localizedBannerError && (
        <Banner
          type="error"
          content={{ localizedHeading: localizedBannerError }}
        />
      )}
      <SigninUserLockup
        {...{
          email,
          avatarData,
          avatarLoading,
          sessionToken,
          additionalAccessibilityInfo,
        }}
      />
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="email" className="hidden" value={email} disabled />
        <div className="flex">
          <FtlMsg id="signin-button">
            <CmsButtonWithFallback
              type="submit"
              // Functional tests identify this step by test id: it shares
              // /signin with the password step and all its copy is CMS-driven.
              data-testid="cached-signin-submit"
              disabled={signinLoading}
              buttonColor={cmsInfo?.shared.buttonColor}
              buttonText={cachedPageCms?.primaryButtonText}
            >
              Sign in
            </CmsButtonWithFallback>
          </FtlMsg>
        </div>
      </form>

      <TermsPrivacyAgreement legalTerms={legalTerms} />

      {!hideAccountSwitchLink && (
        <div className="flex flex-col mt-8 tablet:justify-between tablet:flex-row">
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
        </div>
      )}
    </AppLayout>
  );
};

export default SigninCached;
