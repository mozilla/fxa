/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { MemoryRouter } from 'react-router';
import { act, screen, waitFor } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import * as utils from 'fxa-react/lib/utils';
import { AuthMachineProvider } from '../../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../../lib/auth-machine/effects';
import {
  leavePage,
  moveMachine,
  renderInSigninMachine,
  runSigninFlowsOffAndOn,
  spyOnSigninCalls,
} from '../../../lib/auth-machine/mocks';
import { signinSlice } from '../../../lib/auth-machine/signin-slice';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import * as CacheModule from '../../../lib/cache';
import firefox from '../../../lib/channels/firefox';
import { mockUseFxAStatus } from '../../../lib/hooks/useFxAStatus/mocks';
import VerificationMethods from '../../../constants/verification-methods';
import { Integration, IntegrationType } from '../../../models';
import { mockSensitiveDataClient } from '../../../models/mocks';
import {
  MOCK_AUTH_PW,
  MOCK_EMAIL,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_PASSWORD,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
} from '../../mocks';
import { SigninIntegration } from '../../Signin/interfaces';
import {
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
} from '../../Signin/mocks';
import * as SigninUtils from '../../Signin/utils';
import * as SetPasswordModule from '.';
import SetPasswordContainer from './container';
import { SetPasswordProps } from './interfaces';

let mockFlows: string[] = [];
const mockResend = jest.fn();
const mockAccountEmails = jest.fn();
const mockFinishOAuthFlow = jest.fn();
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => ({
    accountEmails: mockAccountEmails,
    createPassword: () =>
      Promise.resolve({ authPW: MOCK_AUTH_PW, unwrapBKey: MOCK_UNWRAP_BKEY }),
    sessionReauthWithAuthPW: () =>
      Promise.resolve({ keyFetchToken: MOCK_KEY_FETCH_TOKEN }),
    sessionResendVerifyCode: mockResend,
  }),
  useSensitiveDataClient: () => mockSensitiveDataClient,
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    postVerifySetPassword: { success: jest.fn() },
    passkey: { authSuccess: jest.fn() },
    login: { error: jest.fn() },
  },
}));

jest.mock('../../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: () => ({
    finishOAuthFlowHandler: mockFinishOAuthFlow,
    oAuthDataError: null,
  }),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

