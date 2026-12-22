/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  leavePage,
  navigateCalls,
  renderInSigninMachine,
  runSigninFlowsOffAndOn,
} from '../../../lib/auth-machine/mocks';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { Integration } from '../../../models';
import { MOCK_MASKED_NUMBER_ENDING_IN_1234 } from '../../mocks';
import { SigninIntegration, SigninLocationState } from '../interfaces';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
  mockSigninLocationState,
} from '../mocks';
import SigninRecoveryChoiceContainer from './container';

let mockFlows: string[] = [];
const mockAuthClient = {
  getRecoveryCodesExist: jest.fn(),
  recoveryPhoneGet: jest.fn(),
  recoveryPhoneSigninSendCode: jest.fn(),
};
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => mockAuthClient,
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    login: { backupChoiceView: jest.fn(), backupChoiceSubmit: jest.fn() },
  },
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const aalState = { ...mockSigninLocationState, isSessionAALUpgrade: true };
const navigated = () => expect(mockNavigate).toHaveBeenCalled();

const runBoth = (
  act: () => Promise<void>,
  signinState: SigninLocationState = mockSigninLocationState,
  integration: () => SigninIntegration = createMockSigninWebIntegration
) =>
  runSigninFlowsOffAndOn({
    setFlows: (flows) => (mockFlows = flows),
    render: () =>
      renderInSigninMachine(
        <SigninRecoveryChoiceContainer
          integration={integration() as Integration}
        />,
        {
          navigate: mockNavigate,
          entry: {
            pathname: '/signin_recovery_choice',
            search: '?service=x',
            state: signinState,
          },
        }
      ),
    act,
    done: navigated,
    calls: () => navigateCalls(mockNavigate),
  });

async function choose(name: RegExp) {
  await userEvent.click(await screen.findByRole('radio', { name }));
  await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
}

beforeEach(() => {
  mockAuthClient.getRecoveryCodesExist.mockResolvedValue({ count: 3 });
  mockAuthClient.recoveryPhoneGet.mockResolvedValue({
    phoneNumber: MOCK_MASKED_NUMBER_ENDING_IN_1234,
  });
  mockAuthClient.recoveryPhoneSigninSendCode.mockResolvedValue(undefined);
});

describe('SigninRecoveryChoice with the sign-in machine', () => {
  it.each([
    ['sign-in', mockSigninLocationState],
    ['AAL upgrade', aalState],
  ])(
    'CHOOSE_RECOVERY_CODE navigates as the legacy call for %s',
    async (_kind, signinState) => {
      const { off, on, machineState } = await runBoth(
        () => choose(/Backup authentication codes/),
        signinState
      );
      expect(off).toEqual([
        [
          '/signin_recovery_code?service=x',
          {
            state: { signinState, lastFourPhoneDigits: '1234' },
            replace: false,
          },
        ],
      ]);
      expect(on).toEqual(off);
      expect(machineState).toBe('verify.recoveryCode');
    }
  );

  it.each([
    ['sign-in', mockSigninLocationState],
    ['AAL upgrade', aalState],
  ])(
    'CHOOSE_RECOVERY_PHONE navigates as the legacy call for %s',
    async (_kind, signinState) => {
      const { off, on, machineState } = await runBoth(
        () => choose(/Recovery phone/),
        signinState
      );
      expect(off).toEqual([
        [
          '/signin_recovery_phone?service=x',
          {
            state: {
              signinState,
              lastFourPhoneDigits: '1234',
              numBackupCodes: 3,
            },
            replace: false,
          },
        ],
      ]);
      expect(on).toEqual(off);
      expect(machineState).toBe('verify.recoveryPhone');
    }
  );

  it.each([
    ['Sync', createMockSigninOAuthNativeSyncIntegration],
    ['OAuth', createMockSigninOAuthIntegration],
  ])(
    'CHOOSE_RECOVERY_CODE navigates as the legacy call on %s',
    async (_name, integration) => {
      const { off, on, machineState } = await runBoth(
        () => choose(/Backup authentication codes/),
        mockSigninLocationState,
        integration
      );
      expect(off[0][0]).toBe('/signin_recovery_code?service=x');
      expect(on).toEqual(off);
      expect(machineState).toBe('verify.recoveryCode');
    }
  );

  it('navigates as the legacy call when the phone code is sent after the user leaves', async () => {
    let resolveSend: () => void;
    mockAuthClient.recoveryPhoneSigninSendCode.mockImplementation(
      () => new Promise<void>((resolve) => (resolveSend = resolve))
    );
    const { off, on } = await runBoth(async () => {
      await choose(/Recovery phone/);
      await waitFor(() =>
        expect(mockAuthClient.recoveryPhoneSigninSendCode).toHaveBeenCalled()
      );
      await leavePage();
      resolveSend();
    });
    expect(off[0][0]).toBe('/signin_recovery_phone?service=x');
    expect(on).toEqual(off);
  });

  it('BACK goes to /signin as the legacy call when the session token is invalid', async () => {
    mockAuthClient.getRecoveryCodesExist.mockRejectedValue(
      AuthUiErrors.INVALID_TOKEN
    );
    const { off, on, machineState } = await runBoth(async () => {});
    expect(off).toEqual([
      ['/signin?service=x', { state: undefined, replace: false }],
    ]);
    expect(on).toEqual(off);
    expect(machineState).toBe('authenticating');
  });
});
