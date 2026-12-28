/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act } from '@testing-library/react';
import * as ReactUtilsModule from 'fxa-react/lib/utils';
import {
  definedArgs,
  legacyNavigates,
  navigateCalls,
  renderInResetMachine,
} from '../../../lib/auth-machine/mocks';
import { Integration, IntegrationType } from '../../../models';
import {
  MOCK_EMAIL,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
} from '../../mocks';
import ResetPasswordWithRecoveryKeyVerifiedContainer from './container';

let mockFlows: string[] = [];
const mockAlertBar = { success: jest.fn() };
const mockFtlMsgResolver = {
  getMsg: (_id: string, fallback: string) => fallback,
};
let mockSensitiveDataClient: Record<string, unknown> = {};
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAlertBar: () => mockAlertBar,
  useAuthClient: () => ({}),
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
  useFtlMsgResolver: () => mockFtlMsgResolver,
  useSensitiveDataClient: () => mockSensitiveDataClient,
}));

const STORED_ACCOUNT = {
  uid: MOCK_UID,
  sessionToken: MOCK_SESSION_TOKEN,
  email: MOCK_EMAIL,
};
let mockStoredAccount: Record<string, string | undefined>;
jest.mock('../../../lib/cache', () => ({
  ...jest.requireActual('../../../lib/cache'),
  currentAccount: () => mockStoredAccount,
}));

const mockFinishOAuthFlowHandler = jest.fn();
jest.mock('../../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: () => ({
    finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
  }),
}));

const mockNavigate = jest.fn();
jest.mock('../../../lib/hooks', () => ({
  useNavigateWithQuery: () => mockNavigate,
}));

const mockHardNavigate = jest
  .spyOn(ReactUtilsModule, 'hardNavigate')
  .mockImplementation(() => {});

let capturedProps: any;
jest.mock('./index', () => (props: any) => {
  capturedProps = props;
  return null;
});

const REDIRECT = 'https://rp.example.com/?code=abc';

function makeIntegration(type: IntegrationType, isSync = false) {
  return { type, isSync: () => isSync } as unknown as Integration;
}
const webIntegration = makeIntegration(IntegrationType.Web);
const oauthWebIntegration = makeIntegration(IntegrationType.OAuthWeb);

async function render(integration = webIntegration) {
  await act(async () => {
    renderInResetMachine(
      <ResetPasswordWithRecoveryKeyVerifiedContainer
        integration={integration}
      />,
      {
        navigate: mockNavigate,
        pathname: '/reset_password_with_recovery_key_verified',
        env: {
          alertBar: mockAlertBar,
          finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
          ftlMsgResolver: mockFtlMsgResolver,
          hardNavigate: ReactUtilsModule.hardNavigate,
        },
      }
    );
  });
}

const replaceTo = (to: string) => [to, { state: undefined, replace: true }];

beforeEach(() => {
  jest.clearAllMocks();
  mockStoredAccount = STORED_ACCOUNT;
  mockSensitiveDataClient = {
    AccountResetData: {
      keyFetchToken: MOCK_KEY_FETCH_TOKEN,
      unwrapBKey: MOCK_UNWRAP_BKEY,
    },
    NewRecoveryKeyData: { recoveryKey: new Uint8Array(16) },
  };
  capturedProps = undefined;
});

