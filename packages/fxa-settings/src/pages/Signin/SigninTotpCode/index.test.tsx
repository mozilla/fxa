/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as ReactUtils from 'fxa-react/lib/utils';

import { fireEvent, screen, waitFor } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import GleanMetrics from '../../../lib/glean';
import { MemoryRouter } from 'react-router';
import { MozServices } from '../../../lib/types';
import {
  AuthUiError,
  AuthUiErrors,
} from '../../../lib/auth-errors/auth-errors';
import {
  mockOAuthNativeSigninIntegration,
  Subject,
  MOCK_TOTP_LOCATION_STATE,
} from './mocks';
import {
  MOCK_CMS_INFO,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_UID,
} from '../../mocks';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
} from '../mocks';
import { SigninIntegration } from '../interfaces';
import {
  FinishOAuthFlowHandler,
  tryAgainError,
} from '../../../lib/oauth/hooks';
import firefox from '../../../lib/channels/firefox';
import * as utils from 'fxa-react/lib/utils';

import { OAUTH_ERRORS } from '../../../lib/oauth';
import userEvent from '@testing-library/user-event';
import * as SigninUtils from '../utils';
import * as StorageUtils from '../../../lib/storage-utils';

jest.mock('../../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
  logViewEvent: jest.fn(),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    totpForm: {
      view: jest.fn(),
      submit: jest.fn(),
      success: jest.fn(),
    },
  },
}));

const mockSessionDestroy = jest.fn();
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useSession: () => ({
    destroy: mockSessionDestroy,
  }),
}));

const mockNavigateWithQuery = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigateWithQuery,
}));

const mockLocation = () => {
  return {
    pathname: '/signin_totp_cpde',
  };
};

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
  useLocation: () => mockLocation(),
}));

