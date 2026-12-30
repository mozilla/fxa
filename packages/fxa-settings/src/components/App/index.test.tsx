/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { ReactNode, useState } from 'react';
import { act, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import * as ReactUtils from 'fxa-react/lib/utils';
import App from '.';
import { MemoryRouter } from 'react-router';
import * as Metrics from '../../lib/metrics';
import {
  AppContext,
  AppContextValue,
  useInitialMetricsQueryState,
  useLocalSignedInQueryState,
  useIntegration,
  useClientInfoState,
  useProductInfoState,
  useSession,
  isProbablyFirefox,
  Account,
  IntegrationType,
} from '../../models';
import {
  MOCK_ACCOUNT,
  createAppContext,
  mockAppContext,
  renderWithRouter,
} from '../../models/mocks';
import { firefox } from '../../lib/channels/firefox';

import GleanMetrics from '../../lib/glean';
import config from '../../lib/config';
import { currentAccount } from '../../lib/cache';
import Storage from '../../lib/storage';
import { MozServices } from '../../lib/types';
import mockUseFxAStatus from '../../lib/hooks/useFxAStatus/mocks';
import { useFxAStatus } from '../../lib/hooks';
import type { FxAStatusState } from '../../lib/hooks/useFxAStatus';
import sentryMetrics from '@fxa/shared/sentry-browser';
import { flushL10nErrorReports } from '../../lib/l10n-error-reporter';
import { OAuthError, OAUTH_ERRORS } from '../../lib/oauth';

jest.mock('../../lib/hooks/useFxAStatus', () => ({
  __esModule: true,
  useFxAStatus: jest.fn(),
}));

jest.mock('@fxa/shared/sentry-browser', () => ({
  __esModule: true,
  default: {
    enable: jest.fn(),
    disable: jest.fn(),
    captureException: jest.fn(),
  },
}));

jest.mock('../../lib/l10n-error-reporter', () => ({
  __esModule: true,
  flushL10nErrorReports: jest.fn(),
}));

jest.mock('../../models/contexts/SettingsContext', () => ({
  ...jest.requireActual('../../models/contexts/SettingsContext'),
  initializeSettingsContext: jest.fn().mockReturnValue({
    alertBarInfo: jest.fn(),
    navigatorLanguages: jest.fn(),
  }),
}));

jest.mock('../../lib/channels/firefox', () => ({
  ...jest.requireActual('../../lib/channels/firefox'),
  firefox: {
    requestSignedInUser: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  },
}));

// Probe for the flags App derives from firefox.requestSignedInUser; the real
// page is lazy-loaded and needs far more context than these tests care about.
jest.mock('../../pages/Signin/container', () => ({
  __esModule: true,
  default: ({ hasBrowserAccount }: { hasBrowserAccount?: boolean }) => {
    const switchIntegration = jest
      .requireActual('../../models')
      .useSwitchIntegration();
    return (
      <div data-testid="signin-probe">
        {`hasAccount=${!!hasBrowserAccount}`}
        <button onClick={() => switchIntegration('/signin')}>switch</button>
      </div>
    );
  },
}));

const mockPairingProbe = () => <div>pairing page</div>;
jest.mock('../../pages/Pair/Index', () => ({
  __esModule: true,
  default: () => mockPairingProbe(),
}));
jest.mock('../../pages/Pair/Unsupported', () => ({
  __esModule: true,
  default: () => mockPairingProbe(),
}));
jest.mock('../../pages/Pair/Success', () => ({
  __esModule: true,
  default: () => mockPairingProbe(),
}));
jest.mock('../../pages/ConnectAnotherDevice', () => ({
  __esModule: true,
  default: () => mockPairingProbe(),
}));

// The real Signup page, so its Change email link sends through App's auth machine.
jest.mock('../../pages/Signup/container', () => ({
  __esModule: true,
  default: () => {
    const { default: Signup } = jest.requireActual('../../pages/Signup');
    const mocks = jest.requireActual('../../pages/Signup/mocks');
    const { mockUseFxAStatus } = jest.requireActual(
      '../../lib/hooks/useFxAStatus/mocks'
    );
    return (
      <Signup
        integration={mocks.createMockSignupWebIntegration()}
        email="user@example.com"
        beginSignupHandler={jest.fn()}
        useFxAStatusResult={mockUseFxAStatus()}
        isMobile={false}
      />
    );
  },
}));

const mockSessionToken = jest.fn();
jest.mock('../../lib/cache', () => ({
  ...jest.requireActual('../../lib/cache'),
  currentAccount: jest.fn(),
  sessionToken: () => mockSessionToken(),
}));

const mockSessionStatus = jest.fn();
jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  isProbablyFirefox: jest.fn(() => false),
  useInitialMetricsQueryState: jest.fn(),
  useLocalSignedInQueryState: jest.fn(),
  useClientInfoState: jest.fn(),
  useProductInfoState: jest.fn(),
  useIntegration: jest.fn(),
  useSession: jest.fn(),
  useAuthClient: jest.fn(() => ({
    sessionStatus: mockSessionStatus,
  })),
  useDefaultCmsState: jest.fn(() => ({
    loading: false,
    error: undefined,
    data: undefined,
  })),
}));

jest.mock('../Settings/ScrollToTop', () => ({
  __esModule: true,
  ScrollToTop: ({ children }: { children: ReactNode }) => (
    <span data-testid="ScrollTop">{children}</span>
  ),
}));

jest.mock('../../lib/hooks/useAccountData', () => ({
  __esModule: true,
  useAccountData: jest.fn().mockReturnValue({
    isLoading: false,
    error: null,
    data: {},
    refetch: jest.fn(),
    refetchField: jest.fn(),
  }),
}));

