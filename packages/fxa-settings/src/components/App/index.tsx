/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Routes, Route, useLocation, useNavigate } from 'react-router';
import {
  lazy,
  Suspense,
  useEffect,
  useState,
  useLayoutEffect,
  useMemo,
  startTransition,
  useCallback,
} from 'react';

import { QueryParams } from '../..';
import { persistAccount, setCurrentAccount } from '../../lib/storage-utils';
import { currentAccount, getAccountByUid } from '../../lib/cache';
import { useLocalStorageSync } from '../../lib/hooks/useLocalStorageSync';
import { firefox } from '../../lib/channels/firefox';
import * as MetricsFlow from '../../lib/metrics-flow';
import GleanMetrics from '../../lib/glean';
import * as Metrics from '../../lib/metrics';
import { MozServices } from '../../lib/types';

import {
  Integration,
  isOAuthIntegration,
  isOAuthNativeIntegration,
  useConfig,
  useInitialMetricsQueryState,
  useIntegration,
  useLocalSignedInQueryState,
  useSession,
  isProbablyFirefox,
  useDefaultCmsState,
  isWebIntegration,
  useSensitiveDataClient,
  SwitchIntegrationContext,
  useAuthClient,
  useAlertBar,
  useFtlMsgResolver,
} from '../../models';
import { useClearPasskeyWrapOffRoute } from '../../lib/passkeys/use-clear-wrap-off-route';
import {
  initializeSettingsContext,
  SettingsContext,
} from '../../models/contexts/SettingsContext';
import { AccountStateProvider } from '../../models/contexts/AccountStateContext';

import sentryMetrics from '@fxa/shared/sentry-browser';
import { flushL10nErrorReports } from '../../lib/l10n-error-reporter';
// Components
import LoadingSpinner from 'fxa-react/components/LoadingSpinner';
import { ScrollToTop } from '../Settings/ScrollToTop';
import { useFxAStatus, useNavigateWithQuery } from '../../lib/hooks';
import { useFinishOAuthFlowHandler } from '../../lib/oauth/hooks';
import { AuthMachineProvider } from '../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../lib/auth-machine/effects';
import { buildAuthMachineFacts } from '../../lib/auth-machine/facts';
import { AUTH_MACHINE_SLICES } from '../../lib/auth-machine/slices';
import AppLayout, {
  FooterHiddenContext,
  PromoQrAnchorContext,
} from '../AppLayout';
import { PromoQrMobile } from '../PromoQrMobile';
import { hardNavigate } from 'fxa-react/lib/utils';
import { registerNavigate } from '../../lib/utilities';
import { getPairingChannelHashParams } from '../../lib/pairing-channel-params';

// Pages
const SignupConfirmedSync = lazy(
  () => import('../../pages/Signup/SignupConfirmedSync')
);
const ServiceWelcome = lazy(
  () => import('../../pages/PostVerify/ServiceWelcome')
);
const UpdateFirefox = lazy(() => import('../../pages/UpdateFirefox'));
const IndexContainer = lazy(
  () => import(/* webpackChunkName: "Index" */ '../../pages/Index/container')
);
const Clear = lazy(() => import('../../pages/Clear'));

const InlineTotpSetupContainer = lazy(
  () => import('../../pages/InlineTotpSetup/container')
);
const InlineRecoverySetupContainer = lazy(
  () => import('../../pages/InlineRecoverySetupFlow/container')
);

