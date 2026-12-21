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
import ResetPasswordWithRecoveryKeyVerifiedContainer from './container';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import * as ReactUtilsModule from 'fxa-react/lib/utils';

const mockUpdateRecoveryKeyHint = jest.fn();
const mockAlertBarSuccess = jest.fn();
let mockSensitiveDataClient: Record<string, unknown> = {};
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAlertBar: () => ({ success: mockAlertBarSuccess }),
  useAuthClient: () => ({ updateRecoveryKeyHint: mockUpdateRecoveryKeyHint }),
  useFtlMsgResolver: () => ({
    getMsg: (_id: string, fallback: string) => fallback,
  }),
  useSensitiveDataClient: () => mockSensitiveDataClient,
}));

const STORED_ACCOUNT = {
  uid: MOCK_UID,
  sessionToken: MOCK_SESSION_TOKEN,
  email: MOCK_EMAIL,
};
let mockStoredAccount: Record<string, string | undefined> = STORED_ACCOUNT;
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

function makeIntegration(type: IntegrationType, isSync = false) {
  return { type, isSync: () => isSync } as unknown as Integration;
}
const webIntegration = makeIntegration(IntegrationType.Web);
const oauthWebIntegration = makeIntegration(IntegrationType.OAuthWeb);

function renderComponent(integration = webIntegration) {
  renderWithLocalizationProvider(
    <MemoryRouter>
      <ResetPasswordWithRecoveryKeyVerifiedContainer
        integration={integration}
      />
    </MemoryRouter>
  );
}

