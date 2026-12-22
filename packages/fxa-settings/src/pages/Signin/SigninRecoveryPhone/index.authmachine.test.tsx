/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useLocation } from 'react-router';
import * as ReactUtils from 'fxa-react/lib/utils';
import {
  leavePage,
  navigateCalls,
  renderInSigninMachine,
  runSigninFlowsOffAndOn,
} from '../../../lib/auth-machine/mocks';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import firefox from '../../../lib/channels/firefox';
import { tryAgainError } from '../../../lib/oauth/hooks';
import { Integration } from '../../../models';
import { MOCK_OAUTH_FLOW_HANDLER_RESPONSE } from '../../mocks';
import { SigninIntegration, SigninLocationState } from '../interfaces';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
  mockSigninLocationState,
} from '../mocks';
import SigninRecoveryPhoneContainer from './container';

let mockFlows: string[] = [];
let mockSteps: string[] = [];
const mockAuthClient = {
  recoveryPhoneSigninConfirm: jest.fn(),
  recoveryPhoneSigninSendCode: jest.fn(),
};
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => mockAuthClient,
  useAlertBar: () => ({ success: () => mockSteps.push('alert') }),
  useSensitiveDataClient: () => ({ AuthData: {} }),
  useConfig: () => ({
    redirectAllowlist: ['localhost'],
    featureFlags: { authStateMachineFlows: mockFlows },
  }),
}));

jest.mock('../../../models/Session', () => ({
  ...jest.requireActual('../../../models/Session'),
  setStoredSignedInStatus: () => mockSteps.push('signedInStatus'),
}));