jest.mock('../../lib/glean', () => ({
  __esModule: true,
  default: {
    initialize: jest.fn(),
    getEnabled: jest.fn(),
    setEnabled: jest.fn(),
    useGlean: jest.fn().mockReturnValue({ enabled: true }),
    accountPref: { view: jest.fn(), promoVpnView: jest.fn() },
    emailFirst: { view: jest.fn(), engage: jest.fn() },
    error: { view: jest.fn() },
    pageLoad: jest.fn(),
    setIntegration: jest.fn(),
    registration: { view: jest.fn(), changeEmail: jest.fn() },
  },
}));

const mockMetricsQueryAccountAmplitude = {
  recoveryKey: true,
  totpActive: true,
  hasSecondaryVerifiedEmail: false,
};

const mockMetricsQueryAccountResult = {
  account: {
    uid: 'abc123',
    recoveryKey: { exists: true },
    metricsEnabled: true,
    emails: [
      {
        email: 'blabidi@blabidiboo.com',
        isPrimary: true,
        verified: true,
      },
    ],
    totp: {
      exists: true,
      verified: true,
    },
  },
};

const mockMetricsQueryAccountGlean = {
  uid: 'abc123',
  metricsEnabled: true,
};

const DEVICE_ID = 'yoyo';
const BEGIN_TIME = 123456;
const FLOW_ID = 'abc123';
const updatedFlowQueryParams = {
  deviceId: DEVICE_ID,
  flowBeginTime: BEGIN_TIME,
  flowId: FLOW_ID,
};

describe('metrics', () => {
  let flowInit: jest.SpyInstance;

  beforeEach(() => {
    //@ts-ignore
    delete window.location;
    //@ts-ignore
    window.location = {
      ...window.location,
      hash: '',
      replace: jest.fn(),
    };

    flowInit = jest.spyOn(Metrics, 'init');
    (useFxAStatus as jest.Mock).mockReturnValue(mockUseFxAStatus());
  });

  afterEach(() => {
    flowInit.mockReset();
    (useFxAStatus as jest.Mock).mockReset();
  });

  it('Initializes metrics flow data when present', async () => {
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      data: mockMetricsQueryAccountResult,
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: true },
    });
    (useIntegration as jest.Mock).mockReturnValue({
      isSync: jest.fn(),
      isDesktopSync: jest.fn(),
      isFirefoxClientServiceRelay: jest.fn(),
      getServiceName: jest.fn(),
      getClientId: jest.fn(),
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
      data: {},
    });

    const flowInit = jest.spyOn(Metrics, 'init');
    const userPreferencesInit = jest.spyOn(Metrics, 'initUserPreferences');

    await act(async () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <AppContext.Provider
            value={{ ...mockAppContext(), ...createAppContext() }}
          >
            <App flowQueryParams={updatedFlowQueryParams} />
          </AppContext.Provider>
        </MemoryRouter>
      );
    });

    expect(flowInit).toHaveBeenCalledWith(true, {
      deviceId: DEVICE_ID,
      flowId: FLOW_ID,
      flowBeginTime: BEGIN_TIME,
    });
    expect(userPreferencesInit).toHaveBeenCalledWith(
      mockMetricsQueryAccountAmplitude
    );
    expect(window.location.replace).not.toHaveBeenCalled();
  });
});

describe('glean', () => {
  beforeEach(() => {
    (useFxAStatus as jest.Mock).mockReturnValue(mockUseFxAStatus());
  });

  afterEach(() => {
    (useFxAStatus as jest.Mock).mockReset();
  });
  it('Initializes glean', async () => {
    (useInitialMetricsQueryState as jest.Mock).mockReturnValueOnce({
      data: mockMetricsQueryAccountResult,
    });
    const mockIntegration = {
      isSync: jest.fn(),
      isDesktopSync: jest.fn(),
      isFirefoxClientServiceRelay: jest.fn(),
      getServiceName: jest.fn(),
      getClientId: jest.fn(),
      data: {},
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
    };
    (useIntegration as jest.Mock).mockReturnValue(mockIntegration);
    (useLocalSignedInQueryState as jest.Mock).mockReturnValueOnce({
      data: { isSignedIn: true },
    });

    await act(async () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <AppContext.Provider
            value={{ ...mockAppContext(), ...createAppContext() }}
          >
            <App flowQueryParams={updatedFlowQueryParams} />
          </AppContext.Provider>
        </MemoryRouter>
      );
    });

    expect(GleanMetrics.initialize).toHaveBeenCalledWith(
      {
        ...config.glean,
        enabled: mockMetricsQueryAccountGlean.metricsEnabled,
        appDisplayVersion: config.version,
        appChannel: config.glean.appChannel,
      },
      {
        metricsFlow: updatedFlowQueryParams,
        userAgent: navigator.userAgent,
        integration: mockIntegration,
      }
    );
  });
});