const ThirdPartyAuthCallback = lazy(
  () => import('../../pages/PostVerify/ThirdPartyAuthCallback')
);
const ResetPasswordContainer = lazy(
  () => import('../../pages/ResetPassword/ResetPassword/container')
);
const ConfirmResetPasswordContainer = lazy(
  () => import('../../pages/ResetPassword/ConfirmResetPassword/container')
);
const CompleteResetPasswordContainer = lazy(
  () => import('../../pages/ResetPassword/CompleteResetPassword/container')
);
const AccountRecoveryConfirmKeyContainer = lazy(
  () => import('../../pages/ResetPassword/AccountRecoveryConfirmKey/container')
);
const ConfirmTotpResetPasswordContainer = lazy(
  () => import('../../pages/ResetPassword/ConfirmTotpResetPassword/container')
);
const ConfirmBackupCodeResetPasswordContainer = lazy(
  () =>
    import('../../pages/ResetPassword/ConfirmBackupCodeResetPassword/container')
);
const ResetPasswordConfirmedContainer = lazy(
  () => import('../../pages/ResetPassword/ResetPasswordConfirmed/container')
);
const ResetPasswordWithRecoveryKeyVerifiedContainer = lazy(
  () =>
    import(
      '../../pages/ResetPassword/ResetPasswordWithRecoveryKeyVerified/container'
    )
);
const CompleteSigninContainer = lazy(
  () => import('../../pages/Signin/CompleteSignin/container')
);
const SigninContainer = lazy(() => import('../../pages/Signin/container'));
const ReportSigninContainer = lazy(
  () => import('../../pages/Signin/ReportSignin/container')
);
const SigninBounced = lazy(() => import('../../pages/Signin/SigninBounced'));
const SigninConfirmed = lazy(
  () => import('../../pages/Signin/SigninConfirmed')
);
const SigninPasskeyFallbackContainer = lazy(
  () => import('../../pages/Signin/SigninPasskeyFallback/container')
);
const SigninRecoveryCodeContainer = lazy(
  () => import('../../pages/Signin/SigninRecoveryCode/container')
);
const SigninReported = lazy(() => import('../../pages/Signin/SigninReported'));
const SigninPasswordlessCodeContainer = lazy(
  () => import('../../pages/Signin/SigninPasswordlessCode/container')
);
const SigninTokenCodeContainer = lazy(
  () => import('../../pages/Signin/SigninTokenCode/container')
);
const SigninTotpCodeContainer = lazy(
  () => import('../../pages/Signin/SigninTotpCode/container')
);
const SigninUnblockContainer = lazy(
  () => import('../../pages/Signin/SigninUnblock/container')
);
const ConfirmSignupCodeContainer = lazy(
  () => import('../../pages/Signup/ConfirmSignupCode/container')
);
const SignupContainer = lazy(() => import('../../pages/Signup/container'));
const PrimaryEmailVerified = lazy(
  () => import('../../pages/Signup/PrimaryEmailVerified')
);
const SignupConfirmed = lazy(
  () => import('../../pages/Signup/SignupConfirmed')
);
const WebChannelExample = lazy(() => import('../../pages/WebChannelExample'));
const SignoutSync = lazy(() => import('../Settings/SignoutSync'));
const InlineRecoveryKeySetupContainer = lazy(
  () => import('../../pages/InlineRecoveryKeySetup/container')
);
const InlinePasswordlessSyncSetupContainer = lazy(
  () => import('../../pages/InlinePasswordlessSyncSetup/container')
);
const SetPasswordContainer = lazy(
  () => import('../../pages/PostVerify/SetPassword/container')
);
const ForcePasswordChangeContainer = lazy(
  () => import('../../pages/PostVerify/ForcePasswordChange/container')
);
const SigninRecoveryChoiceContainer = lazy(
  () => import('../../pages/Signin/SigninRecoveryChoice/container')
);
const SigninRecoveryPhoneContainer = lazy(
  () => import('../../pages/Signin/SigninRecoveryPhone/container')
);

// Pairing pages
const ConnectAnotherDevice = lazy(
  () => import('../../pages/ConnectAnotherDevice')
);
const PairIndex = lazy(() => import('../../pages/Pair/Index'));
const PairFailure = lazy(() => import('../../pages/Pair/Failure'));
const PairSuccess = lazy(() => import('../../pages/Pair/Success'));
const PairUnsupported = lazy(() => import('../../pages/Pair/Unsupported'));
const PairAuthAllow = lazy(() => import('../../pages/Pair/AuthAllow'));
const PairAuthComplete = lazy(() => import('../../pages/Pair/AuthComplete'));
const PairAuthTotp = lazy(() => import('../../pages/Pair/AuthTotp'));
const PairAuthWaitForSupp = lazy(
  () => import('../../pages/Pair/AuthWaitForSupp')
);
const PermissionsContainer = lazy(
  () => import('../../pages/Permissions/container')
);
const PairSupp = lazy(() => import('../../pages/Pair/Supp'));
const PairSuppAllow = lazy(() => import('../../pages/Pair/SuppAllow'));
const PairSuppWaitForAuth = lazy(
  () => import('../../pages/Pair/SuppWaitForAuth')
);

const PairAuthorityApproveSignIn = lazy(
  () => import('../../pages/Pair2/Authority/ApproveSignIn/container')
);
const PairAuthorityContinueOnMobile = lazy(
  () => import('../../pages/Pair2/Authority/ContinueOnMobile/container')
);
const PairAuthorityDownloadFirefox = lazy(
  () => import('../../pages/Pair2/Authority/DownloadFirefox')
);
const PairAuthorityEnterTotp = lazy(
  () => import('../../pages/Pair2/Authority/EnterTotp/container')
);
const PairAuthorityScanQR = lazy(
  () => import('../../pages/Pair2/Authority/ScanQR/container')
);
const PairAuthoritySyncSuccess = lazy(
  () => import('../../pages/Pair2/Authority/SyncSuccess')
);
const PairAuthorityTimeoutAndCancel = lazy(
  () => import('../../pages/Pair2/Authority/TimeoutAndCancel/container')
);

const PairSupplicantApproveSignIn = lazy(
  () => import('../../pages/Pair2/Supplicant/ApproveSignIn/container')
);
const PairSupplicantConnectHint = lazy(
  () => import('../../pages/Pair2/Supplicant/PairConnectHint')
);
const PairSupplicantConnectThisDevice = lazy(
  () => import('../../pages/Pair2/Supplicant/ConnectThisDevice/container')
);
const PairSupplicantDownloadFirefox = lazy(
  () => import('../../pages/Pair2/Supplicant/DownloadFirefox/container')
);
const PairSupplicantReadyToScan = lazy(
  () => import('../../pages/Pair2/Supplicant/ReadyToScan')
);
const PairSupplicantSyncSuccess = lazy(
  () => import('../../pages/Pair2/Supplicant/SyncSuccess')
);
const PairSupplicantTimeoutAndCancel = lazy(
  () => import('../../pages/Pair2/Supplicant/TimeoutAndCancel/container')
);

