/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { act, cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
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
import { useNavigateWithQuery } from '../../../lib/hooks';
import { OAUTH_ERRORS } from '../../../lib/oauth';
import { tryAgainError } from '../../../lib/oauth/hooks';
import { MOCK_OAUTH_FLOW_HANDLER_RESPONSE } from '../../mocks';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
} from '../mocks';
import { SigninIntegration, SigninLocationState } from '../interfaces';
import {
  mockOAuthNativeSigninIntegration,
  MOCK_TOTP_LOCATION_STATE,
  Subject,
} from './mocks';

let mockFlows: string[] = [];
const mockSessionDestroy = jest.fn();
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useConfig: () => ({
    redirectAllowlist: ['localhost'],
    featureFlags: { authStateMachineFlows: mockFlows },
  }),
  useSession: () => ({ destroy: mockSessionDestroy }),
}));

jest.mock('../../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
  logViewEvent: jest.fn(),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    totpForm: { view: jest.fn(), submit: jest.fn(), success: jest.fn() },
  },
}));

jest.mock('../../../lib/storage-utils', () => ({
  storeAccountData: jest.fn(),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const ALL_SIGNIN_FLOWS = ['signin', 'signinSync', 'signinOAuth'];
let lastLocation: ReturnType<typeof useLocation>;

const LocationProbe = () => {
  lastLocation = useLocation();
  return null;
};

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
      <LocationProbe />
      {children}
    </AuthMachineProvider>
  );
};

type Input = {
  integration?: SigninIntegration;
  signinState?: SigninLocationState;
  supportsKeysOptionalLogin?: boolean;
  finishOAuthFlowHandler?: jest.Mock;
  submitTotpCode?: () => Promise<{}>;
};

function render(input: Input) {
  const signinState = input.signinState ?? MOCK_TOTP_LOCATION_STATE;
  renderWithLocalizationProvider(
    <MemoryRouter
      initialEntries={[{ pathname: '/signin_totp_code', state: signinState }]}
    >
      <MachineRoot>
        <Subject
          submitTotpCode={async () => ({})}
          {...input}
          signinState={signinState}
        />
      </MachineRoot>
    </MemoryRouter>
  );
}

let fxaLogin: jest.SpyInstance;
let fxaOAuthLogin: jest.SpyInstance;
let fxaLogout: jest.SpyInstance;
let hardNavigate: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  mockSessionDestroy.mockResolvedValue(undefined);
  fxaLogin = jest.spyOn(firefox, 'fxaLogin').mockImplementation(() => {});
  fxaOAuthLogin = jest
    .spyOn(firefox, 'fxaOAuthLogin')
    .mockImplementation(() => {});
  fxaLogout = jest.spyOn(firefox, 'fxaLogout').mockImplementation(() => {});
  hardNavigate = jest
    .spyOn(ReactUtils, 'hardNavigate')
    .mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

function calls() {
  return {
    navigate: navigateCalls(mockNavigate),
    hardNavigate: hardNavigate.mock.calls,
    fxaLogin: fxaLogin.mock.calls.length,
    fxaOAuthLogin: fxaOAuthLogin.mock.calls.length,
    fxaLogout: fxaLogout.mock.calls,
  };
}

/** Runs the action with the flows off, then on, and returns the calls of each run. */
async function runBoth(
  input: () => Input,
  act: () => Promise<void>,
  done: () => void
) {
  const runs = [];
  let machineState: string | undefined;
  for (const flows of [[], ALL_SIGNIN_FLOWS]) {
    // Each phase records only its own calls.
    jest.clearAllMocks();
    mockFlows = flows;
    render(input());
    await act();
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

const navigated = () => expect(mockNavigate).toHaveBeenCalled();

describe('SigninTotpCode with the sign-in machine', () => {
  it('CODE_VERIFIED navigates as the legacy call for web', async () => {
    const { off, on, machineState } = await runBoth(
      () => ({}),
      submitCode,
      navigated
    );
    expect(off.navigate).toEqual([
      ['/settings', { state: undefined, replace: false }],
    ]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });

  it('CODE_VERIFIED sends fxaLogin and navigates as the legacy call for Sync', async () => {
    const { off, on, machineState } = await runBoth(
      () => ({ integration: createMockSigninOAuthNativeSyncIntegration() }),
      submitCode,
      navigated
    );
    expect(off.fxaLogin).toBe(1);
    expect(off.navigate[0][0]).toBe('/pair');
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });

  it('finishes as the legacy call when the code result arrives after TROUBLE', async () => {
    let resolveSubmit: (result: {}) => void;
    const { off, on } = await runBoth(
      () => ({
        integration: createMockSigninOAuthNativeSyncIntegration(),
        submitTotpCode: () =>
          new Promise((resolve) => {
            resolveSubmit = resolve;
          }),
      }),
      async () => {
        await submitCode();
        await userEvent.click(screen.getByText('Trouble entering code?'));
        // The mocked navigate does not leave the page, so unmount it here.
        cleanup();
        mockNavigate.mockClear();
        resolveSubmit({});
      },
      navigated
    );
    expect(off.fxaLogin).toBe(1);
    expect(off.navigate[0][0]).toBe('/pair');
    expect(on).toEqual(off);
  });

  it('finishes as the legacy call when the code result arrives after TROUBLE and the page is still mounted', async () => {
    let resolveSubmit: (result: {}) => void;
    const { off, on, machineState } = await runBoth(
      () => ({
        integration: createMockSigninOAuthNativeSyncIntegration(),
        submitTotpCode: () =>
          new Promise((resolve) => {
            resolveSubmit = resolve;
          }),
      }),
      async () => {
        await submitCode();
        await userEvent.click(screen.getByText('Trouble entering code?'));
        mockNavigate.mockClear();
        resolveSubmit({});
        await waitFor(() => expect(fxaLogin).toHaveBeenCalled());
        expect(screen.getByLabelText('Enter 6-digit code')).toBeInTheDocument();
      },
      navigated
    );
    expect(off.fxaLogin).toBe(1);
    expect(off.navigate[0][0]).toBe('/pair');
    expect(on).toEqual(off);
    // The machine left verify.totp, and the legacy call did not move it.
    expect(machineState).toBe('verify.recoveryChoice');
  });

  it('CODE_VERIFIED hard navigates to the RP as the legacy call for OAuth', async () => {
    const { off, on, machineState } = await runBoth(
      () => ({
        integration: createMockSigninOAuthIntegration(),
        finishOAuthFlowHandler: jest
          .fn()
          .mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE),
      }),
      submitCode,
      () => expect(hardNavigate).toHaveBeenCalled()
    );
    expect(off.hardNavigate).toEqual([['someUri', undefined, undefined, true]]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });

  it.each([
    ['otp', { isPasswordlessOtpSignin: true }],
    ['third_party_auth', { isSignInWithThirdPartyAuth: true }],
  ])(
    'CODE_VERIFIED that needs a password goes to set_password with reason %s',
    async (passwordCreationReason, extra) => {
      const integration = () => {
        const vpn = mockOAuthNativeSigninIntegration(false);
        vpn.isFirefoxClientServiceVpn = () => true;
        vpn.wantsKeys = () => true;
        return vpn;
      };
      const { off, on, machineState } = await runBoth(
        () => ({
          integration: integration(),
          signinState: { ...MOCK_TOTP_LOCATION_STATE, ...extra },
        }),
        submitCode,
        navigated
      );
      expect(off.navigate).toEqual([
        [
          '/post_verify/set_password',
          { state: { passwordCreationReason }, replace: true },
        ],
      ]);
      expect(on).toEqual(off);
      expect(machineState).toBe('signin.done');
      expect(off.fxaLogin).toBe(0);
    }
  );

  it('AAL upgrade ends at /settings with no web channel or OAuth call', async () => {
    const finishOAuthFlowHandler = jest.fn();
    const { off, on, machineState } = await runBoth(
      () => ({
        integration: createMockSigninOAuthNativeSyncIntegration(),
        signinState: { ...MOCK_TOTP_LOCATION_STATE, isSessionAALUpgrade: true },
        finishOAuthFlowHandler,
      }),
      submitCode,
      navigated
    );
    expect(off.navigate).toEqual([
      ['/settings', { state: undefined, replace: false }],
    ]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
    expect(on.fxaLogin).toBe(0);
    expect(on.fxaOAuthLogin).toBe(0);
    expect(finishOAuthFlowHandler).not.toHaveBeenCalled();
  });

  it('shows a returned error in the page banner', async () => {
    for (const flows of [[], ALL_SIGNIN_FLOWS]) {
      mockFlows = flows;
      render({
        integration: createMockSigninOAuthIntegration(),
        finishOAuthFlowHandler: jest.fn().mockResolvedValue(tryAgainError()),
      });
      await submitCode();
      await screen.findByText(OAUTH_ERRORS.TRY_AGAIN.message);
      cleanup();
    }
  });

  it('USE_DIFFERENT_ACCOUNT navigates as the legacy call', async () => {
    const { off, on, machineState } = await runBoth(
      () => ({}),
      () => userEvent.click(screen.getByText('Use a different account')),
      navigated
    );
    expect(off.navigate).toEqual([
      [
        '/',
        {
          state: { prefillEmail: MOCK_TOTP_LOCATION_STATE.email },
          replace: false,
        },
      ],
    ]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });

  it('SIGNED_OUT navigates as the legacy call after fxaLogout', async () => {
    const { off, on, machineState } = await runBoth(
      () => ({
        signinState: { ...MOCK_TOTP_LOCATION_STATE, isSessionAALUpgrade: true },
      }),
      () => userEvent.click(screen.getByText('Sign out of this account')),
      navigated
    );
    expect(off.navigate).toEqual([['/', { state: undefined, replace: false }]]);
    expect(off.fxaLogout).toHaveLength(1);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });

  it.each([
    { when: 'the user leaves the page', drop: leavePage },
    {
      when: 'the state changes',
      drop: () => moveMachine({ type: 'TROUBLE' }),
    },
  ])(
    'navigates once as the legacy call when $when during the sign-out',
    async ({ drop }) => {
      const signinState = {
        ...MOCK_TOTP_LOCATION_STATE,
        isSessionAALUpgrade: true,
      };
      const reduce = jest.spyOn(signinSlice, 'reduce');
      const runs = [];
      for (const flows of [[], ALL_SIGNIN_FLOWS]) {
        mockFlows = flows;
        const signOut = Promise.withResolvers<void>();
        mockSessionDestroy.mockReturnValue(signOut.promise);
        renderInSigninMachine(
          <Subject
            submitTotpCode={async () => ({})}
            signinState={signinState}
          />,
          {
            navigate: mockNavigate,
            entry: { pathname: '/signin_totp_code', state: signinState },
          }
        );
        await userEvent.click(screen.getByText('Sign out of this account'));
        await drop();
        // Keep only the calls after the sign-out.
        mockNavigate.mockClear();
        await act(async () => signOut.resolve());
        runs.push([...mockNavigate.mock.calls]);
        cleanup();
      }
      const [off, on] = runs;
      expect(off).toHaveLength(1);
      expect(off[0][0]).toBe('/');
      expect(on).toEqual(off);
      expect(reduce.mock.calls.map(([, { type }]) => type)).not.toContain(
        'SIGNED_OUT'
      );
    }
  );

  it('TROUBLE goes to recovery choice with the sign-in state, as the legacy link', async () => {
    mockFlows = [];
    render({});
    await userEvent.click(screen.getByText('Trouble entering code?'));
    expect(lastLocation.pathname).toBe('/signin_recovery_choice');
    expect(lastLocation.state).toEqual(MOCK_TOTP_LOCATION_STATE);
    cleanup();

    mockFlows = ALL_SIGNIN_FLOWS;
    render({});
    await userEvent.click(screen.getByText('Trouble entering code?'));
    expect(document.documentElement.dataset.authMachineState).toBe(
      'verify.recoveryChoice'
    );
    expect(navigateCalls(mockNavigate)).toEqual([
      [
        '/signin_recovery_choice',
        { state: MOCK_TOTP_LOCATION_STATE, replace: false },
      ],
    ]);
  });
});
