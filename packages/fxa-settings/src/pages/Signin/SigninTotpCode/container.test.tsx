/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Mocked Module Imports
import * as SigninTotpCodeModule from './index';
import * as UseValidateModule from '../../../lib/hooks/useValidate';
import * as CacheModule from '../../../lib/cache';
import * as ReactUtils from 'fxa-react/lib/utils';
import * as ModelsModule from '../../../models';
import * as OAuthHooksModule from '../../../lib/oauth/hooks';

// Regular imports
import { screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { SigninTotpCodeProps } from './index';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import SigninTotpCodeContainer from './container';
import { MozServices } from '../../../lib/types';
import {
  createMockWebIntegration,
  createOAuthNativeIntegration,
} from '../SigninTokenCode/mocks';
import type { FxAStatusState } from '../../../lib/hooks/useFxAStatus';
import {
  Integration,
  useSensitiveDataClient,
  useSession,
} from '../../../models';
import { mockSensitiveDataClient as createMockSensitiveDataClient } from '../../../models/mocks';

import {
  MOCK_NON_TOTP_LOCATION_STATE,
  MOCK_TOTP_LOCATION_STATE,
} from './mocks';
import { SigninLocationState } from '../interfaces';
import {
  MOCK_AUTH_PW,
  MOCK_AUTH_PW_V2,
  MOCK_CLIENT_SALT,
  MOCK_EMAIL,
  MOCK_UNWRAP_BKEY,
  MOCK_UNWRAP_BKEY_V2,
  mockLoadingSpinnerModule,
} from '../../mocks';
import { tryFinalizeUpgrade } from '../../../lib/auth-key-stretch-upgrade';

let integration: Integration;

function mockWebIntegration() {
  integration = createMockWebIntegration() as Integration;
}

let currentPageProps: SigninTotpCodeProps | undefined;
function mockSigninTotpModule() {
  currentPageProps = undefined;
  jest
    .spyOn(SigninTotpCodeModule, 'SigninTotpCode')
    .mockImplementation((props) => {
      currentPageProps = props;
      return <div>signin totp code mock</div>;
    });
}

function mockUseValidateModule(opts: any = {}) {
  jest.spyOn(UseValidateModule, 'useValidatedQueryParams').mockReturnValue({
    queryParamModel: {
      verificationReason: 'login',
      service: 'sync',
      ...opts,
    },
    validationError: undefined,
  });
}

jest.mock('../../../models', () => {
  return {
    ...jest.requireActual('../../../models'),
    useAuthClient: jest.fn(),
    useSensitiveDataClient: jest.fn(),
    useSession: jest.fn(),
  };
});

jest.mock('../../../lib/auth-key-stretch-upgrade', () => {
  return {
    tryFinalizeUpgrade: jest.fn(),
  };
});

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

function mockReactUtilsModule() {
  jest.spyOn(ReactUtils, 'hardNavigate').mockImplementation(() => {});
}

let mockNavigate = jest.fn();
let mockLocationState: SigninLocationState | undefined;

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
  useLocation: () => ({
    pathname: '/signin_token_code',
    search: '',
    hash: '',
    state: mockLocationState,
    key: 'default',
  }),
}));

function mockReachRouter(locationState?: SigninLocationState) {
  mockNavigate.mockReset();
  mockLocationState = locationState;
}

// Mock auth client
const mockAuthClient = {
  verifyTotpCode: jest.fn(),
};

function mockVerifyTotp(success: boolean = true, errorOut: boolean = false) {
  mockAuthClient.verifyTotpCode.mockReset();
  if (errorOut) {
    mockAuthClient.verifyTotpCode.mockRejectedValue(
      new Error('Unexpected error')
    );
  } else if (!success) {
    mockAuthClient.verifyTotpCode.mockResolvedValue({ success: false });
  } else {
    mockAuthClient.verifyTotpCode.mockResolvedValue({ success: true });
  }

  (ModelsModule.useAuthClient as jest.Mock).mockImplementation(
    () => mockAuthClient
  );
}
const mockSensitiveDataClient = createMockSensitiveDataClient();
function resetMockSensitiveDataClient() {
  mockSensitiveDataClient.AuthData = undefined;
  mockSensitiveDataClient.KeyStretchUpgradeData = undefined;
  (useSensitiveDataClient as jest.Mock).mockImplementation(
    () => mockSensitiveDataClient
  );
}

