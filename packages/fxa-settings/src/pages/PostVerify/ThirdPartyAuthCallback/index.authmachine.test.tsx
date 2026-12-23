/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  createContext,
  ReactNode,
  startTransition,
  useContext,
  useEffect,
  useState,
} from 'react';
import { act, waitFor } from '@testing-library/react';
import { OAuthNativeServices } from '@fxa/accounts/oauth';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import {
  leavePage,
  renderInSigninMachine,
  runSigninFlowsOffAndOn,
  spyOnSigninCalls,
} from '../../../lib/auth-machine/mocks';
import { entrySlice } from '../../../lib/auth-machine/entry-slice';
import { AUTH_MACHINE_SLICES } from '../../../lib/auth-machine/slices';
import * as CacheModule from '../../../lib/cache';
import firefox from '../../../lib/channels/firefox';
import { mockUseFxAStatus } from '../../../lib/hooks/useFxAStatus/mocks';
import { GenericData } from '../../../lib/model-data';
import { OAuthError } from '../../../lib/oauth/oauth-errors';
import {
  Integration,
  IntegrationType,
  ThirdPartyAuthCallbackIntegration,
} from '../../../models';
import { THIRD_PARTY_AUTH_NONCE_KEY } from '../../../models/integrations/third-party-auth-callback-integration';
import {
  MOCK_EMAIL,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
} from '../../mocks';
import { SigninIntegration } from '../../Signin/interfaces';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
} from '../../Signin/mocks';
import ThirdPartyAuthCallback from '.';

let mockFlows: string[] = [];
const mockCheckTotp = jest.fn();
const mockVerify = jest.fn();
const mockSwitchIntegration = jest.fn();
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAccount: () => ({ verifyAccountThirdParty: mockVerify }),
  useAuthClient: () => ({ checkTotpTokenExists: mockCheckTotp }),
  useSwitchIntegration: () => mockSwitchIntegration,
  useConfig: () => ({
    redirectAllowlist: ['localhost'],
    featureFlags: { authStateMachineFlows: mockFlows },
  }),
}));

