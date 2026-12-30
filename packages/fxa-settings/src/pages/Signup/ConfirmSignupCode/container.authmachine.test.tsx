/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import * as ConfirmSignupCodeModule from './index';
import * as ModelsModule from '../../../models';
import * as OAuthHooksModule from '../../../lib/oauth/hooks';
import * as OAuthFlowRecoveryModule from '../../../lib/hooks/useOAuthFlowRecovery';
import * as CacheModule from '../../../lib/cache';

import { act, cleanup, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import SignupConfirmCodeContainer from './container';
import { AppContext, Integration } from '../../../models';
import {
  mockAppContext,
  mockSensitiveDataClient as createMockSensitiveDataClient,
} from '../../../models/mocks';
import { getDefault } from '../../../lib/config';
import { useNavigateWithQuery } from '../../../lib/hooks';
import { StoredAccountData } from '../../../lib/storage-utils';
import { AuthMachineProvider } from '../../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../../lib/auth-machine/effects';
import {
  LeavablePage,
  leavePage,
  moveMachine,
} from '../../../lib/auth-machine/mocks';
import { signupSlice } from '../../../lib/auth-machine/signup-slice';
import {
  MOCK_EMAIL,
  MOCK_FLOW_ID,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
} from '../../mocks';

jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: jest.fn(),
  useSensitiveDataClient: jest.fn(),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: { signupConfirmation: { view: jest.fn(), error: jest.fn() } },
}));

const mockAuthClient = { emailBounceStatus: jest.fn() };
const mockSensitiveDataClient = createMockSensitiveDataClient();
let integration: Integration;
let locationState: Record<string, unknown>;

function mockIntegration(type: ModelsModule.IntegrationType, keys: boolean) {
  integration = {
    type,
    wantsKeys: () => keys,
    getCmsInfo: () => undefined,
  } as Integration;
}

function mockNoKeys() {
  mockSensitiveDataClient.AuthData = {
    keyFetchToken: undefined,
    unwrapBKey: undefined,
  };
}

function mockRecoveryFailed() {
  jest.spyOn(OAuthFlowRecoveryModule, 'useOAuthFlowRecovery').mockReturnValue({
    isRecovering: false,
    recoveryFailed: true,
    attemptOAuthFlowRecovery: jest.fn().mockResolvedValue({ success: false }),
  });
}

function applyMocks() {
  jest.resetAllMocks();
  jest.restoreAllMocks();
  mockIntegration(ModelsModule.IntegrationType.OAuthWeb, false);
  locationState = {
    uid: MOCK_UID,
    email: MOCK_EMAIL,
    sessionToken: MOCK_SESSION_TOKEN,
    origin: 'signup',
  };
  mockAuthClient.emailBounceStatus.mockResolvedValue({ hasHardBounce: false });
  (ModelsModule.useAuthClient as jest.Mock).mockReturnValue(mockAuthClient);
  (ModelsModule.useSensitiveDataClient as jest.Mock).mockReturnValue(
    mockSensitiveDataClient
  );
  mockSensitiveDataClient.AuthData = {
    keyFetchToken: MOCK_KEY_FETCH_TOKEN,
    unwrapBKey: MOCK_UNWRAP_BKEY,
  };
  jest.spyOn(ConfirmSignupCodeModule, 'default').mockReturnValue(<div />);
  jest.spyOn(OAuthFlowRecoveryModule, 'useOAuthFlowRecovery').mockReturnValue({
    isRecovering: false,
    recoveryFailed: false,
    attemptOAuthFlowRecovery: jest.fn().mockResolvedValue({ success: false }),
  });
  jest.spyOn(OAuthHooksModule, 'useFinishOAuthFlowHandler').mockReturnValue({
    finishOAuthFlowHandler: jest.fn(),
    oAuthDataError: null,
  });
  jest.spyOn(signupSlice, 'reduce');
}

// Builds the effect env from the same hook App uses.
const Machine = ({ children }: { children: React.ReactNode }) => {
  const navigateWithQuery = useNavigateWithQuery();
  const env = { navigate: mockNavigate, navigateWithQuery } as Pick<
    EffectEnv,
    'navigate' | 'navigateWithQuery'
  > as EffectEnv;
  return (
    <AuthMachineProvider slices={[signupSlice]} env={env}>
      {children}
    </AuthMachineProvider>
  );
};

function render(
  flows: string[],
  withProvider = true,
  pathname = '/confirm_signup_code'
) {
  const container = (
    <SignupConfirmCodeContainer
      integration={integration}
      flowQueryParams={{ flowId: MOCK_FLOW_ID }}
    />
  );
  const config = {
    ...getDefault(),
    featureFlags: { authStateMachineFlows: flows },
  };
  renderWithLocalizationProvider(
    <AppContext.Provider value={mockAppContext({ config })}>
      <MemoryRouter initialEntries={[{ pathname, state: locationState }]}>
        {withProvider ? (
          <Machine>
            <LeavablePage pathname={pathname}>{container}</LeavablePage>
          </Machine>
        ) : (
          container
        )}
      </MemoryRouter>
    </AppContext.Provider>
  );
}

const flush = () => act(() => new Promise((resolve) => setTimeout(resolve, 0)));

