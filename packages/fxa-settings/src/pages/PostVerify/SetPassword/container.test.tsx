/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as ModelsModule from '../../../models';
import * as CacheModule from '../../../lib/cache';
import * as SetPasswordModule from '.';
import { StoredAccountData } from '../../../lib/storage-utils';

import AuthClient, { AUTH_PROVIDER } from 'fxa-auth-client/browser';
import { thirdPartyAuthSessionMarker } from '../../../models/integrations/third-party-auth-callback-integration';
import {
  MOCK_AUTH_PW,
  MOCK_EMAIL,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_PASSWORD,
  MOCK_SESSION_TOKEN,
  MOCK_STORED_ACCOUNT,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
  mockGetWebChannelServices,
} from '../../mocks';
import { SetPasswordProps } from './interfaces';
import { MemoryRouter } from 'react-router';
import SetPasswordContainer from './container';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { mockSensitiveDataClient as createMockSensitiveDataClient } from '../../../models/mocks';
import { act, waitFor } from '@testing-library/react';
import { getSyncEngineIds, syncEngineConfigs } from '../../../lib/sync-engines';
import {
  useFinishOAuthFlowHandler,
  useOAuthKeysCheck,
} from '../../../lib/oauth/hooks';
import firefox from '../../../lib/channels/firefox';
import GleanMetrics from '../../../lib/glean';
import { mockUseFxAStatus } from '../../../lib/hooks/useFxAStatus/mocks';
import * as SigninUtils from '../../Signin/utils';
import { getDefault } from '../../../lib/config';

jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: jest.fn(),
  useConfig: jest.fn(),
  useSensitiveDataClient: jest.fn(),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    postVerifySetPassword: {
      success: jest.fn(),
    },
    passkey: {
      authSuccess: jest.fn(),
    },
  },
}));

const mockAuthClient = new AuthClient('http://localhost:9000', {
  keyStretchVersion: 1,
});
jest.mock('../../../lib/oauth/hooks.tsx', () => {
  return {
    __esModule: true,
    useFinishOAuthFlowHandler: jest.fn(),
    useOAuthKeysCheck: jest.fn(),
  };
});

const mockSensitiveDataClient = createMockSensitiveDataClient();

const mockNavigate = jest.fn();
// /signin reads `origin` to explain that the sign-in is for Sync setup.
const SIGNIN_REDIRECT = {
  replace: true,
  state: { origin: 'post-verify-set-password' },
};
const mockLocation = {
  state: undefined as Record<string, unknown> | undefined,
};
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  navigate: jest.fn(),
  useNavigate: () => mockNavigate,
  useLocation: () => ({
    pathname: '/post_verify/set_password',
    search: '',
    hash: '',
    state: mockLocation.state,
  }),
}));
function mockModelsModule() {
  mockAuthClient.createPassword = jest.fn().mockResolvedValue({
    passwordCreated: 123456,
    authPW: MOCK_AUTH_PW,
    unwrapBKey: MOCK_UNWRAP_BKEY,
  });
  mockAuthClient.accountEmails = jest.fn().mockResolvedValue({
    primary: MOCK_EMAIL,
    original: MOCK_EMAIL,
  });
  mockAuthClient.sessionReauthWithAuthPW = jest
    .fn()
    .mockResolvedValue({ keyFetchToken: MOCK_KEY_FETCH_TOKEN });
  mockAuthClient.accountStatus = jest.fn().mockResolvedValue({
    hasPassword: false,
  });
  // A verified, password-only session by default; the session-verification
  // tests override these.
  mockAuthClient.accountProfile = jest.fn().mockResolvedValue({
    authenticationMethods: ['pwd'],
  });
  mockAuthClient.sessionStatus = jest.fn().mockResolvedValue({
    state: 'verified',
    details: { sessionVerified: true, accountEmailVerified: true },
  });
  // handleNavigation sends the code before routing to signin_token_code.
  mockAuthClient.sessionResendVerifyCode = jest.fn().mockResolvedValue({});
  (ModelsModule.useAuthClient as jest.Mock).mockImplementation(
    () => mockAuthClient
  );
  (ModelsModule.useSensitiveDataClient as jest.Mock).mockImplementation(
    () => mockSensitiveDataClient
  );
  (ModelsModule.useConfig as jest.Mock).mockImplementation(() => getDefault());
  (useOAuthKeysCheck as jest.Mock).mockImplementation(() => ({
    oAuthKeysCheckError: null,
  }));
}
// Call this when testing local storage
function mockCurrentAccount(
  storedAccount: StoredAccountData = {
    uid: MOCK_UID,
    sessionToken: MOCK_SESSION_TOKEN,
    email: MOCK_EMAIL,
  }
) {
  jest.spyOn(CacheModule, 'currentAccount').mockReturnValue(storedAccount);
}

