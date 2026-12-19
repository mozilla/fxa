/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { act, cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link } from 'react-router';
import { OAuthNativeServices } from '@fxa/accounts/oauth';
import { entrySlice } from '../../lib/auth-machine/entry-slice';
import {
  leavePage,
  distinctNavigateCalls,
  navigateCalls,
  renderInSigninMachine,
} from '../../lib/auth-machine/mocks';
import { signinSlice } from '../../lib/auth-machine/signin-slice';
import { useAuthMachine } from '../../lib/auth-machine/useAuthMachine';
import { mockUseFxAStatus } from '../../lib/hooks/useFxAStatus/mocks';
import { storeAccountData, StoredAccountData } from '../../lib/storage-utils';
import { MozServices } from '../../lib/types';
import { AppContext, Integration } from '../../models';
import { mockAppContext } from '../../models/mocks';
import {
  MOCK_CLIENT_ID,
  MOCK_EMAIL,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
} from '../mocks';
import SigninContainer from './container';
import {
  createMockSigninOAuthNativeIntegration,
  createMockSigninWebIntegration,
} from './mocks';

let mockFlows: string[] = [];
const mockAuthClient = {
  accountStatusByEmail: jest.fn(),
  accountProfile: async () => ({ authenticationMethods: ['pwd', 'email'] }),
  sessionStatus: async () => ({
    state: 'verified',
    details: { accountEmailVerified: true, sessionVerified: true },
  }),
};
jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useAuthClient: () => mockAuthClient,
  useConfig: () => ({
    redirectAllowlist: ['localhost'],
    servicesWithEmailVerification: [],
    googleAuthConfig: { enabled: true },
    appleAuthConfig: { enabled: true },
    featureFlags: {
      authStateMachineFlows: mockFlows,
      passwordlessEnabled: true,
    },
  }),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const FLOWS_ON = ['entry', 'signin', 'signinSync', 'signinOAuth'];
const EXISTING = { exists: true, hasLinkedAccount: false, hasPassword: true };
const EXISTING_PASSWORDLESS = {
  exists: true,
  hasLinkedAccount: false,
  hasPassword: false,
  hasPasskey: true,
  passwordlessSupported: true,
};
const LEGACY_VALID_EMAIL = 'first.last.@example.com';
const relay = () =>
  createMockSigninOAuthNativeIntegration({
    service: OAuthNativeServices.Relay,
    isSync: false,
  });

let machineState: string | undefined;
const MachineState = () => {
  machineState = useAuthMachine()?.state?.name;
  return null;
};

function render({
  flows,
  pathname = '/signin',
  email = MOCK_EMAIL,
  integration = createMockSigninWebIntegration(),
  query = '',
  state = null,
  startAt = pathname,
}: {
  flows: string[];
  pathname?: string;
  email?: string;
  integration?: unknown;
  query?: string;
  state?: unknown;
  /** Another route, which links to the page with `state`. */
  startAt?: string;
}) {
  mockFlows = flows;
  const search = `?email=${encodeURIComponent(email)}${query}`;
  // The query param model reads window.location, not the router.
  window.history.replaceState({}, '', `${pathname}${search}`);
  const page = (
    <SigninContainer
      integration={integration as Integration}
      serviceName={MozServices.Default}
      useFxAStatusResult={mockUseFxAStatus()}
    />
  );
  const link = (
    <Link to={pathname} state={state}>
      Open sign-in
    </Link>
  );
  const isDirect = startAt === pathname;
  renderInSigninMachine(
    <AppContext.Provider value={mockAppContext()}>
      <MachineState />
      {isDirect ? page : link}
    </AppContext.Provider>,
    {
      navigate: mockNavigate,
      slices: [signinSlice, entrySlice],
      entry: { pathname: startAt, search, state },
      elsewhere: isDirect ? null : (
        <AppContext.Provider value={mockAppContext()}>
          <MachineState />
          {page}
        </AppContext.Provider>
      ),
    }
  );
}

let reduce: jest.SpyInstance;
const events = () => reduce.mock.calls.map(([, { type }]) => type);

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  machineState = undefined;
  mockAuthClient.accountStatusByEmail.mockReset().mockResolvedValue(EXISTING);
  reduce = jest.spyOn(entrySlice, 'reduce');
});
afterEach(() => {
  jest.restoreAllMocks();
  window.history.replaceState({}, '', '/');
});

