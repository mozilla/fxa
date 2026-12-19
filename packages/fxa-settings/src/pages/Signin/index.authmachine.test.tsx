/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import * as utils from 'fxa-react/lib/utils';
import { AuthMachineProvider } from '../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../lib/auth-machine/effects';
import { entrySlice } from '../../lib/auth-machine/entry-slice';
import {
  leavePage,
  navigateCalls,
  renderInSigninMachine,
  runSigninFlowsOffAndOn,
} from '../../lib/auth-machine/mocks';
import { signinSlice } from '../../lib/auth-machine/signin-slice';
import type { AuthMachineState } from '../../lib/auth-machine/types';
import { useAuthMachine } from '../../lib/auth-machine/useAuthMachine';
import firefox from '../../lib/channels/firefox';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import { MozServices } from '../../lib/types';
import { mockUseFxAStatus } from '../../lib/hooks/useFxAStatus/mocks';
import { GenericData } from '../../lib/model-data';
import { AppContext, IntegrationData } from '../../models';
import { mockAppContext } from '../../models/mocks';
import VerificationMethods from '../../constants/verification-methods';
import SigninDecider from './components/SigninDecider';
import {
  createBeginSigninResponse,
  createBeginSigninResponseError,
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
  mockCachedSigninHandler,
  MOCK_AVATAR_NON_DEFAULT,
  MOCK_EMAIL,
  MOCK_PASSWORD,
} from './mocks';
import { MOCK_OAUTH_FLOW_HANDLER_RESPONSE } from '../mocks';
import { SigninIntegration } from './interfaces';
import * as SigninUtils from './utils';

let mockFlows: string[] = [];
jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useConfig: () => ({
    redirectAllowlist: ['localhost'],
    servicesWithEmailVerification: [],
    googleAuthConfig: { enabled: true },
    appleAuthConfig: { enabled: true },
    featureFlags: { authStateMachineFlows: mockFlows },
  }),
}));

jest.mock('../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
  logViewEvent: jest.fn(),
  logViewEventOnce: jest.fn(),
  useMetrics: () => ({
    usePageViewEvent: jest.fn(),
    logViewEvent: jest.fn(),
    logViewEventOnce: jest.fn(),
  }),
}));

jest.mock('../../lib/glean', () => ({
  __esModule: true,
  default: {
    isDone: jest.fn(),
    login: {
      forgotPassword: jest.fn(),
      view: jest.fn(),
      submit: jest.fn(),
      success: jest.fn(),
      error: jest.fn(),
      diffAccountLinkClick: jest.fn(),
      engage: jest.fn(),
      lockedAccountBannerView: jest.fn(),
      alternativeAuthView: jest.fn(),
      passkeySubmit: jest.fn(),
      passkeySubmitFrontendError: jest.fn(),
      passkeySubmitSuccess: jest.fn(),
    },
    cachedLogin: {
      forgotPassword: jest.fn(),
      view: jest.fn(),
      submit: jest.fn(),
      success: jest.fn(),
    },
    thirdPartyAuth: {
      startGoogleAuthFromLogin: jest.fn(),
      startAppleAuthFromLogin: jest.fn(),
      appleDeeplink: jest.fn(),
      googleDeeplink: jest.fn(),
    },
    passkey: {
      buttonView: jest.fn(),
      authSuccess: jest.fn(),
    },
  },
}));

jest.mock('../../lib/storage-utils', () => ({ storeAccountData: jest.fn() }));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const beginSigninHandler = jest.fn();
const finishOAuthFlowHandler = jest.fn();
const sendUnblockEmailHandler = jest.fn();
let machineState: AuthMachineState | null | undefined;

const StateProbe = () => {
  machineState = useAuthMachine()?.state;
  return null;
};

const signinPage = (integration: SigninIntegration) => (
  <SigninDecider
    {...{
      integration,
      email: MOCK_EMAIL,
      serviceName: MozServices.Default,
      hasLinkedAccount: false,
      hasPassword: true,
      avatarData: { account: { avatar: MOCK_AVATAR_NON_DEFAULT } },
      avatarLoading: false,
      beginSigninHandler,
      cachedSigninHandler: mockCachedSigninHandler,
      sendUnblockEmailHandler,
      finishOAuthFlowHandler,
      useFxAStatusResult: mockUseFxAStatus(),
      hasBrowserAccount: false,
    }}
  />
);