describe('metrics when signed out', () => {
  let flowInit: jest.SpyInstance;
  let legacySetEnabled: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    flowInit = jest.spyOn(Metrics, 'init');
    legacySetEnabled = jest.spyOn(Metrics, 'setEnabled');
    (useFxAStatus as jest.Mock).mockReturnValue(mockUseFxAStatus());
    (useIntegration as jest.Mock).mockReturnValue({
      isSync: jest.fn(),
      isDesktopSync: jest.fn(),
      isFirefoxClientServiceRelay: jest.fn(),
      getServiceName: jest.fn(),
      getClientId: jest.fn(),
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
      data: {},
    });
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: false },
    });
  });

  afterEach(() => {
    flowInit.mockRestore();
    legacySetEnabled.mockRestore();
    (useFxAStatus as jest.Mock).mockReset();
    (useIntegration as jest.Mock).mockReset();
    (useInitialMetricsQueryState as jest.Mock).mockReset();
    (useLocalSignedInQueryState as jest.Mock).mockReset();
    (currentAccount as jest.Mock).mockReset();
    (GleanMetrics.getEnabled as jest.Mock).mockReset();
    localStorage.clear();
  });

  async function renderApp() {
    await act(async () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <AppContext.Provider
            value={{ ...mockAppContext(), ...createAppContext() }}
          >
            <App flowQueryParams={updatedFlowQueryParams} />
          </AppContext.Provider>
        </MemoryRouter>
      );
    });
  }

  it('does not initialize metrics when the stored account opted out', async () => {
    (currentAccount as jest.Mock).mockReturnValue({
      uid: 'abc123',
      metricsEnabled: false,
    });

    await renderApp();

    expect(GleanMetrics.initialize).not.toHaveBeenCalled();
    expect(flowInit).not.toHaveBeenCalled();
  });

  it.each([
    { name: 'there is no stored account', stored: undefined },
    {
      name: 'the stored account opted in',
      stored: { uid: 'abc123', metricsEnabled: true },
    },
    {
      name: 'the stored account has no metrics pref',
      stored: { uid: 'abc123' },
    },
  ])('initializes metrics when $name', async ({ stored }) => {
    (currentAccount as jest.Mock).mockReturnValue(stored);

    await renderApp();

    expect(GleanMetrics.initialize).toHaveBeenCalled();
    expect(flowInit).toHaveBeenCalledWith(true, updatedFlowQueryParams);
  });

  it('disables Glean when the user switches to a stored account that opted out', async () => {
    (GleanMetrics.getEnabled as jest.Mock).mockReturnValue(true);
    (currentAccount as jest.Mock).mockReturnValue({
      uid: 'abc123',
      metricsEnabled: true,
    });
    await renderApp();
    expect(GleanMetrics.setEnabled).not.toHaveBeenCalled();
    expect(legacySetEnabled).not.toHaveBeenCalled();

    (currentAccount as jest.Mock).mockReturnValue({
      uid: 'def456',
      metricsEnabled: false,
    });
    act(() => {
      Storage.factory('localStorage').set('currentAccountUid', 'def456');
    });

    expect(GleanMetrics.setEnabled).toHaveBeenCalledWith(false);
    expect(legacySetEnabled).toHaveBeenCalledWith(false);
  });

  it('keeps metrics on when a signed-out user signs in before metrics data loads', async () => {
    (GleanMetrics.getEnabled as jest.Mock).mockReturnValue(true);
    (currentAccount as jest.Mock).mockReturnValue({
      uid: 'abc123',
      metricsEnabled: true,
    });
    await renderApp();

    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: true },
    });
    await act(async () => {
      Storage.factory('localStorage').set('currentAccountUid', 'abc123');
    });

    expect(GleanMetrics.setEnabled).not.toHaveBeenCalled();
    expect(legacySetEnabled).not.toHaveBeenCalled();
  });

  it('disables Glean when the stored account opts out without a uid change', async () => {
    (GleanMetrics.getEnabled as jest.Mock).mockReturnValue(true);
    (currentAccount as jest.Mock).mockReturnValue({
      uid: 'abc123',
      metricsEnabled: true,
    });
    await renderApp();
    expect(GleanMetrics.setEnabled).not.toHaveBeenCalled();

    const optedOut = { uid: 'abc123', metricsEnabled: false };
    (currentAccount as jest.Mock).mockReturnValue(optedOut);
    act(() => {
      Storage.factory('localStorage').set('accounts', { abc123: optedOut });
    });

    expect(GleanMetrics.setEnabled).toHaveBeenCalledWith(false);
    expect(legacySetEnabled).toHaveBeenCalledWith(false);
  });
});

describe('sentry', () => {
  const mockIntegration = {
    isSync: jest.fn(),
    isDesktopSync: jest.fn(),
    isFirefoxClientServiceRelay: jest.fn(),
    getServiceName: jest.fn(),
    getClientId: jest.fn(),
    getCmsInfo: jest.fn(),
    isFirefoxMobileClient: () => false,
    getLegalTerms: jest.fn(),
    data: {},
  };

  const mockOptedOutAccountResult = {
    account: {
      ...mockMetricsQueryAccountResult.account,
      metricsEnabled: false,
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useFxAStatus as jest.Mock).mockReturnValue(mockUseFxAStatus());
    (useIntegration as jest.Mock).mockReturnValue(mockIntegration);
    (currentAccount as jest.Mock).mockReturnValue(null);
  });

  afterEach(() => {
    (useFxAStatus as jest.Mock).mockReset();
    (useIntegration as jest.Mock).mockReset();
    (useInitialMetricsQueryState as jest.Mock).mockReset();
    (useLocalSignedInQueryState as jest.Mock).mockReset();
    (currentAccount as jest.Mock).mockReset();
  });

  async function renderApp() {
    await act(async () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <AppContext.Provider
            value={{ ...mockAppContext(), ...createAppContext() }}
          >
            <App flowQueryParams={updatedFlowQueryParams} />
          </AppContext.Provider>
        </MemoryRouter>
      );
    });
  }

  it('flushes the buffered l10n reports for an account with metrics enabled', async () => {
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      data: mockMetricsQueryAccountResult,
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: true },
    });

    await renderApp();

    expect(flushL10nErrorReports).toHaveBeenCalled();
  });

  it('flushes the buffered l10n reports when signed out, before the metrics query resolves', async () => {
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: true,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: false },
    });

    await renderApp();

    expect(flushL10nErrorReports).toHaveBeenCalled();
  });

  it('does not flush the buffered l10n reports for an account opted out of metrics', async () => {
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      data: mockOptedOutAccountResult,
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: true },
    });

    await renderApp();

    expect(sentryMetrics.disable).toHaveBeenCalled();
    expect(flushL10nErrorReports).not.toHaveBeenCalled();
  });
});

