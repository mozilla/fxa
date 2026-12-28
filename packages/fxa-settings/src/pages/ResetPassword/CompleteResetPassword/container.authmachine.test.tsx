/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, cleanup, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, Route, Routes } from 'react-router';
import {
  definedArgs,
  leavePage,
  legacyNavigates,
  navigateCalls,
  renderInResetMachine,
} from '../../../lib/auth-machine/mocks';
import { MOCK_EMAIL, MOCK_KB, MOCK_RESET_TOKEN, MOCK_UID } from '../../mocks';
import { Integration } from '../../../models';
import { mockSensitiveDataClient as createMockSensitiveDataClient } from '../../../models/mocks';
import { RESET_DONE, resetSlice } from '../../../lib/auth-machine/reset-slice';
import firefox from '../../../lib/channels/firefox';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { storeAccountData } from '../../../lib/storage-utils';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeIntegration,
} from '../../Signin/mocks';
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

const mockFinishOAuthFlowHandler = jest.fn();
jest.mock('../../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: () => ({
    finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
    oAuthDataError: null,
  }),
}));

jest.mock('../../../lib/crypto/password-credentials', () => ({
  getNewPasswordCredentials: () =>
    Promise.resolve({ v1: { authPW: 'authPW', unwrapBKey: 'unwrapBKey' } }),
}));