const CASES: {
  event: Record<string, unknown> & { type: string };
  setup: () => void;
  to: string;
  options?: object;
}[] = [
  {
    event: {
      type: 'OAUTH_RECOVERY_FAILED',
      localizedErrorMessage: 'Something went wrong. Please sign in again.',
    },
    setup: () => {
      mockIntegration(ModelsModule.IntegrationType.OAuthNative, true);
      mockNoKeys();
      mockRecoveryFailed();
    },
    to: '/signin',
    options: {
      state: {
        localizedErrorMessage: 'Something went wrong. Please sign in again.',
      },
    },
  },
  {
    event: { type: 'EMAIL_BOUNCED', email: MOCK_EMAIL },
    setup: () =>
      mockAuthClient.emailBounceStatus.mockResolvedValue({
        hasHardBounce: true,
      }),
    to: '/',
    options: { state: { hasBounced: true, prefillEmail: MOCK_EMAIL } },
  },
  {
    event: { type: 'EMAIL_BOUNCED', email: MOCK_EMAIL },
    setup: () => {
      locationState.origin = null;
      mockAuthClient.emailBounceStatus.mockResolvedValue({
        hasHardBounce: true,
      });
    },
    to: '/signin_bounced',
  },
  {
    event: { type: 'ACCOUNT_MISSING' },
    setup: () => {
      locationState = { origin: 'signup' };
      jest
        .spyOn(CacheModule, 'currentAccount')
        .mockReturnValue({} as StoredAccountData);
    },
    to: '/',
  },
  {
    event: {
      type: 'KEYS_LOST',
      localizedErrorMessage: 'Code expired. Please sign in again.',
    },
    setup: () => {
      mockIntegration(ModelsModule.IntegrationType.OAuthWeb, true);
      mockNoKeys();
    },
    to: '/signin',
    options: {
      state: { localizedErrorMessage: 'Code expired. Please sign in again.' },
    },
  },
];

describe('confirm-signup-container with the signup auth machine', () => {
  beforeEach(applyMocks);

  it.each(CASES)(
    'flow off: $event.type guard navigates to $to without the machine',
    async ({ setup, to, options }) => {
      setup();
      render([]);
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(
          to,
          ...(options ? [options] : [])
        )
      );
      expect(signupSlice.reduce).not.toHaveBeenCalled();
    }
  );

  it.each(CASES)(
    'flow on: sends $event.type and navigates to $to as the flow-off call does',
    async ({ event, setup, to, options }) => {
      setup();
      render(['signup']);
      // The NAVIGATE effect passes replace: false, which is the router default.
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(to, {
          ...options,
          replace: false,
        })
      );
      // The send changes the state and rerenders the page. That must not navigate again.
      await flush();
      expect(mockNavigate).toHaveBeenCalledTimes(1);
      expect(signupSlice.reduce).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'verifying.signupCode' }),
        event,
        undefined
      );
    }
  );

  it.each(CASES)(
    'flow on: runs the flow-off call to $to once when the reducer drops $event.type',
    async ({ event, setup, to, options }) => {
      setup();
      jest.mocked(signupSlice.reduce).mockReturnValue(null);
      render(['signup']);
      await flush();
      expect(mockNavigate.mock.calls).toEqual([
        [to, ...(options ? [options] : [])],
      ]);
      expect(signupSlice.reduce).toHaveBeenCalledTimes(1);
      expect(signupSlice.reduce).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'verifying.signupCode' }),
        event,
        undefined
      );
    }
  );

  it.each(CASES.filter(({ event }) => event.type !== 'EMAIL_BOUNCED'))(
    'flow on: runs the flow-off call to $to once when the page unmounts before $event.type is dropped',
    async ({ setup, to, options }) => {
      setup();
      jest.mocked(signupSlice.reduce).mockReturnValue(null);
      render(['signup']);
      // The effect sends on mount, so only the result arrives after the unmount.
      cleanup();
      expect(mockNavigate).not.toHaveBeenCalled();
      await flush();
      expect(mockNavigate.mock.calls).toEqual([
        [to, ...(options ? [options] : [])],
      ]);
    }
  );

  describe('while the bounce check is pending', () => {
    async function bounceAfter(flows: string[], drop: () => Promise<void>) {
      mockNavigate.mockClear();
      const bounce = Promise.withResolvers<{ hasHardBounce: boolean }>();
      mockAuthClient.emailBounceStatus.mockReturnValue(bounce.promise);
      render(flows);
      await drop();
      mockNavigate.mockClear();
      bounce.resolve({ hasHardBounce: true });
      await flush();
      const calls = [...mockNavigate.mock.calls];
      cleanup();
      return calls;
    }

    it('runs the flow-off call once when the state changes', async () => {
      const drop = () => moveMachine({ type: 'KEYS_LOST' });
      const off = await bounceAfter([], drop);
      const on = await bounceAfter(['signup'], drop);
      expect(off).toEqual([
        ['/', { state: { hasBounced: true, prefillEmail: MOCK_EMAIL } }],
      ]);
      expect(on).toEqual(off);
    });

    it('does not navigate when the user leaves the page, as with the flow off', async () => {
      expect(await bounceAfter([], leavePage)).toEqual([]);
      expect(await bounceAfter(['signup'], leavePage)).toEqual([]);
      expect(signupSlice.reduce).not.toHaveBeenCalled();
    });
  });

  it('flow on without a provider: falls back to the legacy navigation', async () => {
    locationState = { origin: 'signup' };
    jest
      .spyOn(CacheModule, 'currentAccount')
      .mockReturnValue({} as StoredAccountData);
    render(['signup'], false);
    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/'));
    expect(signupSlice.reduce).not.toHaveBeenCalled();
  });

  it('flow on with no machine state: falls back to the legacy navigation', async () => {
    locationState = { origin: 'signup' };
    jest
      .spyOn(CacheModule, 'currentAccount')
      .mockReturnValue({} as StoredAccountData);
    // stateFromRoute knows only the exact route, so the provider has no state.
    render(['signup'], true, '/confirm_signup_code/extra');
    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/'));
    expect(signupSlice.reduce).not.toHaveBeenCalled();
  });
});