describe('loading spinner states', () => {
  it('when initial metrics query is loading', async () => {
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: true,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: true },
    });
    (useSession as jest.Mock).mockReturnValue({
      isValid: () => true,
      isSessionVerified: () => Promise.resolve(true),
    });
    (currentAccount as jest.Mock).mockReturnValueOnce({
      uid: 123,
      sessionToken: '123',
    });
    await act(async () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <AppContext.Provider
            value={{ ...mockAppContext(), ...createAppContext() }}
          >
            <App flowQueryParams={updatedFlowQueryParams} />
          </AppContext.Provider>
        </MemoryRouter>
      );
    });

    expect(screen.getByLabelText('Loading…')).toBeInTheDocument();
  });

  it('when signed in status has not been set yet', async () => {
    (isProbablyFirefox as jest.Mock).mockReturnValueOnce(true);
    (useInitialMetricsQueryState as jest.Mock).mockReturnValueOnce({
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValueOnce({
      data: undefined,
    });
    (useIntegration as jest.Mock).mockReturnValue({
      isSync: jest.fn().mockReturnValueOnce(true),
      isDesktopSync: jest.fn(),
      isFirefoxClientServiceRelay: jest.fn().mockReturnValueOnce(false),
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
      data: {
        context: {},
      },
    });
    (firefox.requestSignedInUser as jest.Mock).mockImplementationOnce(
      async () => {
        return new Promise((resolve, reject) => {
          // never resolve.
          // a slow response here is the only way signed in status can be pending
        });
      }
    );

    await act(async () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <AppContext.Provider
            value={{ ...mockAppContext(), ...createAppContext() }}
          >
            <App flowQueryParams={updatedFlowQueryParams} />
          </AppContext.Provider>
        </MemoryRouter>
      );
    });

    expect(screen.getByLabelText('Loading…')).toBeInTheDocument();
  });
});

