/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as ModelsModule from '../../models';
import * as IndexModule from './index';
import * as ReactUtils from 'fxa-react/lib/utils';
import * as cache from '../../lib/cache';

import { act, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { useValidatedQueryParams } from '../../lib/hooks';
import {
  Integration,
  IntegrationType,
  PairingAuthorityIntegration,
  PairingVersion,
  WebIntegration,
} from '../../models';
import IndexContainer from './container';
import { MozServices } from '../../lib/types';
import AuthClient from 'fxa-auth-client/browser';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { SensitiveDataClient } from '../../lib/sensitive-data-client';
import { IndexProps } from './interfaces';
import { MOCK_EMAIL, MOCK_UID } from '../mocks';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import { checkEmailDomain } from '../../lib/email-domain-validator';
import GleanMetrics from '../../lib/glean';
import { IndexQueryParams } from '../../models/pages/index';
import { GenericData, ModelValidationErrors } from '../../lib/model-data';
import { mockUseFxAStatus } from '../../lib/hooks/useFxAStatus/mocks';
import { firefox } from '../../lib/channels/firefox';
import * as storageUtils from '../../lib/storage-utils';
import { OAuthWebIntegration } from '../../models/integrations/oauth-web-integration';

let mockLocationState = {};
let mockNavigate = jest.fn();
jest.mock('react-router', () => {
  const actual = jest.requireActual('react-router');
  return {
    ...actual,
    useLocation: () => {
      return {
        pathname: '/',
        state: mockLocationState,
      };
    },
    useNavigate: () => mockNavigate,
  };
});

jest.mock('../../lib/hooks/useValidate', () => ({
  useValidatedQueryParams: jest.fn(),
}));

const mockCaptureException = jest.fn();
jest.mock('@sentry/browser', () => ({
  ...jest.requireActual('@sentry/browser'),
  captureException: (...args: unknown[]) => mockCaptureException(...args),
}));

const mockSensitiveDataClient = new SensitiveDataClient();
jest.mock('../../models', () => {
  const originalModule = jest.requireActual('../../models');
  return {
    __esModule: true,
    ...originalModule,
    useAuthClient: jest.fn(),
    useSensitiveDataClient: () => mockSensitiveDataClient,
  };
});

jest.mock('../../lib/channels/firefox', () => ({
  ...jest.requireActual('../../lib/channels/firefox'),
  firefox: {
    fxaCanLinkAccount: jest.fn(),
    requestSignedInUser: jest.fn().mockResolvedValue(undefined),
  },
}));

jest.mock('../../lib/storage-utils', () => {
  const actual = jest.requireActual('../../lib/storage-utils');
  return {
    ...actual,
    persistAccount: jest.fn(),
    setCurrentAccount: jest.fn(),
  };
});

jest.mock('../../lib/email-domain-validator', () => ({
  checkEmailDomain: jest.fn(),
}));

jest.mock('fxa-react/components/LoadingSpinner', () => ({
  __esModule: true,
  ...jest.requireActual('fxa-react/components/LoadingSpinner'),
  default: () => <div>LoadingSpinner</div>,
}));

const mockAuthClient = new AuthClient('http://localhost:9000', {
  keyStretchVersion: 2,
});

function mockModelsModule() {
  mockAuthClient.accountStatusByEmail = jest.fn().mockResolvedValue({
    exists: true,
    hasLinkedAccount: false,
    hasPassword: true,
  });
  (ModelsModule.useAuthClient as jest.Mock).mockImplementation(
    () => mockAuthClient
  );
}

function mockReactUtilsModule() {
  jest.spyOn(ReactUtils, 'hardNavigate').mockImplementation(() => {});
}

let currentIndexProps: IndexProps | undefined;
function mockIndexModule() {
  currentIndexProps = undefined;
  jest.spyOn(IndexModule, 'default').mockImplementation((props: IndexProps) => {
    currentIndexProps = props;
    return <div>email-first mock</div>;
  });
}

const LEGACY_VALID_EMAIL = 'first.last.@gmail.com';

describe('IndexContainer', () => {
  let mockUseValidatedQueryParams: jest.Mock;
  let mockUseAuthClient: jest.Mock;

  let integration: Integration;
  let mockUseFxAStatusResult = mockUseFxAStatus();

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

  function mockPairingAuthorityIntegration(pairingVersion: PairingVersion) {
    integration = new PairingAuthorityIntegration(
      new GenericData({
        client_id: '3c49430b43dfba77',
        scope: 'profile',
        code_challenge: 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM',
        code_challenge_method: 'S256',
      }),
      new GenericData({}),
      new GenericData({}),
      {
        scopedKeysEnabled: true,
        scopedKeysValidation: {},
        isPromptNoneEnabled: true,
        isPromptNoneEnabledClientIds: [],
      },
      pairingVersion
    );
    expect(integration.type).toEqual(IntegrationType.PairingAuthority);
  }

  function mockOAuthNativeIntegration() {
    integration = {
      type: IntegrationType.OAuthNative,
      getService: () => MozServices.FirefoxSync,
      getClientId: () => 'abc123',
      isSync: () => true,
      isFirefoxClientServiceRelay: () => false,
      isFirefoxClientServiceSmartWindow: () => false,
      isFirefoxClientServiceVpn: () => false,
      wantsKeys: () => true,
      getCmsInfo: () => undefined,
      data: { clientId: 'abc123' },
    } as Integration;
  }

  function mockUnsupportedContextIntegration() {
    // Leaving for historical record. Remove once baked.
    // integration = {
    //   type: IntegrationType.Web,
    //   getService: () => MozServices.Default,
    //   getClientId: () => undefined,
    //   isSync: () => false,
    //   wantsKeys: () => false,
    //   isDesktopSync: () => false,
    //   isFirefoxClientServiceRelay: () => false,
    //   data: { context: 'fx_desktop_v2' },
    // } as Integration;

    integration = new WebIntegration(
      new GenericData({
        context: 'fx_desktop_v2',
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

  beforeEach(() => {
    mockIndexModule();
    mockModelsModule();
    mockReactUtilsModule();
    mockWebIntegration();
    mockNavigate.mockClear();
    mockLocationState = {};
    mockUseValidatedQueryParams = useValidatedQueryParams as jest.Mock;
    mockUseValidatedQueryParams.mockReturnValue({
      queryParamModel: {},
      validationError: null,
    });

    mockUseAuthClient = ModelsModule.useAuthClient as jest.Mock;
    mockUseAuthClient.mockReturnValue({
      accountStatusByEmail: jest.fn().mockResolvedValue({
        exists: true,
        hasLinkedAccount: false,
        hasPassword: true,
      }),
    });
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('should check query parameters', async () => {
    const { container } = renderWithLocalizationProvider(
      <MemoryRouter>
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      </MemoryRouter>
    );
    expect(container).toBeDefined();
    await waitFor(() => {
      expect(mockUseValidatedQueryParams).toHaveBeenCalledWith(
        IndexQueryParams,
        false
      );
    });
  });

  it('should render the Index component when no redirection is required', async () => {
    const { container } = renderWithLocalizationProvider(
      <MemoryRouter>
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      </MemoryRouter>
    );
    expect(container).toBeDefined();
    expect(IndexModule.default).toHaveBeenCalled();
    await waitFor(() => {
      expect(currentIndexProps?.prefillEmail).toBe(undefined);
    });
  });

  it('should pass the prefill email as prop to index when provided by location state', async () => {
    mockLocationState = { prefillEmail: MOCK_EMAIL };
    const { container } = renderWithLocalizationProvider(
      <MemoryRouter>
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      </MemoryRouter>
    );
    expect(container).toBeDefined();
    expect(IndexModule.default).toHaveBeenCalled();
    await waitFor(() => {
      expect(currentIndexProps?.prefillEmail).toBe(MOCK_EMAIL);
    });
  });

  it('shows the email-required tooltip for a legacy email when location state has emailRequired', async () => {
    mockLocationState = {
      prefillEmail: LEGACY_VALID_EMAIL,
      emailRequired: true,
    };
    renderWithLocalizationProvider(
      <MemoryRouter>
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(currentIndexProps?.tooltipErrorMessage).toBe(
        AuthUiErrors.EMAIL_REQUIRED.message
      );
    });
    expect(currentIndexProps?.prefillEmail).toBe(LEGACY_VALID_EMAIL);
  });

  it('should display error banner when localizedErrorFromLocationState is provided', async () => {
    const errorMessage = 'Login cancelled';
    mockLocationState = { localizedErrorFromLocationState: errorMessage };
    const { container } = renderWithLocalizationProvider(
      <MemoryRouter>
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      </MemoryRouter>
    );
    expect(container).toBeDefined();
    expect(IndexModule.default).toHaveBeenCalled();
    await waitFor(() => {
      expect(currentIndexProps?.errorBannerMessage).toBe(errorMessage);
    });
  });

  it('does not auto-submit a stored account on the synced data deleted page', async () => {
    mockLocationState = { deleteSyncDataSuccess: true };
    jest.spyOn(cache, 'currentAccount').mockReturnValue(undefined);
    jest.spyOn(cache, 'lastStoredAccount').mockReturnValue({
      uid: 'stored123',
      email: 'stored@example.com',
      lastLogin: 1_700_000_000_000,
    });
    mockUseValidatedQueryParams.mockReturnValue({
      queryParamModel: {},
      validationError: null,
    });
    const accountStatusByEmail = jest.fn();
    mockUseAuthClient.mockReturnValue({ accountStatusByEmail });

    renderWithLocalizationProvider(
      <MemoryRouter>
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(currentIndexProps?.successBannerMessage).toBe(
        'Your synced data has been deleted from Mozilla’s servers.'
      );
    });
    expect(accountStatusByEmail).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('shows the synced data deleted banner', async () => {
    mockLocationState = { deleteSyncDataSuccess: true };
    renderWithLocalizationProvider(
      <MemoryRouter>
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(currentIndexProps?.successBannerMessage).toBe(
        'Your synced data has been deleted from Mozilla’s servers.'
      );
    });
    expect(currentIndexProps?.successBannerType).toBe('success');
  });

  it('warns on the synced data deleted banner when devices stay signed in', async () => {
    mockLocationState = {
      deleteSyncDataSuccess: true,
      deleteSyncDataDevicesStillSignedIn: true,
    };
    renderWithLocalizationProvider(
      <MemoryRouter>
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(currentIndexProps?.successBannerMessage).toBe(
        'Your synced data has been deleted from Mozilla’s servers. Data will sync back wherever you’re still signed in.'
      );
    });
    expect(currentIndexProps?.successBannerType).toBe('warning');
  });

  it('replaces the account deleted banner with a submit error banner', async () => {
    mockLocationState = { deleteAccountSuccess: true };
    mockUseAuthClient.mockReturnValue({
      accountStatusByEmail: jest
        .fn()
        .mockRejectedValue(AuthUiErrors.REQUEST_BLOCKED),
    });
    renderWithLocalizationProvider(
      <MemoryRouter>
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(currentIndexProps?.successBannerMessage).toBe(
        'Account deleted successfully'
      );
    });

    await act(async () => {
      await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
    });

    expect(currentIndexProps?.errorBannerMessage).toBe(
      AuthUiErrors.REQUEST_BLOCKED.message
    );
    expect(currentIndexProps?.successBannerMessage).toBe('');
  });

  it('should display LoadingSpinner at initial load and remove when ready', async () => {
    // Mock the initial state and dependencies
    mockLocationState = {};
    mockUseValidatedQueryParams.mockReturnValue({
      queryParamModel: { email: 'test@example.com' },
      validationError: null,
    });

    // simulate rejecting from auth client after a delay
    const rejectingMock = jest.fn(
      () =>
        new Promise((_, reject) => {
          setTimeout(() => reject('mock delayed error'), 50);
        })
    );

    mockUseAuthClient.mockReturnValue({
      accountStatusByEmail: rejectingMock,
    });

    const { getByText, queryByText } = renderWithLocalizationProvider(
      <MemoryRouter>
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      </MemoryRouter>
    );

    // Assert that the LoadingSpinner is rendered initially
    expect(getByText('LoadingSpinner')).toBeInTheDocument();

    // Wait for the mock to be called and
    // then check that the LoadingSpinner is removed
    await waitFor(() => {
      expect(rejectingMock).toHaveBeenCalledTimes(1);
      expect(queryByText('LoadingSpinner')).not.toBeInTheDocument();
    });

    expect(IndexModule.default).toHaveBeenCalled();
  });

  describe('redirections', () => {
    const renderIndex = () =>
      renderWithLocalizationProvider(
        <MemoryRouter>
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        </MemoryRouter>
      );

    it('sends a pairing v1 authority to the legacy allow screen', async () => {
      mockPairingAuthorityIntegration(1);

      renderIndex();

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/pair/auth/allow');
      });
    });

    // The v2 flow never routes here on its own, so arriving means it was left
    // mid-way. Restarting at the QR keeps it out of the v1 screens, and
    // replacing the entry keeps Back from landing here again.
    it('restarts a pairing v2 authority at the QR screen', async () => {
      mockPairingAuthorityIntegration(2);

      renderIndex();

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/pair/authority/scan_qr', {
          replace: true,
        });
      });
      expect(mockNavigate).not.toHaveBeenCalledWith('/pair/auth/allow');
    });

    it('should prioritize prefillEmail over email and prevent redirection', async () => {
      mockLocationState = { prefillEmail: MOCK_EMAIL };
      mockUseValidatedQueryParams.mockReturnValue({
        queryParamModel: { email: 'test@example.com' },
        validationError: null,
      });

      const { container } = renderWithLocalizationProvider(
        <MemoryRouter>
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        </MemoryRouter>
      );
      expect(container).toBeDefined();
      expect(IndexModule.default).toHaveBeenCalled();
      await waitFor(() => {
        expect(currentIndexProps?.prefillEmail).not.toBe('test@example.com');
        expect(currentIndexProps?.prefillEmail).toBe(MOCK_EMAIL);
      });
      await waitFor(() => {
        expect(mockNavigate).not.toHaveBeenCalled();
      });
    });

    it('should redirect to signin when email exists and prefillEmail is not provided', async () => {
      mockLocationState = {};
      mockUseValidatedQueryParams.mockReturnValue({
        queryParamModel: { email: 'test@example.com' },
        validationError: null,
      });
      const gleanSubmitSuccessSpy = jest.spyOn(
        GleanMetrics.emailFirst,
        'submitSuccess'
      );
      renderWithLocalizationProvider(
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      );

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledTimes(1);
      });
      // Auto-submit emits with the '-auto' reason suffix,
      // so we can differentiate from manual submission
      expect(gleanSubmitSuccessSpy).toHaveBeenCalledWith({
        event: { reason: 'login-auto' },
      });
      const [calledUrl, options] = mockNavigate.mock.calls[0];
      expect(calledUrl).toMatch(/\/signin$/);
      expect(options).toEqual({
        state: {
          email: 'test@example.com',
          hasLinkedAccount: false,
          hasPassword: true,
          // no can_link_account check performed for non-browser services
          canLinkAccountOk: undefined,
        },
      });
    });

    it('should redirect to signup when email is provided but does not exist', async () => {
      mockLocationState = {};
      mockUseAuthClient.mockReturnValue({
        accountStatusByEmail: jest.fn().mockResolvedValue({
          exists: false,
          hasLinkedAccount: false,
          hasPassword: false,
        }),
      });
      mockUseValidatedQueryParams.mockReturnValue({
        queryParamModel: { email: 'test@example.com' },
        validationError: null,
      });
      const gleanSubmitSuccessSpy = jest.spyOn(
        GleanMetrics.emailFirst,
        'submitSuccess'
      );
      renderWithLocalizationProvider(
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      );

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledTimes(1);
      });

      expect(gleanSubmitSuccessSpy).toHaveBeenCalledWith({
        event: { reason: 'registration-auto' },
      });
      const [calledUrl, options] = mockNavigate.mock.calls[0];
      expect(calledUrl).toMatch(/\/signup$/);
      expect(options).toEqual({
        state: {
          email: 'test@example.com',
          emailStatusChecked: true,
          // no can_link_account check performed for non-browser services
          canLinkAccountOk: undefined,
        },
      });
    });

    describe('OAuth web login_hint that only passes the legacy email rule', () => {
      afterEach(() => {
        window.history.replaceState({}, '', '/');
      });

      it('auto-submits an existing account to /oauth/signin', async () => {
        const { useValidatedQueryParams: actualHook } = jest.requireActual(
          '../../lib/hooks/useValidate'
        );
        mockUseValidatedQueryParams.mockImplementation(actualHook);
        window.history.replaceState(
          {},
          '',
          `/?login_hint=${encodeURIComponent(LEGACY_VALID_EMAIL)}`
        );
        integration = new OAuthWebIntegration(
          new GenericData({
            client_id: '3c49430b43dfba77',
            scope: 'profile',
            login_hint: LEGACY_VALID_EMAIL,
          }),
          new GenericData({}),
          {
            scopedKeysEnabled: true,
            scopedKeysValidation: {},
            isPromptNoneEnabled: true,
            isPromptNoneEnabledClientIds: [],
          }
        );
        expect(integration.type).toEqual(IntegrationType.OAuthWeb);

        renderIndex();

        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledTimes(1);
        });
        const [calledUrl, options] = mockNavigate.mock.calls[0];
        expect(calledUrl).toMatch(/^\/oauth\/signin/);
        expect(options).toEqual({
          state: {
            email: LEGACY_VALID_EMAIL,
            hasLinkedAccount: false,
            hasPassword: true,
            canLinkAccountOk: undefined,
          },
        });
      });
    });

    it('should render Index with emailSuggestionError when provided email fails email validation', async () => {
      // No prefillEmail so query param email is used
      mockLocationState = {};
      // Provide an invalid email via query params (missing '@' makes it fail validation)
      mockUseValidatedQueryParams.mockReturnValue({
        queryParamModel: { email: 'invalid-email' },
        validationError: new Error() as ModelValidationErrors,
      });

      renderWithLocalizationProvider(
        <MemoryRouter>
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        </MemoryRouter>
      );

      await waitFor(() => {
        expect(currentIndexProps).toBeDefined();
      });

      expect(mockNavigate).not.toHaveBeenCalled();

      expect(currentIndexProps?.tooltipErrorMessage).toBeDefined();
      expect(currentIndexProps?.tooltipErrorMessage).toEqual(
        AuthUiErrors.EMAIL_REQUIRED.message
      );
    });

    it('reports an invalid query param email to Sentry with the clientId tag', async () => {
      jest.spyOn(integration, 'getClientId').mockReturnValue('abc123');
      const validationError = new ModelValidationErrors(
        [],
        {},
        'QueryParameterValidation'
      );
      mockUseValidatedQueryParams.mockReturnValue({
        queryParamModel: { email: 'invalid-email' },
        validationError,
      });

      renderWithLocalizationProvider(
        <MemoryRouter>
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        </MemoryRouter>
      );

      await waitFor(() => {
        expect(mockCaptureException).toHaveBeenCalledWith(validationError, {
          tags: {
            source: 'IndexContainer',
            condition: 'QueryParameterValidation',
            clientId: 'abc123',
          },
        });
      });
      await waitFor(() => {
        expect(currentIndexProps?.tooltipErrorMessage).toEqual(
          AuthUiErrors.EMAIL_REQUIRED.message
        );
      });
    });

    it('should suggest currentAccount email when available and redirect to signin', async () => {
      mockLocationState = {}; // no prefillEmail

      // Mock currentAccount with a valid email
      jest.spyOn(cache, 'currentAccount').mockReturnValue({
        uid: 'abc123',
        email: 'current@example.com',
        lastLogin: Date.now(),
      });

      // Ensure lastStoredAccount returns null so it doesn’t interfere
      jest.spyOn(cache, 'lastStoredAccount').mockReturnValue(undefined);

      mockUseValidatedQueryParams.mockReturnValue({
        queryParamModel: {}, // no email query param
        validationError: null,
      });

      const mockAccountStatus = {
        exists: true,
        hasLinkedAccount: false,
        hasPassword: true,
      };

      mockUseAuthClient.mockReturnValue({
        accountStatusByEmail: jest.fn().mockResolvedValue(mockAccountStatus),
      });

      renderWithLocalizationProvider(
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      );

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledTimes(1);
      });

      const [calledUrl, options] = mockNavigate.mock.calls[0];
      expect(calledUrl).toMatch(/\/signin$/);
      expect(options).toEqual({
        state: {
          email: 'current@example.com',
          hasLinkedAccount: false,
          hasPassword: true,
          // no can_link_account check performed for non-browser services
          canLinkAccountOk: undefined,
        },
      });
    });

    it('should suggest lastStoredAccount email if no currentAccount is present', async () => {
      mockLocationState = {}; // no prefillEmail

      // Mock no currentAccount but a lastStoredAccount exists
      jest.spyOn(cache, 'currentAccount').mockReturnValue(undefined);
      jest.spyOn(cache, 'lastStoredAccount').mockReturnValue({
        uid: 'stored123',
        email: 'stored@example.com',
        lastLogin: Date.now(),
      });

      mockUseValidatedQueryParams.mockReturnValue({
        queryParamModel: {}, // no email query param
        validationError: null,
      });

      const mockAccountStatus = {
        exists: true,
        hasLinkedAccount: false,
        hasPassword: true,
      };

      mockUseAuthClient.mockReturnValue({
        accountStatusByEmail: jest.fn().mockResolvedValue(mockAccountStatus),
      });

      renderWithLocalizationProvider(
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      );

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledTimes(1);
      });

      const [calledUrl, options] = mockNavigate.mock.calls[0];
      expect(calledUrl).toMatch(/\/signin$/);
      expect(options).toEqual({
        state: {
          email: 'stored@example.com',
          hasLinkedAccount: false,
          hasPassword: true,
          // no can_link_account check performed for non-browser services
          canLinkAccountOk: undefined,
        },
      });
    });

    it('should redirect if context is unsupported', async () => {
      mockUnsupportedContextIntegration();
      renderWithLocalizationProvider(
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      );

      await waitFor(() => {
        expect(ReactUtils.hardNavigate).toHaveBeenCalledWith(
          '/update_firefox',
          {},
          true
        );
      });
    });
  });

  describe('WebChannel browser-user fallback', () => {
    let isProbablyFirefoxSpy: jest.SpyInstance;

    beforeEach(() => {
      isProbablyFirefoxSpy = jest
        .spyOn(ModelsModule, 'isProbablyFirefox')
        .mockReturnValue(true);
      (firefox.requestSignedInUser as jest.Mock).mockReset();
      (storageUtils.persistAccount as jest.Mock).mockReset();
      (storageUtils.setCurrentAccount as jest.Mock).mockReset();
    });

    afterEach(() => {
      isProbablyFirefoxSpy.mockRestore();
    });

    it('persists browser user (without sessionToken) when verified is false', async () => {
      jest.spyOn(cache, 'currentAccount').mockReturnValue(undefined);
      jest.spyOn(cache, 'lastStoredAccount').mockReturnValue(undefined);
      (firefox.requestSignedInUser as jest.Mock).mockResolvedValue({
        uid: 'browseruid123',
        email: 'browser@example.com',
        sessionToken: 'untrusted-token',
        verified: false,
      });

      renderWithLocalizationProvider(
        <MemoryRouter>
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        </MemoryRouter>
      );

      await waitFor(() => {
        expect(firefox.requestSignedInUser).toHaveBeenCalled();
      });
      await waitFor(() => {
        expect(storageUtils.persistAccount).toHaveBeenCalledWith(
          expect.objectContaining({
            uid: 'browseruid123',
            email: 'browser@example.com',
          })
        );
      });
      const persisted = (storageUtils.persistAccount as jest.Mock).mock
        .calls[0][0];
      expect(persisted.sessionToken).toBeUndefined();
      expect(storageUtils.setCurrentAccount).toHaveBeenCalledWith(
        'browseruid123'
      );
    });

    it('persists browser sessionToken when verified is true', async () => {
      jest.spyOn(cache, 'currentAccount').mockReturnValue(undefined);
      jest.spyOn(cache, 'lastStoredAccount').mockReturnValue(undefined);
      (firefox.requestSignedInUser as jest.Mock).mockResolvedValue({
        uid: 'browseruid123',
        email: 'browser@example.com',
        sessionToken: 'trusted-token',
        verified: true,
      });

      renderWithLocalizationProvider(
        <MemoryRouter>
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        </MemoryRouter>
      );

      await waitFor(() => {
        expect(storageUtils.persistAccount).toHaveBeenCalledWith(
          expect.objectContaining({
            uid: 'browseruid123',
            email: 'browser@example.com',
            sessionToken: 'trusted-token',
          })
        );
      });
    });

    it('does not query the browser when localStorage already has an account', async () => {
      jest.spyOn(cache, 'currentAccount').mockReturnValue({
        uid: 'cacheduid',
        email: 'cached@example.com',
        lastLogin: Date.now(),
      });
      jest.spyOn(cache, 'lastStoredAccount').mockReturnValue(undefined);

      renderWithLocalizationProvider(
        <MemoryRouter>
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        </MemoryRouter>
      );

      // Cached account triggers auto-submit; navigation proves we skipped the WebChannel call.
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalled();
      });
      expect(firefox.requestSignedInUser).not.toHaveBeenCalled();
      expect(storageUtils.persistAccount).not.toHaveBeenCalled();
    });

    it('does not query the browser when not running in Firefox', async () => {
      isProbablyFirefoxSpy.mockReturnValue(false);
      jest.spyOn(cache, 'currentAccount').mockReturnValue(undefined);
      jest.spyOn(cache, 'lastStoredAccount').mockReturnValue(undefined);

      renderWithLocalizationProvider(
        <MemoryRouter>
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        </MemoryRouter>
      );

      await waitFor(() => {
        expect(IndexModule.default).toHaveBeenCalled();
      });
      expect(firefox.requestSignedInUser).not.toHaveBeenCalled();
    });

    it('does not persist when the browser returns no signed-in user', async () => {
      jest.spyOn(cache, 'currentAccount').mockReturnValue(undefined);
      jest.spyOn(cache, 'lastStoredAccount').mockReturnValue(undefined);
      (firefox.requestSignedInUser as jest.Mock).mockResolvedValue(undefined);

      renderWithLocalizationProvider(
        <MemoryRouter>
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        </MemoryRouter>
      );

      await waitFor(() => {
        expect(firefox.requestSignedInUser).toHaveBeenCalled();
      });
      expect(storageUtils.persistAccount).not.toHaveBeenCalled();
      expect(storageUtils.setCurrentAccount).not.toHaveBeenCalled();
    });
  });

  describe('processEmailSubmission', () => {
    let gleanSubmitSuccessSpy: jest.SpyInstance;
    let gleanSubmitFailSpy: jest.SpyInstance;

    // Install the spies before render; the container emits during submission.
    beforeEach(() => {
      gleanSubmitSuccessSpy = jest
        .spyOn(GleanMetrics.emailFirst, 'submitSuccess')
        .mockImplementation(() => {});
      gleanSubmitFailSpy = jest
        .spyOn(GleanMetrics.emailFirst, 'submitFail')
        .mockImplementation(() => {});
    });

    describe('success', () => {
      it('with a new valid email', async () => {
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: false,
            hasLinkedAccount: false,
            hasPassword: false,
          }),
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);

        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledTimes(1);
        });
        const [calledUrl, options] = mockNavigate.mock.calls[0];
        expect(calledUrl).toMatch(/\/signup$/);
        expect(options).toEqual({
          state: {
            email: MOCK_EMAIL,
            emailStatusChecked: true,
          },
        });

        expect(gleanSubmitSuccessSpy).toHaveBeenCalledTimes(1);
        expect(gleanSubmitSuccessSpy).toHaveBeenCalledWith({
          event: { reason: 'registration' },
        });
      });

      it('with an existing email', async () => {
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: true,
            hasLinkedAccount: false,
            hasPassword: true,
          }),
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);

        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledTimes(1);
        });
        const [calledUrl, options] = mockNavigate.mock.calls[0];
        expect(calledUrl).toMatch(/\/signin$/);
        expect(options).toEqual({
          state: {
            email: MOCK_EMAIL,
            hasLinkedAccount: false,
            hasPassword: true,
          },
        });

        expect(gleanSubmitSuccessSpy).toHaveBeenCalledTimes(1);
        expect(gleanSubmitSuccessSpy).toHaveBeenCalledWith({
          event: { reason: 'login' },
        });
      });
    });

    describe('legacy-valid email', () => {
      let accountStatusByEmail: jest.MockedFunction<
        AuthClient['accountStatusByEmail']
      >;

      async function submitLegacyValidEmail(exists: boolean) {
        accountStatusByEmail = jest.fn().mockResolvedValue({
          exists,
          hasLinkedAccount: false,
          hasPassword: exists,
        });
        mockUseAuthClient.mockReturnValue({ accountStatusByEmail });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });
        await act(async () => {
          await currentIndexProps?.processEmailSubmission(LEGACY_VALID_EMAIL);
        });
      }

      it('sends an existing account to /signin', async () => {
        await submitLegacyValidEmail(true);

        expect(accountStatusByEmail).toHaveBeenCalledTimes(1);
        expect(accountStatusByEmail).toHaveBeenCalledWith(LEGACY_VALID_EMAIL, {
          thirdPartyAuthStatus: true,
          clientId: undefined,
          service: MozServices.Default,
        });
        expect(mockNavigate).toHaveBeenCalledTimes(1);
        const [calledUrl, options] = mockNavigate.mock.calls[0];
        expect(calledUrl).toMatch(/\/signin$/);
        expect(options).toEqual({
          state: {
            email: LEGACY_VALID_EMAIL,
            hasLinkedAccount: false,
            hasPassword: true,
          },
        });
        expect(gleanSubmitSuccessSpy).toHaveBeenCalledTimes(1);
        expect(gleanSubmitSuccessSpy).toHaveBeenCalledWith({
          event: { reason: 'login' },
        });
      });

      it('shows the email-required tooltip and does not go to /signup when no account exists', async () => {
        await submitLegacyValidEmail(false);

        expect(mockNavigate).not.toHaveBeenCalled();
        expect(currentIndexProps?.tooltipErrorMessage).toEqual(
          AuthUiErrors.EMAIL_REQUIRED.message
        );
        expect(gleanSubmitFailSpy).toHaveBeenCalledTimes(1);
        expect(gleanSubmitFailSpy).toHaveBeenCalledWith({
          event: { reason: 'registration' },
        });
      });
    });

    describe('errors', () => {
      it('when called with an invalid email', async () => {
        const accountStatusByEmail = jest.fn().mockResolvedValue({
          exists: false,
          hasLinkedAccount: false,
          hasPassword: false,
        });
        mockUseAuthClient.mockReturnValue({ accountStatusByEmail });
        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(async () => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
          await currentIndexProps?.processEmailSubmission('invalid-email');
        });
        await waitFor(() => {
          expect(currentIndexProps?.tooltipErrorMessage).toBeDefined();
          expect(currentIndexProps?.tooltipErrorMessage).toEqual(
            AuthUiErrors.EMAIL_REQUIRED.message
          );
        });

        expect(accountStatusByEmail).not.toHaveBeenCalled();
        expect(gleanSubmitFailSpy).not.toHaveBeenCalled();
      });

      it('when called with an email mask', async () => {
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: false,
            hasLinkedAccount: false,
            hasPassword: false,
          }),
        });
        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(async () => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
          await currentIndexProps?.processEmailSubmission(
            'test@relay.firefox.com'
          );
        });
        await waitFor(() => {
          expect(currentIndexProps?.tooltipErrorMessage).toBeDefined();
          expect(currentIndexProps?.tooltipErrorMessage).toEqual(
            AuthUiErrors.EMAIL_MASK_NEW_ACCOUNT.message
          );
        });

        expect(gleanSubmitFailSpy).toHaveBeenCalledWith({
          event: { reason: 'registration' },
        });
      });

      it('clears an earlier banner error when an email mask sets the field error', async () => {
        mockLocationState = {
          localizedErrorFromLocationState: 'Login cancelled',
        };
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: false,
            hasLinkedAccount: false,
            hasPassword: false,
          }),
        });
        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );
        await waitFor(() => {
          expect(currentIndexProps?.errorBannerMessage).toBe('Login cancelled');
        });

        await currentIndexProps?.processEmailSubmission(
          'test@relay.firefox.com'
        );
        await waitFor(() => {
          expect(currentIndexProps?.tooltipErrorMessage).toEqual(
            AuthUiErrors.EMAIL_MASK_NEW_ACCOUNT.message
          );
        });
        expect(currentIndexProps?.errorBannerMessage).toBe('');
      });

      it('clears an earlier field error when a later submit sets a general error', async () => {
        const accountStatusByEmail = jest.fn().mockResolvedValue({
          exists: false,
          hasLinkedAccount: false,
          hasPassword: false,
        });
        mockUseAuthClient.mockReturnValue({ accountStatusByEmail });
        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );
        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await act(async () => {
          await currentIndexProps?.processEmailSubmission(
            'test@relay.firefox.com'
          );
        });
        expect(currentIndexProps?.tooltipErrorMessage).toEqual(
          AuthUiErrors.EMAIL_MASK_NEW_ACCOUNT.message
        );

        accountStatusByEmail.mockRejectedValue(AuthUiErrors.REQUEST_BLOCKED);
        await act(async () => {
          await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
        });

        expect(currentIndexProps?.errorBannerMessage).toBe(
          AuthUiErrors.REQUEST_BLOCKED.message
        );
        expect(currentIndexProps?.tooltipErrorMessage).toBe('');
      });

      it('when called with a firefox.com email', async () => {
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: false,
            hasLinkedAccount: false,
            hasPassword: false,
          }),
        });
        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(async () => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
          await currentIndexProps?.processEmailSubmission('test@firefox.com');
        });
        await waitFor(() => {
          expect(currentIndexProps?.tooltipErrorMessage).toBeDefined();
          expect(currentIndexProps?.tooltipErrorMessage).toEqual(
            AuthUiErrors.DIFFERENT_EMAIL_REQUIRED_FIREFOX_DOMAIN.message
          );
        });

        expect(gleanSubmitFailSpy).toHaveBeenCalledWith({
          event: { reason: 'registration' },
        });
      });

      it('when called with an invalid email domain', async () => {
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: false,
            hasLinkedAccount: false,
            hasPassword: false,
          }),
        });
        // let's just mock an error response from the check email validator
        (checkEmailDomain as jest.Mock).mockRejectedValueOnce(
          AuthUiErrors.INVALID_EMAIL_DOMAIN
        );

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(async () => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
          await currentIndexProps?.processEmailSubmission(
            'mockinvaliddomain@invalid.invalid'
          );
        });
        await waitFor(() => {
          expect(currentIndexProps?.tooltipErrorMessage).toBeDefined();
          expect(currentIndexProps?.tooltipErrorMessage).toEqual(
            'Mistyped email? invalid.invalid isn’t a valid email service'
          );
        });

        expect(gleanSubmitFailSpy).toHaveBeenCalledWith({
          event: { reason: 'registration' },
        });
      });

      it('emits submitFail with reason "login" when the user cancels account linking', async () => {
        mockOAuthNativeIntegration();
        mockUseFxAStatusResult = mockUseFxAStatus({
          supportsCanLinkAccountUid: false,
        });
        (firefox.fxaCanLinkAccount as jest.Mock).mockResolvedValue({
          ok: false,
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await act(async () => {
          await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
        });

        expect(gleanSubmitFailSpy).toHaveBeenCalledWith({
          event: { reason: 'login' },
        });
      });

      it('emits submitFail with reason "registration-auto" when auto-submit fails domain validation', async () => {
        mockUseValidatedQueryParams.mockReturnValue({
          queryParamModel: { email: 'test@example.com' },
          validationError: null,
        });
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: false,
            hasLinkedAccount: false,
            hasPassword: false,
          }),
        });
        (checkEmailDomain as jest.Mock).mockRejectedValueOnce(
          AuthUiErrors.INVALID_EMAIL_DOMAIN
        );

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(gleanSubmitFailSpy).toHaveBeenCalledWith({
            event: { reason: 'registration-auto' },
          });
        });
      });

      it('does not emit submitFail when accountStatusByEmail rejects before accountExists is known', async () => {
        // If we reach the catch before accountStatusByEmail resolves we can't
        // attribute the failure to login vs registration, so the event should
        // be skipped rather than recording a misleading reason.
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest
            .fn()
            .mockRejectedValue(new Error('network error')),
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await act(async () => {
          await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
        });

        expect(gleanSubmitFailSpy).not.toHaveBeenCalled();
      });

      it('emits submitFail with reason "login-auto" when auto-submit hits a canceled can_link_account', async () => {
        mockOAuthNativeIntegration();
        mockUseFxAStatusResult = mockUseFxAStatus({
          supportsCanLinkAccountUid: false,
        });
        mockUseValidatedQueryParams.mockReturnValue({
          queryParamModel: { email: MOCK_EMAIL },
          validationError: null,
        });
        (firefox.fxaCanLinkAccount as jest.Mock).mockResolvedValue({
          ok: false,
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(gleanSubmitFailSpy).toHaveBeenCalledWith({
            event: { reason: 'login-auto' },
          });
        });
      });
    });

    it('should redirect cached passwordless account to signin (not OTP) when sessionToken exists', async () => {
      // When a logged-in passwordless user navigates to `/`, currentAccount()
      // returns their account with a sessionToken. The IndexContainer skips
      // the passwordless OTP redirect and sends to /signin for cached login.
      mockLocationState = {};

      jest.spyOn(cache, 'currentAccount').mockReturnValue({
        uid: 'abc123',
        email: 'passwordless@example.com',
        sessionToken: 'abc123def456',
        lastLogin: Date.now(),
      });
      jest.spyOn(cache, 'lastStoredAccount').mockReturnValue(undefined);

      mockUseValidatedQueryParams.mockReturnValue({
        queryParamModel: {},
        validationError: null,
      });

      mockUseAuthClient.mockReturnValue({
        accountStatusByEmail: jest.fn().mockResolvedValue({
          exists: true,
          hasLinkedAccount: false,
          hasPassword: false,
          passwordlessSupported: true,
        }),
      });

      renderWithLocalizationProvider(
        <IndexContainer
          {...{
            integration,
            serviceName: MozServices.Default,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      );

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledTimes(1);
      });

      const [calledUrl, options] = mockNavigate.mock.calls[0];
      expect(calledUrl).toMatch(/\/signin$/);
      expect(options.state.email).toBe('passwordless@example.com');
    });

    describe('passwordless redirect', () => {
      it('redirects existing passwordless account to passwordless code without feature flag', async () => {
        // When passwordlessSupported=true and hasPassword=false, canUsePasswordlessExisting
        // should be true WITHOUT requiring the passwordlessEnabled flag
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: true,
            hasLinkedAccount: false,
            hasPassword: false,
            passwordlessSupported: true,
          }),
          passwordlessSendCode: jest.fn().mockResolvedValue({}),
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);

        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledTimes(1);
        });
        const [calledUrl] = mockNavigate.mock.calls[0];
        expect(calledUrl).toMatch(/signin_passwordless_code$/);
      });

      it('sends the code once and passes codeSent before navigating', async () => {
        const passwordlessSendCode = jest.fn().mockResolvedValue({});
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: true,
            hasLinkedAccount: false,
            hasPassword: false,
            passwordlessSupported: true,
          }),
          passwordlessSendCode,
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await act(async () => {
          await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
        });

        expect(passwordlessSendCode).toHaveBeenCalledTimes(1);
        expect(passwordlessSendCode).toHaveBeenCalledWith(MOCK_EMAIL, {
          clientId: integration.getClientId(),
          service: integration.getService(),
          metricsContext: expect.objectContaining({
            clientId: integration.getClientId(),
          }),
        });

        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledTimes(1);
        });
        const [calledUrl, options] = mockNavigate.mock.calls[0];
        expect(calledUrl).toMatch(/signin_passwordless_code$/);
        expect(options.state.codeSent).toBe(true);
      });

      it('navigates with codeSent false when the send fails for another reason', async () => {
        const passwordlessSendCode = jest
          .fn()
          .mockRejectedValue(AuthUiErrors.THROTTLED);
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: true,
            hasLinkedAccount: false,
            hasPassword: false,
            passwordlessSupported: true,
          }),
          passwordlessSendCode,
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await act(async () => {
          await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
        });

        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledTimes(1);
        });
        const [calledUrl, options] = mockNavigate.mock.calls[0];
        expect(calledUrl).toMatch(/signin_passwordless_code$/);
        expect(options.state.codeSent).toBe(false);
      });

      it('shows the block error and stays on the email form when the send is blocked', async () => {
        const passwordlessSendCode = jest
          .fn()
          .mockRejectedValue(AuthUiErrors.REQUEST_BLOCKED);
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: true,
            hasLinkedAccount: false,
            hasPassword: false,
            passwordlessSupported: true,
          }),
          passwordlessSendCode,
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await act(async () => {
          await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
        });

        expect(passwordlessSendCode).toHaveBeenCalledTimes(1);
        expect(mockNavigate).not.toHaveBeenCalled();
        expect(currentIndexProps?.errorBannerMessage).toEqual(
          AuthUiErrors.REQUEST_BLOCKED.message
        );
        expect(gleanSubmitSuccessSpy).not.toHaveBeenCalled();
        expect(gleanSubmitFailSpy).toHaveBeenCalledTimes(1);
        expect(gleanSubmitFailSpy).toHaveBeenCalledWith({
          event: { reason: 'login' },
        });
      });

      it('sends the code and flags signup when a new account uses passwordless', async () => {
        const passwordlessSendCode = jest.fn().mockResolvedValue({});
        mockUseValidatedQueryParams.mockReturnValue({
          queryParamModel: { forcePasswordless: true },
          validationError: null,
        });
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: false,
            hasLinkedAccount: false,
            hasPassword: false,
            passwordlessSupported: true,
          }),
          passwordlessSendCode,
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await act(async () => {
          await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
        });

        expect(passwordlessSendCode).toHaveBeenCalledTimes(1);

        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledTimes(1);
        });
        const [calledUrl, options] = mockNavigate.mock.calls[0];
        expect(calledUrl).toMatch(/signin_passwordless_code$/);
        expect(options.state.isSignup).toBe(true);
        expect(options.state.codeSent).toBe(true);
        expect(gleanSubmitSuccessSpy).toHaveBeenCalledWith({
          event: { reason: 'registration' },
        });
      });

      it('shows the block error and stays on the email form when a new account send is blocked', async () => {
        const passwordlessSendCode = jest
          .fn()
          .mockRejectedValue(AuthUiErrors.REQUEST_BLOCKED);
        mockUseValidatedQueryParams.mockReturnValue({
          queryParamModel: { forcePasswordless: true },
          validationError: null,
        });
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: false,
            hasLinkedAccount: false,
            hasPassword: false,
            passwordlessSupported: true,
          }),
          passwordlessSendCode,
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await act(async () => {
          await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
        });

        expect(passwordlessSendCode).toHaveBeenCalledTimes(1);
        expect(mockNavigate).not.toHaveBeenCalled();
        expect(currentIndexProps?.errorBannerMessage).toEqual(
          AuthUiErrors.REQUEST_BLOCKED.message
        );
        expect(gleanSubmitSuccessSpy).not.toHaveBeenCalled();
        expect(gleanSubmitFailSpy).toHaveBeenCalledTimes(1);
        expect(gleanSubmitFailSpy).toHaveBeenCalledWith({
          event: { reason: 'registration' },
        });
      });

      it('does not redirect password account to passwordless even when passwordlessSupported is false', async () => {
        mockUseAuthClient.mockReturnValue({
          accountStatusByEmail: jest.fn().mockResolvedValue({
            exists: true,
            hasLinkedAccount: false,
            hasPassword: true,
            passwordlessSupported: false,
          }),
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);

        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledTimes(1);
        });
        const [calledUrl] = mockNavigate.mock.calls[0];
        expect(calledUrl).toMatch(/\/signin$/);
      });
    });

    describe('fxaCanLinkAccount with OAuthNative integration', () => {
      beforeEach(() => {
        mockOAuthNativeIntegration();
        mockUseFxAStatusResult = mockUseFxAStatus({
          supportsCanLinkAccountUid: true,
        });
      });
      afterEach(() => {
        (firefox.fxaCanLinkAccount as jest.Mock).mockRestore();
      });

      it('calls fxaCanLinkAccount with email when supportsCanLinkAccountUid is false', async () => {
        mockUseFxAStatusResult = mockUseFxAStatus({
          supportsCanLinkAccountUid: false,
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Relay,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await act(async () => {
          await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
        });

        await waitFor(() => {
          expect(firefox.fxaCanLinkAccount).toHaveBeenCalledTimes(1);
          expect(firefox.fxaCanLinkAccount).toHaveBeenCalledWith({
            email: MOCK_EMAIL,
          });
        });
      });

      it('calls fxaCanLinkAccount with email and UID when supportsCanLinkAccountUid is true and account does not exist', async () => {
        mockAuthClient.accountStatusByEmail = jest.fn().mockResolvedValue({
          exists: false,
          hasLinkedAccount: false,
          hasPassword: false,
        });
        (ModelsModule.useAuthClient as jest.Mock).mockImplementation(
          () => mockAuthClient
        );

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });
        await act(async () => {
          await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
        });

        await waitFor(() => {
          expect(firefox.fxaCanLinkAccount).toHaveBeenCalledTimes(1);
          expect(firefox.fxaCanLinkAccount).toHaveBeenCalledWith({
            email: MOCK_EMAIL,
            uid: undefined,
          });
        });
      });

      it('handles user cancelling account linking', async () => {
        mockUseFxAStatusResult = mockUseFxAStatus({
          supportsCanLinkAccountUid: false,
        });
        (firefox.fxaCanLinkAccount as jest.Mock).mockResolvedValue({
          ok: false,
        });

        renderWithLocalizationProvider(
          <IndexContainer
            {...{
              integration,
              serviceName: MozServices.Default,
              useFxAStatusResult: mockUseFxAStatusResult,
            }}
          />
        );

        await waitFor(() => {
          expect(currentIndexProps?.processEmailSubmission).toBeDefined();
        });

        await act(async () => {
          await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
        });

        await waitFor(() => {
          expect(firefox.fxaCanLinkAccount).toHaveBeenCalled();
        });
        await waitFor(() => {
          expect(currentIndexProps?.errorBannerMessage).toBeDefined();
        });
      });

      describe('can_link_account with the stored UID', () => {
        const submitEmail = async () => {
          renderWithLocalizationProvider(
            <IndexContainer
              {...{
                integration,
                serviceName: MozServices.Default,
                useFxAStatusResult: mockUseFxAStatusResult,
              }}
            />
          );
          await waitFor(() => {
            expect(currentIndexProps?.processEmailSubmission).toBeDefined();
          });
          await act(async () => {
            await currentIndexProps?.processEmailSubmission(MOCK_EMAIL);
          });
        };

        beforeEach(() => {
          jest.spyOn(cache, 'findAccountByEmail').mockReturnValue({
            uid: MOCK_UID,
            email: MOCK_EMAIL,
            lastLogin: Date.now(),
          });
          (firefox.fxaCanLinkAccount as jest.Mock).mockResolvedValue({
            ok: true,
          });
        });

        it('sends the stored UID and passes it to signin', async () => {
          await submitEmail();

          expect(firefox.fxaCanLinkAccount).toHaveBeenCalledTimes(1);
          expect(firefox.fxaCanLinkAccount).toHaveBeenCalledWith({
            email: MOCK_EMAIL,
            uid: MOCK_UID,
          });
          const [calledUrl, options] = mockNavigate.mock.calls[0];
          expect(calledUrl).toMatch(/\/signin$/);
          expect(options.state).toMatchObject({
            canLinkAccountOk: true,
            canLinkAccountUid: MOCK_UID,
          });
        });

        it('shows the cancel error and does not navigate when the user cancels', async () => {
          (firefox.fxaCanLinkAccount as jest.Mock).mockResolvedValue({
            ok: false,
          });

          await submitEmail();

          expect(firefox.fxaCanLinkAccount).toHaveBeenCalledTimes(1);
          expect(mockNavigate).not.toHaveBeenCalled();
          expect(currentIndexProps?.errorBannerMessage).toBe(
            'Login attempt cancelled'
          );
        });

        it('shows the email-first form with the cancel error when the user cancels an auto-submit', async () => {
          mockUseValidatedQueryParams.mockReturnValue({
            queryParamModel: { email: MOCK_EMAIL },
            validationError: null,
          });
          (firefox.fxaCanLinkAccount as jest.Mock).mockResolvedValue({
            ok: false,
          });

          renderWithLocalizationProvider(
            <IndexContainer
              {...{
                integration,
                serviceName: MozServices.Default,
                useFxAStatusResult: mockUseFxAStatusResult,
              }}
            />
          );

          // The cancel banner re-renders, and the auto-submit effect then clears loading.
          await waitFor(() => {
            expect(screen.getByText('email-first mock')).toBeInTheDocument();
          });
          expect(firefox.fxaCanLinkAccount).toHaveBeenCalledWith({
            email: MOCK_EMAIL,
            uid: MOCK_UID,
          });
          expect(currentIndexProps?.errorBannerMessage).toBe(
            'Login attempt cancelled'
          );
        });

        it.each([
          ['hasLinkedAccount is true', { hasLinkedAccount: true }],
          ['the account has no password', { hasPassword: false }],
        ])('does not send can_link_account when %s', async (_, status) => {
          mockAuthClient.accountStatusByEmail = jest.fn().mockResolvedValue({
            exists: true,
            hasLinkedAccount: false,
            hasPassword: true,
            ...status,
          });
          (ModelsModule.useAuthClient as jest.Mock).mockImplementation(
            () => mockAuthClient
          );

          await submitEmail();

          expect(firefox.fxaCanLinkAccount).not.toHaveBeenCalled();
        });

        it('does not send can_link_account when there is no stored entry', async () => {
          jest.spyOn(cache, 'findAccountByEmail').mockReturnValue(undefined);

          await submitEmail();

          expect(firefox.fxaCanLinkAccount).not.toHaveBeenCalled();
          const [calledUrl, options] = mockNavigate.mock.calls[0];
          expect(calledUrl).toMatch(/\/signin$/);
          expect(options.state.canLinkAccountUid).toBeUndefined();
        });

        it('does not send can_link_account early when supportsCanLinkAccountUid is false', async () => {
          mockUseFxAStatusResult = mockUseFxAStatus({
            supportsCanLinkAccountUid: false,
          });

          await submitEmail();

          expect(firefox.fxaCanLinkAccount).toHaveBeenCalledTimes(1);
          expect(firefox.fxaCanLinkAccount).toHaveBeenCalledWith({
            email: MOCK_EMAIL,
          });
        });
      });

      describe('useFxAStatusResult.supportsCanLinkAccountUid and processEmailSubmission', () => {
        beforeEach(() => {
          jest.spyOn(cache, 'currentAccount').mockReturnValue({
            uid: 'abc123',
            email: MOCK_EMAIL,
            lastLogin: Date.now(),
          });
        });

        it('shows loading spinner and does not call fxaCanLinkAccount when supportsCanLinkAccountUid is undefined', async () => {
          mockUseFxAStatusResult = mockUseFxAStatus({
            supportsCanLinkAccountUid: undefined,
          });

          const { getByText } = renderWithLocalizationProvider(
            <MemoryRouter>
              <IndexContainer
                integration={integration}
                serviceName={MozServices.FirefoxSync}
                useFxAStatusResult={mockUseFxAStatusResult}
              />
            </MemoryRouter>
          );

          expect(getByText('LoadingSpinner')).toBeInTheDocument();
          expect(firefox.fxaCanLinkAccount).not.toHaveBeenCalled();
        });

        it('does not call fxaCanLinkAccount when supportsCanLinkAccountUid is true', async () => {
          mockUseFxAStatusResult = mockUseFxAStatus({
            supportsCanLinkAccountUid: true,
          });

          renderWithLocalizationProvider(
            <MemoryRouter>
              <IndexContainer
                integration={integration}
                serviceName={MozServices.FirefoxSync}
                useFxAStatusResult={mockUseFxAStatusResult}
              />
            </MemoryRouter>
          );

          await waitFor(() => {
            expect(firefox.fxaCanLinkAccount).not.toHaveBeenCalled();
          });
        });

        it('calls fxaCanLinkAccount when supportsCanLinkAccountUid is false', async () => {
          mockUseFxAStatusResult = mockUseFxAStatus({
            supportsCanLinkAccountUid: false,
          });

          renderWithLocalizationProvider(
            <MemoryRouter>
              <IndexContainer
                integration={integration}
                serviceName={MozServices.FirefoxSync}
                useFxAStatusResult={mockUseFxAStatusResult}
              />
            </MemoryRouter>
          );

          await waitFor(() => {
            expect(firefox.fxaCanLinkAccount).toHaveBeenCalled();
          });
        });
      });
    });
  });
});
