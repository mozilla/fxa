/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  leavePage,
  legacyNavigates,
  moveMachine,
  navigateCalls,
  renderInResetMachine,
  runResetWithDrop,
} from '../../../lib/auth-machine/mocks';
import {
  MOCK_EMAIL,
  MOCK_KB,
  MOCK_RECOVERY_KEY,
  MOCK_RESET_TOKEN,
  MOCK_UID,
} from '../../mocks';
import { ResetPasswordIntegration } from '../interfaces';
import { AccountRecoveryConfirmKeyProps } from './interfaces';
import AccountRecoveryConfirmKeyContainer from './container';

let mockFlows: string[] = [];
const mockPasswordForgotVerifyCode = jest.fn();
const mockGetRecoveryKey = jest.fn();
const mockSensitiveDataClient: Record<string, unknown> = {};
jest.mock('../../../models/hooks', () => ({
  useAuthClient: () => ({
    passwordForgotVerifyCode: mockPasswordForgotVerifyCode,
    getRecoveryKey: mockGetRecoveryKey,
  }),
  useFtlMsgResolver: () => ({
    getMsg: (_id: string, fallback: string) => fallback,
  }),
  useSensitiveDataClient: () => mockSensitiveDataClient,
  useConfig: () => mockConfig(),
}));

const mockConfig = () => ({
  featureFlags: { authStateMachineFlows: mockFlows },
});
jest.mock('../../../models', () => ({
  useConfig: () => mockConfig(),
}));

jest.mock('fxa-auth-client/lib/recoveryKey', () => ({
  getRecoveryKeyIdByUid: jest.fn().mockResolvedValue('recoveryKeyId'),
  decryptRecoveryKeyData: jest.fn(async () => ({ kB: MOCK_KB })),
}));

const mockNavigate = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigate,
}));

let capturedProps: AccountRecoveryConfirmKeyProps;
jest.mock('.', () => {
  const Page = jest.requireActual('.').default;
  return (props: AccountRecoveryConfirmKeyProps) => {
    capturedProps = props;
    return <Page {...props} />;
  };
});

const mockIntegration: ResetPasswordIntegration = {
  isSync: () => false,
  getCmsInfo: () => undefined,
};

const LOCATION_STATE = {
  code: 'code123',
  email: MOCK_EMAIL,
  emailToHashWith: MOCK_EMAIL,
  estimatedSyncDeviceCount: 2,
  recoveryKeyExists: true,
  recoveryKeyHint: 'in the drawer',
  token: 'passwordForgotToken',
  uid: MOCK_UID,
  hasPasskey: true,
  hasPasskeyWraps: false,
};

// The state the legacy lost-key <Link> pushes; totpExists is not handed on.
const LOST_KEY_STATE = {
  accountResetToken: '',
  code: 'code123',
  email: MOCK_EMAIL,
  emailToHashWith: MOCK_EMAIL,
  estimatedSyncDeviceCount: 2,
  recoveryKeyExists: true,
  recoveryKeyHint: 'in the drawer',
  token: 'passwordForgotToken',
  uid: MOCK_UID,
  hasPasskey: true,
  hasPasskeyWraps: false,
};

function render(totpExists = false) {
  renderInResetMachine(
    <AccountRecoveryConfirmKeyContainer integration={mockIntegration} />,
    {
      navigate: mockNavigate,
      pathname: '/account_recovery_confirm_key',
      state: { ...LOCATION_STATE, totpExists },
    }
  );
}

beforeEach(() => {
  mockNavigate.mockReset();
  mockPasswordForgotVerifyCode.mockResolvedValue({
    accountResetToken: MOCK_RESET_TOKEN,
  });
  mockGetRecoveryKey.mockResolvedValue({ recoveryData: 'recoveryData' });
});

