/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as ReactUtils from 'fxa-react/lib/utils';
import {
  leavePage,
  navigateCalls,
  renderInSigninMachine,
  runSigninFlowsOffAndOn,
} from '../../../lib/auth-machine/mocks';
import firefox from '../../../lib/channels/firefox';
import { OAUTH_ERRORS } from '../../../lib/oauth';
import { tryAgainError } from '../../../lib/oauth/hooks';
import { Integration } from '../../../models';
import {
  MOCK_BACKUP_CODE,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
} from '../../mocks';
import { SigninIntegration, SigninLocationState } from '../interfaces';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
  mockSigninLocationState,
} from '../mocks';
import SigninRecoveryCodeContainer from './container';

let mockFlows: string[] = [];
const mockAuthClient = {
  consumeRecoveryCode: jest.fn(),
  recoveryPhoneSigninSendCode: jest.fn(),
};
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => mockAuthClient,
  useSensitiveDataClient: () => ({ AuthData: {} }),
  useConfig: () => ({
    redirectAllowlist: ['localhost'],
    featureFlags: { authStateMachineFlows: mockFlows },
  }),
}));

const mockFinishOAuthFlowHandler = jest.fn();
jest.mock('../../../lib/oauth/hooks', () => ({
  ...jest.requireActual('../../../lib/oauth/hooks'),
  useFinishOAuthFlowHandler: () => ({
    finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
    oAuthDataError: null,
  }),
  useOAuthKeysCheck: () => ({ oAuthKeysCheckError: null }),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    loginBackupCode: { view: jest.fn(), submit: jest.fn(), success: jest.fn() },
    login: { error: jest.fn() },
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

const LAST_FOUR = '1234';
const aalState = { ...mockSigninLocationState, isSessionAALUpgrade: true };
let fxaLogin: jest.SpyInstance;
let fxaOAuthLogin: jest.SpyInstance;
let hardNavigate: jest.SpyInstance;

beforeEach(() => {
  mockAuthClient.consumeRecoveryCode.mockResolvedValue({ remaining: 3 });
  mockAuthClient.recoveryPhoneSigninSendCode.mockResolvedValue(undefined);
  mockFinishOAuthFlowHandler.mockResolvedValue(
    MOCK_OAUTH_FLOW_HANDLER_RESPONSE
  );
  fxaLogin = jest.spyOn(firefox, 'fxaLogin').mockImplementation(() => {});
  fxaOAuthLogin = jest
    .spyOn(firefox, 'fxaOAuthLogin')
    .mockImplementation(() => {});
  hardNavigate = jest
    .spyOn(ReactUtils, 'hardNavigate')
    .mockImplementation(() => {});
});

const navigated = () => expect(mockNavigate).toHaveBeenCalled();

const runBoth = (
  {
    integration = createMockSigninWebIntegration,
    signinState = mockSigninLocationState,
  }: {
    integration?: () => SigninIntegration;
    signinState?: SigninLocationState;
  },
  act: () => Promise<void>,
  done: () => void = navigated
) =>
  runSigninFlowsOffAndOn({
    setFlows: (flows) => (mockFlows = flows),
    render: () =>
      renderInSigninMachine(
        <SigninRecoveryCodeContainer
          integration={integration() as Integration}
        />,
        {
          navigate: mockNavigate,
          entry: {
            pathname: '/signin_recovery_code',
            state: { signinState, lastFourPhoneDigits: LAST_FOUR },
          },
        }
      ),
    act,
    done,
    calls: () => ({
      navigate: navigateCalls(mockNavigate),
      hardNavigate: hardNavigate.mock.calls,
      fxaLogin: fxaLogin.mock.calls.length,
      fxaOAuthLogin: fxaOAuthLogin.mock.calls.length,
    }),
  });

async function submitCode() {
  await userEvent.type(
    screen.getByLabelText('Enter 10-character code'),
    MOCK_BACKUP_CODE
  );
  await userEvent.click(screen.getByRole('button', { name: 'Confirm' }));
}

const usePhone = () =>
  userEvent.click(screen.getByRole('button', { name: 'Use recovery phone' }));

describe('SigninRecoveryCode with the sign-in machine', () => {
  it('CODE_VERIFIED navigates as the legacy call for web', async () => {
    const { off, on, machineState } = await runBoth({}, submitCode);
    expect(off.navigate).toEqual([
      ['/settings', { state: undefined, replace: false }],
    ]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });

  it('CODE_VERIFIED sends fxaLogin and navigates as the legacy call for Sync', async () => {
    const { off, on, machineState } = await runBoth(
      { integration: createMockSigninOAuthNativeSyncIntegration },
      submitCode
    );
    expect(off.fxaLogin).toBe(1);
    expect(off.navigate[0][0]).toBe('/pair');
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });

  it('CODE_VERIFIED hard navigates to the RP as the legacy call for OAuth', async () => {
    const { off, on, machineState } = await runBoth(
      { integration: createMockSigninOAuthIntegration },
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
      const { off, on, machineState } = await runBoth(
        {
          integration: createMockSigninOAuthNativeSyncIntegration,
          signinState: { ...mockSigninLocationState, ...extra },
        },
        submitCode
      );
      expect(off.navigate).toEqual([
        [
          '/post_verify/set_password',
          { state: { passwordCreationReason }, replace: true },
        ],
      ]);
      expect(off.fxaLogin).toBe(0);
      expect(on).toEqual(off);
      expect(machineState).toBe('signin.done');
    }
  );

  it('AAL upgrade ends at /settings with no web channel or OAuth call', async () => {
    const { off, on, machineState } = await runBoth(
      {
        integration: createMockSigninOAuthNativeSyncIntegration,
        signinState: aalState,
      },
      submitCode
    );
    expect(off).toEqual({
      navigate: [['/settings', { state: undefined, replace: false }]],
      hardNavigate: [],
      fxaLogin: 0,
      fxaOAuthLogin: 0,
    });
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
    expect(mockFinishOAuthFlowHandler).not.toHaveBeenCalled();
  });

  it('finishes as the legacy call when the code result arrives after the user leaves', async () => {
    let resolveCode: (result: { remaining: number }) => void;
    mockAuthClient.consumeRecoveryCode.mockImplementation(
      () => new Promise((resolve) => (resolveCode = resolve))
    );
    const { off, on } = await runBoth(
      { integration: createMockSigninOAuthNativeSyncIntegration },
      async () => {
        await submitCode();
        await waitFor(() =>
          expect(mockAuthClient.consumeRecoveryCode).toHaveBeenCalled()
        );
        await leavePage();
        resolveCode({ remaining: 3 });
      }
    );
    expect(off.fxaLogin).toBe(1);
    expect(off.navigate[0][0]).toBe('/pair');
    expect(on).toEqual(off);
  });

  it('shows a returned error in the page banner', async () => {
    mockFinishOAuthFlowHandler.mockResolvedValue(tryAgainError());
    const { on, machineState } = await runBoth(
      { integration: createMockSigninOAuthIntegration },
      submitCode,
      () => {
        screen.getByText(OAUTH_ERRORS.TRY_AGAIN.message);
      }
    );
    expect(on.hardNavigate).toEqual([]);
    expect(machineState).toBe('verify.recoveryCode');
  });

  it.each([
    ['sign-in', mockSigninLocationState],
    ['AAL upgrade', aalState],
  ])(
    'USE_RECOVERY_PHONE navigates as the legacy call for %s',
    async (_kind, signinState) => {
      const { off, on, machineState } = await runBoth(
        { signinState },
        usePhone
      );
      expect(off.navigate).toEqual([
        [
          '/signin_recovery_phone',
          {
            state: { signinState, lastFourPhoneDigits: LAST_FOUR },
            replace: false,
          },
        ],
      ]);
      expect(on).toEqual(off);
      expect(machineState).toBe('verify.recoveryPhone');
    }
  );

  it('navigates as the legacy call when the phone code is sent after the user leaves', async () => {
    let resolveSend: () => void;
    mockAuthClient.recoveryPhoneSigninSendCode.mockImplementation(
      () => new Promise<void>((resolve) => (resolveSend = resolve))
    );
    const { off, on } = await runBoth({}, async () => {
      await usePhone();
      await leavePage();
      resolveSend();
    });
    expect(off.navigate[0][0]).toBe('/signin_recovery_phone');
    expect(on).toEqual(off);
  });

  it('opens the phone page as the legacy call when the phone code is sent while the OAuth finish is pending', async () => {
    let resolveCode: (result: { remaining: number }) => void;
    mockAuthClient.consumeRecoveryCode.mockImplementation(
      () => new Promise((resolve) => (resolveCode = resolve))
    );
    let resolveSend: () => void;
    mockAuthClient.recoveryPhoneSigninSendCode.mockImplementation(
      () => new Promise<void>((resolve) => (resolveSend = resolve))
    );
    mockFinishOAuthFlowHandler.mockImplementation(() => new Promise(() => {}));
    const { off, on } = await runBoth(
      { integration: createMockSigninOAuthIntegration },
      async () => {
        await submitCode();
        await usePhone();
        resolveCode({ remaining: 3 });
        await waitFor(() =>
          expect(mockFinishOAuthFlowHandler).toHaveBeenCalled()
        );
        resolveSend();
      }
    );
    expect(off.navigate[0][0]).toBe('/signin_recovery_phone');
    expect(on).toEqual(off);
  });
});
