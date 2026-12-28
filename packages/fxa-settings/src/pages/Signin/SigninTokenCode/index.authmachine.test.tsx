/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { act, cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import * as ReactUtils from 'fxa-react/lib/utils';
import { AuthMachineProvider } from '../../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../../lib/auth-machine/effects';
import {
  leavePage,
  moveMachine,
  navigateCalls,
  renderInSigninMachine,
} from '../../../lib/auth-machine/mocks';
import { signinSlice } from '../../../lib/auth-machine/signin-slice';
import firefox from '../../../lib/channels/firefox';
import * as CacheModule from '../../../lib/cache';
import GleanMetrics from '../../../lib/glean';
import { useNavigateWithQuery } from '../../../lib/hooks';
import * as OAuthFlowRecoveryModule from '../../../lib/hooks/useOAuthFlowRecovery';
import { OAUTH_ERRORS } from '../../../lib/oauth';
import * as OAuthHooksModule from '../../../lib/oauth/hooks';
import { Integration } from '../../../models';
import {
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_STORED_ACCOUNT,
} from '../../mocks';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
} from '../mocks';
import { SigninIntegration } from '../interfaces';
import * as SigninUtils from '../utils';
import SigninTokenCodeContainer from './container';
import {
  createMockSigninLocationState,
  createOAuthNativeIntegration,
  Subject,
} from './mocks';

let mockFlows: string[] = [];
const mockCheckTotpTokenExists = jest.fn();
const mockVerifySession = jest.fn();
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useConfig: () => ({
    redirectAllowlist: ['localhost'],
    featureFlags: { authStateMachineFlows: mockFlows },
  }),
  useAuthClient: () => ({ checkTotpTokenExists: mockCheckTotpTokenExists }),
  useSession: () => ({ verifySession: mockVerifySession }),
  useSensitiveDataClient: () => ({ AuthData: {} }),
}));

jest.mock('../../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
  logViewEvent: jest.fn(),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    loginConfirmation: {
      view: jest.fn(),
      submit: jest.fn(),
      success: jest.fn(),
    },
    isDone: jest.fn(),
  },
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const ALL_SIGNIN_FLOWS = ['signin', 'signinSync', 'signinOAuth'];
const SIGNIN_STATE = createMockSigninLocationState();

const MachineRoot = ({ children }: { children: React.ReactNode }) => {
  const navigateWithQuery = useNavigateWithQuery();
  return (
    <AuthMachineProvider
      slices={[signinSlice]}
      env={
        { navigate: mockNavigate, navigateWithQuery } as unknown as EffectEnv
      }
      facts={{ queryParams: '' }}
    >
      {children}
    </AuthMachineProvider>
  );
};

function renderAt(
  ui: React.ReactElement,
  state: unknown = SIGNIN_STATE,
  pathname = '/signin_token_code'
) {
  renderWithLocalizationProvider(
    <MemoryRouter initialEntries={[{ pathname, state }]}>
      <MachineRoot>{ui}</MachineRoot>
    </MemoryRouter>
  );
}

let fxaLogin: jest.SpyInstance;
let fxaOAuthLogin: jest.SpyInstance;
let hardNavigate: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  mockCheckTotpTokenExists.mockResolvedValue({ verified: false });
  mockVerifySession.mockResolvedValue(undefined);
  fxaLogin = jest.spyOn(firefox, 'fxaLogin').mockImplementation(() => {});
  fxaOAuthLogin = jest
    .spyOn(firefox, 'fxaOAuthLogin')
    .mockImplementation(() => {});
  hardNavigate = jest
    .spyOn(ReactUtils, 'hardNavigate')
    .mockImplementation(() => {});
  jest.spyOn(CacheModule, 'currentAccount').mockReturnValue(undefined);
});

afterEach(() => {
  jest.restoreAllMocks();
});

function calls() {
  return {
    navigate: navigateCalls(mockNavigate),
    hardNavigate: hardNavigate.mock.calls,
    fxaLogin: fxaLogin.mock.calls,
    fxaOAuthLogin: fxaOAuthLogin.mock.calls,
  };
}

/** Runs the action with the flows off, then on, and returns the calls of each run. */
async function runBoth(
  render: () => void,
  action: () => Promise<void>,
  done: () => void
) {
  const runs = [];
  let machineState: string | undefined;
  for (const flows of [[], ALL_SIGNIN_FLOWS]) {
    // Each phase records only its own calls.
    jest.clearAllMocks();
    mockFlows = flows;
    // act flushes the effects, so a second redirect shows up.
    await act(async () => render());
    await action();
    await waitFor(done);
    runs.push(calls());
    machineState = document.documentElement.dataset.authMachineState;
    cleanup();
  }
  return { off: runs[0], on: runs[1], machineState };
}