describe.each([
  ['off', []],
  ['on', ['reset']],
])(
  'AccountRecoveryConfirmKeyContainer with the reset flow %s',
  (_label, flows) => {
    beforeEach(() => {
      mockFlows = flows;
      render();
    });

    afterEach(() => {
      if (flows.length) expect(legacyNavigates(mockNavigate)).toEqual([]);
    });

    it('replaces to /account_recovery_reset_password when the key is accepted', async () => {
      await act(async () => {
        await capturedProps.verifyRecoveryKey(MOCK_RECOVERY_KEY);
      });

      expect(navigateCalls(mockNavigate)).toEqual([
        [
          '/account_recovery_reset_password',
          {
            state: {
              accountResetToken: MOCK_RESET_TOKEN,
              email: MOCK_EMAIL,
              emailToHashWith: MOCK_EMAIL,
              estimatedSyncDeviceCount: 2,
              recoveryKeyId: 'recoveryKeyId',
              hasPasskey: true,
              hasPasskeyWraps: false,
              // The machine keeps kB out of history state; the next page reads sensitiveDataClient.
              ...(!flows.length && { kB: MOCK_KB }),
            },
            replace: true,
          },
        ],
      ]);
      expect(mockSensitiveDataClient.DecryptedRecoveryKeyData).toEqual({
        kB: MOCK_KB,
      });
    });

    it('shows an error and does not navigate when the key is rejected', async () => {
      mockGetRecoveryKey.mockRejectedValueOnce(new Error('nope'));

      await act(async () => {
        await capturedProps.verifyRecoveryKey(MOCK_RECOVERY_KEY);
      });

      expect(mockNavigate).not.toHaveBeenCalled();
      expect(capturedProps.errorMessage).toBe('Unexpected error');
    });
  }
);

describe('AccountRecoveryConfirmKeyContainer with the reset flow on, lost key link', () => {
  beforeEach(() => {
    mockFlows = ['reset'];
  });

  it.each([
    [true, '/confirm_totp_reset_password'],
    [false, '/complete_reset_password'],
  ])(
    'with totpExists=%s pushes %s with the same state as the legacy link',
    async (totpExists, to) => {
      render(totpExists);

      await userEvent.click(
        screen.getByRole('link', {
          name: 'Can’t find your account recovery key?',
        })
      );

      expect(navigateCalls(mockNavigate)).toEqual([
        [to, { state: LOST_KEY_STATE, replace: false }],
      ]);
      expect(legacyNavigates(mockNavigate)).toEqual([]);
    }
  );

  it('leaves a modified click to the link', async () => {
    render();
    const user = userEvent.setup();

    await user.keyboard('{Control>}');
    await user.click(
      screen.getByRole('link', {
        name: 'Can’t find your account recovery key?',
      })
    );

    expect(mockNavigate).not.toHaveBeenCalled();
  });
});

it.each([
  { when: 'the user leaves the page', drop: leavePage, events: [] },
  {
    when: 'the state changes',
    drop: () => moveMachine({ type: 'RECOVERY_KEY_LOST' }),
    events: ['RECOVERY_KEY_LOST', 'RECOVERY_KEY_OK'],
  },
])(
  'navigates once as with the flow off when $when before the key is accepted',
  async ({ drop, events }) => {
    const { off, on } = await runResetWithDrop({
      navigate: mockNavigate,
      setFlows: (flows) => (mockFlows = flows),
      ui: <AccountRecoveryConfirmKeyContainer integration={mockIntegration} />,
      pathname: '/account_recovery_confirm_key',
      state: LOCATION_STATE,
      request: mockGetRecoveryKey,
      response: { recoveryData: 'recoveryData' },
      submit: () => capturedProps.verifyRecoveryKey(MOCK_RECOVERY_KEY),
      drop,
    });

    expect(off.legacy).toEqual([
      [
        '/account_recovery_reset_password',
        {
          state: {
            accountResetToken: MOCK_RESET_TOKEN,
            email: MOCK_EMAIL,
            emailToHashWith: MOCK_EMAIL,
            estimatedSyncDeviceCount: 2,
            kB: MOCK_KB,
            recoveryKeyId: 'recoveryKeyId',
            hasPasskey: true,
            hasPasskeyWraps: false,
          },
          replace: true,
        },
      ],
    ]);
    expect(on).toEqual({ legacy: off.legacy, events });
  }
);
