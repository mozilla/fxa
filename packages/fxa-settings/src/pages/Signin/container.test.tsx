/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as UseValidateModule from '../../lib/hooks/useValidate';
import * as SigninDeciderModule from './components/SigninDecider';
import { SigninDeciderProps } from './components/SigninDecider';
import * as ModelsModule from '../../models';
import { OAuthNativeServices } from '@fxa/accounts/oauth';
import * as ReactUtils from 'fxa-react/lib/utils';
import * as CacheModule from '../../lib/cache';
import * as StorageUtilsModule from '../../lib/storage-utils';
import * as OAuthFlowRecoveryModule from '../../lib/hooks/useOAuthFlowRecovery';
import * as CryptoModule from 'fxa-auth-client/lib/crypto';
import * as SentryModule from '@sentry/browser';

import { MemoryRouter } from 'react-router';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import SigninContainer from './container';
import { BeginSigninResult } from './interfaces';
import { MozServices } from '../../lib/types';
import { act, screen, waitFor } from '@testing-library/react';
import { Integration, IntegrationType, WebIntegration } from '../../models';
import { GenericData, ModelDataProvider } from '../../lib/model-data';
import {
  MOCK_STORED_ACCOUNT,
  MOCK_EMAIL,
  MOCK_PASSWORD,
  MOCK_AUTH_PW,
  MOCK_UID,
  MOCK_SESSION_TOKEN,
  MOCK_AUTH_AT,
  MOCK_UNWRAP_BKEY,
  MOCK_CLIENT_SALT,
  MOCK_AUTH_PW_V2,
  MOCK_WRAP_KB,
  MOCK_WRAP_KB_V2,
  MOCK_UNWRAP_BKEY_V2,
  MOCK_VERIFICATION,
  MOCK_KB,
  MOCK_FLOW_ID,
  MOCK_CLIENT_ID,
  MOCK_KEY_FETCH_TOKEN,
} from './mocks';
import { mockUseFxAStatus } from '../../lib/hooks/useFxAStatus/mocks';
import AuthClient from 'fxa-auth-client/browser';
import VerificationMethods from '../../constants/verification-methods';
import VerificationReasons from '../../constants/verification-reasons';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';

import { ensureCanLinkAcountOrRedirect } from './utils';
import { mockSensitiveDataClient as createMockSensitiveDataClient } from '../../models/mocks';
import { Constants } from '../../lib/constants';
import { useFinishOAuthFlowHandler } from '../../lib/oauth/hooks';
import {
  OAuthNativeQueryParameters,
  OAuthNativeSyncQueryParameters,
  OAuthQueryParams,
  SigninQueryParams,
} from '../../models/pages/signin';
import { storeAccountData } from '../../lib/storage-utils';

jest.mock('../../lib/channels/firefox', () => ({
  ...jest.requireActual('../../lib/channels/firefox'),
  firefox: {
    fxaCanLinkAccount: jest.fn(),
  },
}));

jest.mock('../../lib/storage-utils', () => ({
  ...jest.requireActual('../../lib/storage-utils'),
  storeAccountData: jest.fn(),
}));

jest.mock('./utils', () => ({
  ...jest.requireActual('./utils'),
  ensureCanLinkAcountOrRedirect: jest.fn(),
}));

jest.mock('../../lib/oauth/hooks', () => ({
  ...jest.requireActual('../../lib/oauth/hooks'),
  useFinishOAuthFlowHandler: jest.fn(),
}));

const actualUseValidatedQueryParams = UseValidateModule.useValidatedQueryParams;
const LEGACY_VALID_EMAIL = 'first.last.@gmail.com';

let integration: Integration;

function mockSyncDesktopV3Integration() {
  integration = {
    type: IntegrationType.SyncDesktopV3,
    getService: () => 'sync',
    getClientId: () => undefined,
    isSync: () => true,
    wantsKeys: () => true,
    wantsLogin: () => false,
    data: { service: 'sync' },
    isDesktopSync: () => true,
    isFirefoxClientServiceRelay: () => false,
    isFirefoxNonSync: () => false,
    getCmsInfo: () => undefined,
  } as Integration;
}
function mockOAuthWebIntegration(
  { data }: { data?: { service?: string } } = { data: { service: 'sync' } }
) {
  integration = {
    type: IntegrationType.OAuthWeb,
    getService: () => MozServices.Monitor,
    getClientId: () => MOCK_CLIENT_ID,
    isSync: () => false,
    wantsKeys: () => false,
    wantsLogin: () => false,
    data,
    isDesktopSync: () => false,
    isFirefoxClientServiceRelay: () => false,
    isFirefoxNonSync: () => false,
    getCmsInfo: () => undefined,
  } as Integration;
}

function mockOAuthNativeIntegration() {
  integration = {
    type: IntegrationType.OAuthNative,
    getService: () => 'sync',
    getClientId: () => undefined,
    isSync: () => true,
    wantsKeys: () => true,
    wantsLogin: () => false,
    isDesktopSync: () => true,
    isFirefoxClientServiceRelay: () => false,
    isFirefoxNonSync: () => false,
    getCmsInfo: () => undefined,
    data: {
      service: 'sync',
      context: Constants.FX_SYNC_CONTEXT,
    },
  } as Integration;
}

function mockFirefoxNonSyncIntegration() {
  integration = {
    type: IntegrationType.OAuthNative,
    getService: () => OAuthNativeServices.Relay,
    getClientId: () => MOCK_CLIENT_ID,
    isSync: () => false,
    wantsKeys: () => false,
    wantsLogin: () => false,
    isDesktopSync: () => false,
    isFirefoxClientServiceRelay: () => true,
    isFirefoxNonSync: () => true,
    getCmsInfo: () => undefined,
    data: {
      service: OAuthNativeServices.Relay,
    },
  } as Integration;
}

function mockWebIntegration() {
  // Leaving for historical record. Remove once baked.
  // integration = {
  //   type: IntegrationType.Web,
  //   getService: () => MozServices.Default,
  //   getClientId: () => undefined,
  //   isSync: () => false,
  //   wantsKeys: () => false,
  //   isDesktopSync: () => false,
  //   isFirefoxClientServiceRelay: () => false,
  //   data: {},
  // } as Integration;

  integration = new WebIntegration(
    new GenericData({
      service: MozServices.Default,
    })
  );

  expect(integration.type).toEqual(IntegrationType.Web);
  expect(integration.getService()).toEqual(MozServices.Default);
  expect(integration.getClientId()).toEqual(undefined);
  expect(integration.isSync()).toBeFalsy();
  expect(integration.wantsKeys()).toBeFalsy();
  expect(integration.isDesktopSync()).toBeFalsy();
  expect(integration.isFirefoxClientServiceRelay()).toBeFalsy();
}

function mockFetchModule() {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: () =>
      Promise.resolve({
        id: 'avatar-id',
        url: 'https://example.com/avatar.png',
      }),
  });
}

function applyDefaultMocks() {
  jest.resetAllMocks();
  jest.restoreAllMocks();
  mockSensitiveDataClient.AuthData = undefined;

  mockReactUtilsModule();
  mockWebIntegration();
  mockLocationState = {};

  mockSigninModule();
  mockModelsModule();
  mockUseValidateModule({ queryParams: MOCK_QUERY_PARAM_MODEL_NO_VALUES });
  mockCurrentAccount({ uid: '123' });
  mockCryptoModule();
  mockSentryModule();
  mockFetchModule();
}

jest.mock('../../models', () => {
  return {
    ...jest.requireActual('../../models'),
    useAuthClient: jest.fn(),
    useSensitiveDataClient: jest.fn(),
    useConfig: jest.fn(),
    useSession: jest.fn(),
  };
});
const mockAuthClient = new AuthClient('http://localhost:9000', {
  keyStretchVersion: 1,
});
const mockSensitiveDataClient = createMockSensitiveDataClient();

const mockSession = {
  isSessionVerified: jest.fn().mockResolvedValue(true),
  sendVerificationCode: jest.fn().mockResolvedValue(undefined),
  verified: false,
  token: MOCK_SESSION_TOKEN,
};

const mockFinishOAuthFlowHandler = jest.fn().mockResolvedValue({
  error: undefined,
  redirect: undefined,
  code: undefined,
  state: undefined,
});