describe.each([
  ['off', []],
  ['on', ['reset']],
])(
  'ResetPasswordWithRecoveryKeyVerifiedContainer with the reset flow %s',
  (_, flows) => {
    const machineOn = flows.length > 0;

    beforeEach(() => {
      mockFlows = flows;
    });

    describe('redirects on load', () => {
      it('replaces to /signin when no email is stored', async () => {
        mockStoredAccount = { ...STORED_ACCOUNT, email: undefined };
        await render();

        expect(navigateCalls(mockNavigate)).toEqual([replaceTo('/signin')]);
        expect(mockAlertBar.success).not.toHaveBeenCalled();
        expect(capturedProps).toBeUndefined();
      });

      it.each([
        ['/settings', 'Sync', true],
        ['/reset_password_verified', 'non-Sync', false],
      ])(
        'replaces to %s, then alerts, for %s without a new recovery key',
        async (path, _, isSync) => {
          mockSensitiveDataClient.NewRecoveryKeyData = undefined;
          await render(makeIntegration(IntegrationType.Web, isSync));

          expect(navigateCalls(mockNavigate)).toEqual([replaceTo(path)]);
          expect(legacyNavigates(mockNavigate)).toHaveLength(machineOn ? 0 : 1);
          expect(mockAlertBar.success.mock.calls).toEqual([
            ['Your password has been reset'],
          ]);
          expect(mockNavigate.mock.invocationCallOrder[0]).toBeLessThan(
            mockAlertBar.success.mock.invocationCallOrder[0]
          );
          expect(capturedProps).toBeUndefined();
        }
      );

      // The effect does not return after the /signin redirect.
      it('navigates twice when the email and the recovery key are missing', async () => {
        mockStoredAccount = { ...STORED_ACCOUNT, email: undefined };
        mockSensitiveDataClient.NewRecoveryKeyData = undefined;
        await render();

        expect(navigateCalls(mockNavigate)).toEqual([
          replaceTo('/signin'),
          replaceTo('/reset_password_verified'),
        ]);
        expect(mockAlertBar.success).toHaveBeenCalledTimes(1);
      });
    });

    describe('navigateNext', () => {
      const mockContinueToAccountEvent = jest.fn();
      const clickContinue = () =>
        act(() => capturedProps.navigateNext(mockContinueToAccountEvent));

      afterEach(() => {
        if (machineOn) expect(legacyNavigates(mockNavigate)).toEqual([]);
        // The attribute shows the route state too, so it proves only that the machine is on.
        expect('authMachineState' in document.documentElement.dataset).toBe(
          machineOn
        );
      });

      it.each(['uid', 'sessionToken'])(
        'replaces to /signin for OAuth non-Sync without the %s',
        async (field) => {
          mockStoredAccount = { ...STORED_ACCOUNT, [field]: undefined };
          await render(oauthWebIntegration);

          await clickContinue();

          expect(navigateCalls(mockNavigate)).toEqual([replaceTo('/signin')]);
          expect(mockFinishOAuthFlowHandler).not.toHaveBeenCalled();
          expect(mockContinueToAccountEvent).not.toHaveBeenCalled();
        }
      );

      // A Firefox non-Sync client also finishes OAuth here, a second time after CompleteResetPassword.
      it.each([
        ['OAuth web', IntegrationType.OAuthWeb],
        ['Firefox non-Sync', IntegrationType.OAuthNative],
      ])('finishes OAuth and hard navigates for %s', async (_, type) => {
        mockFinishOAuthFlowHandler.mockResolvedValue({ redirect: REDIRECT });
        await render(makeIntegration(type));

        await clickContinue();

        expect(mockFinishOAuthFlowHandler.mock.calls.map(definedArgs)).toEqual([
          [
            MOCK_UID,
            MOCK_SESSION_TOKEN,
            MOCK_KEY_FETCH_TOKEN,
            MOCK_UNWRAP_BKEY,
          ],
        ]);
        expect(mockHardNavigate.mock.calls.map(definedArgs)).toEqual([
          [REDIRECT],
        ]);
        expect(mockNavigate).not.toHaveBeenCalled();
        expect(mockContinueToAccountEvent).not.toHaveBeenCalled();
      });

      it('passes the original OAuth error to the view', async () => {
        const error = { errno: 999, message: 'Something broke' };
        mockFinishOAuthFlowHandler.mockResolvedValue({ error });
        await render(oauthWebIntegration);

        await clickContinue();

        expect(capturedProps.oAuthError).toBe(error);
        expect(mockHardNavigate).not.toHaveBeenCalled();
        expect(mockNavigate).not.toHaveBeenCalled();
        expect(mockContinueToAccountEvent).not.toHaveBeenCalled();
      });

      it.each([
        ['web', webIntegration],
        ['OAuth Sync', makeIntegration(IntegrationType.OAuthNative, true)],
      ])(
        'sends the continue event and replaces to /settings for %s',
        async (_, integration) => {
          await render(integration);

          await clickContinue();

          expect(mockContinueToAccountEvent).toHaveBeenCalledTimes(1);
          expect(mockFinishOAuthFlowHandler).not.toHaveBeenCalled();
          expect(navigateCalls(mockNavigate)).toEqual([replaceTo('/settings')]);
        }
      );
    });
  }
);
