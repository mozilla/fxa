/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import CompleteResetPasswordContainer from './container';
import { mockOAuthNativeSigninIntegration } from '../../Signin/SigninTotpCode/mocks';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeIntegration,
} from '../../Signin/mocks';
import { createMockWebIntegration } from './mocks';
import { Integration } from '../../../models';
import {
  MOCK_AUTH_PW_V2,
  MOCK_CLIENT_SALT,
  MOCK_EMAIL,
  MOCK_KB,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_RESET_TOKEN,
  MOCK_UID,
  MOCK_WRAP_KB,
  MOCK_WRAP_KB_V2,
} from '../../mocks';
import { SETTINGS_PATH } from '../../../constants';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { useFinishOAuthFlowHandler } from '../../../lib/oauth/hooks';
import { mockSensitiveDataClient as createMockSensitiveDataClient } from '../../../models/mocks';
import firefox from '../../../lib/channels/firefox';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { KeyStretchExperiment } from '../../../models/experiments';
import { getCredentialsV2, getKeysV2 } from 'fxa-auth-client/lib/crypto';

const mockNavigateWithQuery = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigateWithQuery,
}));

const mockAlertBar = {
  success: jest.fn(),
};

const mockAuthClient = {
  passwordForgotVerifyCode: jest.fn(),
  accountResetAuthPW: jest.fn(),
  resetPasswordWithRecoveryKey: jest.fn(),
  accountEmails: jest.fn(),
  sessionReauth: jest.fn(),
  accountKeys: jest.fn(),
  createRecoveryKey: jest.fn(),
};

jest.mock('fxa-auth-client/browser', () => ({
  ...jest.requireActual('fxa-auth-client/browser'),
  generateRecoveryKey: jest.fn().mockResolvedValue({
    recoveryKey: new Uint8Array(16),
    recoveryKeyId: 'newRecoveryKeyId',
    recoveryData: 'newRecoveryData',
  }),
}));

jest.mock('fxa-auth-client/lib/crypto', () => ({
  ...jest.requireActual('fxa-auth-client/lib/crypto'),
  getCredentialsV2: jest.fn(),
  getKeysV2: jest.fn(),
}));

const mockSensitiveDataClient = createMockSensitiveDataClient();

jest.mock('../../../lib/account-storage', () => ({
  ...jest.requireActual('../../../lib/account-storage'),
  updateBasicAccountData: jest.fn(),
  updateExtendedAccountState: jest.fn(),
}));
const {
  updateBasicAccountData: mockUpdateBasicAccountData,
  updateExtendedAccountState: mockUpdateExtendedAccountState,
} = jest.requireMock('../../../lib/account-storage');

jest.mock('../../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: jest.fn(),
}));

jest.mock('../../../models', () => ({
  __esModule: true,
  ...jest.requireActual('../../../models'),
  useAlertBar: () => mockAlertBar,
  useAuthClient: () => mockAuthClient,
  useSensitiveDataClient: () => mockSensitiveDataClient,
  useFtlMsgResolver: () => ({
    getMsg: (_id: string, fallback: string) => fallback,
  }),
}));

const RESET_WITHOUT_KEY_STATE = {
  email: MOCK_EMAIL,
  uid: MOCK_UID,
  token: 'tok',
  code: '1234567890',
};
let mockLocationState: Record<string, unknown> = RESET_WITHOUT_KEY_STATE;

jest.mock('react-router', () => {
  const actual = jest.requireActual('react-router');
  return {
    ...actual,
    useLocation: () => ({
      state: mockLocationState,
      pathname: '/complete_reset_password',
      search: '',
      hash: '',
    }),
  };
});

const MOCK_RESET_RESPONSE = {
  uid: MOCK_UID,
  sessionToken: 'sessionToken123',
  sessionVerified: true,
  keyFetchToken: 'keyFetchToken123',
  unwrapBKey: 'unwrapBKey123',
  authAt: 1_700_000_000,
};

function renderComponent(
  integration = mockOAuthNativeSigninIntegration(false) as Integration
) {
  renderWithLocalizationProvider(
    <MemoryRouter>
      <CompleteResetPasswordContainer integration={integration} />
    </MemoryRouter>
  );
}