const mockCreateRecoveryKey = jest.fn();
jest.mock('../../../lib/recovery-key', () => ({
  createRecoveryKeyWithReauth: () => mockCreateRecoveryKey(),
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
    <>
      <Link to="/signin">Leave page</Link>
      <Link to="/complete_reset_password" state={RESET_WITHOUT_KEY_STATE}>
        Back
      </Link>
      <Routes>
        {['/complete_reset_password', '/account_recovery_reset_password'].map(
          (path) => (
            <Route
              key={path}
              path={path}
              element={
                <CompleteResetPasswordContainer integration={integration} />
              }
            />
          )
        )}
        <Route path="*" element={null} />
      </Routes>
    </>,
    {
      navigate: mockNavigate,
      pathname: withKey
        ? '/account_recovery_reset_password'
        : '/complete_reset_password',
      state: withKey ? RESET_WITH_KEY_STATE : RESET_WITHOUT_KEY_STATE,
      env: {
        alertBar: mockAlertBar,
        ftlMsgResolver: mockFtlMsgResolver,
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
        firefox,
        integration,
      },
    }
  );
}

const clickLink = (name: string) =>
  userEvent.click(screen.getByRole('link', { name }));

/** Both routes keep one container instance, as in the app. */
async function goBackToResetWithoutKey() {
  const input = screen.getByLabelText('New password');
  await clickLink('Back');
  expect(capturedProps.hasConfirmedRecoveryKey).toBe(false);
  expect(screen.getByLabelText('New password')).toBe(input);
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

  it('replaces to /reset_password_with_recovery_key_verified with the original email after a reset with key and a verified session', async () => {
    render(createMockWebIntegration({}), true, true);
    await submit();

    expect(navigateCalls(mockNavigate)).toEqual([
      [
        '/reset_password_with_recovery_key_verified',
        { state: { email: 'original@example.com' }, replace: true },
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

describe('CompleteResetPasswordContainer, Sync and OAuth completion effects', () => {
  const OAUTH_RESULT = {
    code: 'code',
    redirect: 'https://rp.example.com/',
    state: 'state',
    scope: 'scope',
  };
  const syncV3 = () => {
    const integration = createMockWebIntegration({});
    jest.spyOn(integration, 'isSync').mockReturnValue(true);
    return integration as Integration;
  };
  const syncOAuth = () =>
    createMockSigninOAuthNativeIntegration() as Integration;
  const syncMobile = () =>
    createMockSigninOAuthNativeIntegration({ isMobile: true }) as Integration;
  const relay = () =>
    createMockSigninOAuthNativeIntegration({
      service: 'relay',
      isSync: false,
    }) as Integration;
  const relier = () => createMockSigninOAuthIntegration() as Integration;

  let send: jest.SpyInstance;
  beforeEach(() => {
    send = jest.spyOn(firefox, 'send').mockImplementation();
    mockCreateRecoveryKey.mockResolvedValue(new Uint8Array([1]));
  });
  afterEach(() => send.mockRestore());

  /** Submits with the flow off or on, and returns the outside calls in order. */
  async function run(
    flows: string[],
    integration: Integration,
    withKey: boolean,
    sessionVerified: boolean
  ) {
    const spies = {
      storeAccountData: storeAccountData as jest.Mock,
      createRecoveryKey: mockCreateRecoveryKey,
      send,
      finishOAuth: mockFinishOAuthFlowHandler,
      alert: mockAlertBar.success,
      navigate: mockNavigate,
    };
    Object.values(spies).forEach((spy) => spy.mockClear());
    mockSensitiveDataClient.AccountResetData = undefined;
    mockFlows = flows;
    const reduce = jest.spyOn(resetSlice, 'reduce');
    render(integration, withKey, sessionVerified);
    await submit();
    const events = reduce.mock.calls.map(([, { type }]) => type);
    reduce.mockRestore();

    const calls = Object.entries(spies)
      .flatMap(([name, { mock }]) =>
        mock.calls.map((args, i) => ({
          name: name === 'send' ? String(args[0]) : name,
          order: mock.invocationCallOrder[i],
        }))
      )
      .sort((a, b) => a.order - b.order)
      .map(({ name }) => name);
    const result = {
      calls,
      messages: send.mock.calls.map((args) => [...args]),
      finishArgs: mockFinishOAuthFlowHandler.mock.calls.map(definedArgs),
      navigates: navigateCalls(mockNavigate),
      accountResetData: mockSensitiveDataClient.AccountResetData,
      banner: capturedProps.errorMessage,
    };
    if (flows.length) {
      expect(legacyNavigates(mockNavigate)).toEqual([]);
      // A mobile reset with key does not navigate, so only the machine shows which path ran.
      expect(events.includes('RESET_SESSION_VERIFIED')).toBe(sessionVerified);
      expect(events).toContain('PASSWORD_RESET_OK');
      expect(document.documentElement.dataset.authMachineState).toBe(
        RESET_DONE
      );
    }
    cleanup();
    return result;
  }

  const LOGIN = 'fxaccounts:login';
  const OAUTH_LOGIN = 'fxaccounts:oauth_login';
  const OAUTH_EFFECTS = [LOGIN, 'finishOAuth', OAUTH_LOGIN];

  it.each<[string, () => Integration, boolean, boolean, string[]]>([
    ['Sync v3', syncV3, false, true, [LOGIN, 'alert', 'navigate']],
    [
      'Sync OAuth',
      syncOAuth,
      false,
      true,
      [...OAUTH_EFFECTS, 'alert', 'navigate'],
    ],
    [
      'Sync mobile',
      syncMobile,
      false,
      true,
      [...OAUTH_EFFECTS, 'alert', 'navigate'],
    ],
    [
      'Firefox non-Sync',
      relay,
      false,
      true,
      [...OAUTH_EFFECTS, 'alert', 'navigate'],
    ],
    ['OAuth web relier', relier, false, true, ['navigate']],
    ['Sync v3 with key', syncV3, true, true, [LOGIN, 'navigate']],
    [
      'Sync OAuth with key',
      syncOAuth,
      true,
      true,
      [...OAUTH_EFFECTS, 'navigate'],
    ],
    [
      'Firefox non-Sync with key',
      relay,
      true,
      true,
      [...OAUTH_EFFECTS, 'navigate'],
    ],
    ['OAuth web relier with key', relier, true, true, ['navigate']],
    ['Sync mobile with key', syncMobile, true, true, OAUTH_EFFECTS],
    ['unverified Sync OAuth', syncOAuth, false, false, ['navigate']],
    ['unverified Sync OAuth with key', syncOAuth, true, false, ['navigate']],
    ['unverified Sync mobile with key', syncMobile, true, false, []],
  ])(
    '%s runs the same effects with the flow off and on',
    async (_label, integration, withKey, sessionVerified, effects) => {
      mockFinishOAuthFlowHandler.mockResolvedValue(OAUTH_RESULT);
      const args = [integration(), withKey, sessionVerified] as const;
      const off = await run([], ...args);
      const on = await run(['reset'], ...args);

      expect(on.calls.filter((name) => name !== 'createRecoveryKey')).toEqual([
        ...(sessionVerified ? ['storeAccountData'] : []),
        ...effects,
      ]);
      expect(on).toEqual(off);
    }
  );

  it.each([
    ['Sync v3', syncV3, [LOGIN]],
    ['Sync OAuth', syncOAuth, OAUTH_EFFECTS],
  ])(
    '%s sends the login messages before it makes the new recovery key',
    async (_label, integration, effects) => {
      mockFinishOAuthFlowHandler.mockResolvedValue(OAUTH_RESULT);
      const { calls } = await run(['reset'], integration(), true, true);

      expect(calls).toEqual([
        'storeAccountData',
        ...effects,
        'createRecoveryKey',
        'navigate',
      ]);
    }
  );

  it.each([
    ['Sync OAuth', syncOAuth, false, '/settings'],
    [
      'Sync OAuth with key',
      syncOAuth,
      true,
      '/reset_password_with_recovery_key_verified',
    ],
    ['Sync mobile with key', syncMobile, true, undefined],
  ])(
    '%s shows the banner, sends no oauth_login and still navigates when the OAuth finish fails',
    async (_label, integration, withKey, path) => {
      mockFinishOAuthFlowHandler.mockResolvedValue({
        error: AuthUiErrors.UNEXPECTED_ERROR,
      });
      const off = await run([], integration(), withKey, true);
      const on = await run(['reset'], integration(), withKey, true);

      expect(on.banner).toBeTruthy();
      expect(on.messages.map(([command]) => command)).toEqual([LOGIN]);
      expect(on.navigates[0]?.[0]).toBe(path);
      expect(on).toEqual(off);
    }
  );

  it.each([
    ['leaves during the reset request', false, 'accountResetAuthPW', leavePage],
    [
      'leaves during the reset request with key',
      true,
      'resetPasswordWithRecoveryKey',
      leavePage,
    ],
    [
      'leaves during the new key creation',
      true,
      'createRecoveryKey',
      leavePage,
    ],
    [
      'goes Back to the reset without key during the reset request with key',
      true,
      'resetPasswordWithRecoveryKey',
      goBackToResetWithoutKey,
    ],
    // The mocked navigate keeps the page mounted, as a slow lazy route does.
    [
      'opens the recovery key link during the reset request',
      false,
      'accountResetAuthPW',
      () => clickLink('Use account recovery key'),
    ],
  ] as const)(
    'finishes the reset as the legacy code does when the user %s',
    async (_label, withKey, pendingCall, leave) => {
      mockFinishOAuthFlowHandler.mockResolvedValue(OAUTH_RESULT);
      const leaveDuringSubmit = async (flows: string[]) => {
        send.mockClear();
        mockNavigate.mockClear();
        mockFlows = flows;
        render(syncOAuth(), withKey, true);
        let finish: () => void = () => {};
        const pending = new Promise((resolve) => {
          finish = () =>
            resolve(
              pendingCall === 'createRecoveryKey'
                ? new Uint8Array([1])
                : resetResponse(true)
            );
        });
        (pendingCall === 'createRecoveryKey'
          ? mockCreateRecoveryKey
          : mockAuthClient[pendingCall]
        ).mockReturnValue(pending);
        let submitted: unknown;
        await act(async () => {
          submitted = capturedProps.submitNewPassword('new password');
        });
        await leave();
        // The link itself navigates through the mock only with the flow on.
        mockNavigate.mockClear();
        await act(async () => {
          finish();
          await submitted;
        });
        cleanup();
        return {
          messages: send.mock.calls.map((args) => [...args]),
          navigates: navigateCalls(mockNavigate),
        };
      };
      const off = await leaveDuringSubmit([]);
      const on = await leaveDuringSubmit(['reset']);

      expect(off.messages.map(([command]) => command)).toEqual([
        LOGIN,
        OAUTH_LOGIN,
      ]);
      expect(on).toEqual(off);
    }
  );

  it('sends the keys in the login message only without OAuth', async () => {
    mockFinishOAuthFlowHandler.mockResolvedValue(OAUTH_RESULT);
    const v3 = await run(['reset'], syncV3(), false, true);
    const oauth = await run(['reset'], syncOAuth(), false, true);
    const keys = { keyFetchToken: 'keyFetchToken', unwrapBKey: 'unwrapBKey' };

    expect(v3.messages[0][1]).toMatchObject(keys);
    expect(oauth.messages[0][1]).not.toHaveProperty('keyFetchToken');
    expect(oauth.messages[0][1]).not.toHaveProperty('unwrapBKey');
  });

  it('keeps the keys for the relier confirmation page', async () => {
    const { navigates, accountResetData } = await run(
      ['reset'],
      relier(),
      false,
      true
    );

    expect(navigates).toEqual([
      ['/reset_password_verified', { state: undefined, replace: true }],
    ]);
    expect(accountResetData).toEqual({
      keyFetchToken: 'keyFetchToken',
      unwrapBKey: 'unwrapBKey',
    });
  });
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
