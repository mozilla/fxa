/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { MemoryRouter } from 'react-router';
import { screen } from '@testing-library/react';
import * as SigninRecoveryPhoneModule from './index';

import { AppContext, Integration } from '../../../models';
import { mockAppContext } from '../../../models/mocks';
import SigninRecoveryPhoneContainer from './container';
import {
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  mockSigninLocationState,
} from '../mocks';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { SigninRecoveryPhoneProps } from './interfaces';
import type { FxAStatusState } from '../../../lib/hooks/useFxAStatus';
import { OAUTH_ERRORS } from '../../../lib/oauth/oauth-errors';
import { storeAccountData } from '../../../lib/storage-utils';
import { handleNavigation } from '../utils';
import GleanMetrics from '../../../lib/glean';
import {
  useFinishOAuthFlowHandler,
  useOAuthKeysCheck,
} from '../../../lib/oauth/hooks';

const mockRecoveryPhoneSigninConfirm = jest.fn().mockImplementation(() => {
  return Promise.resolve();
});

const mockRecoveryPhoneSigninSendCode = jest.fn().mockImplementation(() => {
  return Promise.resolve();
});

jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => {
    return {
      recoveryPhoneSigninConfirm: mockRecoveryPhoneSigninConfirm,
      recoveryPhoneSigninSendCode: mockRecoveryPhoneSigninSendCode,
    };
  },
}));

jest.mock('../../../lib/error-utils', () => ({
  getHandledError: jest.fn().mockImplementation((err) => ({
    error: {
      errno: err?.errno || 1,
      message: 'error',
    },
  })),
  getLocalizedErrorMessage: jest.fn().mockImplementation((err) => err.message),
}));

jest.mock('../../../lib/storage-utils', () => ({
  storeAccountData: jest.fn(),
}));

jest.mock('../utils', () => ({
  ...jest.requireActual('../utils'),
  handleNavigation: jest.fn(),
}));

jest.mock('../../../lib/oauth/hooks.tsx', () => {
  return {
    __esModule: true,
    useFinishOAuthFlowHandler: jest.fn(),
    useOAuthKeysCheck: jest.fn(),
  };
});

let mockNavigate = jest.fn();
let mockLocationPathname = '';
let mockLocationStateValue: any = {};

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
  useLocation: () => ({
    pathname: mockLocationPathname,
    search: '',
    hash: '',
    state: mockLocationStateValue,
    key: 'default',
  }),
}));

function mockReachRouter(pathname = '', locationState = {}) {
  mockLocationPathname = pathname;
  mockLocationStateValue = locationState;
}

let currentPageProps: SigninRecoveryPhoneProps | undefined;
function mockSigninRecoveryPhoneModule() {
  jest
    .spyOn(SigninRecoveryPhoneModule, 'default')
    .mockImplementation((props) => {
      currentPageProps = props;
      return <div>signin recovery phone mock</div>;
    });
}

function applyDefaultMocks() {
  jest.resetAllMocks();
  jest.restoreAllMocks();

  currentPageProps = undefined;
  mockSigninRecoveryPhoneModule();
  (useFinishOAuthFlowHandler as jest.Mock).mockImplementation(() => ({
    finishOAuthFlowHandler: jest
      .fn()
      .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE),
    oAuthDataError: null,
  }));
  (useOAuthKeysCheck as jest.Mock).mockImplementation(() => ({
    oAuthKeysCheckError: null,
  }));
  mockReachRouter('/signin_recovery_phone', {
    signinState: mockSigninLocationState,
    lastFourPhoneDigits: '1234',
  });
}

const renderSigninRecoveryPhoneContainer = (
  integration = createMockSigninWebIntegration() as Integration,
  fxaStatusState?: FxAStatusState
) => {
  renderWithLocalizationProvider(
    <MemoryRouter>
      <AppContext.Provider value={mockAppContext()}>
        <SigninRecoveryPhoneContainer {...{ integration, fxaStatusState }} />
      </AppContext.Provider>
    </MemoryRouter>
  );
};