const AuthorizationContainer = lazy(
  () => import('../../pages/Authorization/container')
);
const CookiesDisabled = lazy(() => import('../../pages/CookiesDisabled'));
const OAuthDataError = lazy(() => import('../OAuthDataError'));
const ResetPasswordRecoveryChoiceContainer = lazy(
  () =>
    import('../../pages/ResetPassword/ResetPasswordRecoveryChoice/container')
);
const ResetPasswordRecoveryPhoneContainer = lazy(
  () => import('../../pages/ResetPassword/ResetPasswordRecoveryPhone/container')
);

const Settings = lazy(() => import('../Settings'));
const SubscriptionsRedirect = lazy(
  () => import('../../pages/SubscriptionsRedirect')
);

export const App = ({ flowQueryParams }: { flowQueryParams: QueryParams }) => {
  const { data: isSignedInData } = useLocalSignedInQueryState();

  // Configure Sentry before any other hooks that might throw.
  // If no user is signed in:
  // - we can't send any identifying metrics to sentry
  // - we can't determine whether or not they have opted out
  if (isSignedInData === undefined || isSignedInData.isSignedIn === false) {
    sentryMetrics.enable();
  }

  const config = useConfig();
  const session = useSession();
  const [integrationVersion, setIntegrationVersion] = useState(0);
  const integration = useIntegration(integrationVersion);
  const navigate = useNavigate();

  useClearPasskeyWrapOffRoute(useSensitiveDataClient());

  // Register navigate so out-of-component code (e.g. AppContext errorHandler)
  // can perform client-side navigations with state.
  useEffect(() => {
    registerNavigate(navigate);
  }, [navigate]);

  // GQL call for minimal metrics data
  const { loading: metricsLoading, data } = useInitialMetricsQueryState() ?? {};

  // Determine if user is actually signed in
  const [isSignedIn, setIsSignedIn] = useState<boolean | undefined>(undefined);

  // Whether the user is signed into Firefox via WebChannel
  const [isSignedIntoFirefox, setIsSignedIntoFirefox] = useState(false);
  // Firefox holds an account for this profile, verified or not. Firefox
  // attaches it on fxaccounts:login and from then on refuses to link a
  // different one, so pages hide account switching on this signal alone.
  const [hasBrowserAccount, setHasBrowserAccount] = useState(false);
  // Whether that Firefox holds the Sync key; undefined until it says so.
  const [browserHasSyncKey, setBrowserHasSyncKey] = useState<
    boolean | undefined
  >();

  // Track current page's split layout state to prevent visual flashing during navigation.
  // This state is updated by AppLayout and read by the Suspense fallback to preserve
  // the origin page's layout until the destination page loads.
  const [currentSplitLayout, setCurrentSplitLayout] = useState<boolean>(false);

  // A switch replaces a full page load, so the session state starts over too.
  const bumpIntegrationVersion = useCallback(() => {
    setIntegrationVersion((version) => version + 1);
    setIsSignedIn(undefined);
    setIsSignedIntoFirefox(false);
    setBrowserHasSyncKey(undefined);
  }, []);

  useEffect(() => {
    // An integration switch reruns this effect; the superseded run must not write state.
    let cancelled = false;
    const initializeSession = async () => {
      if (!integration) {
        return;
      }

      // When running inside Firefox, fetch the session token from the browser
      // via WebChannel. The native app owns the source-of-truth token;
      // localStorage may hold a stale value from a previous session.
      if (isProbablyFirefox()) {
        const userFromBrowser = await firefox.requestSignedInUser(
          integration.data?.context || '',
          // TODO with React pairing flow, update this if pairing flow
          false,
          integration.data?.service || ''
        );
        if (cancelled) {
          return;
        }

        setHasBrowserAccount(!!userFromBrowser?.uid);

        // Don't intialize session state from partially succesful firefox logins (ie sync, relay, smartwindow).
        // This reprensents an abandonded login. Basically the user hasn't actually confirmed the session yet, so
        // don't assume it's valid.
        if (
          userFromBrowser?.sessionToken &&
          userFromBrowser.verified === true
        ) {
          const isValidSession = await session.isValid(
            userFromBrowser.sessionToken
          );
          if (cancelled) {
            return;
          }
          if (isValidSession) {
            setIsSignedIntoFirefox(true);
            setBrowserHasSyncKey(userFromBrowser.hasSyncKey);
            const cachedUser = getAccountByUid(userFromBrowser.uid);
            // Refresh the token without switching the "current" account.
            persistAccount(
              cachedUser
                ? {
                    ...cachedUser,
                    sessionToken: userFromBrowser.sessionToken,
                  }
                : userFromBrowser
            );
            if (!currentAccount()?.uid) {
              setCurrentAccount(userFromBrowser.uid);
            }
            startTransition(() => {
              setIsSignedIn(true);
            });
            return;
          }
        }
        // Fall through to localStorage checks if WebChannel timed out
        // or the token was invalid.
      }

      if (isSignedInData?.isSignedIn === true) {
        startTransition(() => {
          setIsSignedIn(true);
        });
        return;
      }

      const localUser = currentAccount();
      const isValidLocalSession =
        !!localUser?.sessionToken &&
        (await session.isValid(localUser.sessionToken));
      if (cancelled) {
        return;
      }
      if (isValidLocalSession) {
        startTransition(() => {
          setIsSignedIn(true);
        });
        return;
      }

      startTransition(() => {
        setIsSignedIn(false);
      });
    };
    initializeSession();
    return () => {
      cancelled = true;
    };
  }, [integration, isSignedInData?.isSignedIn, session]);

  // Recomputes metricsEnabled when a signed-out user's stored account changes.
  const currentAccountUid = useLocalStorageSync('currentAccountUid');
  const storedAccounts = useLocalStorageSync('accounts');

  const metricsEnabled = useMemo(() => {
    if (metricsLoading || !integration || isSignedIn === undefined) {
      return;
    }

    // An expired session's account in localStorage still carries its opt-out.
    return (
      data?.account?.metricsEnabled ||
      (!isSignedIn && currentAccount()?.metricsEnabled !== false)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    metricsLoading,
    integration,
    isSignedIn,
    data?.account?.metricsEnabled,
    currentAccountUid,
    storedAccounts,
  ]);

  const metricsFlow = useMemo(
    () => MetricsFlow.init(flowQueryParams),
    [flowQueryParams]
  );

  const updatedFlowQueryParams = useMemo(
    () => ({ ...flowQueryParams, ...metricsFlow }),
    [flowQueryParams, metricsFlow]
  );

  // Initialize Glean metrics as early as possible,
  // before the browser paints and before child components run their effects.
  // useLayoutEffect ensures this happens immediately after DOM mutations,
  // but before the screen is painted or child useEffect hooks are called.
  useLayoutEffect(() => {
    // Signed in, false can mean the mount-time metrics fetch has no data yet.
    if (metricsEnabled === false && !isSignedIn) {
      Metrics.setEnabled(false);
      if (GleanMetrics.getEnabled()) {
        GleanMetrics.setEnabled(false);
      }
      return;
    }
    if (!metricsEnabled || !integration || GleanMetrics.getEnabled()) {
      return;
    }

    GleanMetrics.initialize(
      {
        ...config.glean,
        enabled: metricsEnabled,
        appDisplayVersion: config.version,
        appChannel: config.glean.appChannel,
      },
      {
        metricsFlow,
        userAgent: navigator.userAgent,
        integration,
      }
    );
  }, [
    metricsEnabled,
    isSignedIn,
    integration,
    config.glean,
    config.version,
    metricsFlow,
  ]);

  // Glean keeps the integration it started with; follow a switch.
  useLayoutEffect(() => {
    if (integration && integrationVersion > 0) {
      GleanMetrics.setIntegration(integration);
    }
  }, [integration, integrationVersion]);

  useEffect(() => {
    if (!metricsEnabled) {
      return;
    }
    Metrics.init(metricsEnabled, updatedFlowQueryParams);
    if (data?.account?.metricsEnabled) {
      Metrics.initUserPreferences({
        recoveryKey: data.account.recoveryKey?.exists ?? false,
        hasSecondaryVerifiedEmail:
          data.account.emails.length > 1 && data.account.emails[1].verified,
        totpActive:
          (data.account.totp?.exists && data.account.totp?.verified) ?? false,
      });
    }
  }, [
    config,
    data,
    data?.account?.metricsEnabled,
    data?.account?.emails,
    data?.account?.totp,
    data?.account?.recoveryKey,
    isSignedIn,
    metricsFlow,
    metricsLoading,
    metricsEnabled,
    updatedFlowQueryParams,
  ]);

  useEffect(() => {
    if (metricsEnabled || isSignedIn === false) {
      sentryMetrics.enable();
      // l10n bundles are fetched before this component can mount, so any
      // failure there is buffered until Sentry will accept it.
      flushL10nErrorReports();
    } else {
      sentryMetrics.disable();
    }
  }, [
    data?.account?.metricsEnabled,
    config.sentry,
    config.version,
    metricsLoading,
    isSignedIn,
    metricsEnabled,
  ]);

  // A scanned QR drops the supplicant on `/pair#…v=2` with no client_id, so its
  // client-info fetch always fails. Failing fast there would kill the hand-off
  // before Pair gets a chance to route it. Startup has already lifted the
  // fragment out of the URL, so the version comes from the capture.
  const isPairingV2Handoff = () =>
    !!window.location.pathname?.startsWith('/pair') &&
    getPairingChannelHashParams()?.get('v') === '2';

  // Firefox mobile web views have their own chrome, and the client is unknown until the integration loads.
  const hideNovaFooter = !integration || integration.isFirefoxMobileClient();

  // Fail fast: if the OAuth client-info fetch in useClientInfoState exhausted its
  // retries, surface the user-facing error immediately rather than waiting downstream
  // failures to occur.
  if (
    integration &&
    isOAuthIntegration(integration) &&
    !isPairingV2Handoff() &&
    integration.clientInfoLoadFailed
  ) {
    try {
      integration.checkClientInfo();
    } catch (err: any) {
      // Without client info, a mobile client can't be ruled out.
      return (
        <FooterHiddenContext.Provider value>
          <Suspense fallback={<AppLayout loading />}>
            <OAuthDataError error={err} />
          </Suspense>
        </FooterHiddenContext.Provider>
      );
    }
  }

  // Wait until app initialization is complete
  if (
    metricsLoading ||
    !integration ||
    isSignedIn === undefined ||
    metricsEnabled === undefined
  ) {
    return window.location.pathname?.includes('/settings') ? (
      <LoadingSpinner fullScreen />
    ) : (
      <FooterHiddenContext.Provider value={hideNovaFooter}>
        <AppLayout cmsInfo={integration?.getCmsInfo()} loading />
      </FooterHiddenContext.Provider>
    );
  }

  const cmsInfo = integration.getCmsInfo();

  return (
    <SwitchIntegrationContext.Provider value={bumpIntegrationVersion}>
      <FooterHiddenContext.Provider value={hideNovaFooter}>
        <Suspense
          fallback={
            <AppLayout
              cmsInfo={cmsInfo}
              loading
              splitLayout={currentSplitLayout}
            />
          }
        >
          <Routes>
            <Route
              path="/settings/*"
              element={
                <Suspense fallback={<LoadingSpinner fullScreen />}>
                  <SettingsRoutes
                    {...{
                      isSignedIn,
                      integration,
                      isSignedIntoFirefox,
                      browserHasSyncKey,
                      setCurrentSplitLayout,
                    }}
                  />
                </Suspense>
              }
            />
            <Route
              path="/*"
              element={
                <AuthAndAccountSetupRoutes
                  {...{
                    isSignedIn,
                    integration,
                    flowQueryParams: updatedFlowQueryParams,
                    hasBrowserAccount,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
          </Routes>
        </Suspense>
      </FooterHiddenContext.Provider>
    </SwitchIntegrationContext.Provider>
  );
};

const SettingsRoutes = ({
  isSignedIn,
  integration,
  isSignedIntoFirefox,
  browserHasSyncKey,
  setCurrentSplitLayout,
}: {
  isSignedIn: boolean;
  integration: Integration;
  isSignedIntoFirefox: boolean;
  browserHasSyncKey?: boolean;
  setCurrentSplitLayout: (value: boolean) => void;
}) => {
  const location = useLocation();
  const isSync = integration != null ? integration.isSync() : false;
  const settingsContext = useMemo(() => initializeSettingsContext(), []);

  // Check localStorage directly — prop is async, localStorage is sync after storeAccountData()
  const { data: localSignedInData } = useLocalSignedInQueryState();
  const effectiveIsSignedIn = isSignedIn || localSignedInData?.isSignedIn;

  // If the user is not signed in, they cannot access settings! Direct them accordingly
  // Deferring navigation to an effect prevents React from detecting a navigation
  // during render, which can trigger "A component suspended while responding to
  // synchronous input" and cause the UI to be replaced by a fallback. Running
  // hardNavigate here ensures the update occurs after render.

  useEffect(() => {
    if (!effectiveIsSignedIn && !isSync) {
      // For regular RP / web logins, maybe the session token expired.
      // In this case we just send them to the root.
      const params = new URLSearchParams(location.search);
      params.set('redirect_to', location.pathname);
      hardNavigate(`/?${params.toString()}`);
    }
  }, [effectiveIsSignedIn, isSync, location.pathname, location.search]);

  if (!effectiveIsSignedIn) {
    if (isSync) {
      // For sync this means we somehow dropped the sign out message, which is
      // a known issue in android. In this case, our best option is to ask the
      // user to manually signout from sync.
      return <SignoutSync />;
    }
    return <AppLayout cmsInfo={integration.getCmsInfo()} loading />;
  }

  return (
    <AccountStateProvider>
      <SettingsContext.Provider value={settingsContext}>
        <ScrollToTop>
          <Settings
            {...{
              integration,
              isSignedIntoFirefox,
              browserHasSyncKey,
              setCurrentSplitLayout,
            }}
          />
        </ScrollToTop>
      </SettingsContext.Provider>
    </AccountStateProvider>
  );
};

// Pairing pages handle a pending fxa_status themselves.
const PAIRING_PATHNAME =
  /^\/(pair|connect_another_device|oauth\/success)(\/|$)/;

const AuthAndAccountSetupRoutes = ({
  isSignedIn,
  integration,
  flowQueryParams,
  hasBrowserAccount,
  setCurrentSplitLayout,
}: {
  isSignedIn: boolean;
  integration: Integration;
  flowQueryParams: QueryParams;
  hasBrowserAccount: boolean;
  setCurrentSplitLayout: (value: boolean) => void;
}) => {
  const localAccount = currentAccount();
  // TODO: MozServices / string discrepancy, FXA-6802
  let serviceName: MozServices;
  const location = useLocation();
  const { enabled: gleanEnabled } = GleanMetrics.useGlean();

  useEffect(() => {
    gleanEnabled && GleanMetrics.pageLoad(location.pathname);
  }, [location.pathname, gleanEnabled]);

  const useFxAStatusResult = useFxAStatus(integration, {
    pathname: location.pathname,
  });
  const defaultCmsState = useDefaultCmsState({
    enabled: isWebIntegration(integration) || integration.isDesktopSync(),
  });
  const [promoQrAnchor, setPromoQrAnchor] = useState<HTMLDivElement | null>(
    null
  );
  const navigate = useNavigate();
  const navigateWithQuery = useNavigateWithQuery();
  const authClient = useAuthClient();
  const alertBar = useAlertBar();
  const ftlMsgResolver = useFtlMsgResolver();
  const { finishOAuthFlowHandler } = useFinishOAuthFlowHandler(
    authClient,
    integration
  );
  const authMachineEnv: EffectEnv = useMemo(
    () => ({
      navigate,
      navigateWithQuery,
      hardNavigate,
      finishOAuthFlowHandler,
      firefox,
      authClient,
      alertBar,
      ftlMsgResolver,
      integration,
    }),
    [
      navigate,
      navigateWithQuery,
      finishOAuthFlowHandler,
      authClient,
      alertBar,
      ftlMsgResolver,
      integration,
    ]
  );
  const { redirectAllowlist } = useConfig();
  const authMachineFacts = useMemo(() => {
    try {
      return buildAuthMachineFacts(
        integration,
        location.search,
        redirectAllowlist
      );
    } catch {
      // A throw here would replace the OAuthDataError page below.
      return { queryParams: location.search };
    }
  }, [integration, location.search, redirectAllowlist]);
  try {
    // Handle getServiceName() errors that occur when OAuth scope validation fails.
    // This can happen when scopes are missing, invalid, or filtered out during
    // trusted/untrusted client validation. For OAuth integrations, show a user-friendly
    // error page instead of letting it bubble up to the general error boundary.
    serviceName = integration.getServiceName() as MozServices;
  } catch (err: any) {
    if (isOAuthIntegration(integration)) {
      return (
        <Suspense fallback={<AppLayout loading />}>
          <OAuthDataError error={err} />
        </Suspense>
      );
    }
    throw err;
  }

  // The browser's reply can change what an OAuth Native page does, such as wantsKeys().
  const waitForFxAStatus =
    useFxAStatusResult.fxaStatusState === 'pending' &&
    isOAuthNativeIntegration(integration) &&
    !PAIRING_PATHNAME.test(location.pathname);

  return (
    <PromoQrAnchorContext.Provider value={setPromoQrAnchor}>
      <AuthMachineProvider
        slices={AUTH_MACHINE_SLICES}
        env={authMachineEnv}
        facts={authMachineFacts}
      >
        {/* Inside the provider, so its state survives the wait. */}
        {waitForFxAStatus ? (
          <AppLayout cmsInfo={integration.getCmsInfo()} loading />
        ) : (
          <Routes>
            {/* Index */}
            <Route
              path="/"
              element={
                <IndexContainer
                  {...{
                    integration,
                    serviceName,
                    flowQueryParams,
                    useFxAStatusResult,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/oauth"
              element={
                <IndexContainer
                  {...{
                    integration,
                    serviceName,
                    flowQueryParams,
                    useFxAStatusResult,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />

            {/* Other */}
            <Route path="/clear/*" element={<Clear />} />
            <Route
              path="/web_channel_example/*"
              element={<WebChannelExample />}
            />
            <Route path="/cookies_disabled" element={<CookiesDisabled />} />
            <Route path="/subscriptions" element={<SubscriptionsRedirect />} />

            {/* Post verify */}
            <Route
              path="/post_verify/third_party_auth/callback/*"
              element={
                <ThirdPartyAuthCallback {...{ flowQueryParams, integration }} />
              }
            />
            <Route
              path="/post_verify/set_password/*"
              element={
                <SetPasswordContainer
                  {...{ flowQueryParams, integration, useFxAStatusResult }}
                />
              }
            />
            {/* Legacy URL kept alive for in-flight redirects and bookmarks from
            the third-party-auth flow; all new navigations target
            /post_verify/set_password (FXA-13475). */}
            <Route
              path="/post_verify/third_party_auth/set_password/*"
              element={
                <SetPasswordContainer
                  {...{ flowQueryParams, integration, useFxAStatusResult }}
                />
              }
            />
            <Route
              path="/post_verify/password/force_password_change/*"
              element={
                <ForcePasswordChangeContainer
                  {...{ integration, useFxAStatusResult }}
                />
              }
            />
            <Route
              path="/post_verify/service_welcome/*"
              element={<ServiceWelcome {...{ integration }} />}
            />
            <Route
              path="/update_firefox/*"
              element={
                <UpdateFirefox metricsFlow={MetricsFlow.getMetricsFlow()} />
              }
            />

            {/* Reset password */}
            <Route
              path="/reset_password/*"
              element={
                <ResetPasswordContainer
                  {...{
                    flowQueryParams,
                    integration,
                    serviceName,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/confirm_reset_password/*"
              element={<ConfirmResetPasswordContainer {...{ integration }} />}
            />
            <Route
              path="/reset_password_totp_recovery_choice/*"
              element={<ResetPasswordRecoveryChoiceContainer />}
            />
            <Route
              path="/reset_password_recovery_phone/*"
              element={
                <ResetPasswordRecoveryPhoneContainer {...{ integration }} />
              }
            />
            <Route
              path="/confirm_totp_reset_password/*"
              element={
                <ConfirmTotpResetPasswordContainer {...{ integration }} />
              }
            />
            <Route
              path="/confirm_backup_code_reset_password/*"
              element={
                <ConfirmBackupCodeResetPasswordContainer {...{ integration }} />
              }
            />
            <Route
              path="/complete_reset_password/*"
              element={<CompleteResetPasswordContainer {...{ integration }} />}
            />
            <Route
              path="/account_recovery_reset_password/*"
              element={<CompleteResetPasswordContainer {...{ integration }} />}
            />
            <Route
              path="/account_recovery_confirm_key/*"
              element={
                <AccountRecoveryConfirmKeyContainer {...{ integration }} />
              }
            />
            <Route
              path="/reset_password_with_recovery_key_verified/*"
              element={
                <ResetPasswordWithRecoveryKeyVerifiedContainer
                  {...{ integration }}
                />
              }
            />
            <Route
              path="/reset_password_verified/*"
              element={
                <ResetPasswordConfirmedContainer
                  {...{ integration, serviceName }}
                />
              }
            />

            {/* Signin */}
            <Route
              path="/authorization/*"
              element={<AuthorizationContainer {...{ integration }} />}
            />
            <Route
              path="/report_signin/*"
              element={<ReportSigninContainer />}
            />
            <Route
              path="/oauth/force_auth/*"
              element={
                <SigninContainer
                  {...{
                    integration,
                    serviceName,
                    flowQueryParams,
                    useFxAStatusResult,
                    hasBrowserAccount,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/force_auth/*"
              element={
                <SigninContainer
                  {...{
                    integration,
                    serviceName,
                    flowQueryParams,
                    useFxAStatusResult,
                    hasBrowserAccount,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/oauth/signin_passwordless_code/*"
              element={
                <SigninPasswordlessCodeContainer
                  {...{
                    integration,
                    serviceName,
                    flowQueryParams,
                    hasBrowserAccount,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/signin_passwordless_code/*"
              element={
                <SigninPasswordlessCodeContainer
                  {...{
                    integration,
                    serviceName,
                    flowQueryParams,
                    hasBrowserAccount,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/oauth/signin/*"
              element={
                <SigninContainer
                  {...{
                    integration,
                    serviceName,
                    flowQueryParams,
                    useFxAStatusResult,
                    hasBrowserAccount,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/signin/*"
              element={
                <SigninContainer
                  {...{
                    integration,
                    serviceName,
                    flowQueryParams,
                    useFxAStatusResult,
                    hasBrowserAccount,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/signin_bounced/*"
              element={<SigninBounced email={localAccount?.email} />}
            />
            <Route
              path="/complete_signin/*"
              element={<CompleteSigninContainer />}
            />
            <Route
              path="/signin_confirmed/*"
              element={
                <SigninConfirmed
                  {...{ isSignedIn, serviceName, integration }}
                />
              }
            />
            <Route
              path="/signin_passkey_fallback/*"
              element={
                <SigninPasskeyFallbackContainer
                  {...{ integration, flowQueryParams }}
                />
              }
            />
            <Route
              path="/signin_recovery_choice/*"
              element={
                <SigninRecoveryChoiceContainer
                  {...{ integration, setCurrentSplitLayout }}
                />
              }
            />
            <Route
              path="/signin_recovery_phone/*"
              element={
                <SigninRecoveryPhoneContainer
                  {...{
                    integration,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/signin_recovery_code/*"
              element={
                <SigninRecoveryCodeContainer
                  {...{
                    integration,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route path="/signin_reported/*" element={<SigninReported />} />
            <Route
              path="/signin_token_code/*"
              element={
                <SigninTokenCodeContainer
                  {...{
                    integration,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/signin_totp_code/*"
              element={
                <SigninTotpCodeContainer
                  {...{
                    integration,
                    serviceName,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/signin_verified/*"
              element={
                <SigninConfirmed
                  {...{ isSignedIn, serviceName, integration }}
                />
              }
            />
            <Route
              path="/signin_unblock/*"
              element={
                <SigninUnblockContainer
                  {...{
                    integration,
                    flowQueryParams,
                    setCurrentSplitLayout,
                    useFxAStatusResult,
                  }}
                />
              }
            />
            <Route
              path="/inline_recovery_key_setup/*"
              element={
                <InlineRecoveryKeySetupContainer
                  cmsInfo={integration.getCmsInfo()}
                />
              }
            />
            <Route
              path="/inline_passwordless_sync_setup/*"
              element={<InlinePasswordlessSyncSetupContainer />}
            />

            {/* Signup */}
            <Route
              path="/confirm_signup_code/*"
              element={
                <ConfirmSignupCodeContainer
                  {...{
                    integration,
                    flowQueryParams,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/oauth/signup/*"
              element={
                <SignupContainer
                  {...{
                    integration,
                    serviceName,
                    flowQueryParams,
                    useFxAStatusResult,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/primary_email_verified/*"
              element={
                <PrimaryEmailVerified
                  {...{ isSignedIn, serviceName, integration }}
                />
              }
            />
            <Route
              path="/signup/*"
              element={
                <SignupContainer
                  {...{
                    integration,
                    flowQueryParams,
                    useFxAStatusResult,
                    setCurrentSplitLayout,
                  }}
                />
              }
            />
            <Route
              path="/signup_confirmed/*"
              element={<SignupConfirmed {...{ isSignedIn, serviceName }} />}
            />
            <Route
              path="/signup_confirmed_sync/*"
              element={
                <SignupConfirmedSync
                  offeredSyncEngines={useFxAStatusResult.offeredSyncEngines}
                  {...{ integration, setCurrentSplitLayout }}
                />
              }
            />
            <Route
              path="/signup_verified/*"
              element={<SignupConfirmed {...{ isSignedIn, serviceName }} />}
            />

            <Route
              path="/inline_totp_setup/*"
              element={
                <InlineTotpSetupContainer
                  integration={integration}
                  {...{ isSignedIn, serviceName, flowQueryParams }}
                />
              }
            />
            <Route
              path="/inline_recovery_setup/*"
              element={
                <InlineRecoverySetupContainer
                  integration={integration}
                  {...{ isSignedIn, serviceName }}
                />
              }
            />

            {/* Pairing */}
            <Route
              path="/connect_another_device/*"
              element={<ConnectAnotherDevice fxaStatus={useFxAStatusResult} />}
            />
            <Route
              path="/signin_permissions/*"
              element={<PermissionsContainer integration={integration} />}
            />
            <Route
              path="/pair/supp/allow/*"
              element={<PairSuppAllow integration={integration} />}
            />
            <Route
              path="/pair/supp/wait_for_auth/*"
              element={<PairSuppWaitForAuth integration={integration} />}
            />
            <Route path="/pair/supp/complete/*" element={<PairSuccess />} />
            <Route
              path="/pair/supp/*"
              element={
                <PairSupp
                  {...{ integration, fxaStatusResult: useFxAStatusResult }}
                />
              }
            />
            <Route
              path="/pair/auth/allow/*"
              element={
                <PairAuthAllow
                  {...{ integration, fxaStatusResult: useFxAStatusResult }}
                />
              }
            />
            <Route
              path="/pair/auth/wait_for_supp/*"
              element={<PairAuthWaitForSupp integration={integration} />}
            />
            <Route
              path="/pair/auth/complete/*"
              element={<PairAuthComplete integration={integration} />}
            />
            <Route
              path="/pair/auth/totp/*"
              element={
                <PairAuthTotp
                  {...{ integration, fxaStatusResult: useFxAStatusResult }}
                />
              }
            />
            <Route path="/pair/failure/*" element={<PairFailure />} />
            <Route path="/pair/unsupported/*" element={<PairUnsupported />} />
            <Route
              path="/pair/*"
              element={
                <PairIndex
                  {...{ integration, fxaStatusResult: useFxAStatusResult }}
                />
              }
            />
            <Route
              path="/pair/authority/approve_signin/*"
              element={<PairAuthorityApproveSignIn {...{ integration }} />}
            />
            <Route
              path="/pair/authority/continue_on_mobile/*"
              element={<PairAuthorityContinueOnMobile {...{ integration }} />}
            />
            <Route
              path="/pair/authority/download_firefox/*"
              element={<PairAuthorityDownloadFirefox />}
            />
            <Route
              path="/pair/authority/totp/*"
              element={
                <PairAuthorityEnterTotp
                  {...{ integration, fxaStatusResult: useFxAStatusResult }}
                />
              }
            />
            <Route
              path="/pair/authority/scan_qr/*"
              element={
                <PairAuthorityScanQR
                  {...{ integration, fxaStatusResult: useFxAStatusResult }}
                />
              }
            />
            <Route
              path="/pair/authority/sync_success/*"
              element={<PairAuthoritySyncSuccess {...{}} />}
            />
            <Route
              path="/pair/authority/timeout_and_cancel/*"
              element={<PairAuthorityTimeoutAndCancel {...{ integration }} />}
            />
            <Route
              path="/pair/supplicant/approve_signin/*"
              element={<PairSupplicantApproveSignIn {...{ integration }} />}
            />
            <Route
              path="/pair/supplicant/connect_hint/*"
              element={<PairSupplicantConnectHint />}
            />
            <Route
              path="/pair/supplicant/connect_this_device/*"
              element={<PairSupplicantConnectThisDevice {...{ integration }} />}
            />
            <Route
              path="/pair/supplicant/download_firefox/*"
              element={<PairSupplicantDownloadFirefox />}
            />
            <Route
              path="/pair/supplicant/ready_to_scan/*"
              element={<PairSupplicantReadyToScan />}
            />
            <Route
              path="/pair/supplicant/sync_success/*"
              element={<PairSupplicantSyncSuccess />}
            />
            <Route
              path="/pair/supplicant/timeout_and_cancel/*"
              element={<PairSupplicantTimeoutAndCancel {...{ integration }} />}
            />
            <Route
              path="/oauth/success/:clientId/*"
              element={<PairSuccess />}
            />
          </Routes>
        )}
      </AuthMachineProvider>
      {/* This must be placed after the routes so it's rendered at the bottom of the DOM. */}
      <PromoQrMobile
        integration={integration}
        promoQrImageUrl={defaultCmsState.data?.defaultCms?.promoQrImageUrl}
        cmsLoading={defaultCmsState.loading}
        anchor={promoQrAnchor}
      />
    </PromoQrAnchorContext.Provider>
  );
};

export default App;