describe('ResetPasswordWithRecoveryKeyVerifiedContainer', () => {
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
    mockUpdateRecoveryKeyHint.mockResolvedValue({});
  });

  it('saves the hint with the stored session token', async () => {
    renderComponent();

    await act(() => capturedProps.updateRecoveryKeyHint('area 51'));

    expect(mockUpdateRecoveryKeyHint).toHaveBeenCalledWith(
      MOCK_SESSION_TOKEN,
      'area 51'
    );
  });

  it('rejects when the hint request fails', async () => {
    const error = { errno: 999 };
    mockUpdateRecoveryKeyHint.mockRejectedValue(error);
    renderComponent();

    await expect(capturedProps.updateRecoveryKeyHint('area 51')).rejects.toBe(
      error
    );
  });

  it('rejects with an invalid-token error when no session token is stored', async () => {
    mockStoredAccount = { ...STORED_ACCOUNT, sessionToken: undefined };
    renderComponent();

    await expect(capturedProps.updateRecoveryKeyHint('area 51')).rejects.toBe(
      AuthUiErrors.INVALID_TOKEN
    );
    expect(mockUpdateRecoveryKeyHint).not.toHaveBeenCalled();
  });

  describe('redirects on load', () => {
    it('replaces to /signin and renders nothing when no email is stored', () => {
      mockStoredAccount = { ...STORED_ACCOUNT, email: undefined };
      renderComponent();

      expect(mockNavigate).toHaveBeenCalledTimes(1);
      expect(mockNavigate).toHaveBeenCalledWith('/signin', { replace: true });
      expect(capturedProps).toBeUndefined();
    });

    it.each([
      ['/settings', 'Sync', true],
      ['/reset_password_verified', 'non-Sync', false],
    ])(
      'replaces to %s with a success alert for a %s integration when the recovery key is not in memory',
      (path, _, isSync) => {
        mockSensitiveDataClient.NewRecoveryKeyData = undefined;
        renderComponent(makeIntegration(IntegrationType.Web, isSync));

        expect(mockNavigate).toHaveBeenCalledTimes(1);
        expect(mockNavigate).toHaveBeenCalledWith(path, { replace: true });
        expect(mockAlertBarSuccess).toHaveBeenCalledWith(
          'Your password has been reset'
        );
        expect(capturedProps).toBeUndefined();
      }
    );

    // Pins current behavior: the effect does not return after the /signin redirect.
    it('navigates twice when both the email and the recovery key are missing', () => {
      mockStoredAccount = { ...STORED_ACCOUNT, email: undefined };
      mockSensitiveDataClient.NewRecoveryKeyData = undefined;
      renderComponent();

      expect(mockNavigate.mock.calls).toEqual([
        ['/signin', { replace: true }],
        ['/reset_password_verified', { replace: true }],
      ]);
      expect(mockAlertBarSuccess).toHaveBeenCalledTimes(1);
    });
  });

  describe('navigateNext', () => {
    const mockContinueToAccountEvent = jest.fn();

    it.each([
      ['uid', { ...STORED_ACCOUNT, uid: undefined }],
      ['session token', { ...STORED_ACCOUNT, sessionToken: undefined }],
    ])(
      'replaces to /signin for OAuth non-Sync when the %s is missing',
      async (_, account) => {
        mockStoredAccount = account;
        renderComponent(oauthWebIntegration);

        await act(() => capturedProps.navigateNext(mockContinueToAccountEvent));

        expect(mockNavigate).toHaveBeenCalledWith('/signin', { replace: true });
        expect(mockFinishOAuthFlowHandler).not.toHaveBeenCalled();
        expect(mockContinueToAccountEvent).not.toHaveBeenCalled();
      }
    );

    it('finishes the OAuth flow and hard navigates to the redirect for OAuth non-Sync', async () => {
      mockFinishOAuthFlowHandler.mockResolvedValue({
        redirect: 'https://rp.example.com/?code=abc',
      });
      renderComponent(oauthWebIntegration);

      await act(() => capturedProps.navigateNext(mockContinueToAccountEvent));

      expect(mockFinishOAuthFlowHandler).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_SESSION_TOKEN,
        MOCK_KEY_FETCH_TOKEN,
        MOCK_UNWRAP_BKEY
      );
      expect(mockHardNavigate).toHaveBeenCalledWith(
        'https://rp.example.com/?code=abc'
      );
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('passes the OAuth error to the view and does not navigate', async () => {
      const error = { errno: 999, message: 'Something broke' };
      mockFinishOAuthFlowHandler.mockResolvedValue({ error });
      renderComponent(oauthWebIntegration);

      await act(() => capturedProps.navigateNext(mockContinueToAccountEvent));

      expect(capturedProps.oAuthError).toBe(error);
      expect(mockHardNavigate).not.toHaveBeenCalled();
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    // Pins current behavior: a Firefox non-Sync OAuthNative client already
    // finished OAuth on CompleteResetPassword, and this page finishes it again.
    it('finishes the OAuth flow for an OAuthNative non-Sync integration', async () => {
      mockFinishOAuthFlowHandler.mockResolvedValue({
        redirect: 'https://rp.example.com/?code=abc',
      });
      renderComponent(makeIntegration(IntegrationType.OAuthNative));

      await act(() => capturedProps.navigateNext(mockContinueToAccountEvent));

      expect(mockFinishOAuthFlowHandler).toHaveBeenCalledTimes(1);
      expect(mockHardNavigate).toHaveBeenCalledWith(
        'https://rp.example.com/?code=abc'
      );
    });

    it.each([
      ['a web', webIntegration],
      ['an OAuth Sync', makeIntegration(IntegrationType.OAuthNative, true)],
    ])(
      'sends the continue event and replaces to /settings for %s integration',
      async (_, integration) => {
        renderComponent(integration);

        await act(() => capturedProps.navigateNext(mockContinueToAccountEvent));

        expect(mockContinueToAccountEvent).toHaveBeenCalledTimes(1);
        expect(mockFinishOAuthFlowHandler).not.toHaveBeenCalled();
        expect(mockNavigate).toHaveBeenCalledWith('/settings', {
          replace: true,
        });
      }
    );
  });
});
