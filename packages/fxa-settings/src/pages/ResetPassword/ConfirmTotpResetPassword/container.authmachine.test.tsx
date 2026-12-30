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
import ConfirmTotpResetPasswordContainer from './container';
import { ConfirmTotpResetPasswordProps } from '.';

let mockFlows: string[] = [];
const mockCheckTotp = jest.fn();
jest.mock('../../../models', () => ({
  __esModule: true,
  useAuthClient: () => ({
    checkTotpTokenCodeWithPasswordForgotToken: mockCheckTotp,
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

let capturedProps: ConfirmTotpResetPasswordProps;
jest.mock('.', () => (props: ConfirmTotpResetPasswordProps) => {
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
  'ConfirmTotpResetPasswordContainer with the reset flow %s',
  (_label, flows) => {
    afterEach(() => {
      if (flows.length) expect(legacyNavigates(mockNavigate)).toEqual([]);
    });

    beforeEach(() => {
      mockFlows = flows;
      mockCheckTotp.mockReset();
      mockNavigate.mockReset();
      renderInResetMachine(
        <ConfirmTotpResetPasswordContainer integration={mockIntegration} />,
        {
          navigate: mockNavigate,
          pathname: '/confirm_totp_reset_password',
          state: LOCATION_STATE,
        }
      );
    });

    it('replaces to /complete_reset_password when the TOTP code is valid', async () => {
      mockCheckTotp.mockResolvedValueOnce({ success: true });

      await act(async () => {
        await capturedProps.verifyCode('123456');
      });

      expect(navigateCalls(mockNavigate)).toEqual([
        ['/complete_reset_password', { state: LOCATION_STATE, replace: true }],
      ]);
    });

    it('shows an error and does not navigate when the TOTP code is invalid', async () => {
      mockCheckTotp.mockResolvedValueOnce({ success: false });

      await act(async () => {
        await capturedProps.verifyCode('000000');
      });

      expect(mockNavigate).not.toHaveBeenCalled();
      expect(capturedProps.codeErrorMessage).toBe('Valid code required');
    });

    it('shows an error and does not navigate when the TOTP check rejects', async () => {
      mockCheckTotp.mockRejectedValueOnce(new Error('nope'));

      await act(async () => {
        await capturedProps.verifyCode('123456');
      });

      expect(mockNavigate).not.toHaveBeenCalled();
      expect(capturedProps.codeErrorMessage).toBe('Unexpected error');
    });

    it('pushes /reset_password_totp_recovery_choice on trouble with the code', async () => {
      await act(async () => {
        await capturedProps.onTroubleWithCode();
      });

      expect(navigateCalls(mockNavigate)).toEqual([
        [
          '/reset_password_totp_recovery_choice',
          { state: LOCATION_STATE, replace: false },
        ],
      ]);
    });
  }
);

describe('ConfirmTotpResetPasswordContainer when the machine drops the event', () => {
  const run = (
    overrides: Pick<
      Parameters<typeof runResetWithDrop>[0],
      'request' | 'response' | 'submit' | 'drop'
    >
  ) =>
    runResetWithDrop({
      navigate: mockNavigate,
      setFlows: (flows) => (mockFlows = flows),
      ui: <ConfirmTotpResetPasswordContainer integration={mockIntegration} />,
      pathname: '/confirm_totp_reset_password',
      state: LOCATION_STATE,
      ...overrides,
    });

  const DROPS = [
    { when: 'the user leaves the page', drop: leavePage, sent: false },
    {
      when: 'the state changes',
      drop: () => moveMachine({ type: 'USE_DIFFERENT_ACCOUNT' }),
      sent: true,
    },
  ];

  it.each(DROPS)(
    'navigates once as with the flow off when $when before the code is checked',
    async ({ drop, sent }) => {
      const { off, on } = await run({
        request: mockCheckTotp,
        response: { success: true },
        submit: () => capturedProps.verifyCode('123456'),
        drop,
      });

      expect(off.legacy).toEqual([
        ['/complete_reset_password', { state: LOCATION_STATE, replace: true }],
      ]);
      expect(on).toEqual({
        legacy: off.legacy,
        events: sent ? ['USE_DIFFERENT_ACCOUNT', 'RESET_2FA_OK'] : [],
      });
    }
  );

  it.each(DROPS)(
    'opens the recovery choice once as with the flow off when $when before the trouble link runs',
    async ({ drop, sent }) => {
      const { off, on } = await run({
        submit: async () => capturedProps.onTroubleWithCode(),
        drop,
      });

      expect(off.legacy).toEqual([
        [
          '/reset_password_totp_recovery_choice',
          { state: LOCATION_STATE, replace: false },
        ],
      ]);
      expect(on).toEqual({
        legacy: off.legacy,
        events: sent ? ['USE_DIFFERENT_ACCOUNT', 'TROUBLE_WITH_CODE'] : [],
      });
    }
  );
});