let pageProps: SetPasswordProps | undefined;
let reduceSpy: jest.SpyInstance;
let hardNavigateSpy: jest.SpyInstance;
let fxaLoginSpy: jest.SpyInstance;
let handleNavigationSpy: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  pageProps = undefined;
  mockAccountEmails.mockResolvedValue({ original: MOCK_EMAIL });
  mockFinishOAuthFlow.mockResolvedValue({
    redirect: 'https://example.com/redirect',
  });
  reduceSpy = jest.spyOn(signinSlice, 'reduce');
  hardNavigateSpy = jest.spyOn(utils, 'hardNavigate').mockImplementation();
  fxaLoginSpy = jest.spyOn(firefox, 'fxaLogin').mockImplementation();
  handleNavigationSpy = jest.spyOn(SigninUtils, 'handleNavigation');
  jest.spyOn(SigninUtils, 'cachedSignIn').mockResolvedValue({
    data: { emailVerified: true, sessionVerified: true },
  } as Awaited<ReturnType<typeof SigninUtils.cachedSignIn>>);
  jest.spyOn(CacheModule, 'currentAccount').mockReturnValue({
    uid: MOCK_UID,
    email: MOCK_EMAIL,
    sessionToken: MOCK_SESSION_TOKEN,
    hasPassword: false,
  });
  jest.spyOn(SetPasswordModule, 'default').mockImplementation((props) => {
    pageProps = props;
    return <div>set password mock</div>;
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

const signinOkCount = () =>
  reduceSpy.mock.calls.filter(([, event]) => event.type === 'SIGNIN_OK').length;

// Returns the result and the navigation and web-channel calls of one password creation.
async function createPasswordWith(
  flows: string[],
  isMobile: boolean,
  passwordCreationReason: string,
  isSync: boolean
) {
  mockFlows = flows;
  pageProps = undefined;
  const before = {
    navigate: mockNavigate.mock.calls.length,
    hardNavigate: hardNavigateSpy.mock.calls.length,
    fxaLogin: fxaLoginSpy.mock.calls.length,
  };
  const { unmount } = renderWithLocalizationProvider(
    <MemoryRouter
      initialEntries={[
        {
          pathname: '/post_verify/set_password',
          state: { passwordCreationReason },
        },
      ]}
    >
      <AuthMachineProvider
        slices={[signinSlice]}
        env={{} as EffectEnv}
        facts={{ queryParams: '' }}
      >
        <SetPasswordContainer
          integration={
            createMockSigninOAuthNativeSyncIntegration({
              isMobile,
              isSync,
            }) as unknown as Integration
          }
          flowQueryParams={{}}
          useFxAStatusResult={mockUseFxAStatus()}
        />
      </AuthMachineProvider>
    </MemoryRouter>
  );
  await waitFor(() => expect(pageProps).toBeDefined());
  let result:
    | Awaited<ReturnType<SetPasswordProps['createPasswordHandler']>>
    | undefined;
  await act(async () => {
    result = await pageProps!.createPasswordHandler(MOCK_PASSWORD);
  });
  unmount();
  return {
    result,
    navigate: mockNavigate.mock.calls.slice(before.navigate),
    hardNavigate: hardNavigateSpy.mock.calls.slice(before.hardNavigate),
    fxaLogin: fxaLoginSpy.mock.calls.slice(before.fxaLogin),
  };
}

describe('SetPassword container with the auth machine', () => {
  it.each([
    { reason: 'third_party_auth', device: 'desktop', isMobile: false },
    { reason: 'third_party_auth', device: 'mobile', isMobile: true },
    { reason: 'otp', device: 'desktop', isMobile: false },
    { reason: 'otp', device: 'mobile', isMobile: true },
    { reason: 'passkey', device: 'desktop', isMobile: false },
    { reason: 'passkey', device: 'mobile', isMobile: true },
    {
      reason: 'otp',
      device: 'desktop Relay',
      isMobile: false,
      isSync: false,
    },
  ])(
    'sends SIGNIN_OK once and navigates as the legacy call after $reason sign-in on $device',
    async ({ reason, isMobile, isSync = true }) => {
      const off = await createPasswordWith([], isMobile, reason, isSync);
      expect(signinOkCount()).toBe(0);
      expect(handleNavigationSpy).toHaveBeenCalledTimes(1);

      const on = await createPasswordWith(
        [isSync ? 'signinSync' : 'signinOAuth'],
        isMobile,
        reason,
        isSync
      );
      expect(signinOkCount()).toBe(1);
      expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
      expect(on).toEqual(off);
      expect(on.fxaLogin).toHaveLength(1);
      expect(on.result).toEqual({ error: undefined });
    }
  );

  it('returns the error of the machine and does not run the legacy call', async () => {
    const error = AuthUiErrors.INVALID_TOKEN;
    mockFinishOAuthFlow.mockResolvedValue({ error });
    const { result } = await createPasswordWith(
      ['signinSync'],
      false,
      'otp',
      true
    );
    expect(result).toEqual({ error });
    expect(signinOkCount()).toBe(1);
    expect(handleNavigationSpy).not.toHaveBeenCalled();
  });

  // The page redirects unless the integration wants keys, so web has no case here.
  describe.each([
    { name: 'Sync', flow: 'signinSync', isSync: true },
    { name: 'Relay', flow: 'signinOAuth', isSync: false },
  ])('for $name', ({ flow, isSync }) => {
    it.each([
      { when: 'the user leaves the page', drop: leavePage },
      {
        when: 'the state changes',
        drop: () => moveMachine({ type: 'SIGNIN_BLOCKED' }),
      },
    ])(
      'runs the legacy call once and sends no SIGNIN_OK when $when during the creation',
      async ({ drop }) => {
        const runs = [];
        for (const flows of [[], [flow]]) {
          jest.clearAllMocks();
          pageProps = undefined;
          mockFlows = flows;
          const emails = Promise.withResolvers<{ original: string }>();
          mockAccountEmails.mockReturnValue(emails.promise);
          const { unmount } = renderInSigninMachine(
            <SetPasswordContainer
              integration={
                createMockSigninOAuthNativeSyncIntegration({
                  isSync,
                }) as unknown as Integration
              }
              flowQueryParams={{}}
              useFxAStatusResult={mockUseFxAStatus()}
            />,
            {
              navigate: mockNavigate,
              entry: {
                pathname: '/post_verify/set_password',
                state: { passwordCreationReason: 'otp' },
              },
            }
          );
          await screen.findByText('set password mock');
          const creation = pageProps!.createPasswordHandler(MOCK_PASSWORD);
          await drop();
          mockNavigate.mockClear();
          let result;
          await act(async () => {
            emails.resolve({ original: MOCK_EMAIL });
            result = await creation;
          });
          expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
          expect(signinOkCount()).toBe(0);
          runs.push({
            result,
            navigate: [...mockNavigate.mock.calls],
            hardNavigate: [...hardNavigateSpy.mock.calls],
            fxaLogin: [...fxaLoginSpy.mock.calls],
          });
          unmount();
        }
        const [off, on] = runs;
        expect(off.navigate).toHaveLength(1);
        expect(off.fxaLogin).toHaveLength(1);
        expect(on).toEqual(off);
      }
    );
  });
});

describe('SetPassword session check with the auth machine', () => {
  const sync = createMockSigninOAuthNativeSyncIntegration;
  const relay = () =>
    createMockSigninOAuthNativeSyncIntegration({ isSync: false });
  const syncDesktopV3 = (): SigninIntegration => ({
    ...createMockSigninWebIntegration(),
    type: IntegrationType.SyncDesktopV3,
    isSync: () => true,
    wantsKeys: () => true,
  });
  let spies: ReturnType<typeof spyOnSigninCalls>;
  let cachedSignInSpy: jest.SpyInstance;

  const session = (verificationMethod: VerificationMethods) => ({
    data: {
      uid: MOCK_UID,
      emailVerified: true,
      sessionVerified: false,
      verificationMethod,
    },
  });

  beforeEach(() => {
    spies = spyOnSigninCalls({
      navigate: mockNavigate,
      resend: mockResend,
    });
    mockResend.mockResolvedValue({});
    cachedSignInSpy = jest
      .spyOn(SigninUtils, 'cachedSignIn')
      .mockResolvedValue(session(VerificationMethods.EMAIL_OTP) as any);
  });

  const render = (integration: SigninIntegration) =>
    renderInSigninMachine(
      <SetPasswordContainer
        integration={integration as Integration}
        flowQueryParams={{}}
        useFxAStatusResult={mockUseFxAStatus()}
      />,
      {
        navigate: mockNavigate,
        entry: { pathname: '/post_verify/set_password', state: null },
      }
    );

  async function expectParity(
    integration: () => SigninIntegration,
    calls: unknown[]
  ) {
    const { off, on } = await runSigninFlowsOffAndOn({
      setFlows: (flows) => (mockFlows = flows),
      render: () => render(integration()),
      act: () => act(async () => {}),
      done: () => expect(spies.outcome().calls).toHaveLength(calls.length),
      calls: () => spies.outcome(),
    });
    expect(off).toEqual({ legacy: 1, sent: 0, calls });
    expect(on.calls).toEqual(off.calls);
    expect(on).toMatchObject({ legacy: 0, sent: 1 });
    expect(spies.reducerData()).not.toContain(MOCK_SESSION_TOKEN);
  }

  const RESEND_CALL = ['resend', MOCK_SESSION_TOKEN];
  const SIGNIN_CALL = [
    'navigate',
    '/signin',
    { replace: true, state: { origin: 'post-verify-set-password' } },
  ];

  it.each([
    ['Sync', sync],
    ['Sync desktop v3', syncDesktopV3],
    ['Relay', relay],
  ])(
    'sends a code, then goes to its page for %s',
    async (_name, integration) => {
      await expectParity(integration, [
        RESEND_CALL,
        ['navigate', '/signin_token_code', expect.anything()],
      ]);
    }
  );

  it('goes to the TOTP page when the account has TOTP', async () => {
    cachedSignInSpy.mockResolvedValue(session(VerificationMethods.TOTP_2FA));
    await expectParity(sync, [
      ['navigate', '/signin_totp_code', expect.anything()],
    ]);
  });

  it('goes to /signin when the code cannot be sent', async () => {
    mockResend.mockRejectedValue(new Error('throttled'));
    await expectParity(sync, [RESEND_CALL, SIGNIN_CALL]);
  });

  it.each([
    ['Sync', sync],
    ['Relay', relay],
  ])(
    'takes the legacy branch for %s when only the signin flow is on',
    async (_name, integration) => {
      mockFlows = ['signin'];
      render(integration());
      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
      expect(spies.outcome()).toMatchObject({ legacy: 1, sent: 0 });
    }
  );

  it('takes the legacy branch when the user leaves before the check ends', async () => {
    const check = Promise.withResolvers<ReturnType<typeof session>>();
    cachedSignInSpy.mockReturnValue(check.promise);
    mockFlows = ['signinSync'];
    render(sync());
    await waitFor(() => expect(cachedSignInSpy).toHaveBeenCalled());
    await leavePage();
    mockNavigate.mockClear();
    check.resolve(session(VerificationMethods.EMAIL_OTP));
    await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
    expect(spies.outcome()).toMatchObject({ legacy: 1, sent: 0 });
  });
});