const mockFinish = jest.fn();
jest.mock('../../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: () => ({ finishOAuthFlowHandler: mockFinish }),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

let spies: ReturnType<typeof spyOnSigninCalls>;

beforeEach(() => {
  jest.clearAllMocks();
  spies = spyOnSigninCalls({ navigate: mockNavigate, finish: mockFinish });
  mockCheckTotp.mockResolvedValue({ verified: false });
  mockFinish.mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
  jest.spyOn(firefox, 'fxaCanLinkAccount').mockResolvedValue({ ok: true });
  jest.spyOn(CacheModule, 'currentAccount').mockReturnValue({
    uid: MOCK_UID,
    email: MOCK_EMAIL,
    sessionToken: MOCK_SESSION_TOKEN,
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

function render(integration: SigninIntegration) {
  renderInSigninMachine(
    <ThirdPartyAuthCallback
      integration={integration as Integration}
      useFxAStatusResult={mockUseFxAStatus({ supportsKeysOptionalLogin: true })}
    />,
    {
      navigate: mockNavigate,
      entry: {
        pathname: '/post_verify/third_party_auth/callback',
        state: null,
      },
    }
  );
}

const syncDesktopV3 = (): SigninIntegration => ({
  ...createMockSigninWebIntegration(),
  type: IntegrationType.SyncDesktopV3,
  isSync: () => true,
  wantsKeys: () => true,
});

// Until Desktop uses refresh tokens, Desktop with keys_optional drops oldsync
// unless service=sync, so the service wants no keys.
const firefoxService = (service: OAuthNativeServices) => () => ({
  ...createMockSigninOAuthNativeIntegration({ service, isSync: false }),
  wantsKeys: () => false,
});

const FINISH_CALL = ['finish', MOCK_UID, MOCK_SESSION_TOKEN];
const navigateCall = (to: unknown) => ['navigate', to, expect.anything()];

async function expectParity(
  integration: () => SigninIntegration,
  calls: unknown[]
) {
  const { off, on } = await runSigninFlowsOffAndOn({
    setFlows: (flows) => (mockFlows = flows),
    render: () => render(integration()),
    act: () => act(async () => {}),
    done: () => expect(spies.outcome().calls).toHaveLength(calls.length),
    calls: () => spies.outcome(),
  });
  expect(off).toEqual({ legacy: 1, sent: 0, calls });
  expect(on.calls).toEqual(off.calls);
  expect(on).toMatchObject({ legacy: 0, sent: 1 });
  expect(spies.reducerData()).not.toContain(MOCK_SESSION_TOKEN);
}

describe('ThirdPartyAuthCallback with the sign-in machine', () => {
  it.each([
    ['OAuth native', createMockSigninOAuthNativeSyncIntegration],
    ['desktop v3', syncDesktopV3],
  ])('goes to set password for Sync %s', async (_name, integration) => {
    await expectParity(integration, [
      navigateCall(expect.stringMatching(/^\/post_verify\/set_password/)),
    ]);
  });

  it.each([OAuthNativeServices.Relay, OAuthNativeServices.Vpn])(
    'signs in to the browser, then navigates for %s',
    async (service) => {
      await expectParity(firefoxService(service), [
        ['fxaLogin', expect.objectContaining({ uid: MOCK_UID })],
        FINISH_CALL,
        [
          'fxaOAuthLogin',
          expect.objectContaining({
            code: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.code,
          }),
        ],
        navigateCall(expect.any(String)),
      ]);
    }
  );

  it.each([
    ['the RP', MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect],
    ['the permissions page', '/signin_permissions?client_id=123'],
  ])('redirects an OAuth web sign-in to %s', async (_name, redirect) => {
    mockFinish.mockResolvedValue({
      ...MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
      redirect,
    });
    await expectParity(createMockSigninOAuthIntegration, [
      FINISH_CALL,
      ['hardNavigate', redirect, true],
    ]);
  });

  it('goes to the TOTP page when the account has TOTP', async () => {
    mockCheckTotp.mockResolvedValue({ verified: true });
    await expectParity(createMockSigninOAuthIntegration, [
      navigateCall('/signin_totp_code'),
    ]);
  });

  it('goes to TOTP setup when the RP requires TOTP', async () => {
    const error = AuthUiErrors.TOTP_REQUIRED;
    mockFinish.mockResolvedValue({ error });
    await expectParity(createMockSigninOAuthIntegration, [
      FINISH_CALL,
      ['loginError', { event: { reason: error.message } }],
      navigateCall('/inline_totp_setup'),
    ]);
  });

  it('goes to the index after a finish error', async () => {
    mockFinish.mockResolvedValue({ error: new OAuthError('TRY_AGAIN') });
    await expectParity(createMockSigninOAuthIntegration, [
      FINISH_CALL,
      ['navigate', '/'],
    ]);
  });

  it.each([
    ['Sync', createMockSigninOAuthNativeSyncIntegration],
    ['OAuth', createMockSigninOAuthIntegration],
  ])(
    'takes the legacy branch for %s when only the signin flow is on',
    async (_name, integration) => {
      mockFlows = ['signin'];
      render(integration());
      await waitFor(() =>
        expect(spies.outcome()).toMatchObject({ legacy: 1, sent: 0 })
      );
    }
  );

  it('takes the legacy branch when the user leaves before the TOTP check ends', async () => {
    const check = Promise.withResolvers<{ verified: boolean }>();
    mockCheckTotp.mockReturnValue(check.promise);
    mockFlows = ['signinOAuth'];
    render(createMockSigninOAuthIntegration());
    await waitFor(() => expect(mockCheckTotp).toHaveBeenCalled());
    await leavePage();
    check.resolve({ verified: false });
    await waitFor(() => expect(mockFinish).toHaveBeenCalled());
    expect(spies.outcome()).toMatchObject({ legacy: 1, sent: 0 });
  });
});

describe('ThirdPartyAuthCallback with the entry flow on', () => {
  const PATH = '/post_verify/third_party_auth/callback';
  const NEXT = `${PATH}?client_id=abc`;
  const { useNavigate: useRealNavigate } =
    jest.requireActual<typeof import('react-router')>('react-router');

  beforeEach(() => {
    nextIntegration = createMockSigninOAuthIntegration;
    mockVerify.mockResolvedValue({
      uid: MOCK_UID,
      email: MOCK_EMAIL,
      sessionToken: MOCK_SESSION_TOKEN,
    });
  });

  const callbackIntegration = () =>
    new ThirdPartyAuthCallbackIntegration(
      new GenericData({
        code: 'code',
        provider: 'google',
        state: encodeURIComponent(
          'https://accounts.firefox.com/?client_id=abc&tpaNonce=nonce'
        ),
      })
    );
  const IntegrationContext = createContext<Integration | null>(null);
  let nextIntegration: () => SigninIntegration;
  const mockPageMounted = jest.fn();

  /** Like App: a switch unmounts the provider and the page, then mounts both with the new integration and location. */
  const AppShell = ({ children }: { children: ReactNode }) => {
    const navigate = useRealNavigate();
    const [loading, setLoading] = useState(false);
    const [integration, setIntegration] =
      useState<Integration>(callbackIntegration);
    mockSwitchIntegration.mockImplementation((to: string) =>
      startTransition(() => {
        setIntegration(nextIntegration() as Integration);
        setLoading(true);
        navigate(to);
      })
    );
    useEffect(() => {
      if (loading) {
        startTransition(() => setLoading(false));
      }
    }, [loading]);
    return loading ? (
      <p>Loading</p>
    ) : (
      <IntegrationContext.Provider value={integration}>
        {children}
      </IntegrationContext.Provider>
    );
  };

  const CallbackPage = () => {
    const integration = useContext(IntegrationContext)!;
    useEffect(() => {
      mockPageMounted();
    }, []);
    return (
      <ThirdPartyAuthCallback
        integration={integration}
        useFxAStatusResult={mockUseFxAStatus({
          supportsKeysOptionalLogin: true,
        })}
      />
    );
  };

  function renderCallback(nonce = 'nonce') {
    sessionStorage.setItem(THIRD_PARTY_AUTH_NONCE_KEY, nonce);
    renderInSigninMachine(<CallbackPage />, {
      navigate: mockNavigate,
      entry: { pathname: PATH, state: null },
      slices: AUTH_MACHINE_SLICES,
      Shell: AppShell,
    });
  }

  async function runBoth(
    done: () => void,
    {
      nonce,
      signinFlow = 'signinOAuth',
    }: { nonce?: string; signinFlow?: string } = {}
  ) {
    const { off, on } = await runSigninFlowsOffAndOn({
      onFlows: ['entry', signinFlow],
      setFlows: (flows) => (mockFlows = flows),
      render: () => renderCallback(nonce),
      act: () => act(async () => {}),
      done,
      calls: () => ({
        ...spies.outcome(),
        switches: mockSwitchIntegration.mock.calls,
        events: spies.events(),
        mounts: mockPageMounted.mock.calls.length,
      }),
    });
    expect(off.events).toEqual([]);
    expect(on.calls).toEqual(off.calls);
    expect(on.switches).toEqual(off.switches);
    expect(on.mounts).toBe(off.mounts);
    return on;
  }

  const redirected = () =>
    expect(spies.outcome().calls).toContainEqual([
      'hardNavigate',
      MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect,
      true,
    ]);

  it('sends THIRD_PARTY_VERIFIED on the first load and SIGNIN_OK on the second', async () => {
    const on = await runBoth(redirected);
    expect(on.events).toEqual([
      'authenticating.thirdPartyCallback THIRD_PARTY_VERIFIED',
      'authenticating.thirdPartyCallback SIGNIN_OK',
      'resolving OAUTH_RESOLVED',
    ]);
    expect(on.calls).toEqual([
      FINISH_CALL,
      ['hardNavigate', MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect, true],
    ]);
    expect(on.switches).toEqual([[NEXT]]);
    expect(on.mounts).toBe(2);
    expect(on.legacy).toBe(0);
    expect(mockVerify).toHaveBeenCalledTimes(1);
    expect(mockCheckTotp).toHaveBeenCalledTimes(1);
    expect(spies.reducerData()).not.toContain(MOCK_SESSION_TOKEN);
  });

  it('sends both events and goes to set password for a passwordless Sync account', async () => {
    nextIntegration = createMockSigninOAuthNativeSyncIntegration;
    const on = await runBoth(() => expect(mockNavigate).toHaveBeenCalled(), {
      signinFlow: 'signinSync',
    });
    expect(on.events).toEqual([
      'authenticating.thirdPartyCallback THIRD_PARTY_VERIFIED',
      'authenticating.thirdPartyCallback SIGNIN_OK',
    ]);
    expect(on.calls).toEqual([
      navigateCall(expect.stringMatching(/^\/post_verify\/set_password/)),
    ]);
    expect(on.switches).toEqual([[NEXT]]);
    expect(on.mounts).toBe(2);
    expect(on.legacy).toBe(0);
  });

  it('goes to the index when the OAuth finish fails after SIGNIN_OK', async () => {
    mockFinish.mockResolvedValue({ error: new OAuthError('TRY_AGAIN') });
    const on = await runBoth(() => expect(mockNavigate).toHaveBeenCalled());
    expect(on.calls).toEqual([FINISH_CALL, ['navigate', '/?client_id=abc']]);
    expect(on.legacy).toBe(0);
  });

  it.each([
    ['the nonce does not match', () => {}, 'other'],
    [
      'the code redeem fails',
      () => mockVerify.mockRejectedValue(AuthUiErrors.UNEXPECTED_ERROR),
      'nonce',
    ],
  ])('sends no event when %s', async (_name, arrange, nonce) => {
    arrange();
    const on = await runBoth(() => expect(mockNavigate).toHaveBeenCalled(), {
      nonce,
    });
    expect(on.calls).toEqual([['navigate', '/']]);
    expect(on.switches).toEqual([]);
    expect(on.events).toEqual([]);
  });

  it('switches the integration when THIRD_PARTY_VERIFIED fails', async () => {
    jest.spyOn(entrySlice, 'reduce').mockImplementation(() => {
      throw new Error('reducer bug');
    });
    mockFlows = ['entry', 'signinOAuth'];
    renderCallback();
    await waitFor(redirected);
    expect(mockSwitchIntegration.mock.calls).toEqual([[NEXT]]);
  });

  it('sends no event when the user leaves before the code redeem ends', async () => {
    const redeem = Promise.withResolvers<object>();
    mockVerify.mockReturnValue(redeem.promise);
    mockFlows = ['entry', 'signinOAuth'];
    renderCallback();
    await waitFor(() => expect(mockVerify).toHaveBeenCalled());
    await leavePage();
    // A real switch starts the second load, which sends SIGNIN_OK.
    mockSwitchIntegration.mockImplementation(() => {});
    redeem.resolve({
      uid: MOCK_UID,
      email: MOCK_EMAIL,
      sessionToken: MOCK_SESSION_TOKEN,
    });
    await waitFor(() => expect(mockSwitchIntegration).toHaveBeenCalled());
    expect(spies.events()).toEqual([]);
  });
});
