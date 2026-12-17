/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { ReactNode } from 'react';
import { fireEvent, waitFor, within } from '@testing-library/react';
import * as Sentry from '@sentry/browser';
import { Account, AppContext } from '../../models';
import { useAccountState } from '../../models/contexts/AccountStateContext';
import {
  mockAppContext,
  MOCK_ACCOUNT,
  renderWithRouter,
  mockSession,
  mockAuthClient,
} from '../../models/mocks';
import { Config } from '../../lib/config';
import { SETTINGS_PATH } from '../../constants';
import AppLocalizationProvider from 'fxa-react/lib/AppLocalizationProvider';
import * as utils from 'fxa-react/lib/utils';
import { InvalidTokenError } from '../../lib/hooks/useAccountData';
import { Subject } from './mocks';

const mockSessionStatus = jest.fn();
const mockUseAccountData = jest.fn();
const mockAccountState = {
  isLoading: false,
  error: null,
  uid: 'mock-uid',
  email: 'johndoe@example.com',
  metricsEnabled: true,
  verified: true,
  primaryEmail: {
    email: 'johndoe@example.com',
    isPrimary: true,
    verified: true,
  },
  displayName: null,
  avatar: null,
  emails: [],
  totp: null,
  backupCodes: null,
  recoveryKey: null,
  recoveryPhone: null,
  attachedClients: [],
  linkedAccounts: [],
  securityEvents: [],
  accountCreated: null,
  passwordCreated: null,
  hasPassword: true,
  loadingFields: new Set<string>(),
  setAccountData: jest.fn(),
  updateField: jest.fn(),
  setLoading: jest.fn(),
  setFieldLoading: jest.fn(),
  setError: jest.fn(),
  clearAccount: jest.fn(),
};
jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useAuthClient: jest.fn(() => ({
    sessionStatus: mockSessionStatus,
  })),
}));

jest.mock('../../models/contexts/AccountStateContext', () => ({
  ...jest.requireActual('../../models/contexts/AccountStateContext'),
  useAccountState: jest.fn(),
}));

jest.mock('../../lib/hooks/useAccountData', () => ({
  ...jest.requireActual('../../lib/hooks/useAccountData'),
  useAccountData: (...args: any[]) => mockUseAccountData(...args),
}));

jest.mock('../../lib/totp-utils', () => {
  const mockBackupCodes = ['0123456789'];
  return {
    totpUtils: {
      generateRecoveryCodes: jest.fn().mockResolvedValue(mockBackupCodes),
    },
  };
});

jest.mock('./ScrollToTop', () => ({
  __esModule: true,
  ScrollToTop: ({ children }: { children: ReactNode }) => (
    <span data-testid="ScrollTop">{children}</span>
  ),
}));

// Mock the MFA guard so we can assert guarded pages render it without
// pulling in the guard's dependencies or child flows
const mockMfaGuard = jest.fn();
const mockMfaErrorHandler = jest.fn().mockReturnValue(false);
jest.mock('./MfaGuard', () => ({
  __esModule: true,
  MfaGuard: (props: any) => mockMfaGuard(props),
}));
jest.mock('../../lib/hooks/useMfaErrorHandler', () => ({
  ...jest.requireActual('../../lib/hooks/useMfaErrorHandler'),
  useMfaErrorHandler: () => mockMfaErrorHandler,
}));

// Mock VerifiedSessionGuard to avoid async sessionStatus calls
jest.mock('./VerifiedSessionGuard', () => ({
  __esModule: true,
  default: ({ children }: { children: ReactNode }) => <>{children}</>,
  VerifiedSessionGuard: ({ children }: { children: ReactNode }) => (
    <>{children}</>
  ),
}));

// Default behavior: render mock guard element
mockMfaGuard.mockImplementation(({ children }: { children: ReactNode }) => (
  <div data-testid="mfa-guard">MockMfaGuard</div>
));

const mockNavigateWithQuery = jest.fn();
jest.mock('../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigateWithQuery,
}));

jest.mock('@sentry/browser', () => ({
  ...jest.requireActual('@sentry/browser'),
  captureException: jest.fn(),
}));

const mockCurrentAccount = jest.fn();
const mockIsSigningOut = jest.fn();
jest.mock('../../lib/cache', () => ({
  ...jest.requireActual('../../lib/cache'),
  currentAccount: () => mockCurrentAccount(),
  isSigningOut: () => mockIsSigningOut(),
}));

