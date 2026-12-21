/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useState } from 'react';
import { act, cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OAuthNativeServices } from '@fxa/accounts/oauth';
import SigninDecider, { SigninDeciderProps } from '.';
import { entrySlice } from '../../../../lib/auth-machine/entry-slice';
import {
  navigateCalls,
  renderInSigninMachine,
} from '../../../../lib/auth-machine/mocks';
import { signinSlice } from '../../../../lib/auth-machine/signin-slice';
import { useAuthMachine } from '../../../../lib/auth-machine/useAuthMachine';
import GleanMetrics from '../../../../lib/glean';
import { mockUseFxAStatus } from '../../../../lib/hooks/useFxAStatus/mocks';
import { MozServices } from '../../../../lib/types';
import { AppContext } from '../../../../models';
import { mockAppContext } from '../../../../models/mocks';
import { MOCK_EMAIL, MOCK_SESSION_TOKEN } from '../../../mocks';
import {
  createCachedSigninResponseError,
  createMockSigninOAuthNativeIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
  MOCK_AVATAR_NON_DEFAULT,
} from '../../mocks';

let mockFlows: string[] = [];
jest.mock('../../../../models', () => ({
  ...jest.requireActual('../../../../models'),
  useConfig: () => ({
    redirectAllowlist: ['localhost'],
    servicesWithEmailVerification: [],
    featureFlags: { authStateMachineFlows: mockFlows },
  }),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

type Props = Partial<SigninDeciderProps> & {
  supportsKeysOptionalLogin?: boolean;
};

const EXPIRED = 'Session expired. Sign in to continue.';
const session = { sessionToken: MOCK_SESSION_TOKEN };
const passwordless = {
  hasPassword: false,
  hasLinkedAccount: false,
  passwordlessSupported: true,
};
const native = (service: string, isMobile = false) =>
  createMockSigninOAuthNativeIntegration({ service, isSync: false, isMobile });
const { Relay, SmartWindow, Vpn } = OAuthNativeServices;

let machineState: string | undefined;
let updateProps: (props: Props) => void;

const Page = ({ initialProps }: { initialProps: Props }) => {
  const [props, setProps] = useState(initialProps);
  updateProps = (next) => setProps((current) => ({ ...current, ...next }));
  machineState = useAuthMachine()?.state?.name;
  const {
    supportsKeysOptionalLogin = false,
    integration = createMockSigninWebIntegration(),
    ...rest
  } = props;
  // useFxAStatus drops Desktop's oldsync in the same render that the browser
  // answers keys_optional, so the integration then wants no keys.
  const keysOptional =
    rest.useFxAStatusResult?.supportsKeysOptionalLogin ??
    supportsKeysOptionalLogin;
  return (
    <SigninDecider
      {...{
        integration: keysOptional
          ? { ...integration, wantsKeys: () => false }
          : integration,
        email: MOCK_EMAIL,
        serviceName: MozServices.Default,
        hasLinkedAccount: false,
        hasPassword: true,
        avatarData: { account: { avatar: MOCK_AVATAR_NON_DEFAULT } },
        avatarLoading: false,
        beginSigninHandler: jest.fn(),
        cachedSigninHandler: async () => createCachedSigninResponseError(),
        sendUnblockEmailHandler: jest.fn(),
        finishOAuthFlowHandler: jest.fn(),
        useFxAStatusResult: mockUseFxAStatus({ supportsKeysOptionalLogin }),
        ...rest,
      }}
    />
  );
};

const FLOWS_ON = ['entry', 'signin', 'signinSync', 'signinOAuth'];

function render(props: Props, { flows = FLOWS_ON, pathname = '/signin' } = {}) {
  mockFlows = flows;
  renderInSigninMachine(
    <AppContext.Provider value={mockAppContext()}>
      <Page initialProps={props} />
    </AppContext.Provider>,
    {
      navigate: mockNavigate,
      slices: [signinSlice, entrySlice],
      entry: { pathname, state: null },
    }
  );
}

function shownView() {
  if (screen.queryByLabelText('Password')) return 'authenticating.password';
  if (screen.queryByRole('button', { name: 'Sign in' })) {
    return 'authenticating.cached';
  }
  if (screen.queryByRole('button', { name: /Continue with Google/ })) {
    return 'authenticating.alternativeAuth';
  }
  return 'none';
}

const submit = () =>
  userEvent.click(screen.getByRole('button', { name: 'Sign in' }));

const events = () =>
  reduce.mock.calls.map(([state, { type }]) => [state.name, type]);

let reduce: jest.SpyInstance;
beforeEach(() => {
  jest.clearAllMocks();
  reduce = jest.spyOn(entrySlice, 'reduce');
});
afterEach(() => {
  jest.restoreAllMocks();
});

describe('SigninDecider with the entry machine', () => {
  // The cases of index.test.tsx that end on the first view.
  it.each<[string, Props, string]>([
    [
      'relay, keys optional',
      {
        integration: native(Relay),
        ...session,
        supportsKeysOptionalLogin: true,
      },
      'authenticating.cached',
    ],
    [
      'smartwindow, keys optional',
      {
        integration: native(SmartWindow),
        ...session,
        supportsKeysOptionalLogin: true,
      },
      'authenticating.cached',
    ],
    [
      'relay, keys not optional',
      { integration: native(Relay), ...session },
      'authenticating.password',
    ],
    [
      'Mobile signed into Firefox, vpn',
      { integration: native(Vpn, true), ...session, isSignedIntoFirefox: true },
      'authenticating.cached',
    ],
    [
      'Mobile signed into Firefox, relay',
      {
        integration: native(Relay, true),
        ...session,
        isSignedIntoFirefox: true,
      },
      'authenticating.cached',
    ],
    [
      'Mobile not signed into Firefox',
      { integration: native(Vpn, true), ...session },
      'authenticating.password',
    ],
    [
      'Mobile with an unverified browser account',
      { integration: native(Vpn, true), ...session, hasBrowserAccount: true },
      'authenticating.password',
    ],
    [
      'Desktop signed into Firefox, relay',
      { integration: native(Relay), ...session, isSignedIntoFirefox: true },
      'authenticating.password',
    ],
    [
      'wants keys, has a password',
      { integration: createMockSigninOAuthNativeSyncIntegration(), ...session },
      'authenticating.password',
    ],
    [
      'wants keys, no password',
      {
        integration: createMockSigninOAuthNativeSyncIntegration(),
        ...session,
        hasPassword: false,
        hasLinkedAccount: true,
      },
      'authenticating.cached',
    ],
    [
      'passwordless with a cached session',
      { ...session, ...passwordless },
      'authenticating.cached',
    ],
    [
      'passwordless with skipPasswordlessRedirect',
      { ...passwordless, skipPasswordlessRedirect: true },
      'authenticating.password',
    ],
  ])('%s shows the view of the machine state', (_, props, expected) => {
    render(props, { flows: [] });
    expect(shownView()).toBe(expected);
    cleanup();

    render(props);
    expect(shownView()).toBe(expected);
    expect(machineState).toBe(expected);
    expect(events()).toEqual([
      ['identifying.checkingAccount', 'ACCOUNT_STATUS'],
    ]);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it.each([
    ['/signin', '/signin_passwordless_code'],
    ['/oauth/signin', '/oauth/signin_passwordless_code'],
  ])('redirects a passwordless account on %s one time', (pathname, to) => {
    const runs = [[], FLOWS_ON].map((flows) => {
      mockNavigate.mockClear();
      render({ ...passwordless, hasPasskey: true }, { flows, pathname });
      expect(shownView()).toBe('none');
      cleanup();
      return navigateCalls(mockNavigate);
    });
    expect(runs[0]).toEqual([
      [
        to,
        {
          state: { email: MOCK_EMAIL, clientId: undefined, hasPasskey: true },
          replace: false,
        },
      ],
    ]);
    expect(runs[1]).toEqual(runs[0]);
    expect(machineState).toBe('authenticating.passwordlessCode');
  });

  it.each<[string, Props, string]>([
    ['password', {}, 'authenticating.password'],
    [
      'alternative auth',
      { hasPassword: false, hasLinkedAccount: true },
      'authenticating.alternativeAuth',
    ],
  ])(
    'moves an expired session to %s with the error banner',
    async (_, props, expected) => {
      render({ ...session, ...props });
      expect(machineState).toBe('authenticating.cached');
      await submit();

      await screen.findByText(EXPIRED);
      expect(shownView()).toBe(expected);
      expect(machineState).toBe(expected);
      expect(events()).toEqual([
        ['identifying.checkingAccount', 'ACCOUNT_STATUS'],
        ['authenticating.cached', 'CACHED_SESSION_EXPIRED'],
      ]);
    }
  );

  it('redirects an expired passwordless session one time', async () => {
    const runs = [];
    for (const flows of [[], FLOWS_ON]) {
      mockNavigate.mockClear();
      render({ ...session, ...passwordless }, { flows });
      expect(mockNavigate).not.toHaveBeenCalled();
      await submit();
      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
      expect(shownView()).toBe('none');
      cleanup();
      runs.push(navigateCalls(mockNavigate));
    }
    expect(runs[0]).toHaveLength(1);
    expect(runs[1]).toEqual(runs[0]);
    expect(machineState).toBe('authenticating.passwordlessCode');
  });

  it('follows a late fxa_status answer', () => {
    render({ integration: native(Relay), ...session });
    expect(shownView()).toBe('authenticating.password');

    act(() => updateProps({ supportsKeysOptionalLogin: true }));

    expect(shownView()).toBe('authenticating.cached');
    expect(machineState).toBe('authenticating.cached');
    expect(events()[1]).toEqual([
      'authenticating.password',
      'FXA_STATUS_CHANGED',
    ]);
  });

  it('records only the cached view after a late fxa_status answer, as the legacy page', () => {
    const loginView = jest.spyOn(GleanMetrics.login, 'view');
    const cachedView = jest.spyOn(GleanMetrics.cachedLogin, 'view');
    const status = (fxaStatusState: 'pending' | 'answered') => ({
      useFxAStatusResult: mockUseFxAStatus({
        fxaStatusState,
        supportsKeysOptionalLogin: fxaStatusState === 'answered',
      }),
    });
    const views = [[], FLOWS_ON].map((flows) => {
      loginView.mockClear();
      cachedView.mockClear();
      render(
        { integration: native(Relay), ...session, ...status('pending') },
        { flows }
      );
      act(() => updateProps(status('answered')));
      expect(shownView()).toBe('authenticating.cached');
      cleanup();
      return [loginView.mock.calls.length, cachedView.mock.calls.length];
    });
    expect(views[0]).toEqual([0, 1]);
    expect(views[1]).toEqual(views[0]);
    expect(machineState).toBe('authenticating.cached');
  });

  it('waits for the account status before it sends ACCOUNT_STATUS', () => {
    render({ hasPassword: false, accountStatusPending: true });
    expect(shownView()).toBe('authenticating.password');
    expect(machineState).toBe('identifying.checkingAccount');
    expect(events()).toEqual([]);

    act(() =>
      updateProps({ accountStatusPending: false, passwordlessSupported: true })
    );

    expect(machineState).toBe('authenticating.passwordlessCode');
    expect(mockNavigate).toHaveBeenCalledTimes(1);
  });
});