describe('AuthAndAccountSetupRoutes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useFxAStatus as jest.Mock).mockReturnValue(mockUseFxAStatus());
    (GleanMetrics.pageLoad as jest.Mock).mockClear();
  });

  afterEach(() => {
    (useFxAStatus as jest.Mock).mockReset();
  });
  it('calls useFxAStatus with integration', async () => {
    const mockIntegration = {
      getServiceName: () => MozServices.FirefoxSync,
      isSync: () => true,
      isDesktopSync: () => false,
      type: IntegrationType.OAuthNative,
      data: {},
      isFirefoxClientServiceRelay: () => false,
      getClientId: () => {},
      getCmsInfo: () => undefined,
      isFirefoxMobileClient: () => false,
      getLegalTerms: () => undefined,
    };

    (useIntegration as jest.Mock).mockReturnValue(mockIntegration);
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: true },
    });

    await act(() => {
      renderWithRouter(
        <AppContext.Provider
          value={{ ...mockAppContext(), ...createAppContext() }}
        >
          <App flowQueryParams={updatedFlowQueryParams} />
        </AppContext.Provider>,
        { route: '/' }
      );
    });

    expect(useFxAStatus).toHaveBeenCalledTimes(1);
    expect(useFxAStatus).toHaveBeenCalledWith(mockIntegration, {
      pathname: '/',
    });
  });

  it('records one Glean page load with the pathname on first render', async () => {
    (useIntegration as jest.Mock).mockReturnValue({
      getServiceName: () => MozServices.Default,
      isSync: () => false,
      isDesktopSync: () => false,
      type: IntegrationType.Web,
      data: {},
      isFirefoxClientServiceRelay: () => false,
      getClientId: () => {},
      getCmsInfo: () => undefined,
      isFirefoxMobileClient: () => false,
      getLegalTerms: () => undefined,
    });
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: false },
    });

    await act(() => {
      renderWithRouter(
        <AppContext.Provider
          value={{ ...mockAppContext(), ...createAppContext() }}
        >
          <App flowQueryParams={updatedFlowQueryParams} />
        </AppContext.Provider>,
        { route: '/' }
      );
    });

    expect(GleanMetrics.pageLoad).toHaveBeenCalledTimes(1);
    expect(GleanMetrics.pageLoad).toHaveBeenCalledWith('/');
  });

  it('reports an unverified browser account', async () => {
    (isProbablyFirefox as jest.Mock).mockReturnValueOnce(true);

    (useIntegration as jest.Mock).mockReturnValue({
      type: IntegrationType.OAuthNative,
      getServiceName: () => MozServices.FirefoxSync,
      getClientId: () => undefined,
      isSync: () => true,
      isDesktopSync: () => false,
      isFirefoxClientServiceRelay: () => false,
      isFirefoxDesktopClient: () => true,
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
      data: {
        context: {},
      },
    });

    (firefox.requestSignedInUser as jest.Mock).mockImplementationOnce(
      async () => {
        return {
          email: 'test@mozilla.com',
          uid: '123',
          sessionToken: '123',
          verified: false,
        };
      }
    );
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: false },
    });

    renderWithRouter(
      <AppContext.Provider
        value={{ ...mockAppContext(), ...createAppContext() }}
      >
        <App flowQueryParams={updatedFlowQueryParams} />
      </AppContext.Provider>,
      { route: '/signin' }
    );

    await waitFor(() => {
      expect(screen.getByTestId('signin-probe')).toHaveTextContent(
        'hasAccount=true'
      );
    });
  });

  it('rebuilds the integration and session state when a page switches the integration', async () => {
    (isProbablyFirefox as jest.Mock)
      .mockReturnValueOnce(true)
      .mockReturnValueOnce(true);
    const firstIntegration = {
      type: IntegrationType.OAuthNative,
      getServiceName: () => MozServices.FirefoxSync,
      getClientId: () => undefined,
      isSync: () => true,
      isDesktopSync: () => false,
      isFirefoxClientServiceRelay: () => false,
      isFirefoxDesktopClient: () => true,
      isFirefoxMobileClient: () => false,
      getCmsInfo: jest.fn(),
      getLegalTerms: jest.fn(),
      data: { context: 'oauth_webchannel_v1', service: 'first' },
    };
    const switchedIntegration = {
      ...firstIntegration,
      data: { context: 'oauth_webchannel_v1', service: 'sync' },
    };
    (useIntegration as jest.Mock).mockImplementation((version: number) =>
      version === 0 ? firstIntegration : switchedIntegration
    );
    (firefox.requestSignedInUser as jest.Mock)
      .mockResolvedValueOnce({
        email: 'test@example.com',
        uid: '123',
        sessionToken: '123',
        verified: true,
      })
      .mockResolvedValueOnce(null);
    const isValid = jest.fn().mockResolvedValue(true);
    (useSession as jest.Mock).mockReturnValue({ isValid });
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: false },
    });

    renderWithRouter(
      <AppContext.Provider
        value={{ ...mockAppContext(), ...createAppContext() }}
      >
        <App flowQueryParams={updatedFlowQueryParams} />
      </AppContext.Provider>,
      { route: '/signin' }
    );
    await waitFor(() => {
      expect(screen.getByTestId('signin-probe')).toHaveTextContent(
        'hasAccount=true'
      );
    });
    expect(GleanMetrics.setIntegration).not.toHaveBeenCalled();

    await act(async () => {
      screen.getByRole('button', { name: 'switch' }).click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('signin-probe')).toHaveTextContent(
        'hasAccount=false'
      );
    });
    expect(useIntegration).toHaveBeenLastCalledWith(1);
    expect(firefox.requestSignedInUser).toHaveBeenCalledTimes(2);
    expect(firefox.requestSignedInUser).toHaveBeenLastCalledWith(
      'oauth_webchannel_v1',
      false,
      'sync'
    );
    expect(isValid).toHaveBeenCalledTimes(1);
    expect(GleanMetrics.setIntegration).toHaveBeenCalledTimes(1);
    expect(GleanMetrics.setIntegration).toHaveBeenCalledWith(
      switchedIntegration
    );
  });

  describe('while fxa_status is pending', () => {
    const integrationOfType = (type: IntegrationType) => ({
      type,
      getServiceName: () => MozServices.Default,
      getClientId: () => undefined,
      isSync: () => false,
      isDesktopSync: () => false,
      isFirefoxClientServiceRelay: () => false,
      isFirefoxDesktopClient: () => true,
      isFirefoxMobileClient: () => false,
      getCmsInfo: () => undefined,
      getLegalTerms: () => undefined,
      data: {},
    });
    const ui = () => (
      <AppContext.Provider
        value={{ ...mockAppContext(), ...createAppContext() }}
      >
        <App flowQueryParams={updatedFlowQueryParams} />
      </AppContext.Provider>
    );

    beforeEach(() => {
      (useFxAStatus as jest.Mock).mockReturnValue(
        mockUseFxAStatus({ fxaStatusState: 'pending' })
      );
      (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
        loading: false,
      });
      (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
        data: { isSignedIn: true },
      });
    });

    afterEach(() => {
      delete (window as Partial<Window>).matchMedia;
    });

    it.each(['answered', 'unanswered'] as const)(
      'shows loading for OAuth Native, then the route once %s',
      async (fxaStatusState) => {
        (useIntegration as jest.Mock).mockReturnValue(
          integrationOfType(IntegrationType.OAuthNative)
        );
        let settle = (_state: FxAStatusState) => {};
        (useFxAStatus as jest.Mock).mockImplementation(() => {
          const [state, setState] = useState<FxAStatusState>('pending');
          settle = setState;
          return mockUseFxAStatus({ fxaStatusState: state });
        });
        renderWithRouter(ui(), { route: '/signin' });
        await waitFor(() => expect(useFxAStatus).toHaveBeenCalled());
        await act(async () => {});
        expect(
          screen.getByRole('img', { name: /Loading/ })
        ).toBeInTheDocument();
        expect(screen.queryByTestId('signin-probe')).not.toBeInTheDocument();

        act(() => settle(fxaStatusState));
        expect(await screen.findByTestId('signin-probe')).toBeInTheDocument();
      }
    );

    it('renders the route for Web', async () => {
      // jsdom does not implement matchMedia, which PromoQrMobile reads for Web.
      window.matchMedia = jest.fn().mockReturnValue({ matches: false });
      (useIntegration as jest.Mock).mockReturnValue(
        integrationOfType(IntegrationType.Web)
      );
      renderWithRouter(ui(), { route: '/signin' });
      expect(await screen.findByTestId('signin-probe')).toBeInTheDocument();
    });

    it.each([
      '/pair',
      '/pair/unsupported',
      '/connect_another_device',
      '/oauth/success/abc',
    ])('renders %s for OAuth Native', async (route) => {
      (useIntegration as jest.Mock).mockReturnValue(
        integrationOfType(IntegrationType.OAuthNative)
      );
      renderWithRouter(ui(), { route });
      expect(await screen.findByText('pairing page')).toBeInTheDocument();
    });
  });

  it('reports no browser account when Firefox does not answer fxa_status', async () => {
    (isProbablyFirefox as jest.Mock).mockReturnValueOnce(true);

    (useIntegration as jest.Mock).mockReturnValue({
      type: IntegrationType.OAuthNative,
      getServiceName: () => MozServices.FirefoxSync,
      getClientId: () => undefined,
      isSync: () => true,
      isDesktopSync: () => false,
      isFirefoxClientServiceRelay: () => false,
      isFirefoxDesktopClient: () => true,
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
      data: {
        context: {},
      },
    });

    (firefox.requestSignedInUser as jest.Mock).mockResolvedValueOnce(undefined);
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: false },
    });

    renderWithRouter(
      <AppContext.Provider
        value={{ ...mockAppContext(), ...createAppContext() }}
      >
        <App flowQueryParams={updatedFlowQueryParams} />
      </AppContext.Provider>,
      { route: '/signin' }
    );

    await waitFor(() => {
      expect(screen.getByTestId('signin-probe')).toHaveTextContent(
        'hasAccount=false'
      );
    });
  });

  it('keeps service and client_id and drops email on Change email with the signup flow on', async () => {
    (useIntegration as jest.Mock).mockReturnValue({
      type: IntegrationType.OAuthWeb,
      getServiceName: () => MozServices.Default,
      getClientId: () => 'abc123',
      isSync: () => false,
      isDesktopSync: () => false,
      isFirefoxClientServiceRelay: () => false,
      isFirefoxMobileClient: () => false,
      getCmsInfo: () => undefined,
      getLegalTerms: () => undefined,
      data: { context: {} },
    });
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: false },
    });
    const appConfig = {
      ...config,
      featureFlags: { authStateMachineFlows: ['signup'] },
    };

    const { router } = renderWithRouter(
      <AppContext.Provider
        value={{
          ...mockAppContext({ config: appConfig } as AppContextValue),
          ...createAppContext(),
        }}
      >
        <App flowQueryParams={updatedFlowQueryParams} />
      </AppContext.Provider>,
      {
        route: '/signup?email=user%40example.com&service=sync&client_id=abc123',
      }
    );
    await userEvent.click(
      await screen.findByRole('link', { name: 'Change email' })
    );

    await waitFor(() => expect(router.state.location.pathname).toBe('/'));
    expect(router.state.location.search).toBe('?service=sync&client_id=abc123');
    expect(router.state.location.state).toEqual({
      prefillEmail: 'user@example.com',
    });
  });
});

