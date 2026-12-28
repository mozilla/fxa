/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act } from '@testing-library/react';
import {
  leavePage,
  moveMachine,
  navigateCalls,
  renderInResetMachine,
  runResetWithDrop,
  legacyNavigates,
} from '../../../lib/auth-machine/mocks';
import { MOCK_EMAIL, MOCK_PASSWORD_CHANGE_TOKEN, MOCK_UID } from '../../mocks';
import { ResetPasswordIntegration } from '../interfaces';
import ConfirmResetPasswordContainer from './container';
import { ConfirmResetPasswordProps } from './interfaces';

let mockFlows: string[] = [];
const mockVerifyOtp = jest.fn();
const mockRecoveryKeyStatus = jest.fn();
const mockTotpExists = jest.fn();
jest.mock('../../../models', () => ({
  __esModule: true,
  useAuthClient: () => ({
    passwordForgotVerifyOtp: mockVerifyOtp,
    passwordForgotRecoveryKeyStatus: mockRecoveryKeyStatus,
    checkTotpTokenExistsWithPasswordForgotToken: mockTotpExists,
  }),
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
  useFtlMsgResolver: () => ({
    getMsg: (_id: string, fallback: string) => fallback,
  }),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: { passwordReset: { emailConfirmationSubmit: jest.fn() } },
}));

const mockNavigate = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigate,
}));

let capturedProps: ConfirmResetPasswordProps | undefined;
jest.mock('.', () => (props: ConfirmResetPasswordProps) => {
  capturedProps = props;
  return null;
});

const mockIntegration: ResetPasswordIntegration = {
  isSync: () => false,
  getCmsInfo: () => undefined,
};

const LOCATION_STATE = { email: MOCK_EMAIL, metricsContext: {} };
const CODE = 'the-code';
const HINT = 'my hint';
const VERIFY_OTP_RESULT = {
  code: CODE,
  emailToHashWith: MOCK_EMAIL,
  token: MOCK_PASSWORD_CHANGE_TOKEN,
  uid: MOCK_UID,
  hasPasskey: true,
  hasPasskeyWraps: false,
};
const COMMON_STATE = {
  code: CODE,
  email: MOCK_EMAIL,
  emailToHashWith: MOCK_EMAIL,
  estimatedSyncDeviceCount: 2,
  token: MOCK_PASSWORD_CHANGE_TOKEN,
  uid: MOCK_UID,
  hasPasskey: true,
  hasPasskeyWraps: false,
};

function render(state: unknown = LOCATION_STATE) {
  renderInResetMachine(
    <ConfirmResetPasswordContainer integration={mockIntegration} />,
    { navigate: mockNavigate, pathname: '/confirm_reset_password', state }
  );
}

async function verifyCode() {
  await act(async () => {
    await capturedProps!.verifyCode('12345678');
  });
}

