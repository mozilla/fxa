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
import ConfirmBackupCodeResetPasswordContainer from './container';
import { ConfirmBackupCodeResetPasswordProps } from '.';

let mockFlows: string[] = [];
const mockConsumeRecoveryCode = jest.fn();
jest.mock('../../../models', () => ({
  __esModule: true,
  useAuthClient: () => ({
    consumeRecoveryCodeWithPasswordForgotToken: mockConsumeRecoveryCode,
  }),
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
  useFtlMsgResolver: () => ({
    getMsg: (_id: string, fallback: string) => fallback,
  }),
}));

const mockNavigate = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigate,
}));

let capturedProps: ConfirmBackupCodeResetPasswordProps;
jest.mock('.', () => (props: ConfirmBackupCodeResetPasswordProps) => {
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
  hasPasskey: true,
  hasPasskeyWraps: false,
};

describe.each([
  ['off', []],
  ['on', ['reset']],
])(
  'ConfirmBackupCodeResetPasswordContainer with the reset flow %s',
  (_label, flows) => {
    afterEach(() => {
      if (flows.length) expect(legacyNavigates(mockNavigate)).toEqual([]);
    });

    beforeEach(() => {
      mockFlows = flows;
      mockConsumeRecoveryCode.mockReset();
      mockNavigate.mockReset();
      renderInResetMachine(
        <ConfirmBackupCodeResetPasswordContainer
          integration={mockIntegration}
        />,
        {
          navigate: mockNavigate,
          pathname: '/confirm_backup_code_reset_password',
          state: LOCATION_STATE,
        }
      );
    });

    it('replaces to /complete_reset_password when the backup code is consumed', async () => {
      mockConsumeRecoveryCode.mockResolvedValueOnce({ remaining: 3 });

      await act(async () => {
        await capturedProps.verifyBackupCode('abcd1234');
      });

      expect(mockConsumeRecoveryCode).toHaveBeenCalledWith(
        MOCK_PASSWORD_CHANGE_TOKEN,
        'abcd1234'
      );
      expect(navigateCalls(mockNavigate)).toEqual([
        ['/complete_reset_password', { state: LOCATION_STATE, replace: true }],
      ]);
    });

    it('shows an error and does not navigate when the backup code is rejected', async () => {
      mockConsumeRecoveryCode.mockRejectedValueOnce(new Error('nope'));

      await act(async () => {
        await capturedProps.verifyBackupCode('abcd1234');
      });

      expect(mockNavigate).not.toHaveBeenCalled();
      expect(capturedProps.codeErrorMessage).toBe('Unexpected error');
    });
  }
);

it.each([
  { when: 'the user leaves the page', drop: leavePage, events: [] },
  {
    when: 'the state changes',
    drop: () => moveMachine({ type: 'RESET_2FA_OK' }),
    events: ['RESET_2FA_OK', 'RESET_2FA_OK'],
  },
])(
  'navigates once as with the flow off when $when before the backup code is consumed',
  async ({ drop, events }) => {
    const { off, on } = await runResetWithDrop({
      navigate: mockNavigate,
      setFlows: (flows) => (mockFlows = flows),
      ui: (
        <ConfirmBackupCodeResetPasswordContainer
          integration={mockIntegration}
        />
      ),
      pathname: '/confirm_backup_code_reset_password',
      state: LOCATION_STATE,
      request: mockConsumeRecoveryCode,
      response: { remaining: 3 },
      submit: () => capturedProps.verifyBackupCode('abcd1234'),
      drop,
    });

    expect(off.legacy).toEqual([
      ['/complete_reset_password', { state: LOCATION_STATE, replace: true }],
    ]);
    expect(on).toEqual({ legacy: off.legacy, events });
  }
);
