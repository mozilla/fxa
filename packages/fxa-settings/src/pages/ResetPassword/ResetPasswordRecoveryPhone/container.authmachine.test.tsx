/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act } from '@testing-library/react';
import {
  navigateCalls,
  renderInResetMachine,
  legacyNavigates,
} from '../../../lib/auth-machine/mocks';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { MOCK_EMAIL, MOCK_PASSWORD_CHANGE_TOKEN, MOCK_UID } from '../../mocks';
import { ResetPasswordIntegration } from '../interfaces';
import ResetPasswordRecoveryPhoneContainer from './container';
import { ResetPasswordRecoveryPhoneProps } from './interfaces';

let mockFlows: string[] = [];
const mockConfirm = jest.fn();
jest.mock('../../../models', () => ({
  __esModule: true,
  useAuthClient: () => ({ recoveryPhoneResetPasswordConfirm: mockConfirm }),
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
}));

const mockNavigate = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigate,
}));

let capturedProps: ResetPasswordRecoveryPhoneProps;
jest.mock('.', () => (props: ResetPasswordRecoveryPhoneProps) => {
  capturedProps = props;
  return null;
});

const mockIntegration: ResetPasswordIntegration = {
  isSync: () => false,
  getCmsInfo: () => undefined,
};

const LOCATION_STATE = {
  code: 'the-code',
  email: MOCK_EMAIL,
  emailToHashWith: MOCK_EMAIL,
  estimatedSyncDeviceCount: 2,
  recoveryKeyExists: false,
  token: MOCK_PASSWORD_CHANGE_TOKEN,
  uid: MOCK_UID,
  lastFourPhoneDigits: '1234',
  numBackupCodes: 0,
};

describe.each([
  ['off', []],
  ['on', ['reset']],
])(
  'ResetPasswordRecoveryPhoneContainer with the reset flow %s',
  (_label, flows) => {
    afterEach(() => {
      if (flows.length) expect(legacyNavigates(mockNavigate)).toEqual([]);
    });

    beforeEach(() => {
      mockFlows = flows;
      mockConfirm.mockReset();
      mockNavigate.mockReset();
      renderInResetMachine(
        <ResetPasswordRecoveryPhoneContainer integration={mockIntegration} />,
        {
          navigate: mockNavigate,
          pathname: '/reset_password_recovery_phone',
          state: LOCATION_STATE,
        }
      );
    });

    it('replaces to /complete_reset_password with the whole state when the phone code is valid', async () => {
      mockConfirm.mockResolvedValueOnce({});

      await act(async () => {
        await capturedProps.verifyCode('123456');
      });

      expect(mockConfirm).toHaveBeenCalledWith(
        MOCK_PASSWORD_CHANGE_TOKEN,
        '123456'
      );
      expect(navigateCalls(mockNavigate)).toEqual([
        ['/complete_reset_password', { state: LOCATION_STATE, replace: true }],
      ]);
    });

    it('returns the handled error and does not navigate when the phone code is rejected', async () => {
      mockConfirm.mockRejectedValueOnce(AuthUiErrors.INVALID_OTP_CODE);

      let result: unknown;
      await act(async () => {
        result = await capturedProps.verifyCode('000000');
      });

      expect(mockNavigate).not.toHaveBeenCalled();
      expect(result).toMatchObject({
        errno: AuthUiErrors.INVALID_OTP_CODE.errno,
      });
    });
  }
);