function mockSession() {
  (useSession as jest.Mock).mockImplementation(() => {
    return {
      isSessionVerified: () => {
        return Promise.resolve(true);
      },
    };
  });
}

function applyDefaultMocks() {
  jest.resetAllMocks();
  jest.restoreAllMocks();
  mockSigninTotpModule();
  mockLoadingSpinnerModule();
  mockUseValidateModule();
  mockReactUtilsModule();
  mockCache();
  mockReachRouter(MOCK_TOTP_LOCATION_STATE);
  mockVerifyTotp();
  mockWebIntegration();
  resetMockSensitiveDataClient();
  mockSession();
}

describe('signin totp code container', () => {
  beforeEach(() => {
    applyDefaultMocks();
  });

  /** Renders the container with a fake page component */
  async function render(
    waitForPageToRender = true,
    fxaStatusState?: FxAStatusState
  ) {
    renderWithLocalizationProvider(
      <MemoryRouter>
        <SigninTotpCodeContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            fxaStatusState,
          }}
        />
      </MemoryRouter>
    );

    if (waitForPageToRender) {
      await screen.findByText('signin totp code mock');
    }
  }

  describe('without keys after a reload', () => {
    beforeEach(() => {
      const nativeIntegration = createOAuthNativeIntegration(false);
      nativeIntegration.wantsKeys = () => true;
      integration = nativeIntegration as Integration;
      jest
        .spyOn(OAuthHooksModule, 'useFinishOAuthFlowHandler')
        .mockReturnValue({
          finishOAuthFlowHandler: jest.fn(),
          oAuthDataError: null,
        });
    });

    it('shows loading while fxa_status is pending', async () => {
      await render(false, 'pending');
      expect(screen.getByRole('img', { name: /Loading/ })).toBeInTheDocument();
      expect(screen.queryByText('Bad Request')).not.toBeInTheDocument();
    });

    it('shows the missing-keys error once fxa_status has answered', async () => {
      await render(false, 'answered');
      expect(screen.getByText('Bad Request')).toBeInTheDocument();
    });
  });

  it('returns true when code valid', async () => {
    await render();
    expect(SigninTotpCodeModule.SigninTotpCode).toHaveBeenCalled();
    const result = await currentPageProps?.submitTotpCode('123456');

    expect(result?.error).toBeUndefined();
  });

  it('runs keys stretch upgrade when required', async () => {
    mockSensitiveDataClient.KeyStretchUpgradeData = {
      email: MOCK_EMAIL,
      v1Credentials: {
        authPW: MOCK_AUTH_PW,
        unwrapBKey: MOCK_UNWRAP_BKEY,
      },
      v2Credentials: {
        authPW: MOCK_AUTH_PW_V2,
        unwrapBKey: MOCK_UNWRAP_BKEY_V2,
        clientSalt: MOCK_CLIENT_SALT,
      },
    };
    await render();
    expect(SigninTotpCodeModule.SigninTotpCode).toHaveBeenCalled();
    const result = await currentPageProps?.submitTotpCode('123456');

    expect(result?.error).toBeUndefined();
    expect(tryFinalizeUpgrade).toHaveBeenCalled();
  });

  it('returns false when code not valid', async () => {
    mockVerifyTotp(false);

    await render();
    expect(SigninTotpCodeModule.SigninTotpCode).toHaveBeenCalled();

    const result = await currentPageProps?.submitTotpCode('123456');
    expect(result?.error).toEqual(AuthUiErrors.INVALID_TOTP_CODE);
  });

  it('handles general error', async () => {
    mockVerifyTotp(true, true);
    await render();

    expect(SigninTotpCodeModule.SigninTotpCode).toHaveBeenCalled();

    const result = await currentPageProps?.submitTotpCode('123456');
    expect(result?.error).toEqual(AuthUiErrors.UNEXPECTED_ERROR);
  });

  it('redirects if page is reached without location state', async () => {
    mockReachRouter();
    mockCache({}, true);
    await render(false);
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/');
    });
  });

  it('redirects if there is no sessionToken', async () => {
    mockReachRouter();
    mockCache({ sessionToken: '' });
    await render(false);
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/');
    });
  });

  it('redirects if verification method is not totp', async () => {
    mockReachRouter(MOCK_NON_TOTP_LOCATION_STATE);
    await render(false);
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/');
    });
  });
});
