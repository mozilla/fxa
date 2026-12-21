/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  legacyNavigates,
  navigateCalls,
  renderInResetMachine,
} from '../../../lib/auth-machine/mocks';
import { MOCK_EMAIL, MOCK_KB, MOCK_RESET_TOKEN, MOCK_UID } from '../../mocks';
import { Integration } from '../../../models';
import { mockSensitiveDataClient as createMockSensitiveDataClient } from '../../../models/mocks';
import { mockOAuthNativeSigninIntegration } from '../../Signin/SigninTotpCode/mocks';
import { createMockSigninOAuthIntegration } from '../../Signin/mocks';
import { CompleteResetPasswordProps } from './interfaces';
import { createMockWebIntegration } from './mocks';
import CompleteResetPasswordContainer from './container';

let mockFlows: string[] = [];
const mockAlertBar = { success: jest.fn() };
const mockFtlMsgResolver = {
  getMsg: (_id: string, fallback: string) => fallback,
};
const mockAuthClient = {
  passwordForgotVerifyCode: jest.fn(),
  accountResetAuthPW: jest.fn(),
  resetPasswordWithRecoveryKey: jest.fn(),
};
const mockSensitiveDataClient = createMockSensitiveDataClient();
jest.mock('../../../models', () => ({
  __esModule: true,
  ...jest.requireActual('../../../models'),
  useAlertBar: () => mockAlertBar,
  useAuthClient: () => mockAuthClient,
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
  useFtlMsgResolver: () => mockFtlMsgResolver,
  useSensitiveDataClient: () => mockSensitiveDataClient,
}));

const mockNavigate = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigate,
}));

jest.mock('../../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: () => ({
    finishOAuthFlowHandler: jest.fn(),
    oAuthDataError: null,
  }),
}));

jest.mock('../../../lib/crypto/password-credentials', () => ({
  getNewPasswordCredentials: () =>
    Promise.resolve({ v1: { authPW: 'authPW', unwrapBKey: 'unwrapBKey' } }),
}));

jest.mock('../../../lib/recovery-key', () => ({
  createRecoveryKeyWithReauth: () => Promise.resolve(undefined),
}));

jest.mock('../../../lib/account-storage', () => ({
  updateBasicAccountData: jest.fn(),
  updateExtendedAccountState: jest.fn(),
}));

jest.mock('../../../lib/storage-utils', () => ({
  storeAccountData: jest.fn(),
}));

let capturedProps: CompleteResetPasswordProps;
jest.mock('.', () => {
  const Page = jest.requireActual('.').default;
  return (props: CompleteResetPasswordProps) => {
    capturedProps = props;
    return <Page {...props} />;
  };
});

const RESET_WITHOUT_KEY_STATE = {
  code: '1234567890',
  email: MOCK_EMAIL,
  token: 'tok',
  uid: MOCK_UID,
  recoveryKeyExists: true,
};

const RESET_WITH_KEY_STATE = {
  accountResetToken: MOCK_RESET_TOKEN,
  email: MOCK_EMAIL,
  emailToHashWith: 'original@example.com',
  estimatedSyncDeviceCount: 0,
  recoveryKeyId: 'recoveryKeyId',
  hasPasskey: false,
  hasPasskeyWraps: false,
};

const resetResponse = (sessionVerified: boolean) => ({
  uid: MOCK_UID,
  sessionToken: 'sessionToken',
  sessionVerified,
  keyFetchToken: 'keyFetchToken',
  unwrapBKey: 'unwrapBKey',
  authAt: 1_700_000_000,
});

const HEADING = {
  localizedSuccessBannerHeading: 'Your password has been reset.',
};
const KEY_DESCRIPTION = {
  localizedSuccessBannerDescription:
    'Don’t forget to generate a new account recovery key from your Mozilla account settings to prevent future sign-in issues.',
};

function render(
  integration: Integration,
  withKey: boolean,
  sessionVerified: boolean
) {
  mockAuthClient.passwordForgotVerifyCode.mockResolvedValue({
    accountResetToken: MOCK_RESET_TOKEN,
  });
  mockAuthClient.accountResetAuthPW.mockResolvedValue(
    resetResponse(sessionVerified)
  );
  mockAuthClient.resetPasswordWithRecoveryKey.mockResolvedValue(
    resetResponse(sessionVerified)
  );
  mockSensitiveDataClient.DecryptedRecoveryKeyData = withKey
    ? { kB: MOCK_KB }
    : undefined;
  renderInResetMachine(
    <CompleteResetPasswordContainer integration={integration} />,
    {
      navigate: mockNavigate,
      pathname: withKey
        ? '/account_recovery_reset_password'
        : '/complete_reset_password',
      state: withKey ? RESET_WITH_KEY_STATE : RESET_WITHOUT_KEY_STATE,
      env: { alertBar: mockAlertBar, ftlMsgResolver: mockFtlMsgResolver },
    }
  );
}