describe('SigninRecoveryPhoneContainer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    applyDefaultMocks();
  });

  describe('without keys after a reload', () => {
    beforeEach(() => {
      (useOAuthKeysCheck as jest.Mock).mockImplementation(() => ({
        oAuthKeysCheckError: OAUTH_ERRORS.TRY_AGAIN,
      }));
    });

    it('shows loading while fxa_status is pending', () => {
      renderSigninRecoveryPhoneContainer(undefined, 'pending');
      expect(screen.getByRole('img', { name: /Loading/ })).toBeInTheDocument();
      expect(screen.queryByText('Bad Request')).not.toBeInTheDocument();
    });

    it('shows the missing-keys error once fxa_status has answered', () => {
      renderSigninRecoveryPhoneContainer(undefined, 'answered');
      expect(screen.getByText('Bad Request')).toBeInTheDocument();
    });
  });

  describe('pre-render navigation', () => {
    it('navigates to /signin if signinState is missing', () => {
      mockReachRouter('/signin_recovery_phone', {
        lastFourPhoneDigits: '1234',
      });
      renderSigninRecoveryPhoneContainer();

      expect(mockNavigate).toHaveBeenCalledWith('/signin');
    });

    it('navigates to /signin if lastFourPhoneDigits is missing', () => {
      mockReachRouter('/signin_recovery_phone', {
        signinState: mockSigninLocationState,
      });
      renderSigninRecoveryPhoneContainer();

      expect(mockNavigate).toHaveBeenCalledWith('/signin');
    });
  });

  describe('with web integration', () => {
    it('renders SigninRecoveryPhone component with proper props', async () => {
      renderSigninRecoveryPhoneContainer();
      expect(SigninRecoveryPhoneModule.default).toHaveBeenCalled();

      expect(currentPageProps).toEqual({
        lastFourPhoneDigits: '1234',
        resendCode: expect.any(Function),
        verifyCode: expect.any(Function),
        integration: expect.any(Object),
        numBackupCodes: undefined,
        sendError: undefined,
        signinState: mockSigninLocationState,
      });
    });

    it('calls verifyCode correctly', async () => {
      renderSigninRecoveryPhoneContainer();

      await currentPageProps?.verifyCode('123456');
      expect(mockRecoveryPhoneSigninConfirm).toHaveBeenCalledWith(
        mockSigninLocationState.sessionToken,
        '123456'
      );
      expect(storeAccountData).toHaveBeenCalledWith({
        email: mockSigninLocationState.email,
        sessionToken: mockSigninLocationState.sessionToken,
        uid: mockSigninLocationState.uid,
        verified: true,
        sessionVerified: true,
      });

      expect(handleNavigation).toHaveBeenCalled();
    });

    it('calls resendCode correctly', async () => {
      renderSigninRecoveryPhoneContainer();

      await currentPageProps?.resendCode();
      expect(mockRecoveryPhoneSigninSendCode).toHaveBeenCalledWith(
        mockSigninLocationState.sessionToken
      );
    });

    it('passes isSessionAALUpgrade as a navigation option to handleNavigation', async () => {
      mockReachRouter('/signin_recovery_phone', {
        signinState: {
          ...mockSigninLocationState,
          isSessionAALUpgrade: true,
        },
        lastFourPhoneDigits: '1234',
      });

      renderSigninRecoveryPhoneContainer();

      await currentPageProps?.verifyCode('123456');

      expect(storeAccountData).toHaveBeenCalledWith({
        email: mockSigninLocationState.email,
        sessionToken: mockSigninLocationState.sessionToken,
        uid: mockSigninLocationState.uid,
        verified: true,
        sessionVerified: true,
      });

      expect(handleNavigation).toHaveBeenCalledWith(
        expect.objectContaining({
          isSessionAALUpgrade: true,
        })
      );
    });
  });

  describe('passwordless redirect to set_password when keys are required', () => {
    const keysRequiredIntegration = () => {
      const integration =
        createMockSigninOAuthNativeSyncIntegration() as Integration;
      integration.wantsKeys = () => true;
      return integration;
    };

    it.each([
      ['isPasswordlessOtpSignin', 'otp'],
      ['isSignInWithThirdPartyAuth', 'third_party_auth'],
    ])(
      'redirects a %s sign-in to set_password with reason %s',
      async (marker, expectedReason) => {
        mockReachRouter('/signin_recovery_phone', {
          signinState: { ...mockSigninLocationState, [marker]: true },
          lastFourPhoneDigits: '1234',
        });
        renderSigninRecoveryPhoneContainer(keysRequiredIntegration());

        await currentPageProps?.verifyCode('123456');

        expect(mockNavigate).toHaveBeenCalledWith(
          expect.stringContaining('/post_verify/set_password'),
          expect.objectContaining({
            replace: true,
            state: { passwordCreationReason: expectedReason },
          })
        );
        // Web channel messages must be deferred until the password is set.
        expect(handleNavigation).not.toHaveBeenCalled();
      }
    );

    it('records the recovery-phone success metric before the redirect', async () => {
      const successSpy = jest
        .spyOn(GleanMetrics.login, 'recoveryPhoneSuccessView')
        .mockImplementation(() => {});
      mockReachRouter('/signin_recovery_phone', {
        signinState: {
          ...mockSigninLocationState,
          isPasswordlessOtpSignin: true,
        },
        lastFourPhoneDigits: '1234',
      });
      renderSigninRecoveryPhoneContainer(keysRequiredIntegration());

      await currentPageProps?.verifyCode('123456');

      // Recovery succeeded even though we redirect to set_password, so the
      // success funnel event must still fire.
      expect(successSpy).toHaveBeenCalledTimes(1);
      expect(mockNavigate).toHaveBeenCalledWith(
        expect.stringContaining('/post_verify/set_password'),
        expect.anything()
      );
      successSpy.mockRestore();
    });

    it('continues through handleNavigation when keys are not required', async () => {
      const integration =
        createMockSigninOAuthNativeSyncIntegration() as Integration;
      integration.wantsKeys = () => false;
      mockReachRouter('/signin_recovery_phone', {
        signinState: {
          ...mockSigninLocationState,
          isPasswordlessOtpSignin: true,
        },
        lastFourPhoneDigits: '1234',
      });
      renderSigninRecoveryPhoneContainer(integration);

      await currentPageProps?.verifyCode('123456');

      expect(handleNavigation).toHaveBeenCalled();
      expect(mockNavigate).not.toHaveBeenCalledWith(
        expect.stringContaining('/post_verify/set_password'),
        expect.anything()
      );
    });

    // Without this, /pair tags cad_firefox.choice_view as password_login for a
    // user who actually signed in with an email OTP code (FXA-14133).
    it('forwards isPasswordlessOtpSignin to handleNavigation for an OTP sign-in', async () => {
      const integration =
        createMockSigninOAuthNativeSyncIntegration() as Integration;
      integration.wantsKeys = () => false;
      mockReachRouter('/signin_recovery_phone', {
        signinState: {
          ...mockSigninLocationState,
          isPasswordlessOtpSignin: true,
        },
        lastFourPhoneDigits: '1234',
      });
      renderSigninRecoveryPhoneContainer(integration);

      await currentPageProps?.verifyCode('123456');

      expect(handleNavigation).toHaveBeenCalledWith(
        expect.objectContaining({ isPasswordlessOtpSignin: true })
      );
    });

    it('leaves isPasswordlessOtpSignin unset for a password sign-in', async () => {
      const integration =
        createMockSigninOAuthNativeSyncIntegration() as Integration;
      integration.wantsKeys = () => false;
      mockReachRouter('/signin_recovery_phone', {
        signinState: mockSigninLocationState,
        lastFourPhoneDigits: '1234',
      });
      renderSigninRecoveryPhoneContainer(integration);

      await currentPageProps?.verifyCode('123456');

      expect(handleNavigation).toHaveBeenCalledWith(
        expect.objectContaining({ isPasswordlessOtpSignin: undefined })
      );
    });

    it('redirects with reason third_party_auth when both passwordless markers are set', async () => {
      mockReachRouter('/signin_recovery_phone', {
        signinState: {
          ...mockSigninLocationState,
          isPasswordlessOtpSignin: true,
          isSignInWithThirdPartyAuth: true,
        },
        lastFourPhoneDigits: '1234',
      });
      renderSigninRecoveryPhoneContainer(keysRequiredIntegration());

      await currentPageProps?.verifyCode('123456');

      expect(mockNavigate).toHaveBeenCalledWith(
        expect.stringContaining('/post_verify/set_password'),
        {
          replace: true,
          state: { passwordCreationReason: 'third_party_auth' },
        }
      );
    });

    it('continues through handleNavigation for a password sign-in when keys are required', async () => {
      mockReachRouter('/signin_recovery_phone', {
        signinState: mockSigninLocationState,
        lastFourPhoneDigits: '1234',
      });
      renderSigninRecoveryPhoneContainer(keysRequiredIntegration());

      await currentPageProps?.verifyCode('123456');

      expect(handleNavigation).toHaveBeenCalled();
      expect(mockNavigate).not.toHaveBeenCalledWith(
        expect.stringContaining('/post_verify/set_password'),
        expect.anything()
      );
    });
  });

  describe('with mobile integration', () => {
    it('calls handleNavigation with performNavigation set to false', async () => {
      const integration = createMockSigninOAuthNativeSyncIntegration({
        isMobile: true,
      }) as Integration;

      renderSigninRecoveryPhoneContainer(integration);

      await currentPageProps?.verifyCode('123456');
      expect(handleNavigation).toHaveBeenCalledWith(
        expect.objectContaining({
          performNavigation: false,
        })
      );
    });
  });

  describe('useOAuthKeysCheck', () => {
    it('skips the keys check when the sign-in is passwordless OTP', () => {
      mockReachRouter('/signin_recovery_phone', {
        signinState: {
          ...mockSigninLocationState,
          isPasswordlessOtpSignin: true,
        },
        lastFourPhoneDigits: '1234',
      });
      renderSigninRecoveryPhoneContainer();
      const lastArg = (useOAuthKeysCheck as jest.Mock).mock.calls[0]?.[3];
      expect(lastArg).toBe(true);
    });

    it('renders the recovery phone component when keys check is skipped for passwordless flow', () => {
      (useOAuthKeysCheck as jest.Mock).mockImplementationOnce(
        (_integration: any, _kft: any, _ubk: any, skipKeysCheck: boolean) => ({
          oAuthKeysCheckError: skipKeysCheck
            ? null
            : { errno: 1, message: 'TRY_AGAIN' },
        })
      );
      mockReachRouter('/signin_recovery_phone', {
        signinState: {
          ...mockSigninLocationState,
          isPasswordlessOtpSignin: true,
        },
        lastFourPhoneDigits: '1234',
      });
      renderSigninRecoveryPhoneContainer();
      expect(currentPageProps).toBeDefined();
    });
  });
});