jest.mock('../../../lib/storage-utils', () => ({
  storeAccountData: () => mockSteps.push('storeAccountData'),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    login: {
      recoveryPhoneSuccessView: () => mockSteps.push('glean'),
      error: jest.fn(),
    },
  },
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

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const LAST_FOUR = '1234';
const PAGE_STEPS = ['storeAccountData', 'signedInStatus', 'glean', 'alert'];
const aalState = { ...mockSigninLocationState, isSessionAALUpgrade: true };
let hardNavigate: jest.SpyInstance;
let lastLocation: ReturnType<typeof useLocation>;

const LocationProbe = () => {
  lastLocation = useLocation();
  return null;
};

type Input = {
  integration?: () => SigninIntegration;
  signinState?: SigninLocationState;
};

function render({
  integration = createMockSigninWebIntegration,
  signinState = mockSigninLocationState,
}: Input) {
  mockSteps = [];
  renderInSigninMachine(
    <SigninRecoveryPhoneContainer integration={integration() as Integration} />,
    {
      navigate: mockNavigate,
      elsewhere: <LocationProbe />,
      entry: {
        pathname: '/signin_recovery_phone',
        search: '?service=x',
        state: {
          signinState,
          lastFourPhoneDigits: LAST_FOUR,
          numBackupCodes: 3,
        },
      },
    }
  );
}

beforeEach(() => {
  mockAuthClient.recoveryPhoneSigninConfirm.mockResolvedValue(undefined);
  mockAuthClient.recoveryPhoneSigninSendCode.mockResolvedValue(undefined);
  mockFinishOAuthFlowHandler.mockResolvedValue(
    MOCK_OAUTH_FLOW_HANDLER_RESPONSE
  );
  mockNavigate.mockImplementation(() => mockSteps.push('navigate'));
  jest
    .spyOn(firefox, 'fxaLogin')
    .mockImplementation(() => mockSteps.push('fxaLogin'));
  jest
    .spyOn(firefox, 'fxaOAuthLogin')
    .mockImplementation(() => mockSteps.push('fxaOAuthLogin'));
  hardNavigate = jest
    .spyOn(ReactUtils, 'hardNavigate')
    .mockImplementation(() => mockSteps.push('hardNavigate'));
});

const navigated = () => expect(mockNavigate).toHaveBeenCalled();

const runBoth = (
  input: Input,
  act: () => Promise<void>,
  done: () => void = navigated
) =>
  runSigninFlowsOffAndOn({
    setFlows: (flows) => (mockFlows = flows),
    render: () => render(input),
    act,
    done,
    calls: () => ({
      navigate: navigateCalls(mockNavigate),
      hardNavigate: hardNavigate.mock.calls,
      steps: mockSteps,
    }),
  });

async function submitCode() {
  await userEvent.type(screen.getByLabelText('Enter 6-digit code'), '123456');
  await userEvent.click(screen.getByRole('button', { name: 'Confirm' }));
}

describe('SigninRecoveryPhone with the sign-in machine', () => {
  it('CODE_VERIFIED navigates as the legacy call for web, after the page steps', async () => {
    const { off, on, machineState } = await runBoth({}, submitCode);
    expect(off.navigate).toEqual([
      ['/settings', { state: undefined, replace: false }],
    ]);
    expect(off.steps).toEqual([...PAGE_STEPS, 'navigate']);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
  });

  it('CODE_VERIFIED sends fxaLogin and navigates as the legacy call for Sync', async () => {
    const { off, on, machineState } = await runBoth(
      { integration: createMockSigninOAuthNativeSyncIntegration },
      submitCode
    );
    expect(off.navigate[0][0]).toBe('/pair?service=x');
    expect(off.steps).toEqual([
      ...PAGE_STEPS,
      'fxaLogin',
      'fxaOAuthLogin',
      'navigate',
    ]);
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
    'CODE_VERIFIED that needs a password goes to set_password with reason %s and no alert',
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
          '/post_verify/set_password?service=x',
          { state: { passwordCreationReason }, replace: true },
        ],
      ]);
      expect(off.steps).toEqual([
        'storeAccountData',
        'signedInStatus',
        'glean',
        'navigate',
      ]);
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
    expect(off.navigate[0][0]).toBe('/settings');
    expect(off.steps).toEqual([...PAGE_STEPS, 'navigate']);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
    expect(mockFinishOAuthFlowHandler).not.toHaveBeenCalled();
  });

  it('finishes as the legacy call when the code result arrives after the user leaves', async () => {
    let resolveCode: () => void;
    mockAuthClient.recoveryPhoneSigninConfirm.mockImplementation(
      () => new Promise<void>((resolve) => (resolveCode = resolve))
    );
    const { off, on } = await runBoth(
      { integration: createMockSigninOAuthNativeSyncIntegration },
      async () => {
        await submitCode();
        await waitFor(() =>
          expect(mockAuthClient.recoveryPhoneSigninConfirm).toHaveBeenCalled()
        );
        await leavePage();
        resolveCode();
      }
    );
    expect(off.navigate[0][0]).toBe('/pair?service=x');
    expect(on).toEqual(off);
  });

  it('ignores a returned OAuth error, as the legacy page does', async () => {
    mockFinishOAuthFlowHandler.mockResolvedValue(tryAgainError());
    const { off, on } = await runBoth(
      { integration: createMockSigninOAuthIntegration },
      submitCode,
      () => expect(mockFinishOAuthFlowHandler).toHaveBeenCalled()
    );
    expect(off).toEqual({ navigate: [], hardNavigate: [], steps: PAGE_STEPS });
    expect(on).toEqual(off);
  });

  it.each([
    [
      'verify',
      mockAuthClient.recoveryPhoneSigninConfirm,
      mockSigninLocationState,
      submitCode,
    ],
    [
      'resend',
      mockAuthClient.recoveryPhoneSigninSendCode,
      mockSigninLocationState,
      () =>
        userEvent.click(screen.getByRole('button', { name: 'Resend code' })),
    ],
    [
      'verify in an AAL upgrade',
      mockAuthClient.recoveryPhoneSigninConfirm,
      aalState,
      submitCode,
    ],
  ])(
    'STATE_LOST on %s replaces with /signin as the legacy call',
    async (_action, clientCall, signinState, act) => {
      clientCall.mockRejectedValue(AuthUiErrors.INVALID_TOKEN);
      const { off, on, machineState } = await runBoth({ signinState }, act);
      expect(off.navigate).toEqual([
        ['/signin?service=x', { state: undefined, replace: true }],
      ]);
      expect(on).toEqual(off);
      expect(machineState).toBe('signin.done');
    }
  );

  it('replaces with /signin as the legacy call when the token error arrives after the user leaves', async () => {
    let rejectCode: (error: unknown) => void;
    mockAuthClient.recoveryPhoneSigninConfirm.mockImplementation(
      () => new Promise<void>((_resolve, reject) => (rejectCode = reject))
    );
    const { off, on } = await runBoth({}, async () => {
      await submitCode();
      await leavePage();
      rejectCode(AuthUiErrors.INVALID_TOKEN);
    });
    expect(off.navigate).toEqual([
      ['/signin?service=x', { state: undefined, replace: true }],
    ]);
    expect(on).toEqual(off);
  });

  it('replaces with /signin as the legacy call when a resend fails while the OAuth finish is pending', async () => {
    let rejectResend: (error: unknown) => void;
    mockAuthClient.recoveryPhoneSigninSendCode.mockImplementation(
      () => new Promise<void>((_resolve, reject) => (rejectResend = reject))
    );
    mockFinishOAuthFlowHandler.mockImplementation(() => new Promise(() => {}));
    const { off, on } = await runBoth(
      { integration: createMockSigninOAuthIntegration },
      async () => {
        await userEvent.click(
          screen.getByRole('button', { name: 'Resend code' })
        );
        await submitCode();
        await waitFor(() =>
          expect(mockFinishOAuthFlowHandler).toHaveBeenCalled()
        );
        rejectResend(AuthUiErrors.INVALID_TOKEN);
      }
    );
    expect(off.navigate).toEqual([
      ['/signin?service=x', { state: undefined, replace: true }],
    ]);
    expect(on).toEqual(off);
  });

  it.each([
    ['sign-in', mockSigninLocationState],
    ['AAL upgrade', aalState],
  ])(
    'USE_RECOVERY_CODE goes to the recovery code page as the legacy link for %s',
    async (_kind, signinState) => {
      mockAuthClient.recoveryPhoneSigninConfirm.mockRejectedValue(
        AuthUiErrors.INVALID_EXPIRED_OTP_CODE
      );
      const useCode = async () => {
        await submitCode();
        await userEvent.click(
          await screen.findByRole('link', {
            name: 'Use backup authentication codes instead?',
          })
        );
      };
      const state = { signinState, lastFourPhoneDigits: LAST_FOUR };

      mockFlows = [];
      render({ signinState });
      await useCode();
      expect(lastLocation).toMatchObject({
        pathname: '/signin_recovery_code',
        search: '',
        state,
      });
      cleanup();

      mockNavigate.mockClear();
      mockFlows = ['signin'];
      render({ signinState });
      await useCode();
      expect(navigateCalls(mockNavigate)).toEqual([
        ['/signin_recovery_code', { state, replace: false }],
      ]);
      expect(document.documentElement.dataset.authMachineState).toBe(
        'verify.recoveryCode'
      );
    }
  );
});
