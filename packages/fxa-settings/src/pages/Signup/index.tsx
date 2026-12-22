/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FtlMsg } from 'fxa-react/lib/utils';
import { isEmailMask } from '@fxa/shared/email';
import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import AppLayout from '../../components/AppLayout';
import CardHeader, {
  getCmsHeadlineClassName,
  getCmsHeadlineStyle,
} from '../../components/CardHeader';
import TermsPrivacyAgreement from '../../components/TermsPrivacyAgreement';
import AlternativeAuthOptions from '../../components/AlternativeAuthOptions';
import { REACT_ENTRYPOINT } from '../../constants';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import firefox from '../../lib/channels/firefox';
import { getLocalizedErrorMessage } from '../../lib/error-utils';
import GleanMetrics from '../../lib/glean';
import { useGleanView } from '../../lib/glean/useGleanView';
import { useNavigateWithQuery } from '../../lib/hooks';
import { useAuthMachine } from '../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../lib/auth-machine/flag';
import {
  logViewEvent,
  settingsViewName,
  usePageViewEvent,
} from '../../lib/metrics';
import { StoredAccountData, storeAccountData } from '../../lib/storage-utils';
import {
  isOAuthIntegration,
  isOAuthNativeIntegration,
  isOAuthNativeIntegrationSync,
  useFtlMsgResolver,
  useSensitiveDataClient,
} from '../../models';
import { SignupFormData, SignupProps } from './interfaces';
import Banner from '../../components/Banner';
import { checkPaymentMethodsWillSync } from '../../lib/sync-engines';
import FormPasswordWithInlineCriteria from '../../components/FormPasswordWithInlineCriteria';
import CmsLogo from '../../components/CmsLogo';

export const viewName = 'signup';

