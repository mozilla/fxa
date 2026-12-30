/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as ModelsModule from '../../../models';
import { OAuthNativeClients, OAuthNativeServices } from '@fxa/accounts/oauth';
import * as CacheModule from '../../../lib/cache';

import { act, screen, waitFor } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import ThirdPartyAuthCallback from '.';
import { AppContext } from '../../../models';
import { createAppContext, mockAppContext } from '../../../models/mocks';
import { useAccount, useAuthClient } from '../../../models';
import { useFinishOAuthFlowHandler } from '../../../lib/oauth/hooks';
import {
  handleNavigation,
  ensureCanLinkAcountOrRedirect,
} from '../../Signin/utils';
import { QueryParams } from '../../../index';
import { mockUseFxAStatus } from '../../../lib/hooks/useFxAStatus/mocks';
import type { FxAStatusState } from '../../../lib/hooks/useFxAStatus';
import { MOCK_EMAIL, MOCK_SESSION_TOKEN } from '../../mocks';
import { MemoryRouter } from 'react-router';
import { GenericData } from '../../../lib/model-data';
import {
  THIRD_PARTY_AUTH_CODE_VERIFIER_KEY,
  THIRD_PARTY_AUTH_NONCE_KEY,
} from '../../../models/integrations/third-party-auth-callback-integration';

const mockSwitchIntegration = jest.fn();
jest.mock('../../../models', () => {
  const mockAuthClient = {
    checkTotpTokenExists: jest.fn().mockResolvedValue({ verified: true }),
    sessionResendVerifyCode: jest.fn().mockResolvedValue(undefined),
  };
  return {
    ...jest.requireActual('../../../models'),
    useClientInfoState: jest.fn(),
    useProductInfoState: jest.fn(),
    useAccount: jest.fn(),
    useAuthClient: () => mockAuthClient,
    useSwitchIntegration: () => mockSwitchIntegration,
  };
});

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useLocation: () => {
    return {
      search: '?',
    };
  },
}));

// The provider stored on the account record, for the set-password page
function storedThirdPartyAuth(uid = 'uid') {
  const accounts = JSON.parse(
    window.localStorage.getItem('__fxa_storage.accounts') || '{}'
  );
  return accounts[uid]?.thirdPartyAuth;
}

function mockCurrentAccount(
  storedAccount = {
    uid: '123',
    sessionToken: MOCK_SESSION_TOKEN,
    email: MOCK_EMAIL,
  }
) {
  jest.spyOn(CacheModule, 'currentAccount').mockReturnValue(storedAccount);
}

jest.mock('../../../lib/oauth/hooks', () => {
  return {
    __esModule: true,
    useFinishOAuthFlowHandler: jest.fn(),
  };
});

jest.mock('../../Signin/utils', () => {
  return {
    __esModule: true,
    ...jest.requireActual('../../Signin/utils'),
    handleNavigation: jest.fn(),
    ensureCanLinkAcountOrRedirect: jest.fn(),
  };
});

jest.mock('../../../lib/channels/firefox', () => ({
  __esModule: true,
  default: {
    fxaCanLinkAccount: jest.fn(),
  },
}));

const mockNavigateWithQuery = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigateWithQuery,
}));

const MOCK_NONCE = 'abc123';

function mockThirdPartyAuthCallbackIntegration({
  error,
  provider = 'google',
  iss,
}: { error?: string; provider?: string; iss?: string } = {}) {
  return new ModelsModule.ThirdPartyAuthCallbackIntegration(
    new GenericData({
      code: 'code',
      provider,
      error,
      iss,
      state: encodeURIComponent(
        `https://accounts.firefox.com/?flowId=aaaa&flowBeginTime=1734112296000&utm_campaign=testo&tpaNonce=${MOCK_NONCE}`
      ),
    })
  );
}

function mockWebIntegration({ redirectTo }: { redirectTo?: string } = {}) {
  return new ModelsModule.WebIntegration(
    new GenericData({
      redirect_to: redirectTo,
    })
  );
}

const SYNC_SCOPE = 'https://identity.mozilla.com/apps/oldsync';