async function submitCode() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Enter 6-digit code'), '123456');
  await user.click(screen.getByRole('button', { name: 'Confirm' }));
}

const noAction = async () => {};
const navigated = () => expect(mockNavigate).toHaveBeenCalled();

describe('SigninTokenCode with the sign-in machine', () => {
  describe.each([
    { name: 'web', createIntegration: createMockSigninWebIntegration },
    { name: 'OAuth', createIntegration: createMockSigninOAuthIntegration },
    {
      name: 'Sync',
      createIntegration: createMockSigninOAuthNativeSyncIntegration,
    },
  ])('for $name', ({ createIntegration }) => {
    let handleNavigation: jest.SpyInstance;
    let reduce: jest.SpyInstance;

    beforeEach(() => {
      handleNavigation = jest.spyOn(SigninUtils, 'handleNavigation');
      reduce = jest.spyOn(signinSlice, 'reduce');
    });

    const renderPage = () =>
      renderInSigninMachine(
        <Subject
          integration={createIntegration() as SigninIntegration}
          finishOAuthFlowHandler={jest
            .fn()
            .mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE)}
        />,
        {
          navigate: mockNavigate,
          entry: { pathname: '/signin_token_code', state: SIGNIN_STATE },
        }
      );
    const events = () => reduce.mock.calls.map(([, { type }]) => type);
    const finished = () =>
      expect(
        mockNavigate.mock.calls.length + hardNavigate.mock.calls.length
      ).toBe(1);

    it('does not run the legacy call when the machine handles CODE_VERIFIED', async () => {
      mockFlows = ALL_SIGNIN_FLOWS;
      renderPage();
      await submitCode();
      await waitFor(finished);
      expect(events()).toContain('CODE_VERIFIED');
      expect(handleNavigation).not.toHaveBeenCalled();
    });

    it.each([
      { when: 'the user leaves the page', drop: leavePage },
      {
        when: 'the state changes',
        drop: () => moveMachine({ type: 'STATE_LOST', to: '/' }),
      },
    ])(
      'runs the legacy call once and sends no CODE_VERIFIED when $when during the code check',
      async ({ drop }) => {
        let verification: PromiseWithResolvers<void>;
        const { off, on } = await runBoth(
          () => {
            verification = Promise.withResolvers<void>();
            mockVerifySession.mockReturnValue(verification.promise);
            renderPage();
          },
          async () => {
            await submitCode();
            await drop();
            mockNavigate.mockClear();
            await act(async () => verification.resolve());
          },
          finished
        );
        expect(on).toEqual(off);
        // The last run has the flows on.
        expect(handleNavigation).toHaveBeenCalledTimes(1);
        expect(events()).not.toContain('CODE_VERIFIED');
      }
    );
  });

  it('CODE_VERIFIED navigates as the legacy call for web', async () => {
    const { off, on, machineState } = await runBoth(
      () =>
        renderAt(
          <Subject
            integration={createMockSigninWebIntegration() as SigninIntegration}
          />
        ),
      submitCode,
      navigated
    );
    expect(off.navigate).toEqual([
      ['/settings', { state: undefined, replace: false }],
    ]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });

  it('CODE_VERIFIED hard navigates to the RP as the legacy call for OAuth', async () => {
    const { off, on, machineState } = await runBoth(
      () =>
        renderAt(
          <Subject
            integration={createMockSigninOAuthIntegration()}
            finishOAuthFlowHandler={jest
              .fn()
              .mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE)}
          />
        ),
      submitCode,
      () => expect(hardNavigate).toHaveBeenCalled()
    );
    expect(off.hardNavigate).toEqual([['someUri', undefined, undefined, true]]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });

  it.each([
    {
      platform: 'desktop',
      isMobile: false,
      navigate: [
        [
          '/pair',
          {
            state: {
              ...SIGNIN_STATE,
              emailVerified: true,
              sessionVerified: true,
              origin: 'signin',
              pairReason: 'password_login',
            },
            replace: true,
          },
        ],
      ],
    },
    { platform: 'mobile', isMobile: true, navigate: [] },
  ])(
    'CODE_VERIFIED sends the legacy web channel calls for native Sync on $platform',
    async ({ isMobile, navigate }) => {
      const { off, on, machineState } = await runBoth(
        () =>
          renderAt(
            <Subject
              integration={createMockSigninOAuthNativeSyncIntegration({
                isMobile,
              })}
              finishOAuthFlowHandler={jest
                .fn()
                .mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE)}
            />
          ),
        submitCode,
        () => expect(fxaOAuthLogin).toHaveBeenCalled()
      );
      expect(off).toEqual({
        navigate,
        hardNavigate: [],
        fxaLogin: [],
        fxaOAuthLogin: [
          [
            {
              action: 'signin',
              code: 'someCode',
              redirect: 'someUri',
              state: 'someState',
              scope: 'profile',
              services: { sync: {} },
            },
          ],
        ],
      });
      expect(on).toEqual(off);
      expect(machineState).toBe('signin.done');
    }
  );

  it('does not run the legacy call when the machine returns an error', async () => {
    const handleNavigation = jest.spyOn(SigninUtils, 'handleNavigation');
    mockFlows = ALL_SIGNIN_FLOWS;
    renderAt(
      <Subject
        integration={createMockSigninOAuthIntegration()}
        finishOAuthFlowHandler={jest
          .fn()
          .mockResolvedValue(OAuthHooksModule.tryAgainError())}
      />
    );
    await submitCode();
    await screen.findByText(OAUTH_ERRORS.TRY_AGAIN.message);
    expect(handleNavigation).not.toHaveBeenCalled();
  });

  it('shows a returned error in the page banner', async () => {
    for (const flows of [[], ALL_SIGNIN_FLOWS]) {
      mockFlows = flows;
      renderAt(
        <Subject
          integration={createMockSigninOAuthIntegration()}
          finishOAuthFlowHandler={jest
            .fn()
            .mockResolvedValue(OAuthHooksModule.tryAgainError())}
        />
      );
      await submitCode();
      await screen.findByText(OAUTH_ERRORS.TRY_AGAIN.message);
      cleanup();
    }
  });

  it('TOTP_DETECTED navigates to the TOTP page with the sign-in state', async () => {
    mockCheckTotpTokenExists.mockResolvedValue({ verified: true });
    const integration = createMockSigninWebIntegration() as Integration;
    const { off, on, machineState } = await runBoth(
      () => renderAt(<SigninTokenCodeContainer integration={integration} />),
      noAction,
      navigated
    );
    expect(off.navigate).toEqual([
      ['/signin_totp_code', { state: SIGNIN_STATE, replace: false }],
    ]);
    expect(on).toEqual(off);
    expect(machineState).toBe('verify.totp');
  });

  it('redirects once to the TOTP page on a subpath, where the machine has no state', async () => {
    mockCheckTotpTokenExists.mockResolvedValue({ verified: true });
    const integration = createMockSigninWebIntegration() as Integration;
    const { off, on } = await runBoth(
      () =>
        renderAt(
          <SigninTokenCodeContainer integration={integration} />,
          SIGNIN_STATE,
          '/signin_token_code/foo'
        ),
      noAction,
      navigated
    );
    expect(off.navigate).toEqual([
      ['/signin_totp_code', { state: SIGNIN_STATE, replace: false }],
    ]);
    expect(on).toEqual(off);
  });

  it('redirects once to the TOTP page when the check resolves while OAuth is pending', async () => {
    mockFlows = ALL_SIGNIN_FLOWS;
    const totpCheck = Promise.withResolvers<{ verified: boolean }>();
    mockCheckTotpTokenExists.mockReturnValue(totpCheck.promise);
    jest.spyOn(OAuthHooksModule, 'useFinishOAuthFlowHandler').mockReturnValue({
      finishOAuthFlowHandler: () => new Promise(() => {}),
      oAuthDataError: null,
    });
    const integration = createMockSigninOAuthIntegration() as Integration;
    renderAt(<SigninTokenCodeContainer integration={integration} />);
    await submitCode();
    await waitFor(() =>
      expect(document.documentElement.dataset.authMachineState).toBe(
        'resolving'
      )
    );

    await act(async () => totpCheck.resolve({ verified: true }));

    expect(navigateCalls(mockNavigate)).toEqual([
      ['/signin_totp_code', { state: SIGNIN_STATE, replace: false }],
    ]);
  });

  it('redirects once to the TOTP page when the sign-in state comes from storage', async () => {
    mockFlows = ALL_SIGNIN_FLOWS;
    mockCheckTotpTokenExists.mockResolvedValue({ verified: true });
    // Storage gives a new sign-in state object on each render.
    jest
      .spyOn(CacheModule, 'currentAccount')
      .mockReturnValue(MOCK_STORED_ACCOUNT);
    const integration = createMockSigninWebIntegration() as Integration;
    await act(async () =>
      renderAt(<SigninTokenCodeContainer integration={integration} />, null)
    );

    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate.mock.calls[0][0]).toBe('/signin_totp_code');
  });

  it('does not send CODE_VERIFIED after a TOTP redirect unmounts the page', async () => {
    mockFlows = ALL_SIGNIN_FLOWS;
    const totpCheck = Promise.withResolvers<{ verified: boolean }>();
    const verification = Promise.withResolvers<void>();
    mockCheckTotpTokenExists.mockReturnValue(totpCheck.promise);
    mockVerifySession.mockReturnValue(verification.promise);
    const finishOAuthFlowHandler = jest
      .fn()
      .mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
    jest.spyOn(OAuthHooksModule, 'useFinishOAuthFlowHandler').mockReturnValue({
      finishOAuthFlowHandler,
      oAuthDataError: null,
    });
    const integration =
      createMockSigninOAuthNativeSyncIntegration() as Integration;
    const signinState = { ...SIGNIN_STATE, isSignInWithThirdPartyAuth: true };
    renderAt(
      <SigninTokenCodeContainer integration={integration} />,
      signinState
    );
    await submitCode();
    await act(async () => totpCheck.resolve({ verified: true }));
    await act(async () => verification.resolve());

    await waitFor(() => expect(GleanMetrics.isDone).toHaveBeenCalled());
    await act(async () => {});
    expect(finishOAuthFlowHandler).not.toHaveBeenCalled();
    expect(calls()).toEqual({
      navigate: [['/signin_totp_code', { state: signinState, replace: false }]],
      hardNavigate: [],
      fxaLogin: [],
      fxaOAuthLogin: [],
    });
  });

  it.each([
    {
      name: 'web',
      createIntegration: createMockSigninWebIntegration,
      finished: () =>
        expect(navigateCalls(mockNavigate)).toEqual([
          ['/settings', { state: undefined, replace: false }],
        ]),
    },
    {
      name: 'OAuth',
      createIntegration: createMockSigninOAuthIntegration,
      finished: () =>
        expect(hardNavigate.mock.calls).toEqual([
          ['someUri', undefined, undefined, true],
        ]),
    },
    {
      name: 'Sync',
      createIntegration: createMockSigninOAuthNativeSyncIntegration,
      finished: () => {
        expect(fxaOAuthLogin).toHaveBeenCalledTimes(1);
        expect(mockNavigate.mock.calls[0][0]).toBe('/pair');
      },
    },
  ])(
    'finishes as the legacy call when the code result arrives after Back for $name',
    async ({ createIntegration, finished }) => {
      jest
        .spyOn(OAuthHooksModule, 'useFinishOAuthFlowHandler')
        .mockReturnValue({
          finishOAuthFlowHandler: jest
            .fn()
            .mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE),
          oAuthDataError: null,
        });
      jest
        .spyOn(OAuthHooksModule, 'useOAuthKeysCheck')
        .mockReturnValue({ oAuthKeysCheckError: null });
      const integration = createIntegration() as Integration;
      let verification: PromiseWithResolvers<void>;
      const { off, on } = await runBoth(
        () => {
          verification = Promise.withResolvers<void>();
          mockVerifySession.mockReturnValue(verification.promise);
          renderInSigninMachine(
            <SigninTokenCodeContainer integration={integration} />,
            {
              navigate: mockNavigate,
              entry: { pathname: '/signin_token_code', state: SIGNIN_STATE },
            }
          );
        },
        async () => {
          await submitCode();
          await leavePage();
          expect(
            screen.queryByLabelText('Enter 6-digit code')
          ).not.toBeInTheDocument();
          await act(async () => verification.resolve());
        },
        finished
      );
      expect(on).toEqual(off);
    }
  );

  it('STATE_LOST navigates to the index when the sign-in state is missing', async () => {
    const integration = createMockSigninWebIntegration() as Integration;
    const { off, on, machineState } = await runBoth(
      () =>
        renderAt(<SigninTokenCodeContainer integration={integration} />, null),
      noAction,
      navigated
    );
    expect(off.navigate).toEqual([['/', { state: undefined, replace: false }]]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });

  it('STATE_LOST navigates to sign-in with a message when OAuth recovery fails', async () => {
    const integration = createOAuthNativeIntegration() as Integration;
    const { off, on, machineState } = await runBoth(
      () => {
        jest
          .spyOn(OAuthFlowRecoveryModule, 'useOAuthFlowRecovery')
          .mockReturnValue({
            isRecovering: false,
            recoveryFailed: true,
            attemptOAuthFlowRecovery: jest.fn(),
          });
        renderAt(<SigninTokenCodeContainer integration={integration} />, null);
      },
      noAction,
      navigated
    );
    expect(off.navigate).toEqual([
      [
        '/signin',
        {
          state: {
            localizedErrorMessage:
              'Something went wrong. Please sign in again.',
          },
          replace: false,
        },
      ],
    ]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });
});