describe('SettingsRoutes', () => {
  const settingsPath = '/settings';
  const originalUserAgent = window.navigator.userAgent;

  beforeEach(() => {
    Object.defineProperty(window.navigator, 'userAgent', {
      value: originalUserAgent,
      configurable: true,
    });
    jest.spyOn(ReactUtils, 'hardNavigate').mockImplementation(() => {});
    jest.clearAllMocks();
    // Provide a session token for useAccountData hook
    mockSessionToken.mockReturnValue('mockSessionToken123');
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: false,
    });
    (useIntegration as jest.Mock).mockReturnValue({
      isSync: () => false,
      isDesktopSync: () => false,
      isFirefoxClientServiceRelay: jest.fn().mockReturnValueOnce(false),
      getServiceName: jest.fn(),
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: false },
    });
    (useSession as jest.Mock).mockReturnValue({
      isValid: () => false,
      isSessionVerified: () => Promise.resolve(true),
    });
    (useProductInfoState as jest.Mock).mockReturnValue({
      loading: false,
      data: {},
    });
    (useClientInfoState as jest.Mock).mockReturnValue({
      loading: false,
      data: {},
    });
    mockSessionStatus.mockResolvedValue({
      details: {
        sessionVerified: true,
        sessionVerificationMeetsMinimumAAL: true,
      },
    });
  });

  afterEach(() => {
    Object.defineProperty(window.navigator, 'userAgent', {
      value: originalUserAgent,
      configurable: true,
    });
    (useIntegration as jest.Mock).mockReset();
    (useInitialMetricsQueryState as jest.Mock).mockReset();
    (useLocalSignedInQueryState as jest.Mock).mockReset();
    (useProductInfoState as jest.Mock).mockReset();
    (firefox.requestSignedInUser as jest.Mock).mockReset();
    (useClientInfoState as jest.Mock).mockReset();
    (useSession as jest.Mock).mockReset();
    mockSessionStatus.mockClear();
  });

  it('redirects to email-first if isSignedIn is false', async () => {
    (firefox.requestSignedInUser as jest.Mock).mockResolvedValue(null);
    (currentAccount as jest.Mock).mockReturnValue(null);
    (useIntegration as jest.Mock).mockReturnValue({
      isSync: () => false,
      isDesktopSync: () => false,
      isFirefoxClientServiceRelay: () => false,
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
      data: {
        context: {},
      },
    });

    const { router } = renderWithRouter(
      <AppContext.Provider
        value={{ ...mockAppContext(), ...createAppContext() }}
      >
        <App flowQueryParams={updatedFlowQueryParams} />
      </AppContext.Provider>,
      { route: '/' }
    );
    await router.navigate(settingsPath);

    await waitFor(() => {
      expect(ReactUtils.hardNavigate).toHaveBeenCalledWith(
        `/?redirect_to=${encodeURIComponent(settingsPath)}`
      );
    });
  });

  it('redirects to sign out of sync warning', async () => {
    (useIntegration as jest.Mock).mockReturnValue({
      isSync: () => true,
      isDesktopSync: () => false,
      isFirefoxClientServiceRelay: () => false,
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
      data: {
        context: {},
      },
    });

    (firefox.requestSignedInUser as jest.Mock).mockImplementationOnce(
      async () => {
        return {
          email: 'test@mozilla.com',
          uid: '123',
          sessionToken: '123',
          verified: true,
        };
      }
    );

    const { router } = renderWithRouter(
      <AppContext.Provider
        value={{ ...mockAppContext(), ...createAppContext() }}
      >
        <App flowQueryParams={updatedFlowQueryParams} />
      </AppContext.Provider>,
      { route: '/' }
    );
    await router.navigate(settingsPath);

    await waitFor(() => {
      expect(ReactUtils.hardNavigate).not.toHaveBeenCalled();
    });

    expect(screen.getByText('Session Expired')).toBeInTheDocument();
  });

  it('restores sync user when session is valid', async () => {
    (isProbablyFirefox as jest.Mock).mockReturnValueOnce(true);

    (useIntegration as jest.Mock).mockReturnValue({
      isSync: () => true,
      isDesktopSync: () => false,
      isFirefoxClientServiceRelay: () => false,
      isFirefoxDesktopClient: () => true,
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
      data: {
        context: {},
      },
    });

    (firefox.requestSignedInUser as jest.Mock).mockImplementationOnce(
      async () => {
        return {
          email: 'test@mozilla.com',
          uid: '123',
          sessionToken: '123',
          verified: true,
        };
      }
    );

    (useSession as jest.Mock).mockReturnValue({
      isValid: () => true,
      isSessionVerified: () => Promise.resolve(true),
    });

    const { router } = renderWithRouter(
      <AppContext.Provider
        value={{
          ...mockAppContext({
            account: {
              ...MOCK_ACCOUNT,
            } as unknown as Account,
          }),
          ...createAppContext(),
        }}
      >
        <App flowQueryParams={updatedFlowQueryParams} />
      </AppContext.Provider>,
      { route: '/' }
    );
    await router.navigate(settingsPath);

    await waitFor(() => {
      expect(ReactUtils.hardNavigate).not.toHaveBeenCalled();
    });
    expect(screen.getByTestId('settings-profile')).toBeInTheDocument();
  });

  it('ignores a session check that resolves after an integration switch', async () => {
    (isProbablyFirefox as jest.Mock)
      .mockReturnValueOnce(true)
      .mockReturnValueOnce(true);
    (currentAccount as jest.Mock).mockReturnValue(null);
    const integration = {
      isSync: () => false,
      isDesktopSync: () => false,
      isFirefoxClientServiceRelay: () => false,
      isFirefoxDesktopClient: () => true,
      isFirefoxMobileClient: () => false,
      getCmsInfo: jest.fn(),
      getLegalTerms: jest.fn(),
      data: { context: {} },
    };
    (useIntegration as jest.Mock).mockReturnValue(integration);
    let resolveFirstUser: (user: object) => void = () => {};
    (firefox.requestSignedInUser as jest.Mock)
      .mockImplementationOnce(
        () => new Promise((resolve) => (resolveFirstUser = resolve))
      )
      .mockResolvedValueOnce(null);
    (useSession as jest.Mock).mockReturnValue({
      isValid: () => true,
      isSessionVerified: () => Promise.resolve(true),
    });

    const { router } = renderWithRouter(
      <AppContext.Provider
        value={{ ...mockAppContext(), ...createAppContext() }}
      >
        <App flowQueryParams={updatedFlowQueryParams} />
      </AppContext.Provider>,
      { route: settingsPath }
    );

    (useIntegration as jest.Mock).mockReturnValue({ ...integration });
    await router.navigate(settingsPath);
    await waitFor(() => {
      expect(ReactUtils.hardNavigate).toHaveBeenCalledWith(
        `/?redirect_to=${encodeURIComponent(settingsPath)}`
      );
    });

    await act(async () => {
      resolveFirstUser({
        email: 'test@example.com',
        uid: '123',
        sessionToken: '123',
        verified: true,
      });
    });
    expect(screen.queryByTestId('settings-profile')).not.toBeInTheDocument();
  });

  it('does not redirect if isSignedIn is true', async () => {
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: true },
    });

    const { router } = renderWithRouter(
      <AppContext.Provider
        value={mockAppContext({
          account: {
            ...MOCK_ACCOUNT,
          } as unknown as Account,
        })}
      >
        <App flowQueryParams={updatedFlowQueryParams} />
      </AppContext.Provider>,
      { route: '/' }
    );
    await router.navigate(settingsPath);

    await waitFor(() => {
      expect(ReactUtils.hardNavigate).not.toHaveBeenCalled();
    });
    expect(screen.getByTestId('settings-profile')).toBeInTheDocument();
  });

  it('renders the full-screen LoadingSpinner while Settings code loads', () => {
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: true },
    });

    const testingLibrary = require('@testing-library/react');
    try {
      jest.isolateModules(() => {
        // A second React or Testing Library copy breaks hooks.
        jest.doMock('react', () => React);
        jest.doMock('@testing-library/react', () => testingLibrary);
        jest.doMock('../Settings', () => ({
          __esModule: true,
          default: () => {
            throw new Promise(() => {});
          },
        }));
        const { default: IsolatedApp } = require('.');
        const {
          renderWithRouter: isolatedRender,
        } = require('../../models/mocks');

        isolatedRender(
          <AppContext.Provider
            value={mockAppContext({
              account: { ...MOCK_ACCOUNT } as unknown as Account,
            })}
          >
            <IsolatedApp flowQueryParams={updatedFlowQueryParams} />
          </AppContext.Provider>,
          { route: settingsPath }
        );
      });
    } finally {
      jest.dontMock('react');
      jest.dontMock('@testing-library/react');
      jest.dontMock('../Settings');
    }

    expect(screen.getByTestId('loading-spinner')).toHaveClass('h-screen');
    expect(screen.queryByTestId('app')).toBeNull();
  });
});