describe('Signin container with the entry machine', () => {
  it.each<
    [
      string,
      () => Promise<unknown>,
      Partial<Parameters<typeof render>[0]>,
      string,
      object,
      string,
    ]
  >([
    [
      'S5: no account and an invalid email',
      async () => ({ exists: false }),
      { email: LEGACY_VALID_EMAIL },
      '/',
      { prefillEmail: LEGACY_VALID_EMAIL, emailRequired: true },
      'ACCOUNT_STATUS',
    ],
    [
      'S6: no account, passwordless signup',
      async () => ({ exists: false, passwordlessSupported: true }),
      {
        integration: relay(),
        query: `&service=relay&client_id=${MOCK_CLIENT_ID}`,
      },
      '/signin_passwordless_code',
      { email: MOCK_EMAIL, isSignup: true, clientId: MOCK_CLIENT_ID },
      'ACCOUNT_STATUS',
    ],
    [
      'S7: no account',
      async () => ({ exists: false }),
      {},
      '/signup',
      { email: MOCK_EMAIL, emailStatusChecked: true },
      'ACCOUNT_STATUS',
    ],
    [
      'S7: no account on an OAuth route',
      async () => ({ exists: false }),
      { pathname: '/oauth/signin' },
      '/oauth/signup',
      { email: MOCK_EMAIL, emailStatusChecked: true },
      'ACCOUNT_STATUS',
    ],
    [
      'S7: the view shows while the status is unknown',
      async () => ({ exists: false }),
      {
        state: {
          email: MOCK_EMAIL,
          hasPassword: false,
          hasLinkedAccount: false,
        },
      },
      '/signup',
      { email: MOCK_EMAIL, emailStatusChecked: true },
      'ACCOUNT_STATUS',
    ],
    [
      'S8: passwordless account',
      async () => EXISTING_PASSWORDLESS,
      {},
      '/signin_passwordless_code',
      { email: MOCK_EMAIL, clientId: undefined, hasPasskey: true },
      'ACCOUNT_STATUS',
    ],
    [
      'S9: the status call fails',
      async () => {
        throw new Error('network');
      },
      {},
      '/',
      { prefillEmail: MOCK_EMAIL },
      'ACCOUNT_STATUS_FAILED',
    ],
  ])(
    '%s navigates as the legacy call',
    async (_, status, options, to, state, event) => {
      mockAuthClient.accountStatusByEmail.mockImplementation(status);
      const runs = [];
      for (const flows of [[], FLOWS_ON]) {
        mockNavigate.mockClear();
        render({ flows, ...options });
        await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
        cleanup();
        runs.push(distinctNavigateCalls(mockNavigate));
      }
      expect(runs[0]).toEqual([
        [`${to}${window.location.search}`, { state, replace: false }],
      ]);
      expect(runs[1]).toEqual(runs[0]);
      // The last run has the flows on.
      expect(mockNavigate).toHaveBeenCalledTimes(1);
      expect(events()).toEqual([event]);
    }
  );

  it('a hard load of /signin?email= reaches the password view after the fetch', async () => {
    render({ flows: FLOWS_ON });
    expect(machineState).toBe('identifying.checkingAccount');

    await screen.findByLabelText('Password');
    expect(machineState).toBe('authenticating.password');
    expect(mockAuthClient.accountStatusByEmail).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('reaches the password view from email-first with no account status request', async () => {
    render({
      flows: FLOWS_ON,
      startAt: '/oauth',
      state: { email: MOCK_EMAIL, hasPassword: true, hasLinkedAccount: false },
    });
    expect(machineState).toBe('identifying.emailFirst');
    await userEvent.click(screen.getByRole('link', { name: 'Open sign-in' }));

    await screen.findByLabelText('Password');
    expect(machineState).toBe('authenticating.password');
    expect(reduce.mock.calls.map(([state]) => state)).toEqual([
      {
        name: 'identifying.checkingAccount',
        context: { pathname: '/signin' },
      },
    ]);
    expect(mockAuthClient.accountStatusByEmail).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('uses the legacy call when the user leaves during the fetch', async () => {
    const status = Promise.withResolvers<{ exists: boolean }>();
    mockAuthClient.accountStatusByEmail.mockReturnValue(status.promise);
    // The leavePage link goes to /signin.
    render({ flows: FLOWS_ON, pathname: '/oauth/signin' });
    await leavePage();
    await act(async () => status.resolve({ exists: false }));

    expect(mockNavigate.mock.calls.map(([to]) => to)).toEqual([
      expect.stringMatching(/^\/oauth\/signup/),
    ]);
    expect(events()).toEqual([]);
  });

  it('uses the legacy call when the user signs in before the status call fails', async () => {
    const runs = [];
    for (const flows of [[], FLOWS_ON]) {
      mockNavigate.mockClear();
      const status = Promise.withResolvers<never>();
      mockAuthClient.accountStatusByEmail.mockReturnValue(status.promise);
      storeAccountData({
        uid: MOCK_UID,
        email: MOCK_EMAIL,
        sessionToken: MOCK_SESSION_TOKEN,
      } as StoredAccountData);
      render({
        flows,
        state: {
          email: MOCK_EMAIL,
          hasPassword: false,
          hasLinkedAccount: false,
        },
      });
      await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
      await waitFor(() => expect(mockNavigate).toHaveBeenCalledTimes(1));
      await act(async () => status.reject(new Error('network')));
      cleanup();
      runs.push(navigateCalls(mockNavigate).map(([to]) => to));
    }
    expect(runs[0]).toEqual([
      expect.stringMatching(/^\/settings/),
      expect.stringMatching(/^\/\?/),
    ]);
    expect(runs[1]).toEqual(runs[0]);
  });

  it('uses the legacy call on a path with no machine state', async () => {
    mockAuthClient.accountStatusByEmail.mockResolvedValue({ exists: false });
    render({ flows: FLOWS_ON, pathname: '/signin/x' });
    await waitFor(() => expect(mockNavigate).toHaveBeenCalled());

    expect(mockNavigate.mock.calls[0][0]).toMatch(/^\/signup/);
    expect(events()).toEqual([]);
  });
});
