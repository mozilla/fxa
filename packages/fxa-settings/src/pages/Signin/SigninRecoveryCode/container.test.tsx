/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as CacheModule from '../../../lib/cache';
import * as SigninRecoveryCodeModule from './index';

import { MemoryRouter } from 'react-router';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import SigninRecoveryCodeContainer from './container';
import { createMockWebIntegration } from '../../../lib/integrations/mocks';
import {
  Integration,
  useAuthClient,
  useSensitiveDataClient,
} from '../../../models';
import { mockSensitiveDataClient as createMockSensitiveDataClient } from '../../../models/mocks';
import {
  MOCK_STORED_ACCOUNT,
  MOCK_BACKUP_CODE,
  mockLoadingSpinnerModule,
  MOCK_UNWRAP_BKEY,
  MOCK_KEY_FETCH_TOKEN,
} from '../../mocks';
import { SigninRecoveryCodeProps } from './interfaces';
import { mockSigninLocationState } from '../mocks';
import { screen, waitFor } from '@testing-library/react';
import type { FxAStatusState } from '../../../lib/hooks/useFxAStatus';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { OAUTH_ERRORS } from '../../../lib/oauth/oauth-errors';
import {
  useFinishOAuthFlowHandler,
  useOAuthKeysCheck,
} from '../../../lib/oauth/hooks';

jest.mock('../../../lib/oauth/hooks', () => ({
  __esModule: true,
  useFinishOAuthFlowHandler: jest.fn(),
  useOAuthKeysCheck: jest.fn(),
}));

let integration: Integration;
function mockWebIntegration() {
  integration = createMockWebIntegration() as Integration;
}

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    loginBackupCode: {
      view: jest.fn(),
      submit: jest.fn(),
      success: jest.fn(),
    },
    isDone: jest.fn(),
  },
}));

jest.mock('../../../models', () => {
  return {
    ...jest.requireActual('../../../models'),
    useAuthClient: jest.fn(),
    useSensitiveDataClient: jest.fn(),
  };
});

let currentSigninRecoveryCodeProps: SigninRecoveryCodeProps | undefined;
const mockSensitiveDataClient = createMockSensitiveDataClient();
const mockAuthClient = {
  consumeRecoveryCode: jest.fn(),
  recoveryPhoneSigninSendCode: jest.fn(),
};
function mockSigninRecoveryCodeModule() {
  currentSigninRecoveryCodeProps = undefined;
  jest
    .spyOn(SigninRecoveryCodeModule, 'default')
    .mockImplementation((props) => {
      currentSigninRecoveryCodeProps = props;
      return <div>signin recovery code mock</div>;
    });
}

function mockCache(opts: any = {}, isEmpty = false) {
  jest.spyOn(CacheModule, 'currentAccount').mockReturnValue(
    isEmpty
      ? undefined
      : {
          sessionToken: '123',
          ...(opts || {}),
        }
  );
}

let mockLocationPathname = '';
let mockLocationStateValue: any = {};

const mockNavigate = jest.fn();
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
  mockNavigate.mockReset();
  mockLocationPathname = pathname;
  mockLocationStateValue = locationState;
}

function resetMockSensitiveDataClient() {
  (useSensitiveDataClient as jest.Mock).mockImplementation(
    () => mockSensitiveDataClient
  );
  mockSensitiveDataClient.AuthData = {
    keyFetchToken: MOCK_KEY_FETCH_TOKEN,
    unwrapBKey: MOCK_UNWRAP_BKEY,
  };
}

function resetMockAuthClient() {
  (useAuthClient as jest.Mock).mockReturnValue(mockAuthClient);
  mockAuthClient.consumeRecoveryCode.mockReset();
  mockAuthClient.recoveryPhoneSigninSendCode.mockReset();
}

function applyDefaultMocks() {
  jest.resetAllMocks();
  jest.restoreAllMocks();
  mockSigninRecoveryCodeModule();
  mockLoadingSpinnerModule();
  mockCache();
  mockReachRouter('signin_recovery_code', {
    signinState: mockSigninLocationState,
  });
  mockWebIntegration();
  resetMockSensitiveDataClient();
  resetMockAuthClient();
  (useFinishOAuthFlowHandler as jest.Mock).mockImplementation(() => ({
    finishOAuthFlowHandler: jest.fn(),
    oAuthDataError: null,
  }));
  (useOAuthKeysCheck as jest.Mock).mockImplementation(() => ({
    oAuthKeysCheckError: null,
  }));
}