describe('Integration serviceName error handling', () => {
  beforeEach(() => {
    (useFxAStatus as jest.Mock).mockReturnValue(mockUseFxAStatus());
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: true },
    });
    (useSession as jest.Mock).mockReturnValue({
      isValid: () => true,
    });
    (currentAccount as jest.Mock).mockReturnValue({
      uid: '123',
      sessionToken: '123',
    });
  });

  afterEach(() => {
    (useFxAStatus as jest.Mock).mockReset();
    (useInitialMetricsQueryState as jest.Mock).mockReset();
    (useLocalSignedInQueryState as jest.Mock).mockReset();
    (useSession as jest.Mock).mockReset();
    (currentAccount as jest.Mock).mockReset();
    (sentryMetrics.captureException as jest.Mock).mockClear();
  });

  it('shows OAuthDataError component when OAuth integration throws', async () => {
    const mockError = new OAuthError(109, { param: 'scope' });
    const mockOAuthIntegration = {
      type: IntegrationType.OAuthWeb,
      isSync: jest.fn().mockReturnValue(false),
      isDesktopSync: jest.fn().mockReturnValue(false),
      isFirefoxClientServiceRelay: jest.fn().mockReturnValue(false),
      getServiceName: jest.fn().mockImplementation(() => {
        throw mockError;
      }),
      getClientId: jest.fn(),
      data: {},
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
    };

    (useIntegration as jest.Mock).mockReturnValue(mockOAuthIntegration);

    await act(async () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <AppContext.Provider
            value={{ ...mockAppContext(), ...createAppContext() }}
          >
            <App flowQueryParams={updatedFlowQueryParams} />
          </AppContext.Provider>
        </MemoryRouter>
      );
    });

    expect(screen.getByText('Bad Request')).toBeInTheDocument();
    expect(screen.getByText(mockError.message)).toBeInTheDocument();
  });

  it('shows OAuthDataError immediately when OAuth client info load failed, before metrics/sign-in resolve', async () => {
    // App init not yet complete: metrics still loading and sign-in undetermined.
    // The fail-fast path must surface the error without waiting on these.
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: true,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: undefined,
    });

    const mockError = new OAuthError(OAUTH_ERRORS.SERVICE_UNAVAILABLE.errno);
    const mockOAuthIntegration = {
      type: IntegrationType.OAuthWeb,
      clientInfoLoadFailed: true,
      isSync: jest.fn().mockReturnValue(false),
      isDesktopSync: jest.fn().mockReturnValue(false),
      isFirefoxClientServiceRelay: jest.fn().mockReturnValue(false),
      checkClientInfo: jest.fn().mockImplementation(() => {
        throw mockError;
      }),
      getClientId: jest.fn(),
      data: {},
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
    };

    (useIntegration as jest.Mock).mockReturnValue(mockOAuthIntegration);

    await act(async () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <AppContext.Provider
            value={{ ...mockAppContext(), ...createAppContext() }}
          >
            <App flowQueryParams={updatedFlowQueryParams} />
          </AppContext.Provider>
        </MemoryRouter>
      );
    });

    expect(screen.getByText('Bad Request')).toBeInTheDocument();
    expect(screen.getByText(mockError.message)).toBeInTheDocument();
  });

  it('throws error when non-OAuth integration', async () => {
    const mockError = new Error('Non-OAuth integration error');
    const mockNonOAuthIntegration = {
      type: IntegrationType.Web,
      isSync: jest.fn().mockReturnValue(false),
      isDesktopSync: jest.fn().mockReturnValue(false),
      isFirefoxClientServiceRelay: jest.fn().mockReturnValue(false),
      getServiceName: jest.fn().mockImplementation(() => {
        throw mockError;
      }),
      getClientId: jest.fn(),
      data: {},
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
    };

    (useIntegration as jest.Mock).mockReturnValue(mockNonOAuthIntegration);

    const consoleSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    // Use renderWithRouter (createMemoryRouter + RouterProvider) so the
    // data router's built-in error boundary catches the thrown error.
    renderWithRouter(
      <AppContext.Provider
        value={{ ...mockAppContext(), ...createAppContext() }}
      >
        <App flowQueryParams={updatedFlowQueryParams} />
      </AppContext.Provider>,
      { route: '/' }
    );

    // In react-router v6, thrown errors during render are caught by the
    // router's built-in error boundary rather than propagating as a
    // rejected promise. Verify the error surfaces in the UI.
    expect(
      screen.getByText('Unexpected Application Error!')
    ).toBeInTheDocument();
    expect(screen.getByText('Non-OAuth integration error')).toBeInTheDocument();

    consoleSpy.mockRestore();
  });

  it('handles OAuthNative integration error correctly', async () => {
    const mockError = new OAuthError(109, { param: 'scope' });
    const mockOAuthNativeIntegration = {
      type: IntegrationType.OAuthNative,
      isSync: jest.fn().mockReturnValue(false),
      isDesktopSync: jest.fn().mockReturnValue(false),
      isFirefoxClientServiceRelay: jest.fn().mockReturnValue(false),
      getServiceName: jest.fn().mockImplementation(() => {
        throw mockError;
      }),
      getClientId: jest.fn(),
      data: {},
      getCmsInfo: jest.fn(),
      isFirefoxMobileClient: () => false,
      getLegalTerms: jest.fn(),
    };

    (useIntegration as jest.Mock).mockReturnValue(mockOAuthNativeIntegration);

    await act(async () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <AppContext.Provider
            value={{ ...mockAppContext(), ...createAppContext() }}
          >
            <App flowQueryParams={updatedFlowQueryParams} />
          </AppContext.Provider>
        </MemoryRouter>
      );
    });

    expect(screen.getByText('Bad Request')).toBeInTheDocument();
    expect(screen.getByText(mockError.message)).toBeInTheDocument();
  });
});

