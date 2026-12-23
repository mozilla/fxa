/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import SigninPasswordlessCodeContainer from './container';
import { createMockPasswordlessLocationState } from './mocks';
import { AuthMachineProvider } from '../../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../../lib/auth-machine/effects';
import { entrySlice } from '../../../lib/auth-machine/entry-slice';
import firefox from '../../../lib/channels/firefox';
import { mockUseFxAStatus } from '../../../lib/hooks/useFxAStatus/mocks';
import { SensitiveDataClient } from '../../../lib/sensitive-data-client';
import { MOCK_EMAIL, MOCK_SESSION_TOKEN, MOCK_UID } from '../../mocks';
import { createMockSigninOAuthNativeSyncIntegration } from '../mocks';

const PATH = '/signin_passwordless_code';
const SEARCH = '?service=sync';

let mockFlows: string[] = [];
const mockAuthClient = {
  passwordlessSendCode: jest.fn(),
  passwordlessConfirmCode: jest.fn(),
};
const mockSensitiveDataClient = new SensitiveDataClient();
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => mockAuthClient,
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
  useSensitiveDataClient: () => mockSensitiveDataClient,
}));

jest.mock('../../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: () => ({
    finishOAuthFlowHandler: jest.fn(),
    oAuthDataError: null,
  }),
}));

// Records each call and then navigates, so the page gets its new location state.
const mockNavigate = jest.fn();
jest.mock('react-router', () => {
  const { useCallback } = jest.requireActual('react');
  const actual = jest.requireActual('react-router');
  return {
    ...actual,
    useNavigate: () => {
      const navigate = actual.useNavigate();
      return useCallback(
        (...args: unknown[]) => {
          mockNavigate(...args);
          navigate(...args);
        },
        [navigate]
      );
    },
  };
});

let reduceSpy: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  mockAuthClient.passwordlessSendCode.mockResolvedValue({});
  mockAuthClient.passwordlessConfirmCode.mockResolvedValue({
    uid: MOCK_UID,
    sessionToken: MOCK_SESSION_TOKEN,
    verified: true,
  });
  reduceSpy = jest.spyOn(entrySlice, 'reduce');
});

afterEach(() => {
  jest.restoreAllMocks();
});

const sentEvents = () => reduceSpy.mock.calls.map(([, { type }]) => type);

const CurrentLocation = () => {
  const { pathname, state } = useLocation();
  return <output>{JSON.stringify({ pathname, state })}</output>;
};
const currentLocation = () =>
  JSON.parse(screen.getByRole('status').textContent!);

function renderPage({
  flows,
  state,
  withProvider = true,
}: {
  flows: string[];
  state?: object;
  withProvider?: boolean;
}) {
  mockFlows = flows;
  const page = (
    <>
      <CurrentLocation />
      <Routes>
        <Route
          path={PATH}
          element={
            <SigninPasswordlessCodeContainer
              integration={createMockSigninOAuthNativeSyncIntegration()}
              flowQueryParams={{}}
              useFxAStatusResult={mockUseFxAStatus()}
            />
          }
        />
        <Route path="*" element={null} />
      </Routes>
    </>
  );
  renderWithLocalizationProvider(
    <MemoryRouter initialEntries={[{ pathname: PATH, search: SEARCH, state }]}>
      {withProvider ? (
        <AuthMachineProvider
          slices={[entrySlice]}
          env={{} as EffectEnv}
          facts={{ queryParams: SEARCH }}
        >
          {page}
        </AuthMachineProvider>
      ) : (
        page
      )}
    </MemoryRouter>
  );
}

/** Runs the same steps with the flag off, then on, and returns the navigate calls of each run. */
async function runOffAndOn(
  state: object | undefined,
  act: () => Promise<void>
) {
  const runs = [];
  for (const flows of [[], ['entry']]) {
    mockNavigate.mockClear();
    mockAuthClient.passwordlessSendCode.mockClear();
    renderPage({ flows, state });
    await act();
    runs.push({
      navigate: [...mockNavigate.mock.calls],
      sendCode: [...mockAuthClient.passwordlessSendCode.mock.calls],
      location: currentLocation(),
      events: sentEvents(),
    });
    cleanup();
  }
  const [off, on] = runs;
  expect(off.events).toEqual([]);
  expect({ ...on, events: [] }).toEqual(off);
  return on;
}

const codeInput = () => screen.findByLabelText('Enter 6-digit code');

describe('SigninPasswordlessCode container with the auth machine', () => {
  const state = createMockPasswordlessLocationState();

  it('sends one code and PASSWORDLESS_CODE_SENT, then replaces the location as the legacy call', async () => {
    const on = await runOffAndOn(state, async () => {
      await codeInput();
      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
    });
    expect(on.events).toEqual(['PASSWORDLESS_CODE_SENT']);
    expect(on.sendCode).toHaveLength(1);
    expect(on.navigate).toEqual([
      [
        `${PATH}${SEARCH}`,
        { replace: true, state: { ...state, codeSent: true } },
      ],
    ]);
    expect(on.location.state).toEqual({ ...state, codeSent: true });
  });

  it('sends no code and no event when the location state has codeSent', async () => {
    const on = await runOffAndOn({ ...state, codeSent: true }, async () => {
      await codeInput();
    });
    expect(on.events).toEqual([]);
    expect(on.sendCode).toEqual([]);
    expect(on.navigate).toEqual([]);
  });

  it('sends no event when the code request fails', async () => {
    mockAuthClient.passwordlessSendCode.mockRejectedValue({ errno: 114 });
    const on = await runOffAndOn(state, async () => {
      await codeInput();
    });
    expect(on.events).toEqual([]);
    expect(on.navigate).toEqual([]);
  });

  it('goes to / without an email', async () => {
    const on = await runOffAndOn(undefined, async () => {
      await waitFor(() => expect(currentLocation().pathname).toBe('/'));
    });
    expect(on.events).toEqual([]);
    expect(on.sendCode).toEqual([]);
  });

  it('goes to / with the error and the email when the user cancels the merge', async () => {
    jest.spyOn(firefox, 'fxaCanLinkAccount').mockResolvedValue({ ok: false });
    const on = await runOffAndOn(state, async () => {
      await userEvent.type(await codeInput(), '123456');
      await userEvent.click(screen.getByRole('button', { name: 'Confirm' }));
      await waitFor(() => expect(currentLocation().pathname).toBe('/'));
    });
    expect(on.events).toEqual(['PASSWORDLESS_CODE_SENT']);
    expect(on.location.state).toEqual({
      localizedErrorFromLocationState: 'Login attempt cancelled',
      prefillEmail: MOCK_EMAIL,
    });
  });

  it('runs the legacy navigation with no provider', async () => {
    renderPage({ flows: ['entry'], state, withProvider: false });
    await codeInput();
    await waitFor(() => expect(mockNavigate).toHaveBeenCalledTimes(1));
    expect(currentLocation().state).toEqual({ ...state, codeSent: true });
  });
});