function render(fxaStatusState?: FxAStatusState) {
  renderWithLocalizationProvider(
    <MemoryRouter>
      <SigninRecoveryCodeContainer
        {...{
          integration,
          fxaStatusState,
        }}
      />
    </MemoryRouter>
  );
}

describe('SigninRecoveryCode container', () => {
  beforeEach(() => {
    applyDefaultMocks();
  });
  describe('without keys after a reload', () => {
    beforeEach(() => {
      (useOAuthKeysCheck as jest.Mock).mockImplementation(() => ({
        oAuthKeysCheckError: OAUTH_ERRORS.TRY_AGAIN,
      }));
    });

    it('shows loading while fxa_status is pending', () => {
      render('pending');
      expect(screen.getByRole('img', { name: /Loading/ })).toBeInTheDocument();
      expect(screen.queryByText('Bad Request')).not.toBeInTheDocument();
    });

    it('shows the missing-keys error once fxa_status has answered', () => {
      render('answered');
      expect(screen.getByText('Bad Request')).toBeInTheDocument();
    });
  });

  describe('initial state', () => {
    it('redirects if page is reached without location state', async () => {
      mockReachRouter('signin_recovery_code');
      mockCache({}, true);
      render();
      expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('redirects if there is no sessionToken', async () => {
      mockReachRouter('signin_recovery_code');
      mockCache({ sessionToken: '' });
      render();
      expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('retrieves the session token from local storage if no location state', async () => {
      mockReachRouter('signin_recovery_code', {});
      mockCache(MOCK_STORED_ACCOUNT);
      render();
      expect(mockNavigate).not.toHaveBeenCalledWith('/');
    });

    it('reads data from sensitive data client', () => {
      render();
      expect(useOAuthKeysCheck).toHaveBeenCalledWith(
        integration,
        MOCK_KEY_FETCH_TOKEN,
        MOCK_UNWRAP_BKEY,
        undefined
      );
    });
  });

  describe('useOAuthKeysCheck', () => {
    it('skips the keys check when the sign-in is passwordless OTP', () => {
      mockReachRouter('signin_recovery_code', {
        signinState: {
          ...mockSigninLocationState,
          isPasswordlessOtpSignin: true,
        },
      });
      render();
      expect(useOAuthKeysCheck).toHaveBeenCalledWith(
        integration,
        MOCK_KEY_FETCH_TOKEN,
        MOCK_UNWRAP_BKEY,
        true
      );
    });

    it('renders the recovery code component when keys check is skipped for passwordless flow', () => {
      (useOAuthKeysCheck as jest.Mock).mockImplementationOnce(
        (_integration: any, _kft: any, _ubk: any, skipKeysCheck: boolean) => ({
          oAuthKeysCheckError: skipKeysCheck
            ? null
            : { errno: 1, message: 'TRY_AGAIN' },
        })
      );
      mockReachRouter('signin_recovery_code', {
        signinState: {
          ...mockSigninLocationState,
          isPasswordlessOtpSignin: true,
        },
      });
      render();
      expect(currentSigninRecoveryCodeProps).toBeDefined();
    });
  });

  describe('submitRecoveryCode', () => {
    it('successful', async () => {
      mockAuthClient.consumeRecoveryCode.mockResolvedValue({ remaining: 3 });
      render();
      expect(currentSigninRecoveryCodeProps).toBeDefined();
      await waitFor(async () => {
        const response =
          await currentSigninRecoveryCodeProps?.submitRecoveryCode(
            MOCK_BACKUP_CODE
          );
        expect(response?.data?.consumeRecoveryCode).toEqual({
          remaining: 3,
        });
      });
      expect(mockAuthClient.consumeRecoveryCode).toHaveBeenCalledWith(
        mockSigninLocationState.sessionToken,
        MOCK_BACKUP_CODE
      );
    });

    it('handles errors', async () => {
      const error = new Error('Invalid recovery code');
      (error as any).errno = AuthUiErrors.INVALID_RECOVERY_CODE.errno;
      mockAuthClient.consumeRecoveryCode.mockRejectedValue(error);
      render();
      expect(currentSigninRecoveryCodeProps).toBeDefined();
      await waitFor(async () => {
        const response =
          await currentSigninRecoveryCodeProps?.submitRecoveryCode(
            MOCK_BACKUP_CODE
          );

        expect(response?.data?.consumeRecoveryCode).toBeUndefined();
        expect(response?.error?.errno).toEqual(
          AuthUiErrors.INVALID_RECOVERY_CODE.errno
        );
      });
    });
  });
});