function mockOAuthNativeIntegration({
  service,
  keysJwk,
}: { service?: string; keysJwk?: string } = {}) {
  const integration = new ModelsModule.OAuthNativeIntegration(
    new GenericData({
      service,
    }),
    new GenericData({}),
    {
      scopedKeysEnabled: true,
      scopedKeysValidation: {
        [SYNC_SCOPE]: { redirectUris: ['https://mock.com'] },
      },
      isPromptNoneEnabled: true,
      isPromptNoneEnabledClientIds: [],
    }
  );
  integration.clientInfo = {
    clientId: OAuthNativeClients.FirefoxDesktop,
    serviceName: service,
    redirectUri: 'https://mock.com',
    trusted: true,
    imageUri: '',
  };
  // A keysJwk with the Sync scope makes the request require keys.
  if (keysJwk !== undefined) {
    integration.data.keysJwk = keysJwk;
    integration.data.scope = `${SYNC_SCOPE} profile`;
  }
  return integration;
}

function renderWith(props?: {
  flowQueryParams?: QueryParams;
  integration: ModelsModule.Integration;
  fxaStatusState?: FxAStatusState;
}) {
  const {
    flowQueryParams = {
      flowId: 'bbbb',
      flowBeginTime: 1734112296874,
    },
    integration = mockThirdPartyAuthCallbackIntegration(),
    fxaStatusState = 'answered',
  } = props ?? {};
  const useFxAStatusResult = mockUseFxAStatus({ fxaStatusState });
  return renderWithLocalizationProvider(
    <MemoryRouter>
      <AppContext.Provider
        value={{ ...mockAppContext(), ...createAppContext() }}
      >
        <ThirdPartyAuthCallback
          {...{ flowQueryParams, integration, useFxAStatusResult }}
        />
      </AppContext.Provider>
    </MemoryRouter>
  );
}

