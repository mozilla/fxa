/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { MemoryRouter } from 'react-router';
import { act } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';

import {
  MOCK_EMAIL,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
} from '../../mocks';
import { Integration, IntegrationType } from '../../../models';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import GleanMetrics from '../../../lib/glean';
import ResetPasswordConfirmedContainer from './container';
import * as ReactUtilsModule from 'fxa-react/lib/utils';
import { MozServices } from '../../../lib/types';
import { ResetPasswordConfirmedProps } from './interfaces';

jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => ({}),
  useSensitiveDataClient: () => ({
    AccountResetData: {
      keyFetchToken: 'keyFetchToken',
      unwrapBKey: '10000000000000000123456789abcdef',
    },
  }),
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

const webIntegration = { type: IntegrationType.Web } as Integration;
const oauthIntegration = { type: IntegrationType.OAuthWeb } as Integration;

function renderComponent(integration = webIntegration) {
  renderWithLocalizationProvider(
    <MemoryRouter>
      <ResetPasswordConfirmedContainer
        integration={integration}
        serviceName={MozServices.Default}
      />
    </MemoryRouter>
  );
}

describe('ResetPasswordConfirmedContainer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockStoredAccount = STORED_ACCOUNT;
    mockOAuthDataError = undefined;
    capturedProps = undefined;
  });

  it.each([
    ['no stored account', undefined],
    ['no uid', { ...STORED_ACCOUNT, uid: undefined }],
    ['no session token', { ...STORED_ACCOUNT, sessionToken: undefined }],
  ])('replaces to /signin and renders nothing with %s', (_, account) => {
    mockStoredAccount = account;
    renderComponent();

    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith('/signin', { replace: true });
    expect(capturedProps).toBeUndefined();
  });

  it('pushes / and renders nothing when the account is not verified', () => {
    mockStoredAccount = { ...STORED_ACCOUNT, verified: false };
    renderComponent();

    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith('/');
    expect(capturedProps).toBeUndefined();
  });

  it('does not redirect an unverified account when there is an OAuth data error', () => {
    mockStoredAccount = { ...STORED_ACCOUNT, verified: false };
    mockOAuthDataError = { message: 'oauth error' };
    renderComponent();

    expect(mockNavigate).not.toHaveBeenCalled();
    expect(capturedProps).toBeUndefined();
  });

  it.each([
    ['TOTP_REQUIRED', AuthUiErrors.TOTP_REQUIRED],
    ['INSUFFICIENT_ACR_VALUES', AuthUiErrors.INSUFFICIENT_ACR_VALUES],
  ])(
    'pushes /inline_totp_setup with the account state on %s',
    async (_, error) => {
      mockFinishOAuthFlowHandler.mockResolvedValue({ error });
      renderComponent(oauthIntegration);

      await act(() => capturedProps!.continueHandler());

      expect(mockFinishOAuthFlowHandler).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_SESSION_TOKEN,
        MOCK_KEY_FETCH_TOKEN,
        MOCK_UNWRAP_BKEY
      );
      expect(mockNavigate).toHaveBeenCalledWith('/inline_totp_setup', {
        state: {
          email: MOCK_EMAIL,
          uid: MOCK_UID,
          sessionToken: MOCK_SESSION_TOKEN,
          verified: true,
          keyFetchToken: MOCK_KEY_FETCH_TOKEN,
          unwrapBKey: MOCK_UNWRAP_BKEY,
        },
      });
    }
  );

  it('logs a glean error and shows the message on another OAuth error', async () => {
    const error = { errno: 999, message: 'Something broke' };
    mockFinishOAuthFlowHandler.mockResolvedValue({ error });
    renderComponent(oauthIntegration);

    await act(() => capturedProps!.continueHandler());

    expect(GleanMetrics.login.error).toHaveBeenCalledWith({
      event: { reason: 'Something broke' },
    });
    expect(capturedProps!.errorMessage).toBe('Something broke');
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('hard navigates to the OAuth redirect', async () => {
    mockFinishOAuthFlowHandler.mockResolvedValue({
      redirect: 'https://rp.example.com/?code=abc',
    });
    renderComponent(oauthIntegration);

    await act(() => capturedProps!.continueHandler());

    expect(mockHardNavigate).toHaveBeenCalledWith(
      'https://rp.example.com/?code=abc'
    );
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('pushes /settings for OAuth when there is no redirect and no error', async () => {
    mockFinishOAuthFlowHandler.mockResolvedValue({});
    renderComponent(oauthIntegration);

    await act(() => capturedProps!.continueHandler());

    expect(mockFinishOAuthFlowHandler).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith('/settings');
  });

  it('pushes /settings without an OAuth finish for a non-OAuth integration', async () => {
    renderComponent();

    await act(() => capturedProps!.continueHandler());

    expect(mockFinishOAuthFlowHandler).not.toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith('/settings');
  });
});
