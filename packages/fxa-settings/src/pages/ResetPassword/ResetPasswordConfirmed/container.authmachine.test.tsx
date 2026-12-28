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
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import GleanMetrics from '../../../lib/glean';
import { MozServices } from '../../../lib/types';
import { Integration, IntegrationType } from '../../../models';
import {
  MOCK_EMAIL,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
} from '../../mocks';
import { ResetPasswordConfirmedProps } from './interfaces';
import ResetPasswordConfirmedContainer from './container';

let mockFlows: string[] = [];
const mockSensitiveDataClient: Record<string, unknown> = {};
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => ({}),
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
  useSensitiveDataClient: () => mockSensitiveDataClient,
}));

const STORED_ACCOUNT = {
  uid: MOCK_UID,
  sessionToken: MOCK_SESSION_TOKEN,
  email: MOCK_EMAIL,
  verified: true,
};
let mockStoredAccount: Record<string, unknown> | undefined;
jest.mock('../../../lib/cache', () => ({
  ...jest.requireActual('../../../lib/cache'),
  currentAccount: () => mockStoredAccount,
}));

const mockFinishOAuthFlowHandler = jest.fn();
let mockOAuthDataError: unknown;
jest.mock('../../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: () => ({
    finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
    oAuthDataError: mockOAuthDataError,
  }),
}));

const mockNavigate = jest.fn();
jest.mock('../../../lib/hooks', () => ({
  useNavigateWithQuery: () => mockNavigate,
}));

const mockHardNavigate = jest
  .spyOn(ReactUtilsModule, 'hardNavigate')
  .mockImplementation(() => {});

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: { login: { error: jest.fn() } },
}));

jest.mock('../../../components/OAuthDataError', () => () => null);

let capturedProps: ResetPasswordConfirmedProps | undefined;
jest.mock('.', () => (props: ResetPasswordConfirmedProps) => {
  capturedProps = props;
  return null;
});

const REDIRECT = 'https://rp.example.com/?code=abc';
const webIntegration = { type: IntegrationType.Web } as Integration;
const oauthIntegration = { type: IntegrationType.OAuthWeb } as Integration;

function render(integration = webIntegration) {
  renderInResetMachine(
    <ResetPasswordConfirmedContainer
      integration={integration}
      serviceName={MozServices.Default}
    />,
    {
      navigate: mockNavigate,
      pathname: '/reset_password_verified',
      env: {
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
        hardNavigate: ReactUtilsModule.hardNavigate,
      },
    }
  );
}

const clickContinue = () => act(() => capturedProps!.continueHandler());

beforeEach(() => {
  jest.clearAllMocks();
  mockStoredAccount = STORED_ACCOUNT;
  mockOAuthDataError = undefined;
  mockSensitiveDataClient.AccountResetData = {
    keyFetchToken: MOCK_KEY_FETCH_TOKEN,
    unwrapBKey: MOCK_UNWRAP_BKEY,
  };
  capturedProps = undefined;
});

describe.each([
  ['off', []],
  ['on', ['reset']],
])('ResetPasswordConfirmedContainer with the reset flow %s', (_, flows) => {
  beforeEach(() => {
    mockFlows = flows;
  });

  describe('redirects on load', () => {
    it.each([
      ['no uid', { uid: undefined }, '/signin', true],
      ['no session token', { sessionToken: undefined }, '/signin', true],
      ['an unverified account', { verified: false }, '/', false],
    ])('with %s', (_, account, to, replace) => {
      mockStoredAccount = { ...STORED_ACCOUNT, ...account };
      render();

      expect(navigateCalls(mockNavigate)).toEqual([
        [to, { state: undefined, replace }],
      ]);
      expect(capturedProps).toBeUndefined();
    });

    it('stays for an unverified account with an OAuth data error', () => {
      mockStoredAccount = { ...STORED_ACCOUNT, verified: false };
      mockOAuthDataError = { message: 'oauth error' };
      render();

      expect(mockNavigate).not.toHaveBeenCalled();
      expect(capturedProps).toBeUndefined();
    });
  });

  describe('continue', () => {
    afterEach(() => {
      if (flows.length) expect(legacyNavigates(mockNavigate)).toEqual([]);
      // The attribute shows the route state too, so it proves only that the machine is on.
      expect('authMachineState' in document.documentElement.dataset).toBe(
        flows.length > 0
      );
    });

    it.each([
      ['TOTP_REQUIRED', AuthUiErrors.TOTP_REQUIRED],
      ['INSUFFICIENT_ACR_VALUES', AuthUiErrors.INSUFFICIENT_ACR_VALUES],
    ])('pushes /inline_totp_setup on %s', async (_, error) => {
      mockFinishOAuthFlowHandler.mockResolvedValue({ error });
      render(oauthIntegration);

      await clickContinue();

      expect(mockFinishOAuthFlowHandler.mock.calls.map(definedArgs)).toEqual([
        [MOCK_UID, MOCK_SESSION_TOKEN, MOCK_KEY_FETCH_TOKEN, MOCK_UNWRAP_BKEY],
      ]);
      expect(navigateCalls(mockNavigate)).toEqual([
        [
          '/inline_totp_setup',
          {
            state: {
              ...STORED_ACCOUNT,
              keyFetchToken: MOCK_KEY_FETCH_TOKEN,
              unwrapBKey: MOCK_UNWRAP_BKEY,
            },
            replace: false,
          },
        ],
      ]);
      expect(GleanMetrics.login.error).not.toHaveBeenCalled();
      expect(capturedProps!.errorMessage).toBe('');
    });

    it('logs another OAuth error, shows it, and lets the user try again', async () => {
      mockFinishOAuthFlowHandler.mockResolvedValueOnce({
        error: { errno: 999, message: 'Something broke' },
      });
      mockFinishOAuthFlowHandler.mockResolvedValueOnce({ redirect: REDIRECT });
      render(oauthIntegration);

      await clickContinue();

      expect(GleanMetrics.login.error).toHaveBeenCalledTimes(1);
      expect(GleanMetrics.login.error).toHaveBeenCalledWith({
        event: { reason: 'Something broke' },
      });
      expect(capturedProps!.errorMessage).toBe('Something broke');
      expect(mockHardNavigate).not.toHaveBeenCalled();

      await clickContinue();

      expect(mockHardNavigate.mock.calls.map(definedArgs)).toEqual([
        [REDIRECT],
      ]);
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('hard navigates to the OAuth redirect on each click', async () => {
      mockFinishOAuthFlowHandler.mockResolvedValue({ redirect: REDIRECT });
      render(oauthIntegration);

      await clickContinue();
      await clickContinue();

      expect(mockFinishOAuthFlowHandler).toHaveBeenCalledTimes(2);
      expect(mockHardNavigate.mock.calls.map(definedArgs)).toEqual([
        [REDIRECT],
        [REDIRECT],
      ]);
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it.each([
      ['OAuth without a redirect', oauthIntegration, 1],
      ['a non-OAuth integration', webIntegration, 0],
    ])('pushes /settings for %s', async (_, integration, finishCalls) => {
      mockFinishOAuthFlowHandler.mockResolvedValue({});
      render(integration);

      await clickContinue();

      expect(mockFinishOAuthFlowHandler).toHaveBeenCalledTimes(finishCalls);
      expect(navigateCalls(mockNavigate)).toEqual([
        ['/settings', { state: undefined, replace: false }],
      ]);
      expect(mockHardNavigate).not.toHaveBeenCalled();
    });
  });
});