describe('ThirdPartyAuthCallback component', () => {
  let mockHandleNavigation: jest.Mock;
  beforeEach(() => {
    mockSwitchIntegration.mockClear();

    (useFinishOAuthFlowHandler as jest.Mock).mockImplementation(() => ({
      finishOAuthFlowHandler: jest.fn(),
      oAuthDataError: null,
    }));
    mockHandleNavigation = jest.fn().mockResolvedValue({ error: null });
    (handleNavigation as jest.Mock).mockReturnValue(mockHandleNavigation);
    (ensureCanLinkAcountOrRedirect as jest.Mock).mockResolvedValue(true);
    // useAuthClient returns a stable mock; restore its implementations here
    // because afterEach's resetAllMocks() wipes them between tests.
    const authClient = useAuthClient();
    (authClient.checkTotpTokenExists as jest.Mock).mockResolvedValue({
      verified: true,
    });
    (authClient.sessionResendVerifyCode as jest.Mock).mockResolvedValue(
      undefined
    );
    mockNavigateWithQuery.mockClear();
    mockCurrentAccount();
    sessionStorage.setItem(THIRD_PARTY_AUTH_NONCE_KEY, MOCK_NONCE);
    sessionStorage.removeItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY);
    window.localStorage.clear();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('renders as expected', async () => {
    renderWith();
    screen.getByTestId('loading-spinner');
  });

  it('verifies third-party auth response and navigates', async () => {
    const mockVerifyAccountThirdParty = jest.fn().mockResolvedValue({
      uid: 'uid',
      sessionToken: 'sessionToken',
      providerUid: 'providerUid',
      email: 'email@example.com',
    });
    const mockAccount = {
      verifyAccountThirdParty: mockVerifyAccountThirdParty,
    };
    (useAccount as jest.Mock).mockReturnValue(mockAccount);

    const mockFinishOAuthFlowHandler = jest.fn();
    (useFinishOAuthFlowHandler as jest.Mock).mockReturnValue({
      finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
    });

    renderWith({
      flowQueryParams: {
        flowId: 'bbbb',
        flowBeginTime: 1734112296874,
      },
      integration: mockThirdPartyAuthCallbackIntegration(),
    });

    await waitFor(() => {
      expect(mockVerifyAccountThirdParty).toHaveBeenCalledWith(
        'code',
        'google',
        undefined,
        {
          utmCampaign: 'testo',
          flowId: 'aaaa',
          flowBeginTime: 1734112296000,
        },
        undefined
      );
    });

    await waitFor(() => {
      expect(mockSwitchIntegration).toHaveBeenCalledWith(
        '/post_verify/third_party_auth/callback?flowId=aaaa&flowBeginTime=1734112296000&utm_campaign=testo'
      );
    });
    // The set-password page reads it to name the provider
    expect(storedThirdPartyAuth()).toEqual({
      provider: 'google',
      session: 'sessionT',
    });
  });

  it('does not record the provider when the code is not redeemed', async () => {
    const verifyAccountThirdParty = jest
      .fn()
      .mockRejectedValue(new Error('nope'));
    (useAccount as jest.Mock).mockReturnValue({ verifyAccountThirdParty });
    renderWith({ integration: mockThirdPartyAuthCallbackIntegration() });

    await waitFor(() => {
      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/');
    });
    expect(verifyAccountThirdParty).toHaveBeenCalled();
    expect(storedThirdPartyAuth()).toBeUndefined();
  });

  describe('state nonce', () => {
    let mockVerifyAccountThirdParty: jest.Mock;
    beforeEach(() => {
      mockVerifyAccountThirdParty = jest.fn().mockResolvedValue({
        uid: 'uid',
        sessionToken: 'sessionToken',
        providerUid: 'providerUid',
        email: 'email@example.com',
      });
      (useAccount as jest.Mock).mockReturnValue({
        verifyAccountThirdParty: mockVerifyAccountThirdParty,
      });
    });

    it('does not redeem the code when no nonce is stored', async () => {
      sessionStorage.removeItem(THIRD_PARTY_AUTH_NONCE_KEY);
      renderWith();

      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith('/');
      });
      expect(mockVerifyAccountThirdParty).not.toHaveBeenCalled();
    });

    it('does not redeem the code when the stored nonce does not match', async () => {
      sessionStorage.setItem(THIRD_PARTY_AUTH_NONCE_KEY, 'other');
      renderWith();

      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith('/');
      });
      expect(mockVerifyAccountThirdParty).not.toHaveBeenCalled();
      expect(sessionStorage.getItem(THIRD_PARTY_AUTH_NONCE_KEY)).toBeNull();
    });

    it('does not redeem the code when the state has no nonce', async () => {
      const integration = new ModelsModule.ThirdPartyAuthCallbackIntegration(
        new GenericData({
          code: 'code',
          provider: 'google',
          state: encodeURIComponent(
            'https://accounts.firefox.com/?flowId=aaaa'
          ),
        })
      );
      renderWith({ integration });

      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith('/');
      });
      expect(mockVerifyAccountThirdParty).not.toHaveBeenCalled();
    });

    it('redeems the code when the stored nonce matches, and spends it', async () => {
      renderWith();

      await waitFor(() => {
        expect(mockVerifyAccountThirdParty).toHaveBeenCalled();
      });
      expect(sessionStorage.getItem(THIRD_PARTY_AUTH_NONCE_KEY)).toBeNull();
    });

    it('does not redeem a second callback with the same nonce', async () => {
      const { unmount } = renderWith();
      await waitFor(() => {
        expect(mockVerifyAccountThirdParty).toHaveBeenCalledTimes(1);
      });
      unmount();

      renderWith();

      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith('/');
      });
      expect(mockVerifyAccountThirdParty).toHaveBeenCalledTimes(1);
    });

    it('spends the nonce when the provider returns an error', async () => {
      renderWith({
        integration: mockThirdPartyAuthCallbackIntegration({
          error: 'access_denied',
        }),
      });

      await waitFor(() => {
        expect(mockSwitchIntegration).toHaveBeenCalled();
      });
      expect(sessionStorage.getItem(THIRD_PARTY_AUTH_NONCE_KEY)).toBeNull();
    });

    it('throws to the error boundary on a provider error with a malformed state', () => {
      const consoleError = jest
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const integration = new ModelsModule.ThirdPartyAuthCallbackIntegration(
        new GenericData({ error: 'access_denied', state: 'notaurl' })
      );

      expect(() => renderWith({ integration })).toThrow('Invalid URL');
      consoleError.mockRestore();
    });

    describe('oidc provider', () => {
      const CODE_VERIFIER = 'v'.repeat(43);
      const ISSUER = 'https://sso.example.org/realms/fxa';

      it('redeems the code with the PKCE code_verifier and the iss, and spends both', async () => {
        sessionStorage.setItem(
          THIRD_PARTY_AUTH_CODE_VERIFIER_KEY,
          CODE_VERIFIER
        );
        renderWith({
          integration: mockThirdPartyAuthCallbackIntegration({
            provider: 'oidc',
            iss: ISSUER,
          }),
        });

        await waitFor(() => {
          expect(mockVerifyAccountThirdParty).toHaveBeenCalledWith(
            'code',
            'oidc',
            undefined,
            expect.any(Object),
            { codeVerifier: CODE_VERIFIER, iss: ISSUER }
          );
        });
        expect(sessionStorage.getItem(THIRD_PARTY_AUTH_NONCE_KEY)).toBeNull();
        expect(
          sessionStorage.getItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY)
        ).toBeNull();
        await waitFor(() => {
          expect(storedThirdPartyAuth()).toEqual({
            provider: 'oidc',
            session: 'sessionT',
          });
        });
      });

      it('does not redeem the code without a code_verifier', async () => {
        renderWith({
          integration: mockThirdPartyAuthCallbackIntegration({
            provider: 'oidc',
          }),
        });

        await waitFor(() => {
          expect(mockNavigateWithQuery).toHaveBeenCalledWith('/');
        });
        expect(mockVerifyAccountThirdParty).not.toHaveBeenCalled();
      });

      it('does not redeem the code when the nonce does not match', async () => {
        sessionStorage.setItem(THIRD_PARTY_AUTH_NONCE_KEY, 'other');
        sessionStorage.setItem(
          THIRD_PARTY_AUTH_CODE_VERIFIER_KEY,
          CODE_VERIFIER
        );
        renderWith({
          integration: mockThirdPartyAuthCallbackIntegration({
            provider: 'oidc',
          }),
        });

        await waitFor(() => {
          expect(mockNavigateWithQuery).toHaveBeenCalledWith('/');
        });
        expect(mockVerifyAccountThirdParty).not.toHaveBeenCalled();
        expect(
          sessionStorage.getItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY)
        ).toBeNull();
      });

      it('does not redeem the code when the callback does not match the oidc flow this tab started', async () => {
        sessionStorage.setItem(
          THIRD_PARTY_AUTH_CODE_VERIFIER_KEY,
          CODE_VERIFIER
        );
        renderWith();

        await waitFor(() => {
          expect(mockNavigateWithQuery).toHaveBeenCalledWith('/');
        });
        expect(mockVerifyAccountThirdParty).not.toHaveBeenCalled();
      });

      it('spends the code_verifier when the provider returns an error', async () => {
        sessionStorage.setItem(
          THIRD_PARTY_AUTH_CODE_VERIFIER_KEY,
          CODE_VERIFIER
        );
        renderWith({
          integration: mockThirdPartyAuthCallbackIntegration({
            provider: 'oidc',
            error: 'access_denied',
          }),
        });

        await waitFor(() => {
          expect(mockSwitchIntegration).toHaveBeenCalled();
        });
        expect(
          sessionStorage.getItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY)
        ).toBeNull();
      });
    });

    it('spends the nonce when the callback has no code', async () => {
      const integration = new ModelsModule.ThirdPartyAuthCallbackIntegration(
        new GenericData({
          provider: 'google',
          state: encodeURIComponent(
            `https://accounts.firefox.com/?tpaNonce=${MOCK_NONCE}`
          ),
        })
      );
      renderWith({ integration });

      await waitFor(() => {
        expect(sessionStorage.getItem(THIRD_PARTY_AUTH_NONCE_KEY)).toBeNull();
      });
      expect(mockVerifyAccountThirdParty).not.toHaveBeenCalled();
    });
  });

  it('redirects to signin on third party auth error', async () => {
    const mockAccount = {};
    (useAccount as jest.Mock).mockReturnValue(mockAccount);

    const integration = mockThirdPartyAuthCallbackIntegration({
      error: 'access_denied',
    });

    const mockFinishOAuthFlowHandler = jest.fn();
    (useFinishOAuthFlowHandler as jest.Mock).mockReturnValue({
      finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
    });

    renderWith({ integration });

    expect(mockSwitchIntegration).toHaveBeenCalledWith(
      '/?flowId=aaaa&flowBeginTime=1734112296000&utm_campaign=testo'
    );
  });
  it('redirects to web redirect', async () => {
    const redirectTo = 'http://localhost/?surprisinglyValid';
    const mockFinishOAuthFlowHandler = jest.fn();

    (useFinishOAuthFlowHandler as jest.Mock).mockReturnValue({
      finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
    });

    const integration = mockWebIntegration({ redirectTo });

    renderWith({ integration });

    await waitFor(() => {
      expect(handleNavigation).toHaveBeenCalledWith({
        navigate: expect.any(Function),
        email: 'johndope@example.com',
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
        handleFxaLogin: false,
        handleFxaOAuthLogin: false,
        integration: integration,
        isSignInWithThirdPartyAuth: true,
        queryParams: '?',
        redirectTo: redirectTo,
        authClient: useAuthClient(),
        signinData: {
          sessionToken: MOCK_SESSION_TOKEN,
          uid: '123',
          verificationMethod: 'totp-2fa',
          verificationReason: 'login',
          emailVerified: false,
          sessionVerified: false,
        },
      });
    });
  });

  it('navigates to signin when the stored session token is invalid', async () => {
    (useAuthClient().checkTotpTokenExists as jest.Mock).mockRejectedValue({
      code: 401,
      errno: 110,
    });

    renderWith({ integration: mockWebIntegration() });

    await waitFor(() => {
      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/');
    });
    expect(handleNavigation).not.toHaveBeenCalled();
  });

  it('sets handleFxaLogin and handleFxaOAuthLogin to true for non-Sync services', async () => {
    const integration = mockOAuthNativeIntegration({
      service: OAuthNativeServices.Relay,
    });
    renderWith({ integration });

    await waitFor(() => {
      expect(handleNavigation).toHaveBeenCalledWith(
        expect.objectContaining({
          handleFxaLogin: true,
          handleFxaOAuthLogin: true,
          isSignInWithThirdPartyAuth: true,
        })
      );
    });
  });

  it('sets handleFxaLogin and handleFxaOAuthLogin to false for Sync integrations', async () => {
    const integration = mockOAuthNativeIntegration({
      service: OAuthNativeServices.Sync,
    });
    renderWith({ integration });
    await waitFor(() => {
      expect(handleNavigation).toHaveBeenCalledWith(
        expect.objectContaining({
          handleFxaLogin: false,
          handleFxaOAuthLogin: false,
          isSignInWithThirdPartyAuth: true,
        })
      );
    });
  });

  it('defers handleFxaLogin and handleFxaOAuthLogin for service=vpn when the request includes the Sync scope', async () => {
    const integration = mockOAuthNativeIntegration({
      service: OAuthNativeServices.Vpn,
      keysJwk: 'mock-keys-jwk',
    });
    renderWith({ integration });
    await waitFor(() => {
      expect(handleNavigation).toHaveBeenCalledWith(
        expect.objectContaining({
          handleFxaLogin: false,
          handleFxaOAuthLogin: false,
          isSignInWithThirdPartyAuth: true,
        })
      );
    });
  });

  it("signs in immediately for service=vpn when Desktop's Sync scope is ignored", async () => {
    const integration = mockOAuthNativeIntegration({
      service: OAuthNativeServices.Vpn,
      keysJwk: 'mock-keys-jwk',
    });
    integration.ignoreDesktopSyncScope = true;
    renderWith({ integration });
    await waitFor(() => {
      expect(handleNavigation).toHaveBeenCalledWith(
        expect.objectContaining({
          handleFxaLogin: true,
          handleFxaOAuthLogin: true,
          isSignInWithThirdPartyAuth: true,
        })
      );
    });
  });

  it('waits for fxa_status before navigating', async () => {
    const integration = mockOAuthNativeIntegration({
      service: OAuthNativeServices.Vpn,
      keysJwk: 'mock-keys-jwk',
    });
    renderWith({ integration, fxaStatusState: 'pending' });
    await act(async () => {});
    expect(handleNavigation).not.toHaveBeenCalled();
  });

  it('defers handleFxaLogin and handleFxaOAuthLogin for service=relay when the request includes the Sync scope', async () => {
    // A passwordless third-party account (created via another RP) signing into
    // Relay with the Sync scope must also set a password
    const integration = mockOAuthNativeIntegration({
      service: OAuthNativeServices.Relay,
      keysJwk: 'mock-keys-jwk',
    });
    renderWith({ integration });
    await waitFor(() => {
      expect(handleNavigation).toHaveBeenCalledWith(
        expect.objectContaining({
          handleFxaLogin: false,
          handleFxaOAuthLogin: false,
          isSignInWithThirdPartyAuth: true,
        })
      );
    });
  });

  it('calls ensureCanLinkAcountOrRedirect', async () => {
    const linkedAccountEmail = 'user@example.com';
    const linkedAccountUid = '123';

    mockCurrentAccount({
      uid: linkedAccountUid,
      sessionToken: MOCK_SESSION_TOKEN,
      email: linkedAccountEmail,
    });

    const integration = mockOAuthNativeIntegration({
      service: OAuthNativeServices.Relay,
    });

    renderWith({ integration });

    await waitFor(() => {
      expect(ensureCanLinkAcountOrRedirect).toHaveBeenCalledWith(
        expect.objectContaining({
          email: linkedAccountEmail,
          uid: linkedAccountUid,
        })
      );
    });
  });
});