let currentSetPasswordProps: SetPasswordProps | undefined;
function mockSetPasswordModule() {
  jest
    .spyOn(SetPasswordModule, 'default')
    .mockImplementation((props: SetPasswordProps) => {
      currentSetPasswordProps = props;
      return <div>set password mock</div>;
    });
}

function applyDefaultMocks() {
  jest.resetAllMocks();
  jest.restoreAllMocks();
  mockModelsModule();
  mockSetPasswordModule();
  mockCurrentAccount(MOCK_STORED_ACCOUNT);
  (useFinishOAuthFlowHandler as jest.Mock).mockImplementation(() => ({
    finishOAuthFlowHandler: jest
      .fn()
      .mockReturnValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE),
    oAuthDataError: null,
  }));
}

function render(integration = mockSyncDesktopV3Integration()) {
  const useFxAStatusResult = mockUseFxAStatus();
  renderWithLocalizationProvider(
    <MemoryRouter>
      <SetPasswordContainer
        {...{
          flowQueryParams: {},
          integration,
          useFxAStatusResult,
        }}
      />
    </MemoryRouter>
  );
}
function mockSyncDesktopV3Integration() {
  return {
    type: ModelsModule.IntegrationType.SyncDesktopV3,
    getService: () => 'sync',
    getClientId: () => undefined,
    isSync: () => true,
    wantsKeys: () => true,
    data: { service: 'sync' },
    isDesktopSync: () => true,
    isFirefoxClientServiceRelay: () => false,
    isFirefoxClientServiceSmartWindow: () => false,
    isFirefoxClientServiceVpn: () => false,
    isFirefoxNonSync: () => false,
    isFirefoxMobileClient: () => false,
    getCmsInfo: () => undefined,
    getWebChannelServices: mockGetWebChannelServices({ isSync: true }),
  } as ModelsModule.Integration;
}
function mockOAuthNativeIntegration(
  { isFirefoxMobileClient } = {
    isFirefoxMobileClient: false,
  }
) {
  return {
    type: ModelsModule.IntegrationType.OAuthNative,
    getService: () => 'sync',
    getClientId: () => undefined,
    isSync: () => true,
    wantsKeys: () => true,
    data: { service: 'sync' },
    isDesktopSync: () => true,
    isFirefoxClientServiceRelay: () => false,
    isFirefoxClientServiceSmartWindow: () => false,
    isFirefoxClientServiceVpn: () => false,
    isFirefoxNonSync: () => false,
    isFirefoxMobileClient: () => isFirefoxMobileClient,
    getCmsInfo: () => undefined,
    getWebChannelServices: mockGetWebChannelServices({ isSync: true }),
  } as ModelsModule.Integration;
}
// A non-Sync Firefox client (VPN) whose scope requests keys.
function mockVpnOAuthNativeIntegration() {
  return {
    type: ModelsModule.IntegrationType.OAuthNative,
    getService: () => 'vpn',
    getClientId: () => undefined,
    isSync: () => false,
    wantsKeys: () => true,
    data: { service: 'vpn' },
    isDesktopSync: () => false,
    isFirefoxClientServiceRelay: () => false,
    isFirefoxClientServiceSmartWindow: () => false,
    isFirefoxClientServiceVpn: () => true,
    isFirefoxNonSync: () => true,
    isFirefoxMobileClient: () => true,
    getCmsInfo: () => undefined,
    getWebChannelServices: mockGetWebChannelServices({ isSync: false }),
  } as ModelsModule.Integration;
}