function render(integration: SigninIntegration, appContext = mockAppContext()) {
  return renderWithLocalizationProvider(
    <MemoryRouter initialEntries={[{ pathname: '/signin', state: null }]}>
      <AppContext.Provider value={appContext}>
        <AuthMachineProvider
          slices={[signinSlice, entrySlice]}
          env={{} as EffectEnv}
          facts={{ queryParams: '' }}
        >
          <StateProbe />
          {signinPage(integration)}
        </AuthMachineProvider>
      </AppContext.Provider>
    </MemoryRouter>
  );
}

async function signIn() {
  await userEvent.type(screen.getByLabelText('Password'), MOCK_PASSWORD);
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
}

const webWithRedirect = (): SigninIntegration => ({
  ...createMockSigninWebIntegration(),
  data: new IntegrationData(
    new GenericData({ redirect_to: 'http://localhost/next' })
  ),
});

let reduceSpy: jest.SpyInstance;
let hardNavigateSpy: jest.SpyInstance;
let fxaLoginSpy: jest.SpyInstance;
let handleNavigationSpy: jest.SpyInstance;

const signinOkCount = () =>
  reduceSpy.mock.calls.filter(([, event]) => event.type === 'SIGNIN_OK').length;

beforeEach(() => {
  jest.clearAllMocks();
  beginSigninHandler.mockReset();
  finishOAuthFlowHandler.mockReset();
  sendUnblockEmailHandler.mockReset().mockResolvedValue({});
  machineState = undefined;
  reduceSpy = jest.spyOn(signinSlice, 'reduce');
  hardNavigateSpy = jest.spyOn(utils, 'hardNavigate').mockImplementation();
  fxaLoginSpy = jest.spyOn(firefox, 'fxaLogin').mockImplementation();
  handleNavigationSpy = jest.spyOn(SigninUtils, 'handleNavigation');
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('Signin password sign-in with the auth machine', () => {
  // Returns the navigation calls this sign-in made.
  async function signInWith(
    flows: string[],
    integration: () => SigninIntegration,
    response: ReturnType<typeof createBeginSigninResponse>
  ) {
    const before = {
      navigate: mockNavigate.mock.calls.length,
      hardNavigate: hardNavigateSpy.mock.calls.length,
      fxaLogin: fxaLoginSpy.mock.calls.length,
    };
    mockFlows = flows;
    beginSigninHandler.mockResolvedValueOnce(response);
    const { unmount } = render(integration());
    await signIn();
    await waitFor(() =>
      expect(
        mockNavigate.mock.calls.length + hardNavigateSpy.mock.calls.length
      ).toBeGreaterThan(before.navigate + before.hardNavigate)
    );
    unmount();
    return {
      navigate: mockNavigate.mock.calls.slice(before.navigate),
      hardNavigate: hardNavigateSpy.mock.calls.slice(before.hardNavigate),
      fxaLogin: fxaLoginSpy.mock.calls.slice(before.fxaLogin),
    };
  }

  async function offThenOn(
    integration: () => SigninIntegration,
    response: ReturnType<typeof createBeginSigninResponse>,
    flow = 'signin',
    otherFlows: string[] = []
  ) {
    const off = await signInWith([], integration, response);
    const on = await signInWith([flow, ...otherFlows], integration, response);
    expect(signinOkCount()).toBe(1);
    expect(on).toEqual(off);
    return on;
  }

  it('navigates a verified Web sign-in to Settings', async () => {
    const { navigate } = await offThenOn(
      createMockSigninWebIntegration,
      createBeginSigninResponse()
    );
    expect(navigate[0][0]).toBe('/settings');
  });

  it('sends SIGNIN_OK from the entry state when the entry flow is also on', async () => {
    const { navigate } = await offThenOn(
      createMockSigninWebIntegration,
      createBeginSigninResponse(),
      'signin',
      ['entry']
    );
    expect(navigate[0][0]).toBe('/settings');
    expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
    expect(
      reduceSpy.mock.calls.find(([, { type }]) => type === 'SIGNIN_OK')[0]
    ).toEqual({
      name: 'authenticating.password',
      context: { pathname: '/signin' },
    });
  });

  it('navigates an unverified Web sign-in to /signin_token_code', async () => {
    const { navigate } = await offThenOn(
      createMockSigninWebIntegration,
      createBeginSigninResponse({
        sessionVerified: false,
        verificationMethod: VerificationMethods.EMAIL_OTP,
      })
    );
    expect(navigate[0][0]).toBe('/signin_token_code');
  });

  it('navigates a TOTP Web sign-in to /signin_totp_code', async () => {
    const { navigate } = await offThenOn(
      createMockSigninWebIntegration,
      createBeginSigninResponse({
        sessionVerified: false,
        verificationMethod: VerificationMethods.TOTP_2FA,
      })
    );
    expect(navigate[0][0]).toBe('/signin_totp_code');
  });

  it('hard navigates a Web sign-in to redirectTo', async () => {
    const { hardNavigate } = await offThenOn(
      webWithRedirect,
      createBeginSigninResponse()
    );
    expect(hardNavigate[0][0]).toBe('http://localhost/next');
  });

  it('finishes a Sync sign-in on the signinSync flow', async () => {
    finishOAuthFlowHandler.mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
    jest.spyOn(firefox, 'fxaOAuthLogin').mockImplementation();
    const { navigate, fxaLogin } = await offThenOn(
      createMockSigninOAuthNativeSyncIntegration,
      createBeginSigninResponse(),
      'signinSync'
    );
    expect(navigate[0][0]).toBe('/pair');
    expect(fxaLogin).toHaveLength(1);
    expect(jest.mocked(firefox.fxaOAuthLogin).mock.calls).toEqual(
      Array(2).fill([expect.objectContaining({ code: 'someCode' })])
    );
  });

  it('redirects an OAuth sign-in to the RP on the signinOAuth flow', async () => {
    finishOAuthFlowHandler.mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
    const { hardNavigate } = await offThenOn(
      createMockSigninOAuthIntegration,
      createBeginSigninResponse(),
      'signinOAuth'
    );
    expect(hardNavigate[0][0]).toBe(MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect);
  });

  it('sends nothing with the flag off', async () => {
    mockFlows = [];
    beginSigninHandler.mockResolvedValueOnce(createBeginSigninResponse());
    render(createMockSigninWebIntegration());
    await signIn();

    await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
    expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
    expect(reduceSpy).not.toHaveBeenCalled();
    expect(document.documentElement.dataset.authMachine).toBeUndefined();
  });

  it.each([
    ['Sync', createMockSigninOAuthNativeSyncIntegration],
    ['OAuth', createMockSigninOAuthIntegration],
  ])(
    'uses handleNavigation for %s when only the signin flow is on',
    async (_name, integration) => {
      mockFlows = ['signin'];
      beginSigninHandler.mockResolvedValueOnce(createBeginSigninResponse());
      render(integration());
      expect(document.documentElement.dataset.authMachine).toBe('signin');
      await signIn();

      await waitFor(() => expect(handleNavigationSpy).toHaveBeenCalledTimes(1));
      expect(signinOkCount()).toBe(0);
    }
  );

  it('shows the same banner as the legacy branch for an error decision', async () => {
    const banners = [];
    for (const flows of [[], ['signinOAuth']]) {
      mockFlows = flows;
      beginSigninHandler.mockResolvedValueOnce(createBeginSigninResponse());
      finishOAuthFlowHandler.mockResolvedValueOnce({
        error: AuthUiErrors.UNEXPECTED_ERROR,
      });
      const { unmount } = render(createMockSigninOAuthIntegration());
      await signIn();
      banners.push(
        (await screen.findByText(AuthUiErrors.UNEXPECTED_ERROR.message))
          .textContent
      );
      unmount();
    }
    expect(banners[1]).toEqual(banners[0]);
    expect(signinOkCount()).toBe(1);
  });

  it('returns to authenticating after an OAuth error', async () => {
    mockFlows = ['signinOAuth'];
    beginSigninHandler.mockResolvedValueOnce(createBeginSigninResponse());
    finishOAuthFlowHandler.mockResolvedValueOnce({
      error: AuthUiErrors.UNEXPECTED_ERROR,
    });
    render(createMockSigninOAuthIntegration());
    await signIn();

    await screen.findByText(AuthUiErrors.UNEXPECTED_ERROR.message);
    expect(machineState).toEqual({ name: 'authenticating', context: {} });
  });

  it('takes its state from the route after a remount', async () => {
    mockFlows = ['signin'];
    beginSigninHandler.mockResolvedValueOnce(
      createBeginSigninResponse({
        sessionVerified: false,
        verificationMethod: VerificationMethods.EMAIL_OTP,
      })
    );
    const first = render(createMockSigninWebIntegration());
    await signIn();
    await waitFor(() => expect(machineState?.name).toBe('verify.tokenCode'));
    first.unmount();

    render(createMockSigninWebIntegration());
    expect(machineState).toEqual(
      signinSlice.stateFromRoute('/signin', null, ['signin'])
    );
  });

  it('falls back to handleNavigation on a retry after the navigation throws', async () => {
    mockFlows = ['signin'];
    const appContext = mockAppContext();
    jest
      .spyOn(appContext.authClient!, 'sessionResendVerifyCode')
      .mockRejectedValueOnce(AuthUiErrors.UNEXPECTED_ERROR)
      .mockResolvedValueOnce({});
    beginSigninHandler.mockResolvedValue(
      createBeginSigninResponse({
        sessionVerified: false,
        verificationMethod: VerificationMethods.EMAIL_OTP,
      })
    );
    render(createMockSigninWebIntegration(), appContext);
    await signIn();
    await screen.findByText(AuthUiErrors.UNEXPECTED_ERROR.message);
    expect(machineState?.name).toBe('verify.tokenCode');

    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() =>
      expect(mockNavigate.mock.calls[0]?.[0]).toBe('/signin_token_code')
    );
    expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
    expect(signinOkCount()).toBe(1);
  });

  describe('blocked sign-in', () => {
    const renderBlocked = (pathname = '/signin') => {
      const appContext = mockAppContext();
      beginSigninHandler.mockResolvedValueOnce(
        createBeginSigninResponseError({
          errno: AuthUiErrors.REQUEST_BLOCKED.errno,
        })
      );
      renderInSigninMachine(
        <AppContext.Provider value={appContext}>
          {signinPage(createMockSigninWebIntegration())}
        </AppContext.Provider>,
        { navigate: mockNavigate, entry: { pathname, state: null } }
      );
      return appContext.sensitiveDataClient!;
    };

    it('SIGNIN_BLOCKED navigates to /signin_unblock as the legacy call', async () => {
      let sensitiveData: ReturnType<typeof renderBlocked>;
      const { off, on, machineState } = await runSigninFlowsOffAndOn({
        setFlows: (flows) => (mockFlows = flows),
        render: () => {
          sensitiveData = renderBlocked();
        },
        act: signIn,
        done: () => expect(mockNavigate).toHaveBeenCalled(),
        calls: () => ({
          navigate: navigateCalls(mockNavigate),
          password: sensitiveData.Password,
        }),
      });
      const state = {
        email: MOCK_EMAIL,
        hasPassword: true,
        hasLinkedAccount: false,
      };
      expect(off).toEqual({
        navigate: [['/signin_unblock', { state, replace: false }]],
        password: { plainTextPassword: MOCK_PASSWORD },
      });
      expect(on).toEqual(off);
      expect(machineState).toBe('unblock');
      expect(reduceSpy.mock.calls.map(([, event]) => event)).toEqual([
        { type: 'SIGNIN_BLOCKED', state },
      ]);
      expect(sendUnblockEmailHandler.mock.invocationCallOrder[0]).toBeLessThan(
        reduceSpy.mock.invocationCallOrder[0]
      );
    });

    it('uses the legacy call when the user leaves before the unblock email is sent', async () => {
      mockFlows = ['signin'];
      const unblockEmail = Promise.withResolvers<{}>();
      sendUnblockEmailHandler.mockReturnValueOnce(unblockEmail.promise);
      // The leavePage link goes to /signin.
      renderBlocked('/oauth/signin');
      await signIn();
      await leavePage();
      mockNavigate.mockClear();
      unblockEmail.resolve({});

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
      expect(mockNavigate.mock.calls[0][0]).toBe('/signin_unblock');
      expect(reduceSpy).not.toHaveBeenCalled();
    });

    it('sends nothing when the unblock email fails', async () => {
      mockFlows = ['signin'];
      sendUnblockEmailHandler.mockResolvedValueOnce({
        localizedErrorMessage: 'Try again later',
      });
      renderBlocked();
      await signIn();

      await screen.findByText('Try again later');
      expect(mockNavigate).not.toHaveBeenCalled();
      expect(reduceSpy).not.toHaveBeenCalled();
    });
  });
});