function mockModelsModule() {
  (useFinishOAuthFlowHandler as jest.Mock).mockReturnValue({
    finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
    oAuthDataError: undefined,
  });
  mockAuthClient.accountStatusByEmail = jest.fn().mockResolvedValue({
    exists: true,
    hasLinkedAccount: false,
    hasPassword: true,
  });
  mockAuthClient.accountProfile = jest
    .fn()
    .mockResolvedValue({ authenticationMethods: ['pwd', 'email'] });
  mockAuthClient.sessionStatus = jest.fn().mockResolvedValue({
    details: {
      accountEmailVerified: true,
      sessionVerified: true,
    },
  });
  mockAuthClient.recoveryKeyExists = jest.fn().mockResolvedValue({
    exists: false,
  });
  // Add auth-client methods used by the container
  mockAuthClient.getCredentialStatusV2 = jest.fn().mockResolvedValue({
    upgradeNeeded: false,
    currentVersion: 'v1',
    clientSalt: MOCK_CLIENT_SALT,
  });
  mockAuthClient.signInWithAuthPW = jest.fn().mockResolvedValue({
    uid: MOCK_UID,
    sessionToken: MOCK_SESSION_TOKEN,
    authAt: MOCK_AUTH_AT,
    metricsEnabled: true,
    emailVerified: true,
    sessionVerified: true,
    verificationMethod: VerificationMethods.EMAIL_OTP,
    verificationReason: VerificationReasons.SIGN_IN,
    keyFetchToken: MOCK_KEY_FETCH_TOKEN,
  });
  mockAuthClient.wrappedAccountKeys = jest.fn().mockResolvedValue({
    kA: MOCK_KB,
    wrapKB: MOCK_WRAP_KB,
  });
  mockAuthClient.passwordChangeStartWithAuthPW = jest.fn().mockResolvedValue({
    keyFetchToken: MOCK_KEY_FETCH_TOKEN,
    passwordChangeToken: 'mockPasswordChangeToken',
  });
  mockAuthClient.passwordChangeFinish = jest.fn().mockResolvedValue({});

  (ModelsModule.useAuthClient as jest.Mock).mockImplementation(
    () => mockAuthClient
  );
  (ModelsModule.useSensitiveDataClient as jest.Mock).mockImplementation(
    () => mockSensitiveDataClient
  );
  (ModelsModule.useConfig as jest.Mock).mockImplementation(() => ({
    featureFlags: {
      recoveryCodeSetupOnSyncSignIn: true,
    },
    servers: {
      profile: {
        url: 'http://localhost:1111',
      },
    },
  }));
  (ModelsModule.useSession as jest.Mock).mockImplementation(() => mockSession);
  mockSession.isSessionVerified = jest.fn().mockResolvedValue(true);
  mockSession.sendVerificationCode = jest.fn().mockResolvedValue(undefined);
}

// Call this when testing local storage
function mockCurrentAccount(storedAccount: any) {
  jest.spyOn(CacheModule, 'currentAccount').mockReturnValue(storedAccount);
  jest
    .spyOn(CacheModule, 'findAccountByEmail')
    .mockImplementation((email: string) => {
      return email === storedAccount?.email ? storedAccount : undefined;
    });
  jest
    .spyOn(CacheModule, 'getAccountByUid')
    .mockImplementation((uid: string) =>
      uid === storedAccount?.uid ? storedAccount : undefined
    );
  jest
    .spyOn(CacheModule, 'findAccountBySessionToken')
    .mockImplementation((token: string) =>
      token === storedAccount?.sessionToken ? storedAccount : undefined
    );
  jest.spyOn(CacheModule, 'discardSessionToken');
}

const MOCK_QUERY_PARAM_EMAIL = 'from@queryparams.com';
let MOCK_QUERY_PARAM_MODEL = {
  email: MOCK_QUERY_PARAM_EMAIL,
  hasPassword: 'true',
  hasLinkedAccount: 'false',
  isV2: () => false,
};
const MOCK_QUERY_PARAM_MODEL_NO_VALUES = {
  email: '',
  hasPassword: undefined,
  hasLinkedAccount: undefined,
  isV2: () => false,
};

// Call this when testing query params
function mockUseValidateModule(
  {
    queryParams,
  }: {
    queryParams?: {
      email?: string;
      hasPassword?: string; // TODO: should be 'true' or 'false'
      hasLinkedAccount?: string; // TODO: should be 'true' or 'false'
      isV2: () => boolean;
    };
  } = { queryParams: MOCK_QUERY_PARAM_MODEL }
) {
  const queryParamModel = queryParams as unknown as ModelDataProvider;
  return jest
    .spyOn(UseValidateModule, 'useValidatedQueryParams')
    .mockReturnValue({
      queryParamModel,
      validationError: undefined,
    });
}

const MOCK_ROUTER_STATE_EMAIL = 'from@routerstate.com';
const MOCK_LOCATION_STATE_COMPLETE = {
  email: MOCK_ROUTER_STATE_EMAIL,
  hasPassword: true,
  hasLinkedAccount: false,
  canLinkAccountOk: undefined,
};
const MOCK_LOCATION_STATE_CAN_LINK_ACCOUNT_OK = {
  email: MOCK_ROUTER_STATE_EMAIL,
  hasPassword: true,
  hasLinkedAccount: false,
  canLinkAccountOk: true,
};
// Set this when testing location state
let mockLocationState = {};
const mockLocation = () => {
  return {
    pathname: '/signin',
    search: '?' + new URLSearchParams(mockLocationState),
    state: mockLocationState,
  };
};
const mockNavigate = jest.fn();
jest.mock('react-router', () => {
  return {
    __esModule: true,
    ...jest.requireActual('react-router'),
    useNavigate: () => mockNavigate,
    useLocation: () => mockLocation(),
  };
});

let currentSigninProps: SigninDeciderProps | undefined;
function mockSigninModule() {
  currentSigninProps = undefined;
  jest
    .spyOn(SigninDeciderModule, 'default')
    .mockImplementation((props: SigninDeciderProps) => {
      currentSigninProps = props;
      return <div>signin mock</div>;
    });
}

function mockReactUtilsModule() {
  jest.spyOn(ReactUtils, 'hardNavigate').mockImplementation(() => {});
}

let mockGetCredentials: jest.SpyInstance;
let mockGetCredentialsV2: jest.SpyInstance;
let mockGetKeysV2: jest.SpyInstance;
let mockUnwrapKB: jest.SpyInstance;
function mockCryptoModule() {
  mockGetCredentials = jest
    .spyOn(CryptoModule, 'getCredentials')
    .mockResolvedValue({
      authPW: MOCK_AUTH_PW,
      unwrapBKey: MOCK_UNWRAP_BKEY, // needed for type
    });
  mockGetCredentialsV2 = jest
    .spyOn(CryptoModule, 'getCredentialsV2')
    .mockResolvedValue({
      clientSalt: MOCK_CLIENT_SALT,
      authPW: MOCK_AUTH_PW_V2,
      unwrapBKey: MOCK_UNWRAP_BKEY_V2,
    });
  mockGetKeysV2 = jest.spyOn(CryptoModule, 'getKeysV2').mockResolvedValue({
    kB: MOCK_KB,
    wrapKb: MOCK_WRAP_KB,
    wrapKbVersion2: MOCK_WRAP_KB_V2,
  });
  mockUnwrapKB = jest
    .spyOn(CryptoModule, 'unwrapKB')
    .mockImplementation(() => MOCK_KB);
}

let mockSentryCaptureMessage: jest.SpyInstance;
function mockSentryModule() {
  mockSentryCaptureMessage = jest.spyOn(SentryModule, 'captureMessage');
}

function render(options?: {
  useFxAStatusResult?: ReturnType<typeof mockUseFxAStatus>;
}) {
  const useFxAStatusResult = options?.useFxAStatusResult || mockUseFxAStatus();

  return renderWithLocalizationProvider(
    <MemoryRouter>
      <SigninContainer
        {...{
          integration,
          serviceName: MozServices.Default,
          useFxAStatusResult,
        }}
        flowQueryParams={{ flowId: MOCK_FLOW_ID }}
      />
    </MemoryRouter>
  );
}