describe('SetPassword-container', () => {
  const offeredEngines = getSyncEngineIds(syncEngineConfigs);

  beforeEach(() => {
    applyDefaultMocks();
    currentSetPasswordProps = undefined;
    mockLocation.state = undefined;
  });

  it('navigates to signin when local storage values are missing', async () => {
    const storedAccount = {
      ...MOCK_STORED_ACCOUNT,
      email: '',
    };
    mockCurrentAccount(storedAccount);

    render();
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/signin', SIGNIN_REDIRECT);
    });
    expect(SetPasswordModule.default).not.toHaveBeenCalled();
  });

  it('renders the component when local storage values are present', async () => {
    render();
    await waitFor(() => {
      expect(SetPasswordModule.default).toHaveBeenCalled();
    });
    expect(mockNavigate).not.toHaveBeenCalled();
    expect(currentSetPasswordProps).toBeDefined();
  });

  it('renders for the non-Sync VPN flow when keys are required', async () => {
    render(mockVpnOAuthNativeIntegration());
    await waitFor(() => {
      expect(SetPasswordModule.default).toHaveBeenCalled();
    });
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('redirects to signin for the non-Sync VPN flow when keys are not required', async () => {
    const integration = mockVpnOAuthNativeIntegration();
    integration.wantsKeys = () => false;
    render(integration);
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/signin', SIGNIN_REDIRECT);
    });
    expect(SetPasswordModule.default).not.toHaveBeenCalled();
  });

  it('redirects to signin when user already has a password', async () => {
    mockAuthClient.accountStatus = jest.fn().mockResolvedValue({
      hasPassword: true,
    });
    render();
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/signin', SIGNIN_REDIRECT);
    });
    expect(SetPasswordModule.default).not.toHaveBeenCalled();
  });

  describe('oidc provider copy', () => {
    const OIDC_AUTH_CONFIG = {
      ...getDefault().oidcAuthConfig,
      enabled: true,
      name: ' Example SSO ',
      clientId: 'fxa',
      authorizationEndpoint: 'https://sso.example.org/auth',
    };
    function mockConfig({ oidcAuthConfig = OIDC_AUTH_CONFIG } = {}) {
      (ModelsModule.useConfig as jest.Mock).mockReturnValue({
        ...getDefault(),
        oidcAuthConfig,
      });
    }
    // The record of a third-party sign-in, the session it was issued for
    // given by its token
    function signedInWith(provider: AUTH_PROVIDER, sessionToken: string) {
      mockCurrentAccount({
        ...MOCK_STORED_ACCOUNT,
        thirdPartyAuth: {
          provider,
          session: thirdPartyAuthSessionMarker(sessionToken),
        },
      });
    }
    async function renderedOidcProvider() {
      render();
      await waitFor(() => {
        expect(SetPasswordModule.default).toHaveBeenCalled();
      });
      return currentSetPasswordProps?.oidcProvider;
    }

    beforeEach(() => {
      mockConfig();
    });

    it('does not name the oidc provider without a record', async () => {
      expect(await renderedOidcProvider()).toBeUndefined();
    });

    it('names the oidc provider that made the current session', async () => {
      signedInWith(AUTH_PROVIDER.OIDC, MOCK_SESSION_TOKEN);
      expect(await renderedOidcProvider()).toEqual({ name: 'Example SSO' });
    });

    it('passes an empty name when the oidc provider has none', async () => {
      mockConfig({ oidcAuthConfig: { ...OIDC_AUTH_CONFIG, name: ' ' } });
      signedInWith(AUTH_PROVIDER.OIDC, MOCK_SESSION_TOKEN);
      expect(await renderedOidcProvider()).toEqual({ name: '' });
    });

    it('does not name the oidc provider for a later session', async () => {
      signedInWith(AUTH_PROVIDER.OIDC, 'f'.repeat(64));
      expect(await renderedOidcProvider()).toBeUndefined();
    });

    it.each([[AUTH_PROVIDER.GOOGLE], [AUTH_PROVIDER.APPLE]])(
      'does not name the oidc provider when %s made the session',
      async (provider) => {
        signedInWith(provider, MOCK_SESSION_TOKEN);
        expect(await renderedOidcProvider()).toBeUndefined();
      }
    );
  });

  // Firefox deep-links here, so unlike the cached sign-in path nothing has
  // verified the session yet, and /password/create needs a verified one.
  describe('session verification', () => {
    it('sends an unverified session to the sign-in code page instead of showing the form', async () => {
      mockAuthClient.sessionStatus = jest.fn().mockResolvedValue({
        state: 'unverified',
        details: { sessionVerified: false, accountEmailVerified: true },
      });
      render();
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(
          expect.stringMatching(/^\/signin_token_code/),
          expect.objectContaining({
            state: expect.objectContaining({
              email: MOCK_EMAIL,
              sessionToken: MOCK_SESSION_TOKEN,
              isSignInWithThirdPartyAuth: true,
            }),
          })
        )
      );
      expect(SetPasswordModule.default).not.toHaveBeenCalled();
    });

    it('sends an unverified session on a 2FA account to the TOTP code page', async () => {
      mockAuthClient.accountProfile = jest.fn().mockResolvedValue({
        authenticationMethods: ['pwd', 'otp'],
      });
      mockAuthClient.sessionStatus = jest.fn().mockResolvedValue({
        state: 'unverified',
        details: { sessionVerified: false, accountEmailVerified: true },
      });
      render();
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(
          expect.stringMatching(/^\/signin_totp_code/),
          expect.anything()
        )
      );
      expect(SetPasswordModule.default).not.toHaveBeenCalled();
    });

    it('redirects to signin when sending the sign-in code fails', async () => {
      mockAuthClient.sessionStatus = jest.fn().mockResolvedValue({
        state: 'unverified',
        details: { sessionVerified: false, accountEmailVerified: true },
      });
      mockAuthClient.sessionResendVerifyCode = jest
        .fn()
        .mockRejectedValue({ errno: 114 });
      render();
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/signin', SIGNIN_REDIRECT)
      );
      expect(SetPasswordModule.default).not.toHaveBeenCalled();
    });

    it('redirects to signin when the stored session is no longer valid', async () => {
      mockAuthClient.accountProfile = jest
        .fn()
        .mockRejectedValue({ errno: 110 });
      render();
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/signin', SIGNIN_REDIRECT)
      );
      expect(SetPasswordModule.default).not.toHaveBeenCalled();
    });

    it('renders the form once the session is confirmed verified', async () => {
      render();
      await waitFor(() => expect(SetPasswordModule.default).toHaveBeenCalled());
      expect(mockAuthClient.sessionStatus).toHaveBeenCalledWith(
        MOCK_SESSION_TOKEN
      );
      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });

  describe('password state gating', () => {
    it('skips the check and renders when stored state is passwordless', async () => {
      mockCurrentAccount({ ...MOCK_STORED_ACCOUNT, hasPassword: false });
      render();
      await waitFor(() => {
        expect(SetPasswordModule.default).toHaveBeenCalled();
      });
      expect(mockAuthClient.accountStatus).not.toHaveBeenCalled();
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('skips the check and redirects to signin when stored state has a password', async () => {
      mockCurrentAccount({ ...MOCK_STORED_ACCOUNT, hasPassword: true });
      render();
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/signin', SIGNIN_REDIRECT);
      });
      expect(mockAuthClient.accountStatus).not.toHaveBeenCalled();
      expect(SetPasswordModule.default).not.toHaveBeenCalled();
    });

    it('falls back to the accountStatus check when stored state is unknown', async () => {
      mockCurrentAccount({ ...MOCK_STORED_ACCOUNT, hasPassword: undefined });
      render();
      await waitFor(() => {
        expect(SetPasswordModule.default).toHaveBeenCalled();
      });
      expect(mockAuthClient.accountStatus).toHaveBeenCalledWith(
        undefined,
        MOCK_SESSION_TOKEN
      );
    });

    it('treats a failed fallback check as no password and renders', async () => {
      mockCurrentAccount({ ...MOCK_STORED_ACCOUNT, hasPassword: undefined });
      mockAuthClient.accountStatus = jest
        .fn()
        .mockRejectedValue(new Error('network failure'));
      render();
      await waitFor(() => {
        expect(SetPasswordModule.default).toHaveBeenCalled();
      });
      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });

  describe('calling createPassword', () => {
    let fxaLoginSpy: jest.SpyInstance;
    let fxaOAuthLoginSpy: jest.SpyInstance;
    let handleNavigationSpy: jest.SpyInstance;

    beforeEach(() => {
      fxaLoginSpy = jest.spyOn(firefox, 'fxaLogin');
      fxaOAuthLoginSpy = jest.spyOn(firefox, 'fxaOAuthLogin');
      handleNavigationSpy = jest.spyOn(SigninUtils, 'handleNavigation');
    });

    afterEach(() => {
      handleNavigationSpy.mockRestore();
    });

    it('does the expected things with desktop v3', async () => {
      render();

      await waitFor(() => {
        expect(currentSetPasswordProps?.createPasswordHandler).toBeDefined();
        expect(currentSetPasswordProps?.passwordCreationReason).toBe(
          'third_party_auth'
        );
      });
      await act(async () => {
        await currentSetPasswordProps?.createPasswordHandler(MOCK_PASSWORD);
      });

      expect(GleanMetrics.postVerifySetPassword.success).toHaveBeenCalledWith({
        event: { reason: 'third_party_auth' },
      });
      expect(fxaLoginSpy).toHaveBeenCalledWith({
        email: MOCK_EMAIL,
        sessionToken: MOCK_SESSION_TOKEN,
        uid: MOCK_UID,
        verified: true,
        keyFetchToken: MOCK_KEY_FETCH_TOKEN,
        unwrapBKey: MOCK_UNWRAP_BKEY,
        services: {
          sync: {
            offeredEngines,
            declinedEngines: [],
          },
        },
      });
      expect(fxaOAuthLoginSpy).not.toHaveBeenCalled();
    });

    it('does the expected things with oauth native', async () => {
      render(mockOAuthNativeIntegration());

      await waitFor(() => {
        expect(currentSetPasswordProps?.createPasswordHandler).toBeDefined();
        expect(currentSetPasswordProps?.passwordCreationReason).toBe(
          'third_party_auth'
        );
      });
      await act(async () => {
        await currentSetPasswordProps?.createPasswordHandler(MOCK_PASSWORD);
      });
      expect(fxaLoginSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          email: MOCK_EMAIL,
          sessionToken: MOCK_SESSION_TOKEN,
          uid: MOCK_UID,
          verified: true,
          services: {
            sync: {
              offeredEngines,
              declinedEngines: [],
            },
          },
        })
      );
      expect(firefox.fxaOAuthLogin).toHaveBeenCalledWith({
        action: 'signin',
        code: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.code,
        redirect: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect,
        state: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.state,
        scope: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.scope,
        services: { sync: {} },
      });
    });

    it('handleNavigation does not navigate when integration isFirefoxMobileClient', async () => {
      render(mockOAuthNativeIntegration({ isFirefoxMobileClient: true }));

      await waitFor(() => {
        expect(currentSetPasswordProps?.createPasswordHandler).toBeDefined();
        expect(currentSetPasswordProps?.passwordCreationReason).toBe(
          'third_party_auth'
        );
      });

      await act(async () => {
        await currentSetPasswordProps?.createPasswordHandler(MOCK_PASSWORD);
      });

      expect(handleNavigationSpy).toHaveBeenCalledWith(
        expect.objectContaining({ performNavigation: false })
      );
    });

    // Passkey reasons are surface-tagged (`<surface>_passkey`) and covered by
    // the dedicated tests below; non-passkey reasons pass through unchanged.
    it.each(['third_party_auth' as const, 'otp' as const])(
      'fires postVerifySetPassword.success with reason="%s" when passwordCreationReason matches',
      async (reason) => {
        mockLocation.state = { passwordCreationReason: reason };
        render();

        // Wait for the component to settle with the correct location state.
        // React 19 concurrent rendering may re-render the component, so we
        // must wait until the captured props reflect the expected state.
        await waitFor(() => {
          expect(currentSetPasswordProps?.createPasswordHandler).toBeDefined();
          expect(currentSetPasswordProps?.passwordCreationReason).toBe(reason);
        });
        await act(async () => {
          await currentSetPasswordProps?.createPasswordHandler(MOCK_PASSWORD);
        });

        expect(GleanMetrics.postVerifySetPassword.success).toHaveBeenCalledWith(
          { event: { reason } }
        );
      }
    );

    it.each([
      ['emailfirst' as const, 'emailfirst_createdpassword'],
      ['signin' as const, 'signin_createdpassword'],
      ['otplogin' as const, 'otplogin_createdpassword'],
      ['alternative_auth' as const, 'alternative_auth_createdpassword'],
    ])(
      'fires passkey.auth_success with reason="%s" on the passkey-flow createPassword success (passkeySurface=%s)',
      async (passkeySurface, expectedReason) => {
        mockLocation.state = {
          passwordCreationReason: 'passkey',
          passkeySurface,
        };
        render();

        await waitFor(() => {
          expect(currentSetPasswordProps?.createPasswordHandler).toBeDefined();
          expect(currentSetPasswordProps?.passwordCreationReason).toBe(
            'passkey'
          );
          expect(currentSetPasswordProps?.gleanReason).toBe(
            `${passkeySurface}_passkey`
          );
        });
        await act(async () => {
          await currentSetPasswordProps?.createPasswordHandler(MOCK_PASSWORD);
        });

        expect(GleanMetrics.passkey.authSuccess).toHaveBeenCalledWith({
          event: { reason: expectedReason },
        });
      }
    );

    it.each([
      ['emailfirst' as const, 'emailfirst_passkey'],
      ['signin' as const, 'signin_passkey'],
      ['otplogin' as const, 'otplogin_passkey'],
      ['alternative_auth' as const, 'alternative_auth_passkey'],
    ])(
      'tags postVerifySetPassword.success with the surface reason (passkeySurface=%s -> %s)',
      async (passkeySurface, expectedReason) => {
        mockLocation.state = {
          passwordCreationReason: 'passkey',
          passkeySurface,
        };
        render();

        await waitFor(() => {
          expect(currentSetPasswordProps?.createPasswordHandler).toBeDefined();
          expect(currentSetPasswordProps?.passwordCreationReason).toBe(
            'passkey'
          );
          expect(currentSetPasswordProps?.gleanReason).toBe(
            `${passkeySurface}_passkey`
          );
        });
        await act(async () => {
          await currentSetPasswordProps?.createPasswordHandler(MOCK_PASSWORD);
        });

        expect(GleanMetrics.postVerifySetPassword.success).toHaveBeenCalledWith(
          { event: { reason: expectedReason } }
        );
      }
    );

    it('defaults passkeySurface to emailfirst when missing from router state', async () => {
      mockLocation.state = { passwordCreationReason: 'passkey' };
      render();
      await waitFor(() => {
        expect(currentSetPasswordProps?.createPasswordHandler).toBeDefined();
        expect(currentSetPasswordProps?.passwordCreationReason).toBe('passkey');
      });
      await act(async () => {
        await currentSetPasswordProps?.createPasswordHandler(MOCK_PASSWORD);
      });
      expect(GleanMetrics.passkey.authSuccess).toHaveBeenCalledWith({
        event: { reason: 'emailfirst_createdpassword' },
      });
      // The funnel reason defaults the same way, so it stays in-vocabulary
      // (`emailfirst_passkey`) rather than emitting a bare `passkey`.
      expect(GleanMetrics.postVerifySetPassword.success).toHaveBeenCalledWith({
        event: { reason: 'emailfirst_passkey' },
      });
    });

    it('does NOT fire passkey.auth_success for non-passkey flows', async () => {
      mockLocation.state = { passwordCreationReason: 'otp' };
      render();
      await waitFor(() => {
        expect(currentSetPasswordProps?.createPasswordHandler).toBeDefined();
        expect(currentSetPasswordProps?.passwordCreationReason).toBe('otp');
      });
      await act(async () => {
        await currentSetPasswordProps?.createPasswordHandler(MOCK_PASSWORD);
      });
      expect(GleanMetrics.passkey.authSuccess).not.toHaveBeenCalled();
    });
  });
});
