/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  navigateCalls,
  renderInResetMachine,
  legacyNavigates,
} from '../../../lib/auth-machine/mocks';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { MOCK_EMAIL, MOCK_PASSWORD_CHANGE_TOKEN, MOCK_UID } from '../../mocks';
import ResetPasswordRecoveryChoiceContainer from './container';
import AuthClient from 'fxa-auth-client/lib/client';

let mockFlows: string[] = [];
const mockGetRecoveryCodesExist = jest.fn();
const mockRecoveryPhoneGet = jest.fn();
const mockSendCode = jest.fn();
const mockAuthClient = new AuthClient('http://localhost:9000', {
  keyStretchVersion: 2,
});
mockAuthClient.getRecoveryCodesExistWithPasswordForgotToken =
  mockGetRecoveryCodesExist;
mockAuthClient.recoveryPhoneGetWithPasswordForgotToken = mockRecoveryPhoneGet;
mockAuthClient.recoveryPhonePasswordResetSendCode = mockSendCode;
jest.mock('../../../models', () => {
  const { getDefault } = jest.requireActual('../../../lib/config');
  const config = getDefault();
  return {
    ...jest.requireActual('../../../models'),
    useAuthClient: () => mockAuthClient,
    useConfig: () => ({
      ...config,
      featureFlags: {
        ...config.featureFlags,
        authStateMachineFlows: mockFlows,
      },
    }),
  };
});

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    passwordReset: {
      backupChoiceView: jest.fn(),
      backupChoiceSubmit: jest.fn(),
    },
  },
}));

const mockNavigate = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigate,
}));

const LOCATION_STATE = {
  code: 'the-code',
  email: MOCK_EMAIL,
  emailToHashWith: MOCK_EMAIL,
  estimatedSyncDeviceCount: 2,
  recoveryKeyExists: false,
  token: MOCK_PASSWORD_CHANGE_TOKEN,
  uid: MOCK_UID,
};
const PHONE = { phoneNumber: '+15555551234', nationalFormat: '(555) 555-1234' };

function render(state: unknown = LOCATION_STATE) {
  renderInResetMachine(<ResetPasswordRecoveryChoiceContainer />, {
    navigate: mockNavigate,
    pathname: '/reset_password_totp_recovery_choice',
    state,
  });
}

describe.each([
  ['off', []],
  ['on', ['reset']],
])(
  'ResetPasswordRecoveryChoiceContainer with the reset flow %s',
  (_label, flows) => {
    afterEach(() => {
      if (flows.length) expect(legacyNavigates(mockNavigate)).toEqual([]);
    });

    beforeEach(() => {
      mockFlows = flows;
      mockNavigate.mockReset();
      mockGetRecoveryCodesExist.mockReset().mockResolvedValue({ count: 3 });
      mockRecoveryPhoneGet.mockReset().mockResolvedValue(PHONE);
      mockSendCode.mockReset().mockResolvedValue(true);
    });

    it('auto-sends a phone code and replaces to the phone page when there are no backup codes', async () => {
      mockGetRecoveryCodesExist.mockResolvedValue({ count: 0 });
      render();

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());

      expect(mockSendCode).toHaveBeenCalledWith(MOCK_PASSWORD_CHANGE_TOKEN);
      expect(navigateCalls(mockNavigate)).toEqual([
        [
          '/reset_password_recovery_phone',
          {
            state: {
              ...LOCATION_STATE,
              lastFourPhoneDigits: '1234',
              numBackupCodes: 0,
            },
            replace: true,
          },
        ],
      ]);
    });

    it('passes the send error to the phone page when the auto-send fails', async () => {
      mockGetRecoveryCodesExist.mockResolvedValue({ count: 0 });
      mockSendCode.mockRejectedValue(AuthUiErrors.SMS_SEND_RATE_LIMIT_EXCEEDED);
      render();

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());

      expect(navigateCalls(mockNavigate)).toEqual([
        [
          '/reset_password_recovery_phone',
          {
            state: {
              ...LOCATION_STATE,
              lastFourPhoneDigits: '1234',
              numBackupCodes: 0,
              sendError: AuthUiErrors.SMS_SEND_RATE_LIMIT_EXCEEDED,
            },
            replace: true,
          },
        ],
      ]);
    });

    it('replaces to the backup code page when the account has no recovery phone', async () => {
      mockRecoveryPhoneGet.mockResolvedValue({ exists: false });
      render();

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());

      expect(navigateCalls(mockNavigate)).toEqual([
        [
          '/confirm_backup_code_reset_password',
          { state: LOCATION_STATE, replace: true },
        ],
      ]);
    });

    it('replaces to the backup code page when both recovery method fetches fail', async () => {
      mockGetRecoveryCodesExist.mockRejectedValue(new Error('nope'));
      mockRecoveryPhoneGet.mockRejectedValue(new Error('nope'));
      render();

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());

      expect(navigateCalls(mockNavigate)).toEqual([
        [
          '/confirm_backup_code_reset_password',
          { state: LOCATION_STATE, replace: true },
        ],
      ]);
    });

    it('pushes /reset_password when a recovery method fetch rejects with INVALID_TOKEN', async () => {
      mockGetRecoveryCodesExist.mockRejectedValue(AuthUiErrors.INVALID_TOKEN);
      render();

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());

      expect(navigateCalls(mockNavigate)).toEqual([
        ['/reset_password', { replace: false }],
      ]);
    });

    it('pushes /reset_password when the page has no token', async () => {
      render({});

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());

      expect(mockNavigate).toHaveBeenCalledWith('/reset_password');
      // The missing-state guard stays legacy with the flag on.
      mockNavigate.mockClear();
    });

    it('pushes the phone page after the user chooses the phone and the code is sent', async () => {
      const user = userEvent.setup();
      render();

      await user.click(await screen.findByLabelText(/Recovery phone/));
      await user.click(screen.getByRole('button', { name: 'Continue' }));

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
      expect(mockSendCode).toHaveBeenCalledWith(MOCK_PASSWORD_CHANGE_TOKEN);
      expect(navigateCalls(mockNavigate)).toEqual([
        [
          '/reset_password_recovery_phone',
          {
            state: {
              ...LOCATION_STATE,
              lastFourPhoneDigits: '1234',
              numBackupCodes: 3,
            },
            replace: false,
          },
        ],
      ]);
    });

    it('stays and does not navigate when the chosen phone send fails', async () => {
      const user = userEvent.setup();
      mockSendCode.mockRejectedValue(AuthUiErrors.SMS_SEND_RATE_LIMIT_EXCEEDED);
      render();

      await user.click(await screen.findByLabelText(/Recovery phone/));
      await user.click(screen.getByRole('button', { name: 'Continue' }));

      expect(
        await screen.findByText(
          'There was a problem sending a code to your recovery phone'
        )
      ).toBeInTheDocument();
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('pushes the backup code page after the user chooses backup codes', async () => {
      const user = userEvent.setup();
      render();

      await user.click(
        await screen.findByLabelText(/Backup authentication codes/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
      expect(navigateCalls(mockNavigate)).toEqual([
        [
          '/confirm_backup_code_reset_password',
          { state: LOCATION_STATE, replace: false },
        ],
      ]);
    });
  }
);