describe.each([
  ['off', []],
  ['on', ['reset']],
])('ConfirmResetPasswordContainer with the reset flow %s', (_label, flows) => {
  afterEach(() => {
    if (flows.length) expect(legacyNavigates(mockNavigate)).toEqual([]);
  });

  beforeEach(() => {
    mockFlows = flows;
    capturedProps = undefined;
    mockVerifyOtp.mockReset();
    mockRecoveryKeyStatus.mockReset();
    mockTotpExists.mockReset();
    mockNavigate.mockReset();
  });

  it('replaces to /confirm_totp_reset_password when TOTP exists and no recovery key', async () => {
    mockVerifyOtp.mockResolvedValueOnce(VERIFY_OTP_RESULT);
    mockRecoveryKeyStatus.mockResolvedValueOnce({
      exists: false,
      estimatedSyncDeviceCount: 2,
    });
    mockTotpExists.mockResolvedValueOnce({ exists: true, verified: true });
    render();

    await verifyCode();

    expect(navigateCalls(mockNavigate)).toEqual([
      [
        '/confirm_totp_reset_password',
        {
          state: { ...COMMON_STATE, recoveryKeyExists: false },
          replace: true,
        },
      ],
    ]);
  });

  it('replaces to /account_recovery_confirm_key with the hint and totpExists when a recovery key exists', async () => {
    mockVerifyOtp.mockResolvedValueOnce(VERIFY_OTP_RESULT);
    mockRecoveryKeyStatus.mockResolvedValueOnce({
      exists: true,
      hint: HINT,
      estimatedSyncDeviceCount: 2,
    });
    mockTotpExists.mockResolvedValueOnce({ exists: true, verified: true });
    render();

    await verifyCode();

    expect(navigateCalls(mockNavigate)).toEqual([
      [
        '/account_recovery_confirm_key',
        {
          state: {
            ...COMMON_STATE,
            recoveryKeyExists: true,
            recoveryKeyHint: HINT,
            totpExists: true,
          },
          replace: true,
        },
      ],
    ]);
  });

  it('replaces to /complete_reset_password when there is no TOTP and no recovery key', async () => {
    mockVerifyOtp.mockResolvedValueOnce(VERIFY_OTP_RESULT);
    mockRecoveryKeyStatus.mockResolvedValueOnce({
      exists: false,
      estimatedSyncDeviceCount: 2,
    });
    mockTotpExists.mockResolvedValueOnce({ exists: false, verified: false });
    render();

    await verifyCode();

    expect(navigateCalls(mockNavigate)).toEqual([
      [
        '/complete_reset_password',
        {
          state: { ...COMMON_STATE, recoveryKeyExists: false },
          replace: true,
        },
      ],
    ]);
  });

  it('shows an error and does not navigate when verify_otp rejects', async () => {
    mockVerifyOtp.mockRejectedValueOnce(new Error('nope'));
    render();

    await verifyCode();

    expect(mockNavigate).not.toHaveBeenCalled();
    expect(capturedProps!.errorMessage).toBe('Unexpected error');
  });

  it('shows an error and does not navigate when the TOTP check rejects', async () => {
    mockVerifyOtp.mockResolvedValueOnce(VERIFY_OTP_RESULT);
    mockRecoveryKeyStatus.mockResolvedValueOnce({ exists: false });
    mockTotpExists.mockRejectedValueOnce(new Error('nope'));
    render();

    await verifyCode();

    expect(mockNavigate).not.toHaveBeenCalled();
    expect(capturedProps!.errorMessage).toBe('Unexpected error');
  });

  it('redirects to /reset_password when the page has no email in state', () => {
    render({});

    expect(mockNavigate).toHaveBeenCalledWith('/reset_password');
    // The missing-state guard stays legacy with the flag on.
    mockNavigate.mockClear();
  });
});

it.each([
  { when: 'the user leaves the page', drop: leavePage, events: [] },
  {
    when: 'the state changes',
    drop: () => moveMachine({ type: 'USE_DIFFERENT_ACCOUNT' }),
    events: ['USE_DIFFERENT_ACCOUNT', 'RESET_OTP_VERIFIED'],
  },
])(
  'navigates once as with the flow off when $when before the OTP is verified',
  async ({ drop, events }) => {
    mockRecoveryKeyStatus.mockResolvedValue({
      exists: true,
      hint: HINT,
      estimatedSyncDeviceCount: 2,
    });
    mockTotpExists.mockResolvedValue({ exists: true, verified: true });
    const { off, on } = await runResetWithDrop({
      navigate: mockNavigate,
      setFlows: (flows) => (mockFlows = flows),
      ui: <ConfirmResetPasswordContainer integration={mockIntegration} />,
      pathname: '/confirm_reset_password',
      state: LOCATION_STATE,
      request: mockVerifyOtp,
      response: VERIFY_OTP_RESULT,
      submit: () => capturedProps!.verifyCode('12345678'),
      drop,
    });

    expect(off.legacy).toEqual([
      [
        '/account_recovery_confirm_key',
        {
          state: {
            ...COMMON_STATE,
            recoveryKeyExists: true,
            recoveryKeyHint: HINT,
            totpExists: true,
          },
          replace: true,
        },
      ],
    ]);
    expect(on).toEqual({ legacy: off.legacy, events });
  }
);