export const Signup = ({
  integration,
  email,
  beginSignupHandler,
  useFxAStatusResult: {
    offeredSyncEngines,
    offeredSyncEngineConfigs,
    declinedSyncEngines,
    selectedEnginesForGlean,
    supportsKeysOptionalLogin,
  },
  flowQueryParams,
  isMobile,
  setCurrentSplitLayout,
}: SignupProps) => {
  const sensitiveDataClient = useSensitiveDataClient();

  usePageViewEvent(viewName, REACT_ENTRYPOINT);

  useGleanView(() => GleanMetrics.registration.view());

  const isOAuth = isOAuthIntegration(integration);
  const isOAuthNative = isOAuthNativeIntegration(integration);
  const isSyncOAuth = isOAuthNativeIntegrationSync(integration);
  const isSync = integration.isSync();
  const isFirefoxClientServiceRelay = integration.isFirefoxClientServiceRelay();
  const paymentMethodsWillSync =
    isSync && checkPaymentMethodsWillSync(offeredSyncEngines);
  const showThirdPartyAuth = isOAuthNative
    ? supportsKeysOptionalLogin
    : !isSync;

  const legalTerms = integration.getLegalTerms();

  const onFocusMetricsEvent = () => {
    logViewEvent(settingsViewName, `${viewName}.engage`);
    GleanMetrics.registration.engage({ event: { reason: 'password' } });
  };

  const [beginSignupLoading, setBeginSignupLoading] = useState<boolean>(false);
  const [bannerErrorText, setBannerErrorText] = useState<string>('');
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const navigateWithQuery = useNavigateWithQuery();
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('signup');
  // A null state means the route is not in the signup slice, so send would not navigate.
  const machineActive = machineOn && !!machine?.state;

  // no newsletters are selected by default
  const [selectedNewsletterSlugs, setSelectedNewsletterSlugs] = useState<
    string[]
  >([]);

  const { handleSubmit, register, getValues, formState, trigger } =
    useForm<SignupFormData>({
      mode: 'onChange',
      criteriaMode: 'all',
      defaultValues: {
        email,
        newPassword: '',
        confirmPassword: '',
      },
    });

  const ftlMsgResolver = useFtlMsgResolver();

  const onFocus = () => {
    if (!isFocused) {
      logViewEvent('flow', `${viewName}.engage`, REACT_ENTRYPOINT);
      setIsFocused(true);
    }
  };

  // TODO: Add metrics events to match parity with content-server in FXA-8302
  // The legacy amplitude events will eventually be replaced by Glean,
  // but until that is ready we must ensure the expected metrics continue to be emitted
  // to avoid breaking dashboards.
  const onSubmit = useCallback(
    async ({ newPassword }: SignupFormData) => {
      GleanMetrics.registration.submit();

      // Disable creating accounts with email masks
      if (isEmailMask(email)) {
        const localizedErrorMessage = getLocalizedErrorMessage(
          ftlMsgResolver,
          AuthUiErrors.EMAIL_MASK_NEW_ACCOUNT
        );
        setBannerErrorText(localizedErrorMessage);
        return;
      }

      setBeginSignupLoading(true);

      const { data, error } = await beginSignupHandler(email, newPassword);

      if (data) {
        GleanMetrics.registration.submitSuccess();

        const accountData: StoredAccountData = {
          email,
          uid: data.signUp.uid,
          lastLogin: Date.now(),
          sessionToken: data.signUp.sessionToken,
          verified: false,
          sessionVerified: false,
          metricsEnabled: true,
          hasPassword: true,
        };

        // Persist account data to local storage to match parity with content-server
        // this allows the recent account to be used for /signin
        storeAccountData(accountData);

        // Set these for use in ConfirmSignupCode
        sensitiveDataClient.AuthData = {
          keyFetchToken: data.signUp.keyFetchToken,
          unwrapBKey: data.unwrapBKey,
        };

        if (isSync) {
          const syncEngines = {
            offeredEngines: offeredSyncEngines,
            declinedEngines: declinedSyncEngines,
          };

          firefox.fxaLogin({
            email,
            // Do not send these values if OAuth. Mobile doesn't care about this message, and
            // sending these values can cause intermittent sync disconnect issues in oauth desktop.
            ...(!isOAuth && {
              // keyFetchToken and unwrapBKey should always exist if Sync integration
              keyFetchToken: data.signUp.keyFetchToken!,
              unwrapBKey: data.unwrapBKey!,
            }),
            sessionToken: data.signUp.sessionToken,
            uid: data.signUp.uid,
            verified: false,
            services: integration.getWebChannelServices(syncEngines),
          });
        } else if (integration.isFirefoxNonSync()) {
          firefox.fxaLogin({
            email,
            sessionToken: data.signUp.sessionToken,
            uid: data.signUp.uid,
            verified: false,
            services: integration.getWebChannelServices(),
          });
        }

        if (machineActive && machine) {
          await machine.send({
            type: 'SIGNUP_OK',
            selectedNewsletterSlugs,
            ...(isSyncOAuth && {
              offeredSyncEngines,
              declinedSyncEngines,
            }),
          });
        } else {
          navigateWithQuery('/confirm_signup_code', {
            state: {
              origin: 'signup',
              selectedNewsletterSlugs,
              // Sync desktop v3 sends a web channel message up on Signup
              // while OAuth Sync does on confirm signup.
              ...(isSyncOAuth && {
                offeredSyncEngines,
                declinedSyncEngines,
              }),
            },
            replace: true,
          });
        }
      }
      if (error) {
        const localizedErrorMessage = getLocalizedErrorMessage(
          ftlMsgResolver,
          error
        );
        setBannerErrorText(localizedErrorMessage);
        // if the request errored, loading state must be marked as false to reenable submission
        setBeginSignupLoading(false);
      }
    },
    [
      beginSignupHandler,
      ftlMsgResolver,
      navigateWithQuery,
      selectedNewsletterSlugs,
      declinedSyncEngines,
      email,
      isSync,
      offeredSyncEngines,
      isSyncOAuth,
      integration,
      isOAuth,
      sensitiveDataClient,
      machineActive,
      machine,
    ]
  );

  const cmsInfo = integration.getCmsInfo();
  const cmsPageTitle = cmsInfo?.SignupSetPasswordPage?.pageTitle;
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'signup-page-title',
    'Create your account'
  );
  const splitLayout = cmsInfo?.SignupSetPasswordPage?.splitLayout;

  return (
    // TODO: FXA-8268, if force_auth && AuthErrors.is(error, 'DELETED_ACCOUNT'):
    //       - forceMessage('Account no longer exists. Recreate it?')
    <AppLayout
      {...{ cmsInfo, cmsPageTitle, splitLayout, setCurrentSplitLayout }}
      title={localizedPageTitle}
    >
      {cmsInfo ? (
        <>
          <CmsLogo
            {...{
              isMobile,
              logos: [cmsInfo.SignupSetPasswordPage, cmsInfo.shared],
              logoPosition: cmsInfo.SignupSetPasswordPage.logoUrl
                ? 'center'
                : 'left',
            }}
          />
          <h1
            className={getCmsHeadlineClassName(cmsInfo.shared.headlineFontSize)}
            style={getCmsHeadlineStyle(cmsInfo.shared.headlineTextColor)}
          >
            {cmsInfo.SignupSetPasswordPage.headline}
          </h1>
          <p className="mt-1 text-sm">
            {cmsInfo.SignupSetPasswordPage.description}
          </p>
        </>
      ) : (
        <>
          <CardHeader
            headingText="Create a password"
            headingTextFtlId="signup-heading-v2"
          />

          {isFirefoxClientServiceRelay && (
            <FtlMsg id="signup-relay-info">
              <p className="text-base">
                A password is needed to securely manage your masked emails and
                access Mozilla’s security tools.
              </p>
            </FtlMsg>
          )}

          {isSync &&
            (paymentMethodsWillSync ? (
              <FtlMsg id="signup-sync-info-with-payment">
                <p className="text-base">
                  Sync your passwords, payment methods, bookmarks, and more
                  everywhere you use Firefox.
                </p>
              </FtlMsg>
            ) : (
              <FtlMsg id="signup-sync-info">
                <p className="text-base">
                  Sync your passwords, bookmarks, and more everywhere you use
                  Firefox.
                </p>
              </FtlMsg>
            ))}
        </>
      )}

      {bannerErrorText && (
        <Banner type="error" content={{ localizedHeading: bannerErrorText }} />
      )}

      <div className="mt-4 mb-6">
        <p className="break-all">{email}</p>

        <FtlMsg id="signup-change-email-link">
          {/* TODO: Replace this with `Link` once index page is Reactified */}
          <a
            href="/"
            className="link-blue text-sm"
            onClick={async (e) => {
              e.preventDefault();
              GleanMetrics.registration.changeEmail();

              if (machineActive && machine) {
                await machine.send({ type: 'CHANGE_EMAIL', email });
                return;
              }
              const searchParams = new URLSearchParams(window.location.search);
              searchParams.delete('email');
              navigateWithQuery(`/?${searchParams.toString()}`, {
                state: {
                  prefillEmail: email,
                },
              });
            }}
          >
            Change email
          </a>
        </FtlMsg>
      </div>

      <FormPasswordWithInlineCriteria
        {...{
          passwordFormType: 'signup',
          formState,
          errors: formState.errors,
          trigger,
          register,
          getValues,
          onFocus,
          email,
          onFocusMetricsEvent,
          handleSubmit,
          onSubmit,
          offeredSyncEngineConfigs,
          // Require password confirmation whenever the password is used for key
          // derivation — Sync (keys mandatory) and non-Sync Firefox services
          // that derive keys when the browser can't complete a keyless login
          // (`supportsKeysOptionalLogin` false).
          requirePasswordConfirmation:
            integration.isSync() ||
            integration.requiresPasswordForLogin(supportsKeysOptionalLogin),
          setSelectedNewsletterSlugs,
          cmsButton: {
            text: cmsInfo?.SignupSetPasswordPage.primaryButtonText,
            color: cmsInfo?.shared.buttonColor,
          },
        }}
        loading={beginSignupLoading}
        onSubmit={handleSubmit(onSubmit)}
      />

      <AlternativeAuthOptions
        showThirdPartyAuth={showThirdPartyAuth}
        viewName="signup"
        flowQueryParams={flowQueryParams}
      />

      <TermsPrivacyAgreement legalTerms={legalTerms} />
    </AppLayout>
  );
};

export default Signup;