describe('Settings App', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
    // Reset account state mock to default values
    (useAccountState as jest.Mock).mockReturnValue({
      ...mockAccountState,
      isLoading: false,
      error: null,
    });
    mockUseAccountData.mockReturnValue({
      isLoading: false,
      error: null,
      data: mockAccountState,
      refetch: jest.fn(),
      refetchField: jest.fn(),
    });
    mockSessionStatus.mockResolvedValue({
      details: {
        sessionVerified: true,
        sessionVerificationMeetsMinimumAAL: true,
      },
    });
    mockCurrentAccount.mockReturnValue({
      email: MOCK_ACCOUNT.primaryEmail.email,
      sessionToken: 'mock-session-token',
      uid: 'mock-uid',
      verified: true,
    });
    mockIsSigningOut.mockReturnValue(false);
  });

  it('renders `LoadingSpinner` component when loading initial state is true', () => {
    mockUseAccountData.mockReturnValue({
      isLoading: true,
      error: null,
      data: mockAccountState,
      refetch: jest.fn(),
      refetchField: jest.fn(),
    });
    const { getByLabelText } = renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    expect(getByLabelText('Loading…')).toBeInTheDocument();
  });

  it('renders `AppErrorDialog` component when settings query errors', async () => {
    mockUseAccountData.mockReturnValue({
      isLoading: false,
      error: new Error('Error'),
      data: mockAccountState,
      refetch: jest.fn(),
      refetchField: jest.fn(),
    });
    const { getByTestId } = renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    // Wait for sessionStatus to be called - the component needs this to get past the loading check
    await waitFor(() => {
      expect(mockSessionStatus).toHaveBeenCalled();
    });

    await waitFor(() => {
      expect(getByTestId('error-loading-app')).toBeInTheDocument();
    });
  });

  it('redirects to root when account data is unavailable in localStorage', async () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

    // Create an account object where accessing primaryEmail throws,
    // simulating the Account.data getter failure when localStorage has no data
    const brokenAccount = {
      ...MOCK_ACCOUNT,
    } as unknown as Account;
    Object.defineProperty(brokenAccount, 'primaryEmail', {
      get() {
        throw new Error('Account data not loaded from localStorage');
      },
    });

    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account: brokenAccount })}>
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    await waitFor(() => {
      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/', undefined);
    });
    expect(warnSpy).toHaveBeenCalledWith(
      'Account data unavailable, redirecting to sign-in'
    );
    warnSpy.mockRestore();
  });

  describe('window focus', () => {
    it('redirects to root without a Sentry report when no account is stored', async () => {
      jest.spyOn(console, 'warn').mockImplementation(() => {});
      renderWithRouter(
        <AppContext.Provider
          value={mockAppContext({ account: new Account(mockAuthClient()) })}
        >
          <Subject />
        </AppContext.Provider>,
        { route: SETTINGS_PATH }
      );
      await waitFor(() => expect(mockSessionStatus).toHaveBeenCalled());
      // The mount reads the same Account; assert only on calls from the focus event.
      mockNavigateWithQuery.mockClear();
      (Sentry.captureException as jest.Mock).mockClear();
      mockCurrentAccount.mockReturnValue(undefined);

      fireEvent.focus(window);

      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/');
      expect(Sentry.captureException).not.toHaveBeenCalled();
    });

    it('does not navigate when an account is stored', async () => {
      renderWithRouter(
        <AppContext.Provider value={mockAppContext()}>
          <Subject />
        </AppContext.Provider>,
        { route: SETTINGS_PATH }
      );
      await waitFor(() => expect(mockSessionStatus).toHaveBeenCalled());

      fireEvent.focus(window);

      expect(mockNavigateWithQuery).not.toHaveBeenCalled();
    });
  });

  it('redirects to root if account is not verified', async () => {
    // this warning is expected, so we don't want to see it in the test output
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation((msg) => {
      if (
        msg === 'Account or email verification is required to access /settings!'
      )
        return;
    });
    const unverifiedAccount = {
      ...MOCK_ACCOUNT,
      primaryEmail: {
        ...MOCK_ACCOUNT.primaryEmail,
        verified: false,
      },
      emails: MOCK_ACCOUNT.emails.map((email) =>
        email.isPrimary ? { ...email, verified: false } : email
      ),
    } as unknown as Account;

    renderWithRouter(
      <AppContext.Provider
        value={mockAppContext({ account: unverifiedAccount })}
      >
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    await waitFor(() => {
      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/', undefined);
    });
    warnSpy.mockRestore();
  });

  it('redirects to root if session is not verified', async () => {
    // this warning is expected, so we don't want to see it in the test output
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation((msg) => {
      if (
        msg === 'Account or email verification is required to access /settings!'
      )
        return;
    });
    const unverifiedSession = mockSession(false);
    mockSessionStatus.mockResolvedValue({
      details: {
        sessionVerified: false,
        sessionVerificationMeetsMinimumAAL: true,
      },
    });

    renderWithRouter(
      <AppContext.Provider
        value={mockAppContext({ session: unverifiedSession })}
      >
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    await waitFor(() => {
      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/', undefined);
    });
    warnSpy.mockRestore();
  });

  it('redirects to root when sessionStatus call fails', async () => {
    // this warning is expected, so we don't want to see it in the test output
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation((msg) => {
      if (
        msg === 'Account or email verification is required to access /settings!'
      )
        return;
    });
    mockSessionStatus.mockRejectedValue(new Error('Session status failed'));

    renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    await waitFor(() => {
      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/', undefined);
    });
    warnSpy.mockRestore();
  });

  it('redirects to root when sessionStatus returns no details', async () => {
    // this warning is expected, so we don't want to see it in the test output
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation((msg) => {
      if (
        msg === 'Account or email verification is required to access /settings!'
      )
        return;
    });
    mockSessionStatus.mockResolvedValue({ state: 'unverified' });

    renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    await waitFor(() => {
      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/', undefined);
    });
    warnSpy.mockRestore();
  });

  it('redirects to root when sessionStatus details omit sessionVerified', async () => {
    // this warning is expected, so we don't want to see it in the test output
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation((msg) => {
      if (
        msg === 'Account or email verification is required to access /settings!'
      )
        return;
    });
    mockSessionStatus.mockResolvedValue({
      details: { sessionVerificationMeetsMinimumAAL: true },
    });

    renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    await waitFor(() => {
      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/', undefined);
    });
    warnSpy.mockRestore();
  });

  it('does not redirect to signin_totp_code when sessionStatus details omit the AAL field', async () => {
    mockSessionStatus.mockResolvedValue({
      details: { sessionVerified: true },
    });

    const { getByTestId } = renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    await waitFor(() => {
      expect(getByTestId('settings-profile')).toBeInTheDocument();
    });
    expect(mockNavigateWithQuery).not.toHaveBeenCalled();
  });

  it('redirects to signin_totp_code with correct state when AAL is not met', async () => {
    // this warning is expected, so we don't want to see it in the test output
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation((msg) => {
      if (msg === '2FA must be entered to access /settings!') return;
    });
    mockSessionStatus.mockResolvedValue({
      details: {
        sessionVerified: true,
        sessionVerificationMeetsMinimumAAL: false,
      },
    });

    renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    await waitFor(() => {
      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/signin_totp_code', {
        state: {
          email: MOCK_ACCOUNT.primaryEmail.email,
          sessionToken: 'mock-session-token',
          uid: 'mock-uid',
          verified: true,
          isSessionAALUpgrade: true,
        },
      });
    });
    warnSpy.mockRestore();
  });

  describe('access guard characterization', () => {
    const renderSettings = (account?: Account) =>
      renderWithRouter(
        <AppContext.Provider
          value={mockAppContext(account ? { account } : undefined)}
        >
          <Subject />
        </AppContext.Provider>,
        { route: SETTINGS_PATH }
      );
    const mockInvalidToken = () =>
      mockUseAccountData.mockReturnValue({
        isLoading: false,
        error: new InvalidTokenError(),
        data: mockAccountState,
        refetch: jest.fn(),
        refetchField: jest.fn(),
      });

    it('redirects to signin on an invalid token when not signing out', async () => {
      mockInvalidToken();

      const { getByLabelText } = renderSettings();

      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith(
          '/signin',
          undefined
        );
      });
      expect(getByLabelText('Loading…')).toBeInTheDocument();
    });

    it('shows the spinner and does not navigate on an invalid token while signing out', async () => {
      mockInvalidToken();
      mockIsSigningOut.mockReturnValue(true);

      const { getByLabelText } = renderSettings();

      await waitFor(() => expect(mockSessionStatus).toHaveBeenCalled());
      await waitFor(() => {
        expect(getByLabelText('Loading…')).toBeInTheDocument();
      });
      expect(mockNavigateWithQuery).not.toHaveBeenCalled();
    });

    it('renders Settings when primaryEmail.verified is undefined', async () => {
      const account = {
        ...MOCK_ACCOUNT,
        primaryEmail: { ...MOCK_ACCOUNT.primaryEmail, verified: undefined },
      } as unknown as Account;

      const { getByTestId } = renderSettings(account);

      await waitFor(() => {
        expect(getByTestId('settings-profile')).toBeInTheDocument();
      });
      expect(mockNavigateWithQuery).not.toHaveBeenCalled();
    });

    it('redirects to root, not signin_totp_code, when email is unverified and AAL is not met', async () => {
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
      mockSessionStatus.mockResolvedValue({
        details: {
          sessionVerified: true,
          sessionVerificationMeetsMinimumAAL: false,
        },
      });
      const account = {
        ...MOCK_ACCOUNT,
        primaryEmail: { ...MOCK_ACCOUNT.primaryEmail, verified: false },
      } as unknown as Account;

      renderSettings(account);

      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith('/', undefined);
      });
      expect(mockNavigateWithQuery).not.toHaveBeenCalledWith(
        '/signin_totp_code',
        expect.anything()
      );
      expect(warnSpy).toHaveBeenCalledWith(
        'Account or email verification is required to access /settings!'
      );

      warnSpy.mockRestore();
    });

    it('redirects to signin_totp_code with undefined state fields when no account is stored', async () => {
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
      mockSessionStatus.mockResolvedValue({
        details: {
          sessionVerified: true,
          sessionVerificationMeetsMinimumAAL: false,
        },
      });
      mockCurrentAccount.mockReturnValue(undefined);

      renderSettings();

      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith(
          '/signin_totp_code',
          {
            state: {
              email: undefined,
              sessionToken: undefined,
              uid: undefined,
              verified: undefined,
              isSessionAALUpgrade: true,
            },
          }
        );
      });
      expect(warnSpy).toHaveBeenCalledWith(
        '2FA must be entered to access /settings!'
      );

      warnSpy.mockRestore();
    });
  });

  it('routes to PageSettings', async () => {
    const { getByTestId, router } = renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      {
        route: SETTINGS_PATH,
      }
    );

    await router.navigate(SETTINGS_PATH);

    expect(getByTestId('settings-profile')).toBeInTheDocument();
  });

  it('passes the browser Sync key state through to PageSettings', async () => {
    // The CTA is gated to desktop Firefox, which jsdom is not.
    const { userAgent } = navigator;
    Object.defineProperty(navigator, 'userAgent', {
      value: 'Mozilla/5.0 (Macintosh) Gecko/20100101 Firefox/123.0',
      configurable: true,
    });
    try {
      const { getByTestId } = renderWithRouter(
        <AppContext.Provider value={mockAppContext()}>
          <Subject isSignedIntoFirefox browserHasSyncKey={false} />
        </AppContext.Provider>,
        { route: SETTINGS_PATH }
      );

      const connectedServices = await waitFor(() =>
        getByTestId('settings-connected-services')
      );
      expect(
        within(connectedServices).queryByRole('link', {
          name: 'Connect a device',
        })
      ).not.toBeInTheDocument();
    } finally {
      Object.defineProperty(navigator, 'userAgent', {
        value: userAgent,
        configurable: true,
      });
    }
  });

  it('routes to PageDisplayName', async () => {
    const { findByTestId, router } = renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    await router.navigate(SETTINGS_PATH + '/display_name');

    expect(await findByTestId('input-label')).toHaveTextContent(
      'Enter display name'
    );
  });

  it('routes to PageAvatar', async () => {
    const { findAllByTestId, router } = renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      {
        route: SETTINGS_PATH,
      }
    );

    await router.navigate(SETTINGS_PATH + '/avatar');

    expect((await findAllByTestId('avatar-nondefault'))[0]).toBeInTheDocument();
  });
  it('routes to PageChangePassword', async () => {
    // Suppress MFA guard for this test
    mockMfaGuard.mockImplementationOnce(
      ({ children }: { children: ReactNode }) => <>{children}</>
    );

    // Mock the JWT token cache to suppress MFA guard
    const mockJwtTokenCache = {
      hasToken: jest.fn().mockReturnValue(true),
      getToken: jest.fn().mockReturnValue('mock-jwt-token'),
      setToken: jest.fn(),
      removeToken: jest.fn(),
      subscribe: jest.fn(),
      getSnapshot: jest.fn(),
      getKey: jest.fn(),
    };

    jest.mock('../../lib/cache', () => ({
      ...jest.requireActual('../../lib/cache'),
      JwtTokenCache: mockJwtTokenCache,
    }));

    const session = mockSession(true);
    const { findByTestId, router } = renderWithRouter(
      <AppContext.Provider value={mockAppContext({ session })}>
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    await router.navigate(SETTINGS_PATH + '/change_password');

    expect(
      await findByTestId('change-password-requirements')
    ).toBeInTheDocument();
  });

  it('routes to PageDeleteAccount', async () => {
    const session = mockSession(true);
    const { findByTestId, router } = renderWithRouter(
      <AppContext.Provider value={mockAppContext({ session })}>
        <Subject />
      </AppContext.Provider>,
      { route: SETTINGS_PATH }
    );

    await router.navigate(SETTINGS_PATH + '/delete_account');

    expect(await findByTestId('delete-account-confirm')).toBeInTheDocument();
  });

  it('redirects to ConnectedServices', async () => {
    const { router } = renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      {
        route: SETTINGS_PATH,
      }
    );

    await router.navigate(SETTINGS_PATH + '/clients');

    expect(router.state.location.pathname).toBe('/settings');
    expect(router.state.location.hash).toBe('#connected-services');
  });

  it('redirects to PageAvatar', async () => {
    const { router } = renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      {
        route: SETTINGS_PATH,
      }
    );

    await router.navigate(SETTINGS_PATH + '/avatar/change');

    expect(router.state.location.pathname).toBe('/settings/avatar/');
  });

  it('leaves the app for the 404 page on an unknown route', async () => {
    const hardNavigateSpy = jest
      .spyOn(utils, 'hardNavigate')
      .mockImplementation(() => {});
    renderWithRouter(
      <AppContext.Provider value={mockAppContext()}>
        <Subject />
      </AppContext.Provider>,
      {
        route: SETTINGS_PATH + '/no-such-route',
      }
    );

    await waitFor(() =>
      expect(hardNavigateSpy).toHaveBeenCalledWith('/404', {}, false, true)
    );
    hardNavigateSpy.mockRestore();
  });

  describe('guarded routes render MFA guard', () => {
    // as new guards are added to pages we just add the page name and route here
    // hasPassword is used to pass needed context to `mockAppContext`
    const guardedRoutes = [
      {
        pageName: 'Page2faChange',
        route: '/two_step_authentication/change',
        hasPassword: false,
      },
      {
        pageName: 'PageSecondaryEmailAdd',
        route: '/emails',
        hasPassword: false,
      },
      {
        pageName: 'PageSecondaryEmailVerify',
        route: '/emails/verify',
        hasPassword: false,
      },
      {
        pageName: 'Page2faReplaceBackupCodes',
        route: '/two_step_authentication/replace_codes',
        hasPassword: false,
      },
      {
        pageName: 'PageRecoveryPhoneSetup',
        route: '/recovery_phone/setup',
        hasPassword: false,
      },
      {
        pageName: 'PageRecoveryKeyCreate',
        route: '/account_recovery',
        hasPassword: true,
      },
      {
        pageName: 'PageChangePassword',
        route: '/change_password',
        hasPassword: true,
      },
      {
        pageName: 'PageRecoveryPhoneRemove',
        route: '/recovery_phone/remove',
        hasPassword: false,
      },
      {
        pageName: 'Page2faSetup',
        route: '/two_step_authentication',
        hasPassword: false,
      },
    ];

    it.each(guardedRoutes)(
      'renders $pageName with MFA guard',
      async ({ route, hasPassword }) => {
        const session = mockSession(true);
        const account = {
          ...MOCK_ACCOUNT,
          hasPassword,
        } as unknown as Account;
        const { findByTestId, router } = renderWithRouter(
          <AppContext.Provider value={mockAppContext({ session, account })}>
            <Subject />
          </AppContext.Provider>,
          { route: SETTINGS_PATH }
        );
        await router.navigate(SETTINGS_PATH + route);

        expect(await findByTestId('mfa-guard')).toBeInTheDocument();
      }
    );
  });

  describe('prevents access to certain routes when account has no password', () => {
    let router: ReturnType<typeof renderWithRouter>['router'];

    beforeEach(async () => {
      const account = {
        ...MOCK_ACCOUNT,
        hasPassword: false,
      } as unknown as Account;

      const config = {
        l10n: { strict: true },
        metrics: { navTiming: { enabled: true, endpoint: '/foobar' } },
        sentry: { env: 'test' },
      } as Config;

      ({ router } = renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account, config })}>
          <AppLocalizationProvider
            messages={{ en: ['testo: lol'] }}
            reportError={() => {}}
          >
            <Subject />
          </AppLocalizationProvider>
        </AppContext.Provider>,
        { route: SETTINGS_PATH }
      ));
    });

    it('redirects PageRecoveryKeyCreate', async () => {
      await router.navigate(SETTINGS_PATH + '/account_recovery');
      expect(router.state.location.pathname).toBe('/settings');
    });

    it('redirects ChangePassword', async () => {
      await router.navigate(SETTINGS_PATH + '/change_password');
      expect(router.state.location.pathname).toBe('/settings/create_password');
    });
  });
});