async function submitNewPassword() {
  const user = userEvent.setup();
  await user.type(
    await screen.findByLabelText('New password'),
    'newPassword123!'
  );
  await user.type(screen.getByLabelText('Confirm password'), 'newPassword123!');
  await user.click(screen.getByRole('button', { name: 'Create new password' }));
}

describe('CompleteResetPasswordContainer', () => {
  let fxaLoginSignedInUserSpy: jest.SpyInstance;

  beforeEach(() => {
    mockNavigateWithQuery.mockImplementation(() => {});
    fxaLoginSignedInUserSpy = jest.spyOn(firefox, 'fxaLoginSignedInUser');

    mockLocationState = RESET_WITHOUT_KEY_STATE;
    mockSensitiveDataClient.DecryptedRecoveryKeyData = undefined;
    mockSensitiveDataClient.NewRecoveryKeyData = undefined;
    mockSensitiveDataClient.AccountResetData = undefined;
    mockAuthClient.passwordForgotVerifyCode.mockResolvedValue({
      accountResetToken: MOCK_RESET_TOKEN,
    });
    mockAuthClient.accountResetAuthPW.mockResolvedValue(MOCK_RESET_RESPONSE);
    mockAuthClient.resetPasswordWithRecoveryKey.mockResolvedValue(
      MOCK_RESET_RESPONSE
    );
    mockAuthClient.accountEmails.mockResolvedValue({
      primary: MOCK_EMAIL,
      original: MOCK_EMAIL,
    });
    mockAuthClient.sessionReauth.mockResolvedValue({
      keyFetchToken: 'reauthKeyFetchToken',
      unwrapBKey: 'reauthUnwrapBKey',
    });
    mockAuthClient.accountKeys.mockResolvedValue({ kA: 'kA', kB: MOCK_KB });
    mockAuthClient.createRecoveryKey.mockResolvedValue({});

    (useFinishOAuthFlowHandler as jest.Mock).mockReturnValue({
      finishOAuthFlowHandler: jest
        .fn()
        .mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE),
      oAuthDataError: null,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
    fxaLoginSignedInUserSpy.mockRestore();
  });

  it('sends the signed-in webchannel message for relay integration', async () => {
    renderComponent();
    await submitNewPassword();

    await waitFor(() =>
      expect(fxaLoginSignedInUserSpy).toHaveBeenCalledWith({
        authAt: MOCK_RESET_RESPONSE.authAt,
        email: MOCK_EMAIL,
        sessionToken: MOCK_RESET_RESPONSE.sessionToken,
        uid: MOCK_UID,
        verified: true,
        services: { relay: {} },
      })
    );
  });

  it('navigates to settings after a reset for relay integration', async () => {
    renderComponent();
    await submitNewPassword();

    await waitFor(() =>
      expect(mockNavigateWithQuery).toHaveBeenCalledWith(SETTINGS_PATH, {
        replace: true,
      })
    );
  });

  it('shows the reset success alert for relay integration', async () => {
    renderComponent();
    await submitNewPassword();

    await waitFor(() =>
      expect(mockAlertBar.success).toHaveBeenCalledWith(
        'Your password has been reset'
      )
    );
  });

  it('verifies the code and resets the password with new credentials', async () => {
    renderComponent();
    await submitNewPassword();

    await waitFor(() => {
      expect(mockAuthClient.accountResetAuthPW).toHaveBeenCalledWith(
        expect.stringMatching(/^[0-9a-f]{64}$/),
        MOCK_RESET_TOKEN,
        {},
        { sessionToken: true, keys: true, includeRecoveryKeyPrompt: false }
      );
    });
    expect(mockAuthClient.passwordForgotVerifyCode).toHaveBeenCalledWith(
      '1234567890',
      'tok'
    );
  });

  it('asks for the recovery key prompt email for a Sync user', async () => {
    mockLocationState = {
      ...RESET_WITHOUT_KEY_STATE,
      estimatedSyncDeviceCount: 2,
    };
    renderComponent();
    await submitNewPassword();

    await waitFor(() => {
      expect(mockAuthClient.accountResetAuthPW).toHaveBeenCalledWith(
        expect.stringMatching(/^[0-9a-f]{64}$/),
        MOCK_RESET_TOKEN,
        {},
        { sessionToken: true, keys: true, includeRecoveryKeyPrompt: true }
      );
    });
  });

  describe('with key stretching v2', () => {
    let isV2Spy: jest.SpyInstance;

    beforeEach(() => {
      isV2Spy = jest
        .spyOn(KeyStretchExperiment.prototype, 'isV2')
        .mockReturnValue(true);
      (getCredentialsV2 as jest.Mock).mockResolvedValue({
        clientSalt: MOCK_CLIENT_SALT,
        authPW: MOCK_AUTH_PW_V2,
      });
      (getKeysV2 as jest.Mock).mockResolvedValue({
        wrapKb: MOCK_WRAP_KB,
        wrapKbVersion2: MOCK_WRAP_KB_V2,
      });
    });

    afterEach(() => {
      isV2Spy.mockRestore();
    });

    it('resets the password with the v2 credentials', async () => {
      renderComponent();
      await submitNewPassword();

      await waitFor(() => {
        expect(mockAuthClient.accountResetAuthPW).toHaveBeenCalledWith(
          expect.stringMatching(/^[0-9a-f]{64}$/),
          MOCK_RESET_TOKEN,
          {
            wrapKb: MOCK_WRAP_KB,
            authPWVersion2: MOCK_AUTH_PW_V2,
            wrapKbVersion2: MOCK_WRAP_KB_V2,
            clientSalt: MOCK_CLIENT_SALT,
          },
          { sessionToken: true, keys: true, includeRecoveryKeyPrompt: false }
        );
      });
    });
  });

  it('shows the auth error banner when the code verification fails', async () => {
    mockAuthClient.passwordForgotVerifyCode.mockRejectedValue(
      AuthUiErrors.INVALID_VERIFICATION_CODE
    );
    renderComponent();
    await submitNewPassword();

    expect(
      await screen.findByText(AuthUiErrors.INVALID_VERIFICATION_CODE.message)
    ).toBeInTheDocument();
    expect(mockAuthClient.accountResetAuthPW).not.toHaveBeenCalled();
  });

  describe('without a recovery key', () => {
    it('navigates to signin with a banner when the session is unverified', async () => {
      mockAuthClient.accountResetAuthPW.mockResolvedValue({
        ...MOCK_RESET_RESPONSE,
        sessionVerified: false,
      });
      renderComponent();
      await submitNewPassword();

      await waitFor(() =>
        expect(mockNavigateWithQuery).toHaveBeenCalledWith('/signin', {
          replace: true,
          state: {
            email: MOCK_EMAIL,
            successBanner: {
              localizedSuccessBannerHeading: 'Your password has been reset.',
            },
          },
        })
      );
      expect(fxaLoginSignedInUserSpy).not.toHaveBeenCalled();
      expect(mockAlertBar.success).not.toHaveBeenCalled();
    });

    it('stores the keys and navigates to the verified page for OAuth web', async () => {
      renderComponent(createMockSigninOAuthIntegration() as Integration);
      await submitNewPassword();

      await waitFor(() =>
        expect(mockNavigateWithQuery).toHaveBeenCalledWith(
          '/reset_password_verified',
          { replace: true }
        )
      );
      expect(mockSensitiveDataClient.AccountResetData).toEqual({
        keyFetchToken: MOCK_RESET_RESPONSE.keyFetchToken,
        unwrapBKey: expect.any(String),
      });
      expect(mockAlertBar.success).not.toHaveBeenCalled();
      expect(fxaLoginSignedInUserSpy).not.toHaveBeenCalled();
    });

    it('shows the alert and navigates to settings for web', async () => {
      renderComponent(createMockWebIntegration({}) as Integration);
      await submitNewPassword();

      await waitFor(() =>
        expect(mockNavigateWithQuery).toHaveBeenCalledWith(SETTINGS_PATH, {
          replace: true,
        })
      );
      expect(mockAlertBar.success).toHaveBeenCalledWith(
        'Your password has been reset'
      );
      expect(fxaLoginSignedInUserSpy).not.toHaveBeenCalled();
    });

    describe('for Sync OAuth native', () => {
      let fxaOAuthLoginSpy: jest.SpyInstance;

      beforeEach(() => {
        fxaOAuthLoginSpy = jest
          .spyOn(firefox, 'fxaOAuthLogin')
          .mockImplementation(() => {});
      });

      afterEach(() => {
        fxaOAuthLoginSpy.mockRestore();
      });

      it('sends the login messages and then navigates to settings', async () => {
        renderComponent(mockOAuthNativeSigninIntegration(true) as Integration);
        await submitNewPassword();

        await waitFor(() =>
          expect(mockNavigateWithQuery).toHaveBeenCalledWith(SETTINGS_PATH, {
            replace: true,
          })
        );
        expect(fxaLoginSignedInUserSpy).toHaveBeenCalledWith(
          expect.not.objectContaining({
            keyFetchToken: expect.anything(),
            unwrapBKey: expect.anything(),
          })
        );
        expect(fxaOAuthLoginSpy).toHaveBeenCalledWith(
          expect.objectContaining({ action: 'signin' })
        );
        const navigateOrder = mockNavigateWithQuery.mock.invocationCallOrder[0];
        expect(
          fxaLoginSignedInUserSpy.mock.invocationCallOrder[0]
        ).toBeLessThan(fxaOAuthLoginSpy.mock.invocationCallOrder[0]);
        expect(fxaOAuthLoginSpy.mock.invocationCallOrder[0]).toBeLessThan(
          navigateOrder
        );
      });

      it('still navigates to settings when the OAuth flow fails', async () => {
        (useFinishOAuthFlowHandler as jest.Mock).mockReturnValue({
          finishOAuthFlowHandler: jest
            .fn()
            .mockResolvedValue({ error: AuthUiErrors.UNEXPECTED_ERROR }),
          oAuthDataError: null,
        });
        renderComponent(mockOAuthNativeSigninIntegration(true) as Integration);
        await submitNewPassword();

        await waitFor(() =>
          expect(mockNavigateWithQuery).toHaveBeenCalledWith(SETTINGS_PATH, {
            replace: true,
          })
        );
        expect(fxaOAuthLoginSpy).not.toHaveBeenCalled();
      });
    });
  });

  describe('guard', () => {
    it('redirects to reset_password without location state', () => {
      mockLocationState = null as unknown as Record<string, unknown>;
      renderComponent();

      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/reset_password', {
        replace: true,
      });
    });

    it('redirects to reset_password when the decrypted recovery key data is missing', () => {
      mockLocationState = {
        accountResetToken: MOCK_RESET_TOKEN,
        email: MOCK_EMAIL,
        recoveryKeyId: 'oldRecoveryKeyId',
        uid: MOCK_UID,
      };
      renderComponent();

      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/reset_password', {
        replace: true,
      });
    });
  });

  describe('with a confirmed recovery key', () => {
    beforeEach(() => {
      mockLocationState = {
        accountResetToken: MOCK_RESET_TOKEN,
        email: MOCK_EMAIL,
        recoveryKeyId: 'oldRecoveryKeyId',
        uid: MOCK_UID,
      };
      mockSensitiveDataClient.DecryptedRecoveryKeyData = { kB: MOCK_KB };
    });

    async function renderAndSubmit() {
      renderComponent();
      await submitNewPassword();
      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith(
          '/reset_password_with_recovery_key_verified',
          { state: { email: MOCK_EMAIL } }
        );
      });
    }

    it('resets the password with the recovery key', async () => {
      await renderAndSubmit();

      expect(mockAuthClient.resetPasswordWithRecoveryKey).toHaveBeenCalledWith(
        MOCK_RESET_TOKEN,
        { primary: MOCK_EMAIL, original: MOCK_EMAIL },
        'newPassword123!',
        'oldRecoveryKeyId',
        { kB: MOCK_KB },
        { sessionToken: true, keys: true, isFirefoxMobileClient: false }
      );
    });

    it('caches the sessionVerified value from the reset response', async () => {
      await renderAndSubmit();

      expect(mockUpdateBasicAccountData).toHaveBeenCalledWith({
        sessionVerified: true,
      });
    });

    it('caches an unverified session from the reset response', async () => {
      mockAuthClient.resetPasswordWithRecoveryKey.mockResolvedValue({
        ...MOCK_RESET_RESPONSE,
        sessionVerified: false,
      });
      renderComponent();
      await submitNewPassword();

      await waitFor(() => {
        expect(mockUpdateBasicAccountData).toHaveBeenCalledWith({
          sessionVerified: false,
        });
      });
    });

    it('creates a new recovery key with the new session', async () => {
      await renderAndSubmit();

      expect(mockAuthClient.sessionReauth).toHaveBeenCalledWith(
        'sessionToken123',
        { primary: MOCK_EMAIL, original: MOCK_EMAIL },
        'newPassword123!',
        { keys: true, reason: 'recovery_key' }
      );
      expect(mockAuthClient.accountKeys).toHaveBeenCalledWith(
        'reauthKeyFetchToken',
        'reauthUnwrapBKey'
      );
      expect(mockAuthClient.createRecoveryKey).toHaveBeenCalledWith(
        'sessionToken123',
        'newRecoveryKeyId',
        'newRecoveryData',
        true,
        false
      );
      expect(mockSensitiveDataClient.NewRecoveryKeyData).toEqual({
        recoveryKey: new Uint8Array(16),
      });
    });

    it('records the new key in the account cache', async () => {
      mockLocationState = { ...mockLocationState, estimatedSyncDeviceCount: 2 };

      await renderAndSubmit();

      expect(mockUpdateExtendedAccountState).toHaveBeenCalledWith(
        { recoveryKey: { exists: true, estimatedSyncDeviceCount: 2 } },
        MOCK_UID
      );
    });

    it('clears the cached key when creating the new one fails', async () => {
      mockLocationState = { ...mockLocationState, estimatedSyncDeviceCount: 2 };
      mockAuthClient.createRecoveryKey.mockRejectedValue(
        AuthUiErrors.UNEXPECTED_ERROR
      );

      await renderAndSubmit();

      expect(mockUpdateExtendedAccountState).toHaveBeenCalledWith(
        { recoveryKey: { exists: false, estimatedSyncDeviceCount: 2 } },
        MOCK_UID
      );
    });

    it('continues without a new recovery key when creating it fails', async () => {
      mockSensitiveDataClient.NewRecoveryKeyData = {
        recoveryKey: new Uint8Array(8),
      };
      mockAuthClient.createRecoveryKey.mockRejectedValue(
        AuthUiErrors.UNEXPECTED_ERROR
      );

      await renderAndSubmit();

      expect(mockSensitiveDataClient.NewRecoveryKeyData).toBeUndefined();
      expect(
        screen.queryByText(AuthUiErrors.UNEXPECTED_ERROR.message)
      ).not.toBeInTheDocument();
    });

    it('navigates to signin with the recovery key banner when the session is unverified', async () => {
      mockAuthClient.resetPasswordWithRecoveryKey.mockResolvedValue({
        ...MOCK_RESET_RESPONSE,
        sessionVerified: false,
      });
      renderComponent();
      await submitNewPassword();

      await waitFor(() =>
        expect(mockNavigateWithQuery).toHaveBeenCalledWith('/signin', {
          replace: true,
          state: {
            email: MOCK_EMAIL,
            successBanner: {
              localizedSuccessBannerHeading: 'Your password has been reset.',
              localizedSuccessBannerDescription:
                'Don’t forget to generate a new account recovery key from your Mozilla account settings to prevent future sign-in issues.',
            },
          },
        })
      );
    });

    describe('for a Firefox mobile client', () => {
      let fxaOAuthLoginSpy: jest.SpyInstance;

      beforeEach(() => {
        fxaOAuthLoginSpy = jest
          .spyOn(firefox, 'fxaOAuthLogin')
          .mockImplementation(() => {});
      });

      afterEach(() => {
        fxaOAuthLoginSpy.mockRestore();
      });

      it('does not navigate after the reset', async () => {
        renderComponent(
          createMockSigninOAuthNativeIntegration({
            isMobile: true,
          }) as Integration
        );
        await submitNewPassword();

        await waitFor(() => expect(fxaOAuthLoginSpy).toHaveBeenCalled());
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(mockNavigateWithQuery).not.toHaveBeenCalled();
        expect(mockSensitiveDataClient.AccountResetData).toBeUndefined();
      });
    });
  });
});
