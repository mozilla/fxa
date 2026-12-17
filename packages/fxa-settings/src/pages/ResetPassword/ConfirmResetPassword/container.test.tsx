/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { MemoryRouter } from 'react-router';
import { act } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';

import { MOCK_EMAIL, MOCK_PASSWORD_CHANGE_TOKEN, MOCK_UID } from '../../mocks';

import ConfirmResetPasswordContainer from './container';
import { ResetPasswordIntegration } from '../interfaces';
import { ConfirmResetPasswordProps } from './interfaces';

const mockVerifyOtp = jest.fn();
const mockRecoveryKeyStatus = jest.fn();
const mockTotpExists = jest.fn();
const mockSendOtp = jest.fn();
jest.mock('../../../models', () => ({
  __esModule: true,
  useAuthClient: () => ({
    passwordForgotVerifyOtp: mockVerifyOtp,
    passwordForgotRecoveryKeyStatus: mockRecoveryKeyStatus,
    checkTotpTokenExistsWithPasswordForgotToken: mockTotpExists,
    passwordForgotSendOtp: mockSendOtp,
  }),
  useConfig: () => ({
    featureFlags: {
      passkeysEnabled: true,
      passkeyAuthenticationEnabled: true,
    },
  }),
  useFtlMsgResolver: () => ({
    getMsg: (_id: string, fallback: string) => fallback,
  }),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    passwordReset: {
      emailConfirmationSubmit: jest.fn(),
      emailConfirmationResendCode: jest.fn(),
    },
  },
}));

const mockNavigate = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigate,
}));

let mockLocationState: Record<string, unknown> = {};
jest.mock('react-router', () => {
  const actual = jest.requireActual('react-router');
  return {
    ...actual,
    useLocation: () => ({
      pathname: '/confirm_reset_password',
      state: mockLocationState,
    }),
  };
});

let capturedProps: ConfirmResetPasswordProps | undefined;
jest.mock('.', () => (props: ConfirmResetPasswordProps) => {
  capturedProps = props;
  return null;
});

const mockIntegration: ResetPasswordIntegration = {
  isSync: () => false,
  getCmsInfo: () => undefined,
};

async function renderComponent() {
  renderWithLocalizationProvider(
    <MemoryRouter>
      <ConfirmResetPasswordContainer integration={mockIntegration} />
    </MemoryRouter>
  );
}