describe('signin container', () => {
  beforeEach(() => {
    applyDefaultMocks();
  });

  describe('initial states', () => {
    describe('email', () => {
      it('can be set from query param', async () => {
        mockUseValidateModule();
        render();
        await waitFor(() => {
          expect(currentSigninProps?.email).toBe(MOCK_QUERY_PARAM_EMAIL);
        });
        expect(SigninDeciderModule.default).toHaveBeenCalled();
      });
      it('router state takes precedence over query param state', async () => {
        mockUseValidateModule();
        mockLocationState = MOCK_LOCATION_STATE_COMPLETE;
        render();
        await waitFor(() => {
          expect(currentSigninProps?.email).toBe(MOCK_ROUTER_STATE_EMAIL);
        });
        expect(SigninDeciderModule.default).toHaveBeenCalled();
      });
      it('can be set from router state', async () => {
        mockLocationState = MOCK_LOCATION_STATE_COMPLETE;
        render();
        await waitFor(() => {
          expect(currentSigninProps?.email).toBe(MOCK_ROUTER_STATE_EMAIL);
        });
        expect(SigninDeciderModule.default).toHaveBeenCalled();
      });
      it('if it matches email in local storage, session token in local storage is used', async () => {
        const storedAccount = {
          ...MOCK_STORED_ACCOUNT,
          email: MOCK_QUERY_PARAM_EMAIL,
          sessionToken: 'blabadee',
        };
        mockCurrentAccount(storedAccount);
        mockUseValidateModule();
        render();
        await waitFor(() => {
          expect(currentSigninProps?.email).toBe(MOCK_QUERY_PARAM_EMAIL);
        });
        await waitFor(() => {
          expect(currentSigninProps?.sessionToken).toBe(
            storedAccount.sessionToken
          );
        });
        expect(SigninDeciderModule.default).toHaveBeenCalled();
      });
      it('is handled if not provided in query params or location state', async () => {
        render();
        expect(CacheModule.currentAccount).toHaveBeenCalled();
        expect(mockNavigate).toHaveBeenCalledWith('/');
        expect(SigninDeciderModule.default).not.toHaveBeenCalled();
      });
      it('uses local storage value if email is not provided via query param or router state', async () => {
        mockCurrentAccount(MOCK_STORED_ACCOUNT);
        render();
        expect(CacheModule.currentAccount).toHaveBeenCalled();
        await waitFor(() => {
          expect(currentSigninProps?.email).toBe(MOCK_STORED_ACCOUNT.email);
        });
        expect(SigninDeciderModule.default).toHaveBeenCalled();
      });
      it('stays on the same account when another tab changes the current account', async () => {
        const otherAccount = {
          ...MOCK_STORED_ACCOUNT,
          uid: 'f'.repeat(32),
          email: 'other@example.com',
        };
        mockCurrentAccount(MOCK_STORED_ACCOUNT);
        mockAuthClient.accountStatusByEmail = jest
          .fn()
          .mockImplementation(async () => {
            (CacheModule.currentAccount as jest.Mock).mockReturnValue(
              otherAccount
            );
            return { exists: true, hasLinkedAccount: false, hasPassword: true };
          });
        render();
        await waitFor(() => {
          expect(currentSigninProps?.email).toBe(MOCK_STORED_ACCOUNT.email);
        });
      });
      it('uses the new email when another tab changes the email of the shown account', async () => {
        const newEmail = 'new@example.com';
        mockCurrentAccount(MOCK_STORED_ACCOUNT);
        mockAuthClient.accountStatusByEmail = jest
          .fn()
          .mockImplementation(async () => {
            (CacheModule.getAccountByUid as jest.Mock).mockReturnValue({
              ...MOCK_STORED_ACCOUNT,
              email: newEmail,
            });
            return { exists: true, hasLinkedAccount: false, hasPassword: true };
          });
        render();
        await waitFor(() => {
          expect(currentSigninProps?.email).toBe(newEmail);
        });
      });
      it('uses the current account when an older stored account has the same email', async () => {
        mockCurrentAccount(MOCK_STORED_ACCOUNT);
        (CacheModule.findAccountByEmail as jest.Mock).mockReturnValue({
          ...MOCK_STORED_ACCOUNT,
          uid: 'f'.repeat(32),
          sessionToken: 'stale-session-token',
        });
        render();
        await waitFor(() => {
          expect(currentSigninProps?.sessionToken).toBe(MOCK_SESSION_TOKEN);
        });
      });
      it('keeps the current account when another tab removes the shown account', async () => {
        const setCurrentAccount = jest.spyOn(
          StorageUtilsModule,
          'setCurrentAccount'
        );
        mockCurrentAccount(MOCK_STORED_ACCOUNT);
        mockAuthClient.accountStatusByEmail = jest
          .fn()
          .mockImplementation(async () => {
            (CacheModule.getAccountByUid as jest.Mock).mockReturnValue(
              undefined
            );
            return { exists: true, hasLinkedAccount: false, hasPassword: true };
          });
        render();
        await waitFor(() => {
          expect(currentSigninProps?.email).toBe(MOCK_STORED_ACCOUNT.email);
        });
        expect(currentSigninProps?.sessionToken).toBeUndefined();
        expect(setCurrentAccount).not.toHaveBeenCalledWith('');
      });
      it('falls back to last logged in account in local storage if current local storage account does not exist', async () => {
        const LAST_STORED_ACCOUNT = {
          ...MOCK_STORED_ACCOUNT,
          email: 'foo@bar.com',
        };
        jest
          .spyOn(CacheModule, 'lastStoredAccount')
          .mockReturnValue(LAST_STORED_ACCOUNT);
        mockCurrentAccount(undefined);
        render();
        expect(CacheModule.currentAccount).toHaveBeenCalled();
        expect(CacheModule.lastStoredAccount).toHaveBeenCalled();
        await waitFor(() => {
          expect(currentSigninProps?.email).toBe(LAST_STORED_ACCOUNT.email);
        });
        expect(SigninDeciderModule.default).toHaveBeenCalled();
      });
    });
    describe('loading spinner', () => {
      it('renders if hasLinkedAccount is undefined', async () => {
        // test against query params
        mockUseValidateModule({
          queryParams: {
            email: MOCK_QUERY_PARAM_EMAIL,
            hasPassword: 'true',
            isV2: () => false,
          },
        });
        render();
        await waitFor(() => {
          screen.getByLabelText('Loading…');
          expect(SigninDeciderModule.default).not.toHaveBeenCalled();
        });
      });
      it('renders if hasPassword is undefined', async () => {
        // test against router state
        mockLocationState = {
          email: MOCK_ROUTER_STATE_EMAIL,
          hasLinkedAccount: false,
        };
        render();
        await waitFor(() => {
          screen.getByLabelText('Loading…');
          expect(SigninDeciderModule.default).not.toHaveBeenCalled();
        });
      });
    });
  });

  describe('hasLinkedAccount or hasPassword is not provided', () => {
    it('accountStatusByEmail is called, email provided by query param', async () => {
      mockUseValidateModule({
        queryParams: {
          email: MOCK_QUERY_PARAM_EMAIL,
          hasLinkedAccount: 'true',
          isV2: () => false,
        },
      });
      render();
      await waitFor(() => {
        expect(mockAuthClient.accountStatusByEmail).toHaveBeenCalledWith(
          MOCK_QUERY_PARAM_EMAIL,
          { thirdPartyAuthStatus: true, service: MozServices.Default }
        );
      });
    });
    it('accountStatusByEmail is called, email provided by location state', async () => {
      mockLocationState = {
        email: MOCK_ROUTER_STATE_EMAIL,
        hasPassword: true,
      };
      render();
      await waitFor(() => {
        expect(mockAuthClient.accountStatusByEmail).toHaveBeenCalledWith(
          MOCK_ROUTER_STATE_EMAIL,
          { thirdPartyAuthStatus: true, service: MozServices.Default }
        );
      });
    });
    it('redirects to /signup if account does not exist', async () => {
      mockUseValidateModule({
        queryParams: { email: MOCK_QUERY_PARAM_EMAIL, isV2: () => false },
      });
      mockAuthClient.accountStatusByEmail = jest
        .fn()
        .mockResolvedValue({ exists: false });

      render();
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/signup', {
          state: { email: MOCK_QUERY_PARAM_EMAIL, emailStatusChecked: true },
        });
      });
    });
  });

  describe('hasLinkedAccount and hasPassword are provided', () => {
    it('accountStatusByEmail is not called, email provided by query params', async () => {
      mockUseValidateModule();
      render();
      await waitFor(() => {
        expect(mockAuthClient.accountStatusByEmail).not.toHaveBeenCalled();
      });
    });
    it('accountStatusByEmail is not called, email provided by location state', async () => {
      mockLocationState = MOCK_LOCATION_STATE_COMPLETE;
      render();
      await waitFor(() => {
        expect(mockAuthClient.accountStatusByEmail).not.toHaveBeenCalled();
      });
    });
  });

  describe('beginSigninHandler', () => {
    beforeEach(() => {
      mockLocationState = MOCK_LOCATION_STATE_COMPLETE;
    });

    it('runs handler and invokes sign in mutation', async () => {
      render();

      await waitFor(() => {
        expect(currentSigninProps).toBeDefined();
      });

      await waitFor(async () => {
        const handlerResult = await currentSigninProps?.beginSigninHandler(
          MOCK_EMAIL,
          MOCK_PASSWORD
        );
        // these come from createBeginSigninResponse
        expect(handlerResult?.data?.signIn?.uid).toEqual(MOCK_UID);
        expect(handlerResult?.data?.signIn?.sessionToken).toEqual(
          MOCK_SESSION_TOKEN
        );
        expect(handlerResult?.data?.signIn?.authAt).toEqual(MOCK_AUTH_AT);
        expect(handlerResult?.data?.signIn?.metricsEnabled).toEqual(true);
        expect(handlerResult?.data?.signIn?.emailVerified).toEqual(true);
        expect(handlerResult?.data?.signIn?.sessionVerified).toEqual(true);
        expect(handlerResult?.data?.signIn?.verificationMethod).toEqual(
          MOCK_VERIFICATION.verificationMethod
        );
        expect(handlerResult?.data?.signIn?.verificationReason).toEqual(
          MOCK_VERIFICATION.verificationReason
        );
        expect(storeAccountData).toHaveBeenCalled();
      });
    });

    it('does not forward a Web integration fallback clientId as the email service', async () => {
      integration = new WebIntegration(
        new GenericData({ service: MozServices.Default }),
        { clientIdFallback: 'fallback-client-id' }
      );
      expect(integration.getClientId()).toEqual('fallback-client-id');

      render();
      await waitFor(() => expect(currentSigninProps).toBeDefined());
      await act(async () => {
        await currentSigninProps?.beginSigninHandler(MOCK_EMAIL, MOCK_PASSWORD);
      });

      const options = (mockAuthClient.signInWithAuthPW as jest.Mock).mock
        .calls[0]?.[2];
      expect(options?.service).toBeUndefined();
    });

    // FXA-14109: handleNavigation sends the OTP as it routes to the code screen,
    // so the auth-server must not send its own copy or the user gets two emails.
    it('turns off the server-sent verification email', async () => {
      render();
      await waitFor(() => expect(currentSigninProps).toBeDefined());
      await act(async () => {
        await currentSigninProps?.beginSigninHandler(MOCK_EMAIL, MOCK_PASSWORD);
      });

      const options = (mockAuthClient.signInWithAuthPW as jest.Mock).mock
        .calls[0]?.[2];
      expect(options?.sendSigninVerificationEmail).toBe(false);
    });

    describe('showInlineRecoveryKeySetup', () => {
      beforeEach(() => {
        mockSyncDesktopV3Integration();
        // Ensure early can_link_account check does not short‑circuit beginSigninHandler
        (ensureCanLinkAcountOrRedirect as jest.Mock).mockResolvedValue(true);
        mockLocationState = MOCK_LOCATION_STATE_CAN_LINK_ACCOUNT_OK;
        render();
      });
      it('calls recoveryKeyExists when expected and sets showInlineRecoveryKeySetup', async () => {
        expect(currentSigninProps).toBeDefined();
        let handlerResult: BeginSigninResult | undefined;
        await act(async () => {
          handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );
        });

        expect(mockSensitiveDataClient.AuthData).toEqual({
          authPW: MOCK_AUTH_PW,
          emailForAuth: MOCK_EMAIL,
          unwrapBKey: MOCK_UNWRAP_BKEY,
          keyFetchToken: MOCK_KEY_FETCH_TOKEN,
        });
        expect(mockAuthClient.recoveryKeyExists).toHaveBeenCalledWith(
          handlerResult?.data?.signIn.sessionToken
        );

        expect(handlerResult?.data?.showInlineRecoveryKeySetup).toEqual(true);
      });

      it('does not call recoveryKeyExists or set showInlineRecoveryKeySetup when user has dismissed promo', async () => {
        localStorage.setItem(
          Constants.DISABLE_PROMO_ACCOUNT_RECOVERY_KEY_DO_IT_LATER,
          'true'
        );
        let handlerResult: BeginSigninResult | undefined;
        await act(async () => {
          handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );
        });

        expect(mockAuthClient.recoveryKeyExists).not.toHaveBeenCalled();
        expect(handlerResult?.data?.showInlineRecoveryKeySetup).toEqual(
          undefined
        );
        localStorage.clear();
      });
      it('sets showInlineRecoveryKeySetup to false when user has a recovery key', async () => {
        mockAuthClient.recoveryKeyExists = jest.fn().mockResolvedValue({
          exists: true,
        });
        let handlerResult: BeginSigninResult | undefined;
        await act(async () => {
          handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );
        });
        expect(mockAuthClient.recoveryKeyExists).toHaveBeenCalledWith(
          handlerResult?.data?.signIn.sessionToken
        );
        expect(handlerResult?.data?.showInlineRecoveryKeySetup).toEqual(false);
      });
    });

    it('handles auth client error', async () => {
      // Mock signInWithAuthPW to throw an error
      mockAuthClient.signInWithAuthPW = jest.fn().mockRejectedValue({
        errno: AuthUiErrors.INCORRECT_PASSWORD.errno,
        message: AuthUiErrors.INCORRECT_PASSWORD.message,
      });

      render();

      await waitFor(async () => {
        const handlerResult = await currentSigninProps?.beginSigninHandler(
          MOCK_EMAIL,
          MOCK_PASSWORD
        );

        expect(handlerResult?.data).toBeUndefined();
        expect(handlerResult?.error?.message).toEqual(
          AuthUiErrors.INCORRECT_PASSWORD.message
        );
      });
    });

    it('handles incorrect email case error', async () => {
      const email = `orginal-${MOCK_EMAIL}`;
      const correctedEmail = `new-${MOCK_EMAIL}`;

      // First call should fail with incorrect email case error, then retry with corrected email
      mockAuthClient.signInWithAuthPW = jest
        .fn()
        .mockRejectedValueOnce({
          errno: AuthUiErrors.INCORRECT_EMAIL_CASE.errno,
          message: AuthUiErrors.INCORRECT_EMAIL_CASE.message,
          email: correctedEmail,
        })
        .mockResolvedValue({
          uid: MOCK_UID,
          sessionToken: MOCK_SESSION_TOKEN,
          authAt: MOCK_AUTH_AT,
          metricsEnabled: true,
          emailVerified: true,
          sessionVerified: false,
          verificationMethod: VerificationMethods.EMAIL_OTP,
          verificationReason: VerificationReasons.SIGN_IN,
          keyFetchToken: MOCK_KEY_FETCH_TOKEN,
        });

      render();

      await waitFor(async () => {
        // Emulates providing the original email even after they swapped in a primary email.
        const handlerResult = await currentSigninProps?.beginSigninHandler(
          email,
          MOCK_PASSWORD
        );
        expect(handlerResult?.data).toBeDefined();
        expect(handlerResult?.error).toBeUndefined();
      });
    });

    describe('fxaCanLinkAccount', () => {
      beforeEach(() => {
        mockSyncDesktopV3Integration();
        (ensureCanLinkAcountOrRedirect as jest.Mock).mockResolvedValue(true);
      });
      afterEach(() => {
        (ensureCanLinkAcountOrRedirect as jest.Mock).mockRestore();
      });
      it('is not called when conditions are not met (query param)', async () => {
        // Simulate Index already accepted/auto-OKed the merge warning
        // avoids mocking ensureCanLinkAcountOrRedirect
        mockLocationState = { canLinkAccountOk: true };
        render();

        await waitFor(async () => {
          await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );
          expect(ensureCanLinkAcountOrRedirect).not.toHaveBeenCalled();
        });
      });

      it('calls ensureCanLinkAcountOrRedirect early without UID when conditions are met', async () => {
        mockLocationState = {
          hasLinkedAccount: undefined,
          email: MOCK_ROUTER_STATE_EMAIL,
        };
        render();

        await waitFor(async () => {
          const handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );

          expect(handlerResult?.data).toBeDefined();
        });
        expect(ensureCanLinkAcountOrRedirect).toHaveBeenCalledTimes(1);
        expect(ensureCanLinkAcountOrRedirect).toHaveBeenCalledWith(
          expect.objectContaining({
            email: MOCK_EMAIL,
          })
        );
        expect(ensureCanLinkAcountOrRedirect).toHaveBeenCalledWith(
          expect.not.objectContaining({
            uid: expect.anything(),
          })
        );
      });

      it('returns error when user cancels', async () => {
        mockLocationState = {
          hasLinkedAccount: undefined,
          email: MOCK_ROUTER_STATE_EMAIL,
        };
        (ensureCanLinkAcountOrRedirect as jest.Mock).mockResolvedValue(false);
        render();

        await waitFor(async () => {
          const handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );
          expect(handlerResult?.data).toBeUndefined();
        });
      });

      describe('with supportsCanLinkAccountUid capability and OAuthNative integration', () => {
        beforeEach(() => {
          mockOAuthNativeIntegration();
        });

        it('calls ensureCanLinkAcountOrRedirect with UID after successful signin', async () => {
          const useFxAStatusResult = mockUseFxAStatus({
            supportsCanLinkAccountUid: true,
          });

          render({ useFxAStatusResult });

          await waitFor(async () => {
            const handlerResult = await currentSigninProps?.beginSigninHandler(
              MOCK_EMAIL,
              MOCK_PASSWORD
            );

            expect(handlerResult?.data).toBeDefined();
            expect(handlerResult?.data?.signIn?.uid).toBe(MOCK_UID);
          });
          expect(ensureCanLinkAcountOrRedirect).toHaveBeenCalledTimes(1);
          expect(ensureCanLinkAcountOrRedirect).toHaveBeenCalledWith(
            expect.objectContaining({
              email: MOCK_EMAIL,
              uid: MOCK_UID,
            })
          );
        });
      });
    });

    describe('v2 key stretching', () => {
      beforeEach(() => {
        mockUseValidateModule({
          queryParams: {
            ...MOCK_QUERY_PARAM_MODEL,
            isV2: () => true,
          },
        });
      });

      it('runs handler and uses existing V2 credentials', async () => {
        // Mock getCredentialStatusV2 to return upgradeNeeded: false (already on v2)
        mockAuthClient.getCredentialStatusV2 = jest.fn().mockResolvedValue({
          upgradeNeeded: false,
          currentVersion: 'v2',
          clientSalt: MOCK_CLIENT_SALT,
        });
        // Mock signInWithAuthPW to return a successful session
        mockAuthClient.signInWithAuthPW = jest.fn().mockResolvedValue({
          uid: MOCK_UID,
          sessionToken: MOCK_SESSION_TOKEN,
          authAt: MOCK_AUTH_AT,
          metricsEnabled: true,
          emailVerified: true,
          sessionVerified: false,
          verificationMethod: VerificationMethods.EMAIL_OTP,
          verificationReason: VerificationReasons.SIGN_IN,
          keyFetchToken: MOCK_KEY_FETCH_TOKEN,
        });

        render();

        await waitFor(async () => {
          const handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );

          expect(handlerResult?.data?.signIn?.sessionToken).toEqual(
            MOCK_SESSION_TOKEN
          );
        });
      });

      it('returns INCORRECT_PASSWORD without retrying when V2 credentials get INCORRECT_EMAIL_CASE', async () => {
        mockAuthClient.getCredentialStatusV2 = jest.fn().mockResolvedValue({
          upgradeNeeded: false,
          currentVersion: 'v2',
          clientSalt: MOCK_CLIENT_SALT,
        });
        mockAuthClient.signInWithAuthPW = jest.fn().mockRejectedValue({
          errno: AuthUiErrors.INCORRECT_EMAIL_CASE.errno,
          message: AuthUiErrors.INCORRECT_EMAIL_CASE.message,
          email: `signup-${MOCK_EMAIL}`,
        });

        render();

        let handlerResult: BeginSigninResult | undefined;
        await act(async () => {
          handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );
        });

        expect(mockAuthClient.signInWithAuthPW).toHaveBeenCalledTimes(1);
        expect(handlerResult?.error?.errno).toEqual(
          AuthUiErrors.INCORRECT_PASSWORD.errno
        );
      });

      it('runs handler and upgrades to new V2 credentials', async () => {
        // Mock getCredentialStatusV2 to return upgradeNeeded: true
        mockAuthClient.getCredentialStatusV2 = jest.fn().mockResolvedValue({
          upgradeNeeded: true,
          currentVersion: 'v1',
          clientSalt: MOCK_CLIENT_SALT,
        });
        // Mock signInWithAuthPW to return a verified session
        mockAuthClient.signInWithAuthPW = jest.fn().mockResolvedValue({
          uid: MOCK_UID,
          sessionToken: MOCK_SESSION_TOKEN,
          authAt: MOCK_AUTH_AT,
          metricsEnabled: true,
          emailVerified: true,
          sessionVerified: true,
          verificationMethod: VerificationMethods.EMAIL_OTP,
          verificationReason: VerificationReasons.SIGN_IN,
          keyFetchToken: MOCK_KEY_FETCH_TOKEN,
        });
        // Mock passwordChangeStartWithAuthPW to succeed
        mockAuthClient.passwordChangeStartWithAuthPW = jest
          .fn()
          .mockResolvedValue({
            keyFetchToken: MOCK_KEY_FETCH_TOKEN,
            passwordChangeToken: 'mockPasswordChangeToken',
          });
        // Mock wrappedAccountKeys to succeed
        mockAuthClient.wrappedAccountKeys = jest.fn().mockResolvedValue({
          kA: MOCK_KB,
          wrapKB: MOCK_WRAP_KB,
        });
        // Mock passwordChangeFinish to succeed
        mockAuthClient.passwordChangeFinish = jest.fn().mockResolvedValue({});
        mockAuthClient.accountEmails = jest.fn().mockResolvedValue({
          original: MOCK_EMAIL,
          primary: MOCK_EMAIL,
        });

        render();

        await waitFor(async () => {
          const handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );

          expect(handlerResult?.data?.signIn?.sessionToken).toEqual(
            MOCK_SESSION_TOKEN
          );
          expect(mockGetCredentials).toHaveBeenCalledWith(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );
          expect(mockGetCredentialsV2).toHaveBeenCalledWith({
            password: MOCK_PASSWORD,
            clientSalt: MOCK_CLIENT_SALT,
          });
          expect(mockGetKeysV2).toHaveBeenCalledWith({
            kB: await CryptoModule.unwrapKB(MOCK_WRAP_KB, MOCK_UNWRAP_BKEY),
            v1: {
              authPW: MOCK_AUTH_PW,
              unwrapBKey: MOCK_UNWRAP_BKEY,
            },
            v2: {
              authPW: MOCK_AUTH_PW_V2,
              unwrapBKey: MOCK_UNWRAP_BKEY_V2,
              clientSalt: MOCK_CLIENT_SALT,
            },
          });
          expect(mockUnwrapKB).toHaveBeenCalledWith(
            MOCK_WRAP_KB,
            MOCK_UNWRAP_BKEY
          );
        });
      });

      it('handles error fetching credentials status', async () => {
        // Mock getCredentialStatusV2 to throw an error
        mockAuthClient.getCredentialStatusV2 = jest.fn().mockRejectedValue({
          errno: 999,
          message: 'Test error',
        });

        render();

        await waitFor(async () => {
          const handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );

          expect(handlerResult?.error).toBeUndefined();
          expect(handlerResult?.data?.signIn).toBeDefined();
          expect(mockSentryCaptureMessage).toHaveBeenCalledWith(
            'Failure to finish v2 key-stretching upgrade. Could not get credential status during signin',
            { tags: { errno: 999 } }
          );
        });
      });

      it('handles error when starting upgrade', async () => {
        // Mock getCredentialStatusV2 to return upgradeNeeded: true
        mockAuthClient.getCredentialStatusV2 = jest.fn().mockResolvedValue({
          upgradeNeeded: true,
          currentVersion: 'v1',
          clientSalt: '',
        });
        // Mock signInWithAuthPW to return verified session
        mockAuthClient.signInWithAuthPW = jest.fn().mockResolvedValue({
          uid: MOCK_UID,
          sessionToken: MOCK_SESSION_TOKEN,
          authAt: MOCK_AUTH_AT,
          metricsEnabled: true,
          emailVerified: true,
          sessionVerified: true,
          verificationMethod: VerificationMethods.EMAIL_OTP,
          verificationReason: VerificationReasons.SIGN_IN,
          keyFetchToken: MOCK_KEY_FETCH_TOKEN,
        });
        // Mock passwordChangeStartWithAuthPW to throw an error
        mockAuthClient.passwordChangeStartWithAuthPW = jest
          .fn()
          .mockRejectedValue({
            errno: 999,
            message: 'Test error',
          });
        mockAuthClient.accountEmails = jest.fn().mockResolvedValue({
          primary: MOCK_EMAIL,
          original: MOCK_EMAIL,
        });

        render();

        await waitFor(async () => {
          const handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );
          expect(handlerResult?.error).toBeUndefined();
          expect(handlerResult?.data?.signIn).toBeDefined();
          expect(mockSentryCaptureMessage).toHaveBeenCalledWith(
            'Failure to finish v2 key-stretching upgrade. Could not start password change during signin',
            { tags: { errno: 999 } }
          );
        });
      });

      it('handles error when fetching keys', async () => {
        // Mock getCredentialStatusV2 to return upgradeNeeded: true
        mockAuthClient.getCredentialStatusV2 = jest.fn().mockResolvedValue({
          upgradeNeeded: true,
          currentVersion: 'v1',
          clientSalt: '',
        });
        // Mock signInWithAuthPW to return verified session
        mockAuthClient.signInWithAuthPW = jest.fn().mockResolvedValue({
          uid: MOCK_UID,
          sessionToken: MOCK_SESSION_TOKEN,
          authAt: MOCK_AUTH_AT,
          metricsEnabled: true,
          emailVerified: true,
          sessionVerified: true,
          verificationMethod: VerificationMethods.EMAIL_OTP,
          verificationReason: VerificationReasons.SIGN_IN,
          keyFetchToken: MOCK_KEY_FETCH_TOKEN,
        });
        // Mock passwordChangeStartWithAuthPW to succeed
        mockAuthClient.passwordChangeStartWithAuthPW = jest
          .fn()
          .mockResolvedValue({
            keyFetchToken: MOCK_KEY_FETCH_TOKEN,
            passwordChangeToken: 'mockPasswordChangeToken',
          });
        // Mock wrappedAccountKeys to throw an error
        mockAuthClient.wrappedAccountKeys = jest.fn().mockRejectedValue({
          errno: 999,
          message: 'Test error',
        });
        mockAuthClient.accountEmails = jest.fn().mockResolvedValue({
          oiginal: MOCK_EMAIL,
          primary: MOCK_EMAIL,
        });

        render();

        await waitFor(async () => {
          const handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );
          expect(handlerResult?.error?.message).toBeUndefined();
          expect(handlerResult?.data?.signIn).toBeDefined();
          expect(mockSentryCaptureMessage).toHaveBeenCalledTimes(1);
          expect(mockSentryCaptureMessage).toHaveBeenCalledWith(
            'Failure to finish v2 key-stretching upgrade. Could not get wrapped keys during signin',
            { tags: { errno: 999 } }
          );
        });
      });

      it('handles error when finishing password upgrade', async () => {
        // Mock getCredentialStatusV2 to return upgradeNeeded: true
        mockAuthClient.getCredentialStatusV2 = jest.fn().mockResolvedValue({
          upgradeNeeded: true,
          currentVersion: 'v1',
          clientSalt: '',
        });
        // Mock signInWithAuthPW to return verified session
        mockAuthClient.signInWithAuthPW = jest.fn().mockResolvedValue({
          uid: MOCK_UID,
          sessionToken: MOCK_SESSION_TOKEN,
          authAt: MOCK_AUTH_AT,
          metricsEnabled: true,
          emailVerified: true,
          sessionVerified: true,
          verificationMethod: VerificationMethods.EMAIL_OTP,
          verificationReason: VerificationReasons.SIGN_IN,
          keyFetchToken: MOCK_KEY_FETCH_TOKEN,
        });
        // Mock passwordChangeStartWithAuthPW to succeed
        mockAuthClient.passwordChangeStartWithAuthPW = jest
          .fn()
          .mockResolvedValue({
            keyFetchToken: MOCK_KEY_FETCH_TOKEN,
            passwordChangeToken: 'mockPasswordChangeToken',
          });
        // Mock wrappedAccountKeys to succeed
        mockAuthClient.wrappedAccountKeys = jest.fn().mockResolvedValue({
          kA: MOCK_KB,
          wrapKB: MOCK_WRAP_KB,
        });
        // Mock passwordChangeFinish to throw an error
        mockAuthClient.passwordChangeFinish = jest.fn().mockRejectedValue({
          errno: 999,
          message: 'Test error',
        });
        mockAuthClient.accountEmails = jest.fn().mockResolvedValue({
          original: MOCK_EMAIL,
          primary: MOCK_EMAIL,
        });

        render();

        await waitFor(async () => {
          const handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );
          expect(handlerResult?.error?.message).toBeUndefined();
          expect(handlerResult?.data?.signIn).toBeDefined();
          expect(mockSentryCaptureMessage).toHaveBeenCalledTimes(1);
          expect(mockSentryCaptureMessage).toHaveBeenCalledWith(
            'Failure to finish v2 key-stretching upgrade. Could not finish password change during signin',
            { tags: { errno: 999 } }
          );
        });
      });

      it('handles unverified accounts', async () => {
        // Note, we cannot automatically upgrade unverified accounts, because the
        // reset password mechanism won't work in this case, so we want to fallback
        // to using V1 credentials in this scenario.
        (ModelsModule.useSession as jest.Mock).mockImplementation(() => ({
          ...mockSession,
          isSessionVerified: jest.fn().mockResolvedValue(false),
        }));
        // Mock getCredentialStatusV2 to return upgradeNeeded: true
        mockAuthClient.getCredentialStatusV2 = jest.fn().mockResolvedValue({
          upgradeNeeded: true,
          currentVersion: 'v1',
          clientSalt: '',
        });
        // Mock signInWithAuthPW to return unverified session
        mockAuthClient.signInWithAuthPW = jest.fn().mockResolvedValue({
          uid: MOCK_UID,
          sessionToken: MOCK_SESSION_TOKEN,
          authAt: MOCK_AUTH_AT,
          metricsEnabled: true,
          emailVerified: false,
          sessionVerified: false,
          verificationMethod: VerificationMethods.EMAIL_OTP,
          verificationReason: VerificationReasons.SIGN_IN,
          keyFetchToken: MOCK_KEY_FETCH_TOKEN,
        });
        mockAuthClient.accountEmails = jest.fn().mockResolvedValue({
          original: MOCK_EMAIL,
          primary: MOCK_EMAIL,
        });

        render();

        await waitFor(async () => {
          const handlerResult = await currentSigninProps?.beginSigninHandler(
            MOCK_EMAIL,
            MOCK_PASSWORD
          );
          expect(handlerResult?.error).toBeUndefined();
          expect(mockSentryCaptureMessage).toHaveBeenCalledTimes(0);
          expect(handlerResult?.data?.signIn?.sessionToken).toEqual(
            MOCK_SESSION_TOKEN
          );
        });
      });
    });
  });

  describe('beginSigninHandler - passwordless guard', () => {
    it('redirects to passwordless code page when hasPassword is false (no feature flag needed)', async () => {
      // Existing passwordless accounts always redirect without checking feature flag.
      // Use a never-resolving promise so the useEffect's accountStatusByEmail call
      // doesn't overwrite the initial hasPassword=false from locationState.
      mockAuthClient.accountStatusByEmail = jest
        .fn()
        .mockReturnValue(new Promise(() => {}));
      mockLocationState = {
        email: MOCK_ROUTER_STATE_EMAIL,
        hasPassword: false,
        hasLinkedAccount: false,
      };
      render();

      await waitFor(() => {
        expect(currentSigninProps).toBeDefined();
      });

      await waitFor(async () => {
        const handlerResult = await currentSigninProps?.beginSigninHandler(
          MOCK_EMAIL,
          MOCK_PASSWORD
        );
        expect(handlerResult?.data).toBeUndefined();
        // navigateWithQuery appends location.search to the path
        expect(mockNavigate).toHaveBeenCalledWith(
          expect.stringContaining('/signin_passwordless_code'),
          expect.objectContaining({
            state: expect.objectContaining({ email: MOCK_EMAIL }),
          })
        );
      });
    });

    it('returns without redirect when hasPassword is false and skipPasswordlessRedirect is set', async () => {
      mockLocationState = {
        email: MOCK_ROUTER_STATE_EMAIL,
        hasPassword: false,
        hasLinkedAccount: false,
        skipPasswordlessRedirect: true,
      };
      render();

      await waitFor(() => {
        expect(currentSigninProps).toBeDefined();
      });

      await waitFor(async () => {
        const handlerResult = await currentSigninProps?.beginSigninHandler(
          MOCK_EMAIL,
          MOCK_PASSWORD
        );
        expect(handlerResult?.data).toBeUndefined();
        // Should NOT navigate to passwordless code
        expect(mockNavigate).not.toHaveBeenCalledWith(
          '/signin_passwordless_code',
          expect.anything()
        );
      });
    });
  });

  // The passwordless redirect itself lives in SigninDecider — these tests
  // assert only that the container hands the decider the props it needs
  // (passwordlessSupported, skipPasswordlessRedirect, sessionToken,
  // hasPassword, hasLinkedAccount). The redirect-on-mount behavior is covered
  // by SigninDecider's own tests.
  describe('passwordless props handed to SigninDecider', () => {
    it('passes passwordlessSupported=true from accountStatusByEmail', async () => {
      mockAuthClient.accountStatusByEmail = jest.fn().mockResolvedValue({
        exists: true,
        hasLinkedAccount: false,
        hasPassword: false,
        passwordlessSupported: true,
      });
      mockUseValidateModule({
        queryParams: {
          email: MOCK_QUERY_PARAM_EMAIL,
          isV2: () => false,
        },
      });
      render();

      await waitFor(() => {
        expect(currentSigninProps?.passwordlessSupported).toBe(true);
        expect(currentSigninProps?.hasPassword).toBe(false);
        expect(currentSigninProps?.hasLinkedAccount).toBe(false);
      });
    });

    it('passes skipPasswordlessRedirect from location state', async () => {
      mockLocationState = {
        email: MOCK_ROUTER_STATE_EMAIL,
        hasPassword: false,
        hasLinkedAccount: false,
        skipPasswordlessRedirect: true,
      };
      render();

      await waitFor(() => {
        expect(currentSigninProps?.skipPasswordlessRedirect).toBe(true);
      });
    });

    it('passes sessionToken when a cached session exists for a passwordless account', async () => {
      const storedAccount = {
        ...MOCK_STORED_ACCOUNT,
        email: MOCK_QUERY_PARAM_EMAIL,
        sessionToken: MOCK_SESSION_TOKEN,
      };
      mockCurrentAccount(storedAccount);
      mockAuthClient.accountStatusByEmail = jest.fn().mockResolvedValue({
        exists: true,
        hasLinkedAccount: false,
        hasPassword: false,
        passwordlessSupported: true,
      });
      mockUseValidateModule({
        queryParams: {
          email: MOCK_QUERY_PARAM_EMAIL,
          isV2: () => false,
        },
      });
      render();

      await waitFor(() => {
        expect(currentSigninProps?.sessionToken).toBe(MOCK_SESSION_TOKEN);
        expect(currentSigninProps?.passwordlessSupported).toBe(true);
      });
    });
  });

  describe('cachedSigninHandler', () => {
    beforeEach(() => {
      mockCurrentAccount({ ...MOCK_STORED_ACCOUNT });
    });

    it('runs handler, calls accountProfile and recoveryEmailStatus', async () => {
      // Reset session mock for this test
      mockSession.sendVerificationCode.mockClear();

      mockAuthClient.accountProfile = jest.fn().mockResolvedValue({
        authenticationMethods: ['pwd', 'email'],
        authenticatorAssuranceLevel: 1,
      });
      mockAuthClient.sessionStatus = jest.fn().mockResolvedValue({
        details: {
          accountEmailVerified: true,
          sessionVerified: false,
        },
      });

      mockUseValidateModule();
      render();

      await waitFor(() => {
        expect(currentSigninProps?.email).toBe(MOCK_QUERY_PARAM_EMAIL);
      });

      await waitFor(async () => {
        const handlerResult =
          await currentSigninProps?.cachedSigninHandler(MOCK_SESSION_TOKEN);

        expect(mockAuthClient.accountProfile).toHaveBeenCalledWith(
          MOCK_SESSION_TOKEN
        );
        expect(mockAuthClient.sessionStatus).toHaveBeenCalledWith(
          MOCK_SESSION_TOKEN
        );
        // cachedSignIn no longer sends the verification code; the code is now
        // sent later in handleNavigation, just before navigating to the
        // verification page. See FXA-12972.
        expect(mockSession.sendVerificationCode).not.toHaveBeenCalled();
        expect(handlerResult?.data?.verificationMethod).toEqual(
          VerificationMethods.EMAIL_OTP
        );

        expect(handlerResult?.data?.verificationReason).toEqual(
          VerificationReasons.SIGN_IN
        );
        expect(handlerResult?.data?.sessionVerified).toEqual(false);
        expect(handlerResult?.data?.emailVerified).toEqual(true);
      });
    });

    it('handles unverified email', async () => {
      // Reset session mock for this test
      mockSession.sendVerificationCode.mockClear();

      mockAuthClient.accountProfile = jest.fn().mockResolvedValue({
        authenticationMethods: ['pwd', 'email'],
        authenticatorAssuranceLevel: 1,
      });
      mockAuthClient.sessionStatus = jest.fn().mockResolvedValue({
        details: {
          accountEmailVerified: false,
          sessionVerified: false,
        },
      });

      mockUseValidateModule();
      render();

      await waitFor(async () => {
        const handlerResult =
          await currentSigninProps?.cachedSigninHandler(MOCK_SESSION_TOKEN);

        // cachedSignIn no longer sends the verification code; the code is now
        // sent later in handleNavigation, just before navigating to the
        // verification page. See FXA-12972.
        expect(mockSession.sendVerificationCode).not.toHaveBeenCalled();
        expect(handlerResult?.data?.verificationMethod).toEqual(
          VerificationMethods.EMAIL_OTP
        );
        expect(handlerResult?.data?.verificationReason).toEqual(
          VerificationReasons.SIGN_UP
        );
        expect(handlerResult?.data?.sessionVerified).toEqual(false);
        expect(handlerResult?.data?.emailVerified).toEqual(false);
      });
    });

    it('handles unverified session with TOTP enabled', async () => {
      // Reset session mock for this test
      mockSession.sendVerificationCode.mockClear();

      mockAuthClient.accountProfile = jest.fn().mockResolvedValue({
        authenticationMethods: ['pwd', 'email', 'otp'],
        authenticatorAssuranceLevel: 2, // max account assurance level is 2fa
      });
      mockAuthClient.sessionStatus = jest.fn().mockResolvedValue({
        details: {
          accountEmailVerified: true,
          sessionVerified: false,
        },
      });

      mockUseValidateModule();
      render();

      await waitFor(async () => {
        const handlerResult =
          await currentSigninProps?.cachedSigninHandler(MOCK_SESSION_TOKEN);

        expect(mockSession.sendVerificationCode).not.toHaveBeenCalled();
        expect(handlerResult?.data?.verificationMethod).toEqual(
          VerificationMethods.TOTP_2FA
        );
        expect(handlerResult?.data?.verificationReason).toEqual(
          VerificationReasons.SIGN_IN
        );
        expect(handlerResult?.data?.sessionVerified).toEqual(false);
        expect(handlerResult?.data?.emailVerified).toEqual(true);
      });
    });

    it('does not return a verification reason with verified 2FA session', async () => {
      // Reset session mock for this test
      mockSession.sendVerificationCode.mockClear();

      mockAuthClient.accountProfile = jest.fn().mockResolvedValue({
        authenticationMethods: ['pwd', 'email', 'otp'],
        authenticatorAssuranceLevel: 2, // 2FA verified session
      });
      mockAuthClient.sessionStatus = jest.fn().mockResolvedValue({
        details: {
          accountEmailVerified: true,
          sessionVerified: true,
        },
      });

      mockUseValidateModule();
      render();

      await waitFor(async () => {
        const handlerResult =
          await currentSigninProps?.cachedSigninHandler(MOCK_SESSION_TOKEN);

        expect(mockSession.sendVerificationCode).not.toHaveBeenCalled();
        expect(handlerResult?.data?.verificationMethod).toBeUndefined();
        expect(handlerResult?.data?.verificationReason).toBeUndefined();
        expect(handlerResult?.data?.emailVerified).toEqual(true);
      });
    });

    it('handles invalid token error', async () => {
      mockAuthClient.accountProfile = jest
        .fn()
        .mockRejectedValue(AuthUiErrors.INVALID_TOKEN);

      mockUseValidateModule();
      render();

      await waitFor(async () => {
        const handlerResult =
          await currentSigninProps?.cachedSigninHandler(MOCK_SESSION_TOKEN);
        expect(CacheModule.discardSessionToken).toHaveBeenCalledWith(
          expect.objectContaining({ uid: MOCK_STORED_ACCOUNT.uid })
        );
        expect(handlerResult?.data).toBeUndefined();
        expect(handlerResult?.error?.errno).toEqual(
          AuthUiErrors.SESSION_EXPIRED.errno
        );
        expect(handlerResult?.error?.message).toEqual(
          AuthUiErrors.SESSION_EXPIRED.message
        );
      });
    });

    it('handles other errors', async () => {
      mockAuthClient.sessionStatus = jest
        .fn()
        .mockRejectedValue(AuthUiErrors.UNEXPECTED_ERROR);
      mockUseValidateModule();
      render();

      await waitFor(async () => {
        const handlerResult =
          await currentSigninProps?.cachedSigninHandler(MOCK_SESSION_TOKEN);

        expect(CacheModule.discardSessionToken).not.toHaveBeenCalled();
        expect(handlerResult?.data).toBeUndefined();
        expect(handlerResult?.error).toEqual(AuthUiErrors.UNEXPECTED_ERROR);
      });
    });
  });

  describe('cached session validation', () => {
    let storedAccount: { sessionToken?: string; [key: string]: any };

    beforeEach(() => {
      mockFirefoxNonSyncIntegration();
      storedAccount = {
        ...MOCK_STORED_ACCOUNT,
        email: MOCK_QUERY_PARAM_EMAIL,
        sessionToken: MOCK_SESSION_TOKEN,
      };
      mockCurrentAccount(storedAccount);
      // Make the spy clear the token so the re-render picks it up
      jest.spyOn(CacheModule, 'discardSessionToken').mockImplementation(() => {
        storedAccount.sessionToken = undefined;
      });
      mockUseValidateModule();
    });

    function mockSyncIntegration() {
      mockOAuthNativeIntegration();
      storedAccount.email = MOCK_ROUTER_STATE_EMAIL;
      mockLocationState = MOCK_LOCATION_STATE_CAN_LINK_ACCOUNT_OK;
      (ensureCanLinkAcountOrRedirect as jest.Mock).mockResolvedValue(true);
    }

    async function expectTokenKept() {
      await waitFor(() => {
        expect(mockAuthClient.sessionStatus).toHaveBeenCalledWith(
          MOCK_SESSION_TOKEN
        );
      });
      await waitFor(() => {
        expect(currentSigninProps?.sessionToken).toBe(MOCK_SESSION_TOKEN);
      });
      expect(CacheModule.discardSessionToken).not.toHaveBeenCalled();
    }

    async function expectTokenDiscarded() {
      await waitFor(() => {
        expect(CacheModule.discardSessionToken).toHaveBeenCalled();
      });
      await waitFor(() => {
        expect(currentSigninProps).toBeDefined();
        expect(currentSigninProps?.sessionToken).toBeUndefined();
      });
    }

    it.each(['verified', 'unverified'])(
      'keeps the token when the session is %s',
      async (state) => {
        mockAuthClient.sessionStatus = jest.fn().mockResolvedValue({ state });
        render();
        await expectTokenKept();
      }
    );

    it.each([
      ['invalid token (110)', AuthUiErrors.INVALID_TOKEN],
      ['unknown account (102)', AuthUiErrors.UNKNOWN_ACCOUNT],
    ])('discards the token on %s', async (_, error) => {
      mockAuthClient.sessionStatus = jest.fn().mockRejectedValue(error);
      render();
      await expectTokenDiscarded();
    });

    it.each([
      ['a network error', new TypeError('Failed to fetch')],
      ['a 5xx error', AuthUiErrors.BACKEND_SERVICE_FAILURE],
      ['another errno', AuthUiErrors.UNVERIFIED_SESSION],
    ])('keeps the token on %s', async (_, error) => {
      mockAuthClient.sessionStatus = jest.fn().mockRejectedValue(error);
      render();
      await expectTokenKept();
    });

    it('keeps the token for Sync integration when the session is valid', async () => {
      mockSyncIntegration();
      mockAuthClient.sessionStatus = jest
        .fn()
        .mockResolvedValue({ state: 'verified' });
      render();
      await expectTokenKept();
    });

    it('discards the token for Sync integration on invalid token (110)', async () => {
      mockSyncIntegration();
      mockAuthClient.sessionStatus = jest
        .fn()
        .mockRejectedValue(AuthUiErrors.INVALID_TOKEN);
      render();
      await expectTokenDiscarded();
    });

    function mockOAuthFlowRecovery(success: boolean) {
      const attemptOAuthFlowRecovery = jest.fn().mockResolvedValue({ success });
      jest
        .spyOn(OAuthFlowRecoveryModule, 'useOAuthFlowRecovery')
        .mockReturnValue({
          isRecovering: false,
          recoveryFailed: false,
          attemptOAuthFlowRecovery,
        });
      return attemptOAuthFlowRecovery;
    }

    it.each([
      ['Sync', mockSyncIntegration],
      ['Relay', mockFirefoxNonSyncIntegration],
    ])(
      'restarts the OAuth flow for %s on invalid token (110)',
      async (_, mockIntegration) => {
        mockIntegration();
        const attemptOAuthFlowRecovery = mockOAuthFlowRecovery(true);
        mockAuthClient.sessionStatus = jest
          .fn()
          .mockRejectedValue(AuthUiErrors.INVALID_TOKEN);
        render();
        await waitFor(() => {
          expect(attemptOAuthFlowRecovery).toHaveBeenCalledTimes(1);
        });
        expect(currentSigninProps).toBeUndefined();
      }
    );

    it('discards the token for Sync when the OAuth flow restart fails', async () => {
      mockSyncIntegration();
      const attemptOAuthFlowRecovery = mockOAuthFlowRecovery(false);
      mockAuthClient.sessionStatus = jest
        .fn()
        .mockRejectedValue(AuthUiErrors.INVALID_TOKEN);
      render();
      await expectTokenDiscarded();
      expect(attemptOAuthFlowRecovery).toHaveBeenCalledTimes(1);
    });

    it('keeps a token another tab stored while sessionStatus was pending', async () => {
      mockSyncIntegration();
      const attemptOAuthFlowRecovery = mockOAuthFlowRecovery(true);
      mockAuthClient.sessionStatus = jest.fn().mockImplementation(async () => {
        storedAccount.sessionToken = 'replacement-session-token';
        throw AuthUiErrors.INVALID_TOKEN;
      });
      render();
      await waitFor(() => {
        expect(mockAuthClient.sessionStatus).toHaveBeenCalledWith(
          MOCK_SESSION_TOKEN
        );
      });
      await waitFor(() => {
        expect(currentSigninProps).toBeDefined();
      });
      expect(CacheModule.discardSessionToken).not.toHaveBeenCalled();
      expect(attemptOAuthFlowRecovery).not.toHaveBeenCalled();
    });

    it('keeps a token another tab stored while the OAuth flow restart was pending', async () => {
      mockSyncIntegration();
      const attemptOAuthFlowRecovery = mockOAuthFlowRecovery(false);
      attemptOAuthFlowRecovery.mockImplementation(async () => {
        storedAccount.sessionToken = 'replacement-session-token';
        return { success: false };
      });
      mockAuthClient.sessionStatus = jest
        .fn()
        .mockRejectedValue(AuthUiErrors.INVALID_TOKEN);
      render();
      await waitFor(() => {
        expect(currentSigninProps).toBeDefined();
      });
      expect(attemptOAuthFlowRecovery).toHaveBeenCalledTimes(1);
      expect(CacheModule.discardSessionToken).not.toHaveBeenCalled();
    });

    it('does not call sessionStatus for OAuth web integration', async () => {
      mockOAuthWebIntegration();
      mockAuthClient.sessionStatus = jest.fn();
      render();
      await waitFor(() => {
        expect(currentSigninProps).toBeDefined();
      });
      expect(mockAuthClient.sessionStatus).not.toHaveBeenCalled();
    });
  });

  /**
   * These tests trigger the `setAccountStatus` useEffect, and because of the IIFE
   * inside that, and because there are no `waitFor` calls, they need to explicitly await
   * the `render` with `act(...)`
   */
  describe('query parameter check', () => {
    let useValidatedQueryParamsSpy: jest.SpyInstance;

    /**
     * This is a bit odd, but because of the async IIFE we have to
     * double wrap the `render` call in `act(...)` to ensure
     * the initial render is complete, then the async IIFE completes.
     */
    async function setupContainer() {
      let container;
      await act(async () => {
        await act(() => (container = render()));
      });
      return container;
    }

    beforeEach(() => {
      useValidatedQueryParamsSpy = mockUseValidateModule({
        queryParams: {
          email: MOCK_QUERY_PARAM_EMAIL,
          hasPassword: 'true',
          isV2: () => false,
        },
      });
    });

    it('should check query parameters', async () => {
      mockWebIntegration();

      const container = await setupContainer();

      expect(container).toBeDefined();

      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        SigninQueryParams,
        true
      );
      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        OAuthQueryParams,
        true,
        true
      );
      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        OAuthNativeQueryParameters,
        true,
        true
      );
      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        OAuthNativeSyncQueryParameters,
        true,
        true
      );
    });

    it('should validate oauth query parameters', async () => {
      mockOAuthWebIntegration();

      const container = await setupContainer();

      expect(container).toBeDefined();
      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        SigninQueryParams,
        true
      );
      // OAuth web RP: scope-required validator runs.
      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        OAuthQueryParams,
        true,
        false
      );
      // OAuth web RP is not native → native scope-optional validator skipped.
      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        OAuthNativeQueryParameters,
        true,
        true
      );
      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        OAuthNativeSyncQueryParameters,
        true,
        true
      );
    });

    it('should validate oauth native sync query parameters', async () => {
      mockOAuthNativeIntegration();

      const container = await setupContainer();

      expect(container).toBeDefined();
      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        SigninQueryParams,
        true
      );
      // Native integrations skip the scope-required web validator and
      // use the native one (scope optional) instead.
      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        OAuthQueryParams,
        true,
        true
      );
      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        OAuthNativeQueryParameters,
        true,
        false
      );
      expect(useValidatedQueryParamsSpy).toHaveBeenCalledWith(
        OAuthNativeSyncQueryParameters,
        true,
        false
      );
    });
  });

  describe('email that only passes the legacy rule', () => {
    function validateQueryParamsFromUrl(url: string) {
      window.history.replaceState({}, '', url);
      jest
        .spyOn(UseValidateModule, 'useValidatedQueryParams')
        .mockImplementation(actualUseValidatedQueryParams);
    }

    afterEach(() => {
      window.history.replaceState({}, '', '/');
    });

    it('sends the email back to email-first instead of /signup when no account exists', async () => {
      mockAuthClient.accountStatusByEmail = jest
        .fn()
        .mockResolvedValue({ exists: false });
      validateQueryParamsFromUrl(
        `/signin?email=${encodeURIComponent(LEGACY_VALID_EMAIL)}`
      );

      render();

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/', {
          state: { prefillEmail: LEGACY_VALID_EMAIL, emailRequired: true },
        });
      });
      expect(mockAuthClient.accountStatusByEmail).toHaveBeenCalledWith(
        LEGACY_VALID_EMAIL,
        { thirdPartyAuthStatus: true, service: MozServices.Default }
      );
    });
  });
});