describe('Nova footer visibility', () => {
  beforeEach(() => {
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: true,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: false },
    });
    (useFxAStatus as jest.Mock).mockReturnValue(mockUseFxAStatus());
    document.documentElement.dataset.theme = 'nova';
  });

  afterEach(() => {
    (useIntegration as jest.Mock).mockReset();
    (useFxAStatus as jest.Mock).mockReset();
    delete document.documentElement.dataset.theme;
  });

  const renderLoadingApp = () =>
    renderWithLocalizationProvider(
      <MemoryRouter>
        <AppContext.Provider
          value={{
            ...mockAppContext(),
            ...createAppContext(),
            config: {
              ...config,
              featureFlags: {
                ...config.featureFlags,
                novaFooter: true,
                novaFooterAuth: true,
              },
            },
          }}
        >
          <App flowQueryParams={updatedFlowQueryParams} />
        </AppContext.Provider>
      </MemoryRouter>
    );

  const integrationFor = (isFirefoxMobileClient: boolean) => ({
    isSync: () => false,
    getCmsInfo: () => undefined,
    isFirefoxMobileClient: () => isFirefoxMobileClient,
    data: {},
  });

  it('hides the footer while the integration loads', () => {
    (useIntegration as jest.Mock).mockReturnValue(null);
    renderLoadingApp();

    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });

  it('hides the footer for a Firefox mobile client', () => {
    (useIntegration as jest.Mock).mockReturnValue(integrationFor(true));
    renderLoadingApp();

    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });

  it('shows the footer for any other client', () => {
    (useIntegration as jest.Mock).mockReturnValue(integrationFor(false));
    renderLoadingApp();

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('hides the footer on the error page when client info fails to load', async () => {
    (useIntegration as jest.Mock).mockReturnValue({
      ...integrationFor(false),
      type: IntegrationType.OAuthWeb,
      clientInfoLoadFailed: true,
      checkClientInfo: () => {
        throw new OAuthError(OAUTH_ERRORS.SERVICE_UNAVAILABLE.errno);
      },
      getLegalTerms: jest.fn(),
    });
    renderLoadingApp();

    expect(await screen.findByText('Bad Request')).toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });
});