describe('ConfirmResetPasswordContainer', () => {
  beforeEach(() => {
    capturedProps = undefined;
    mockLocationState = { email: MOCK_EMAIL, metricsContext: {} };
    mockVerifyOtp.mockReset();
    mockRecoveryKeyStatus.mockReset();
    mockTotpExists.mockReset();
    mockNavigate.mockReset();
  });

  it('threads the passkey signals from verify_otp into navigation state', async () => {
    mockVerifyOtp.mockResolvedValueOnce({
      code: 'the-code',
      emailToHashWith: MOCK_EMAIL,
      token: MOCK_PASSWORD_CHANGE_TOKEN,
      uid: MOCK_UID,
      hasPasskey: true,
      hasPasskeyWraps: true,
    });
    mockRecoveryKeyStatus.mockResolvedValueOnce({
      exists: false,
      estimatedSyncDeviceCount: 0,
    });
    mockTotpExists.mockResolvedValueOnce({ exists: false, verified: false });

    await renderComponent();

    await act(async () => {
      await capturedProps!.verifyCode('12345678');
    });

    expect(mockNavigate).toHaveBeenCalledWith('/complete_reset_password', {
      state: expect.objectContaining({
        uid: MOCK_UID,
        hasPasskey: true,
        hasPasskeyWraps: true,
      }),
      replace: true,
    });
  });

  it('surfaces a localized error and does not navigate when verify_otp rejects', async () => {
    mockVerifyOtp.mockRejectedValueOnce('Some error');

    await renderComponent();

    await act(async () => {
      await capturedProps!.verifyCode('12345678');
    });

    expect(capturedProps!.errorMessage).toBe('Unexpected error');
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  describe('post-OTP navigation', () => {
    const verifyOtpResult = {
      code: 'the-code',
      emailToHashWith: MOCK_EMAIL,
      token: MOCK_PASSWORD_CHANGE_TOKEN,
      uid: MOCK_UID,
      hasPasskey: false,
      hasPasskeyWraps: false,
    };
    const baseState = {
      code: 'the-code',
      email: MOCK_EMAIL,
      emailToHashWith: MOCK_EMAIL,
      token: MOCK_PASSWORD_CHANGE_TOKEN,
      uid: MOCK_UID,
      hasPasskey: false,
      hasPasskeyWraps: false,
    };

    it.each([
      {
        name: 'key false and TOTP verified goes to the TOTP page',
        keyStatus: {
          exists: false,
          hint: 'a hint',
          estimatedSyncDeviceCount: 2,
        },
        totp: { exists: true, verified: true },
        route: '/confirm_totp_reset_password',
        state: {
          ...baseState,
          estimatedSyncDeviceCount: 2,
          recoveryKeyExists: false,
          recoveryKeyHint: 'a hint',
        },
      },
      {
        name: 'key true and TOTP verified goes to the recovery-key page',
        keyStatus: {
          exists: true,
          hint: 'a hint',
          estimatedSyncDeviceCount: 2,
        },
        totp: { exists: true, verified: true },
        route: '/account_recovery_confirm_key',
        state: {
          ...baseState,
          estimatedSyncDeviceCount: 2,
          recoveryKeyExists: true,
          recoveryKeyHint: 'a hint',
          totpExists: true,
        },
      },
      {
        name: 'key true and no TOTP goes to the recovery-key page',
        keyStatus: {
          exists: true,
          hint: 'a hint',
          estimatedSyncDeviceCount: 2,
        },
        totp: { exists: false, verified: false },
        route: '/account_recovery_confirm_key',
        state: {
          ...baseState,
          estimatedSyncDeviceCount: 2,
          recoveryKeyExists: true,
          recoveryKeyHint: 'a hint',
          totpExists: false,
        },
      },
      {
        name: 'key status rejects and TOTP verified goes to the complete page',
        keyStatus: new Error('key status failed'),
        totp: { exists: true, verified: true },
        route: '/complete_reset_password',
        state: {
          ...baseState,
          estimatedSyncDeviceCount: undefined,
          recoveryKeyExists: undefined,
        },
      },
      {
        name: 'key false and TOTP unverified goes to the complete page',
        keyStatus: {
          exists: false,
          hint: 'a hint',
          estimatedSyncDeviceCount: 2,
        },
        totp: { exists: true, verified: false },
        route: '/complete_reset_password',
        state: {
          ...baseState,
          estimatedSyncDeviceCount: 2,
          recoveryKeyExists: false,
        },
      },
    ])('$name', async ({ keyStatus, totp, route, state }) => {
      mockVerifyOtp.mockResolvedValueOnce(verifyOtpResult);
      if (keyStatus instanceof Error) {
        mockRecoveryKeyStatus.mockRejectedValueOnce(keyStatus);
      } else {
        mockRecoveryKeyStatus.mockResolvedValueOnce(keyStatus);
      }
      mockTotpExists.mockResolvedValueOnce(totp);

      await renderComponent();
      await act(async () => {
        await capturedProps!.verifyCode('12345678');
      });

      // toStrictEqual so that an extra key, such as totpExists, fails the test.
      expect(mockNavigate.mock.calls).toStrictEqual([
        [route, { state, replace: true }],
      ]);
    });

    it('sets an error and does not navigate when the TOTP check rejects', async () => {
      mockVerifyOtp.mockResolvedValueOnce(verifyOtpResult);
      mockRecoveryKeyStatus.mockResolvedValueOnce({ exists: false });
      mockTotpExists.mockRejectedValueOnce('Some error');

      await renderComponent();
      await act(async () => {
        await capturedProps!.verifyCode('12345678');
      });

      expect(capturedProps!.errorMessage).toBe('Unexpected error');
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('redirects to /reset_password with no options and renders nothing when state has no email', async () => {
      mockLocationState = { metricsContext: {} };

      await renderComponent();

      expect(mockNavigate.mock.calls).toStrictEqual([['/reset_password']]);
      expect(capturedProps).toBeUndefined();
    });
  });
});