describe('Sign in with TOTP code page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
    (GleanMetrics.totpForm.view as jest.Mock).mockClear();
    (GleanMetrics.totpForm.submit as jest.Mock).mockClear();
    (GleanMetrics.totpForm.success as jest.Mock).mockClear();
    mockSessionDestroy.mockClear();
    mockSessionDestroy.mockResolvedValue(undefined);
    mockNavigateWithQuery.mockClear();
  });

  it('renders as expected', () => {
    renderWithLocalizationProvider(
      <MemoryRouter>
        <Subject />
      </MemoryRouter>
    );

    const headingEl = screen.getByRole('heading', { level: 2 });
    expect(headingEl).toHaveTextContent('Enter two-step authentication code');
    // testid needed for functional tests to identify the TOTP input field vs other code inputs
    expect(screen.getByLabelText('Enter 6-digit code')).toHaveAttribute(
      'data-testid',
      'totp-input-field'
    );

    // submit button is disabled by default until code entered in input
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeDisabled();
    screen.getByRole('link', { name: 'Use a different account' });
    screen.getByRole('link', { name: 'Trouble entering code?' });
  });

  it('enables submit button when code entered', async () => {
    renderWithLocalizationProvider(
      <MemoryRouter>
        <Subject />
      </MemoryRouter>
    );

    const inputEl = screen.getByLabelText('Enter 6-digit code');
    await waitFor(() => userEvent.type(inputEl, '123456'));
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeEnabled();
  });

  it('renders additional accessibility info from CMS', () => {
    renderWithLocalizationProvider(
      <MemoryRouter>
        <Subject
          integration={mockOAuthNativeSigninIntegration(false, MOCK_CMS_INFO)}
        />
      </MemoryRouter>
    );
    expect(
      screen.getByText(MOCK_CMS_INFO.shared.additionalAccessibilityInfo)
    ).toBeInTheDocument();
  });

  it('renders CMS headline and description when provided', () => {
    renderWithLocalizationProvider(
      <MemoryRouter>
        <Subject
          integration={mockOAuthNativeSigninIntegration(false, MOCK_CMS_INFO)}
        />
      </MemoryRouter>
    );
    expect(
      screen.getByText(MOCK_CMS_INFO.SigninTotpCodePage.headline)
    ).toBeInTheDocument();
    expect(
      screen.getByText(MOCK_CMS_INFO.SigninTotpCodePage.description)
    ).toBeInTheDocument();
  });

  it('renders the CMS primary button text when provided', () => {
    renderWithLocalizationProvider(
      <MemoryRouter>
        <Subject
          integration={mockOAuthNativeSigninIntegration(false, MOCK_CMS_INFO)}
        />
      </MemoryRouter>
    );
    expect(
      screen.getByRole('button', {
        name: MOCK_CMS_INFO.SigninTotpCodePage.primaryButtonText,
      })
    ).toBeInTheDocument();
  });

  it('shows the relying party in the header when a service name is provided', () => {
    renderWithLocalizationProvider(
      <MemoryRouter>
        <Subject
          {...{
            serviceName: MozServices.MozillaVPN,
          }}
        />
      </MemoryRouter>
    );
    const headingEl = screen.getByRole('heading', { level: 2 });
    expect(headingEl).toHaveTextContent('Enter two-step authentication code');
  });

  it('emits a metrics event on render', () => {
    renderWithLocalizationProvider(
      <MemoryRouter>
        <Subject />
      </MemoryRouter>
    );
    expect(GleanMetrics.totpForm.view).toHaveBeenCalledTimes(1);
    expect(GleanMetrics.totpForm.submit).toHaveBeenCalledTimes(0);
    expect(GleanMetrics.totpForm.success).toHaveBeenCalledTimes(0);
  });

  describe('submit totp code', () => {
    async function renderAndSubmitTotpCode(
      response: {
        error?: AuthUiError;
      },
      finishOAuthFlowHandler?: FinishOAuthFlowHandler,
      integration?: SigninIntegration
    ) {
      const submitTotpCode = jest.fn().mockImplementation(async () => {
        return response;
      });
      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            {...{
              finishOAuthFlowHandler,
              integration,
              submitTotpCode,
            }}
          />
        </MemoryRouter>
      );

      fireEvent.input(screen.getByLabelText('Enter 6-digit code'), {
        target: { value: '123456' },
      });
      screen.getByRole('button', { name: 'Confirm' }).click();
      await waitFor(() =>
        expect(submitTotpCode).toHaveBeenCalledWith('123456')
      );

      return { submitTotpCode };
    }

    it('submitsTotpCode and navigates', async () => {
      await renderAndSubmitTotpCode({});

      expect(GleanMetrics.totpForm.view).toHaveBeenCalledTimes(1);
      expect(GleanMetrics.totpForm.submit).toHaveBeenCalledTimes(1);
      expect(GleanMetrics.totpForm.success).toHaveBeenCalledTimes(1);
      expect(mockNavigate).toHaveBeenCalledWith('/settings', {
        replace: false,
      });
    });

    describe('fxaLogin webchannel message', () => {
      let fxaLoginSpy: jest.SpyInstance;
      let hardNavigateSpy: jest.SpyInstance;
      beforeEach(() => {
        fxaLoginSpy = jest.spyOn(firefox, 'fxaLogin');
        hardNavigateSpy = jest
          .spyOn(utils, 'hardNavigate')
          .mockImplementation(() => {});
      });
      it('is sent if Sync integration and navigates to pair', async () => {
        const integration = createMockSigninOAuthNativeSyncIntegration();
        await waitFor(() =>
          renderAndSubmitTotpCode({}, undefined, integration)
        );
        expect(fxaLoginSpy).toHaveBeenCalled();
        expect(mockNavigate).toHaveBeenCalledWith('/pair', {
          state: expect.objectContaining({
            origin: 'signin',
            pairReason: 'password_login',
          }),
          replace: true,
        });
      });
      it('is not sent otherwise', async () => {
        await renderAndSubmitTotpCode({});
        expect(fxaLoginSpy).not.toHaveBeenCalled();
        expect(hardNavigateSpy).not.toHaveBeenCalled();
      });
    });

    it('shows error on invalid code', async () => {
      await renderAndSubmitTotpCode({
        error: AuthUiErrors.INVALID_TOTP_CODE,
      });

      await screen.findByText('Invalid two-step authentication code');
      expect(GleanMetrics.totpForm.view).toHaveBeenCalledTimes(1);
      expect(GleanMetrics.totpForm.submit).toHaveBeenCalledTimes(1);
      expect(GleanMetrics.totpForm.success).toHaveBeenCalledTimes(0);
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('shows general error on unexpected error', async () => {
      await renderAndSubmitTotpCode({
        error: AuthUiErrors.UNEXPECTED_ERROR,
      });

      await screen.findByText('Unexpected error');
      expect(GleanMetrics.totpForm.view).toHaveBeenCalledTimes(1);
      expect(GleanMetrics.totpForm.submit).toHaveBeenCalledTimes(1);
      expect(GleanMetrics.totpForm.success).toHaveBeenCalledTimes(0);
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    describe('with OAuth integration', () => {
      const integration = createMockSigninOAuthIntegration();
      it('navigates to relying party on success', async () => {
        const finishOAuthFlowHandler = jest
          .fn()
          .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
        const hardNavigate = jest
          .spyOn(ReactUtils, 'hardNavigate')
          .mockImplementationOnce(() => {});

        await waitFor(() =>
          renderAndSubmitTotpCode({}, finishOAuthFlowHandler, integration)
        );

        expect(GleanMetrics.totpForm.submit).toHaveBeenCalledTimes(1);
        expect(GleanMetrics.totpForm.success).toHaveBeenCalledTimes(1);
        await waitFor(() =>
          expect(hardNavigate).toHaveBeenCalledWith(
            'someUri',
            undefined,
            undefined,
            true
          )
        );
      });

      it('shows an error banner for an OAuth error', async () => {
        const finishOAuthFlowHandler = jest
          .fn()
          .mockReturnValueOnce(tryAgainError());
        await waitFor(() =>
          renderAndSubmitTotpCode({}, finishOAuthFlowHandler, integration)
        );
        await waitFor(() => {
          screen.getByText(OAUTH_ERRORS.TRY_AGAIN.message);
        });
      });

      it('does not navigate if integration isFirefoxMobileClient', async () => {
        const handleNavigationSpy = jest.spyOn(SigninUtils, 'handleNavigation');
        const integration = createMockSigninOAuthNativeSyncIntegration({
          isMobile: true,
        });
        renderAndSubmitTotpCode({}, undefined, integration);
        await waitFor(() => {
          expect(handleNavigationSpy).toHaveBeenCalledWith(
            expect.objectContaining({
              performNavigation: false,
            })
          );
        });
      });
    });
  });

  describe('AAL upgrade', () => {
    it('renders as expected', () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            signinState={{
              ...MOCK_TOTP_LOCATION_STATE,
              isSessionAALUpgrade: true,
            }}
          />
        </MemoryRouter>
      );

      expect(
        screen.getByText('Why are you being asked to authenticate?')
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          'You set up two-step authentication on your account, but haven’t signed in with a code on this device yet.'
        )
      ).toBeInTheDocument();
      expect(
        screen.queryByText('Use a different account')
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Sign out of this account' })
      ).toBeInTheDocument();
    });

    it('passes isSessionAALUpgrade as a navigation option to handleNavigation', async () => {
      const user = userEvent.setup();
      const handleNavigationSpy = jest
        .spyOn(SigninUtils, 'handleNavigation')
        .mockResolvedValue({ error: undefined });
      const submitTotpCode = jest.fn().mockResolvedValue({ error: undefined });
      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            submitTotpCode={submitTotpCode}
            signinState={{
              ...MOCK_TOTP_LOCATION_STATE,
              isSessionAALUpgrade: true,
            }}
          />
        </MemoryRouter>
      );
      await user.type(screen.getByLabelText('Enter 6-digit code'), '123456');
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await waitFor(() => {
        expect(handleNavigationSpy).toHaveBeenCalledWith(
          expect.objectContaining({
            isSessionAALUpgrade: true,
          })
        );
      });
    });

    it('calls fxaLogout and navigates when sign out button is clicked', async () => {
      const user = userEvent.setup();
      const fxaLogoutSpy = jest.spyOn(firefox, 'fxaLogout');

      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            signinState={{
              ...MOCK_TOTP_LOCATION_STATE,
              isSessionAALUpgrade: true,
            }}
          />
        </MemoryRouter>
      );

      const signOutButton = screen.getByRole('button', {
        name: 'Sign out of this account',
      });

      await user.click(signOutButton);

      await waitFor(() => {
        expect(mockSessionDestroy).toHaveBeenCalled();
        expect(fxaLogoutSpy).toHaveBeenCalledWith({
          uid: MOCK_UID,
        });
        expect(mockNavigateWithQuery).toHaveBeenCalledWith('/');
      });
    });

    it('shows error message when sign out fails', async () => {
      const user = userEvent.setup();
      mockSessionDestroy.mockRejectedValueOnce(new Error('Sign out failed'));

      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            signinState={{
              ...MOCK_TOTP_LOCATION_STATE,
              isSessionAALUpgrade: true,
            }}
          />
        </MemoryRouter>
      );

      const signOutButton = screen.getByRole('button', {
        name: 'Sign out of this account',
      });

      await user.click(signOutButton);

      await waitFor(() => {
        expect(
          screen.getByText('Sorry, there was a problem signing you out')
        ).toBeInTheDocument();
        expect(mockNavigateWithQuery).not.toHaveBeenCalled();
      });
    });
  });

  describe('recording password state for set-password', () => {
    it('records hasPassword: false on a passwordless OTP sign-in', async () => {
      const user = userEvent.setup();
      jest.spyOn(SigninUtils, 'handleNavigation').mockResolvedValue({
        error: undefined,
      });
      const storeAccountDataSpy = jest
        .spyOn(StorageUtils, 'storeAccountData')
        .mockImplementation(() => {});
      const submitTotpCode = jest.fn().mockResolvedValue({ error: undefined });
      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            submitTotpCode={submitTotpCode}
            signinState={{
              ...MOCK_TOTP_LOCATION_STATE,
              isPasswordlessOtpSignin: true,
            }}
          />
        </MemoryRouter>
      );
      await user.type(screen.getByLabelText('Enter 6-digit code'), '123456');
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await waitFor(() => {
        expect(storeAccountDataSpy).toHaveBeenCalledWith(
          expect.objectContaining({ hasPassword: false })
        );
      });
    });

    it('does not record hasPassword on a third-party-auth sign-in', async () => {
      // A third-party account may have a password, so the flow must not assert
      // hasPassword: false here — SetPassword verifies it via accountStatus.
      const user = userEvent.setup();
      jest.spyOn(SigninUtils, 'handleNavigation').mockResolvedValue({
        error: undefined,
      });
      const storeAccountDataSpy = jest
        .spyOn(StorageUtils, 'storeAccountData')
        .mockImplementation(() => {});
      const submitTotpCode = jest.fn().mockResolvedValue({ error: undefined });
      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            submitTotpCode={submitTotpCode}
            signinState={{
              ...MOCK_TOTP_LOCATION_STATE,
              isSignInWithThirdPartyAuth: true,
            }}
          />
        </MemoryRouter>
      );
      await user.type(screen.getByLabelText('Enter 6-digit code'), '123456');
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await waitFor(() => {
        expect(storeAccountDataSpy).toHaveBeenCalled();
      });
      expect(storeAccountDataSpy.mock.calls[0][0]).not.toHaveProperty(
        'hasPassword'
      );
    });
  });

  // "keys not optional" = Firefox where Sync isn't decoupled: desktop before
  // 147, and Mobile as of Firefox 153.
  describe('passwordless OTP redirect to set_password for non-Sync clients that need keys', () => {
    // A non-Sync Firefox client (VPN) whose scope requests keys.
    const vpnIntegration = () => {
      const integration = mockOAuthNativeSigninIntegration(false);
      integration.isFirefoxClientServiceVpn = () => true;
      integration.wantsKeysIfPasswordEntered = () => true;
      return integration;
    };

    it('redirects to set_password when keys are not optional', async () => {
      const user = userEvent.setup();
      const handleNavigationSpy = jest
        .spyOn(SigninUtils, 'handleNavigation')
        .mockResolvedValue({ error: undefined });
      const submitTotpCode = jest.fn().mockResolvedValue({ error: undefined });

      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            integration={vpnIntegration()}
            submitTotpCode={submitTotpCode}
            supportsKeysOptionalLogin={false}
            signinState={{
              ...MOCK_TOTP_LOCATION_STATE,
              isPasswordlessOtpSignin: true,
            }}
          />
        </MemoryRouter>
      );
      await user.type(screen.getByLabelText('Enter 6-digit code'), '123456');
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith(
          '/post_verify/set_password',
          expect.objectContaining({
            replace: true,
            state: { passwordCreationReason: 'otp' },
          })
        );
      });
      // Web channel messages must be deferred until after the password is set.
      expect(handleNavigationSpy).not.toHaveBeenCalled();
    });

    it('continues through handleNavigation when the browser supports keys-optional login', async () => {
      const user = userEvent.setup();
      const handleNavigationSpy = jest
        .spyOn(SigninUtils, 'handleNavigation')
        .mockResolvedValue({ error: undefined });
      const submitTotpCode = jest.fn().mockResolvedValue({ error: undefined });

      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            integration={vpnIntegration()}
            submitTotpCode={submitTotpCode}
            supportsKeysOptionalLogin={true}
            signinState={{
              ...MOCK_TOTP_LOCATION_STATE,
              isPasswordlessOtpSignin: true,
            }}
          />
        </MemoryRouter>
      );
      await user.type(screen.getByLabelText('Enter 6-digit code'), '123456');
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await waitFor(() => {
        expect(handleNavigationSpy).toHaveBeenCalled();
      });
      expect(mockNavigateWithQuery).not.toHaveBeenCalledWith(
        '/post_verify/set_password',
        expect.anything()
      );
    });

    // Without this, /pair tags cad_firefox.choice_view as password_login for a
    // user who actually signed in with an email OTP code.
    it('forwards isPasswordlessOtpSignin to handleNavigation for an OTP sign-in', async () => {
      const user = userEvent.setup();
      const handleNavigationSpy = jest
        .spyOn(SigninUtils, 'handleNavigation')
        .mockResolvedValue({ error: undefined });
      const submitTotpCode = jest.fn().mockResolvedValue({ error: undefined });

      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            integration={vpnIntegration()}
            submitTotpCode={submitTotpCode}
            supportsKeysOptionalLogin={true}
            signinState={{
              ...MOCK_TOTP_LOCATION_STATE,
              isPasswordlessOtpSignin: true,
            }}
          />
        </MemoryRouter>
      );
      await user.type(screen.getByLabelText('Enter 6-digit code'), '123456');
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await waitFor(() => {
        expect(handleNavigationSpy).toHaveBeenCalledWith(
          expect.objectContaining({ isPasswordlessOtpSignin: true })
        );
      });
    });

    it('leaves isPasswordlessOtpSignin unset for a password sign-in', async () => {
      const user = userEvent.setup();
      const handleNavigationSpy = jest
        .spyOn(SigninUtils, 'handleNavigation')
        .mockResolvedValue({ error: undefined });
      const submitTotpCode = jest.fn().mockResolvedValue({ error: undefined });

      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            integration={vpnIntegration()}
            submitTotpCode={submitTotpCode}
            supportsKeysOptionalLogin={true}
            signinState={MOCK_TOTP_LOCATION_STATE}
          />
        </MemoryRouter>
      );
      await user.type(screen.getByLabelText('Enter 6-digit code'), '123456');
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await waitFor(() => {
        expect(handleNavigationSpy).toHaveBeenCalledWith(
          expect.objectContaining({ isPasswordlessOtpSignin: undefined })
        );
      });
    });

    it('redirects a third-party-auth sign-in to set_password when keys are not optional', async () => {
      const user = userEvent.setup();
      const handleNavigationSpy = jest
        .spyOn(SigninUtils, 'handleNavigation')
        .mockResolvedValue({ error: undefined });
      const submitTotpCode = jest.fn().mockResolvedValue({ error: undefined });

      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            integration={vpnIntegration()}
            submitTotpCode={submitTotpCode}
            supportsKeysOptionalLogin={false}
            signinState={{
              ...MOCK_TOTP_LOCATION_STATE,
              isSignInWithThirdPartyAuth: true,
            }}
          />
        </MemoryRouter>
      );
      await user.type(screen.getByLabelText('Enter 6-digit code'), '123456');
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith(
          '/post_verify/set_password',
          expect.objectContaining({
            replace: true,
            state: { passwordCreationReason: 'third_party_auth' },
          })
        );
      });
      expect(handleNavigationSpy).not.toHaveBeenCalled();
    });

    it('redirects with reason third_party_auth when both passwordless markers are set', async () => {
      const user = userEvent.setup();
      jest
        .spyOn(SigninUtils, 'handleNavigation')
        .mockResolvedValue({ error: undefined });
      const submitTotpCode = jest.fn().mockResolvedValue({ error: undefined });

      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            integration={vpnIntegration()}
            submitTotpCode={submitTotpCode}
            supportsKeysOptionalLogin={false}
            signinState={{
              ...MOCK_TOTP_LOCATION_STATE,
              isPasswordlessOtpSignin: true,
              isSignInWithThirdPartyAuth: true,
            }}
          />
        </MemoryRouter>
      );
      await user.type(screen.getByLabelText('Enter 6-digit code'), '123456');
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith(
          '/post_verify/set_password',
          {
            replace: true,
            state: { passwordCreationReason: 'third_party_auth' },
          }
        );
      });
    });

    it('continues through handleNavigation for a password sign-in when keys are not optional', async () => {
      const user = userEvent.setup();
      const handleNavigationSpy = jest
        .spyOn(SigninUtils, 'handleNavigation')
        .mockResolvedValue({ error: undefined });
      const submitTotpCode = jest.fn().mockResolvedValue({ error: undefined });

      renderWithLocalizationProvider(
        <MemoryRouter>
          <Subject
            integration={vpnIntegration()}
            submitTotpCode={submitTotpCode}
            supportsKeysOptionalLogin={false}
            signinState={MOCK_TOTP_LOCATION_STATE}
          />
        </MemoryRouter>
      );
      await user.type(screen.getByLabelText('Enter 6-digit code'), '123456');
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await waitFor(() => {
        expect(handleNavigationSpy).toHaveBeenCalled();
      });
      expect(mockNavigateWithQuery).not.toHaveBeenCalledWith(
        '/post_verify/set_password',
        expect.anything()
      );
    });
  });
});