async function submit() {
  await act(async () => {
    await capturedProps.submitNewPassword('new password');
  });
}

beforeEach(() => {
  mockAlertBar.success.mockReset();
  mockNavigate.mockReset();
});

describe.each([
  ['off', []],
  ['on', ['reset']],
])('CompleteResetPasswordContainer, Web, reset flow %s', (_label, flows) => {
  beforeEach(() => {
    mockFlows = flows;
  });

  afterEach(() => {
    if (flows.length) expect(legacyNavigates(mockNavigate)).toEqual([]);
  });

  it('replaces to /signin with the banner after a reset without key and an unverified session', async () => {
    render(createMockWebIntegration({}), false, false);
    await submit();

    expect(navigateCalls(mockNavigate)).toEqual([
      [
        '/signin',
        {
          state: { email: MOCK_EMAIL, successBanner: HEADING },
          replace: true,
        },
      ],
    ]);
    expect(mockAlertBar.success).not.toHaveBeenCalled();
  });

  it('shows the success alert and replaces to /settings after a reset without key and a verified session', async () => {
    render(createMockWebIntegration({}), false, true);
    await submit();

    expect(mockAlertBar.success).toHaveBeenCalledWith(
      'Your password has been reset'
    );
    expect(navigateCalls(mockNavigate)).toEqual([
      ['/settings', { state: undefined, replace: true }],
    ]);
  });

  it('pushes /reset_password_with_recovery_key_verified with the original email after a reset with key and a verified session', async () => {
    render(createMockWebIntegration({}), true, true);
    await submit();

    expect(navigateCalls(mockNavigate)).toEqual([
      [
        '/reset_password_with_recovery_key_verified',
        { state: { email: 'original@example.com' }, replace: false },
      ],
    ]);
  });

  it('replaces to /signin with the key banner after a reset with key and an unverified session', async () => {
    render(createMockWebIntegration({}), true, false);
    await submit();

    expect(navigateCalls(mockNavigate)).toEqual([
      [
        '/signin',
        {
          state: {
            email: MOCK_EMAIL,
            successBanner: { ...HEADING, ...KEY_DESCRIPTION },
          },
          replace: true,
        },
      ],
    ]);
  });

  it('does not navigate after a reset with key on a Firefox mobile client', async () => {
    const integration = createMockWebIntegration({});
    jest.spyOn(integration, 'isFirefoxMobileClient').mockReturnValue(true);
    render(integration, true, true);
    await submit();

    expect(mockNavigate).not.toHaveBeenCalled();
  });
});

describe('CompleteResetPasswordContainer, reset flow on, not Web', () => {
  beforeEach(() => {
    mockFlows = ['reset'];
  });

  it.each([
    ['Sync', () => mockOAuthNativeSigninIntegration(true) as Integration],
    ['OAuth', () => createMockSigninOAuthIntegration() as Integration],
    [
      'Web Sync',
      () => {
        const integration = createMockWebIntegration({});
        jest.spyOn(integration, 'isSync').mockReturnValue(true);
        return integration;
      },
    ],
  ])(
    'runs the legacy navigate for a %s integration',
    async (_label, integration) => {
      render(integration(), false, false);
      await submit();

      expect(mockNavigate).toHaveBeenCalledTimes(1);
      expect(legacyNavigates(mockNavigate)).toEqual([
        [
          '/signin',
          {
            state: { email: MOCK_EMAIL, successBanner: HEADING },
            replace: true,
          },
        ],
      ]);
    }
  );
});

describe('CompleteResetPasswordContainer, reset flow on, use recovery key link', () => {
  it('pushes /account_recovery_confirm_key with the same state as the legacy link', async () => {
    mockFlows = ['reset'];
    render(createMockWebIntegration({}), false, false);

    await userEvent.click(
      screen.getByRole('link', { name: 'Use account recovery key' })
    );

    // The legacy link pushes with state={locationState}.
    expect(navigateCalls(mockNavigate)).toEqual([
      [
        '/account_recovery_confirm_key',
        { state: RESET_WITHOUT_KEY_STATE, replace: false },
      ],
    ]);
    expect(legacyNavigates(mockNavigate)).toEqual([]);
  });

  it('leaves a modified click to the link', async () => {
    mockFlows = ['reset'];
    render(createMockWebIntegration({}), false, false);
    const user = userEvent.setup();

    await user.keyboard('{Control>}');
    await user.click(
      screen.getByRole('link', { name: 'Use account recovery key' })
    );

    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
