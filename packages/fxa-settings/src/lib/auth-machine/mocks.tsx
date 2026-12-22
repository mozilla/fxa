/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter, Route, Routes } from 'react-router';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { AuthMachineProvider } from './AuthMachineProvider';
import { useNavigateWithQuery } from '../hooks';
import { resetSlice } from './reset-slice';
import { signinSlice } from './signin-slice';
import type { EffectEnv } from './effects';

/** Renders a reset page at `pathname` inside the reset slice; the executor navigates with `navigate`. */
export function renderInResetMachine(
  ui: React.ReactElement,
  {
    navigate,
    pathname,
    state,
    env,
  }: {
    navigate: jest.Mock;
    pathname: string;
    state?: unknown;
    env?: Partial<EffectEnv>;
  }
) {
  return renderWithLocalizationProvider(
    <MemoryRouter initialEntries={[{ pathname, state }]}>
      <AuthMachineProvider
        slices={[resetSlice]}
        env={
          {
            ...env,
            navigateWithQuery: (to: string, options?: object) =>
              navigate(to, { ...options, viaMachine: true }),
          } as unknown as EffectEnv
        }
      >
        {ui}
      </AuthMachineProvider>
    </MemoryRouter>
  );
}

/** Navigate calls the page made itself, not through the machine executor. */
export function legacyNavigates(navigate: jest.Mock) {
  return navigate.mock.calls.filter(([, options]) => !options?.viaMachine);
}

// The executor always passes replace; react-router reads a missing replace as false.
export function navigateCalls(navigate: jest.Mock) {
  return navigate.mock.calls.map(([to, options]) => [
    to,
    { state: options?.state, replace: !!options?.replace },
  ]);
}

/** navigateCalls without repeats, because a legacy effect can repeat a call on a rerender. */
export function distinctNavigateCalls(navigate: jest.Mock) {
  const calls = navigateCalls(navigate).map(
    (call) => [JSON.stringify(call), call] as const
  );
  return Array.from(new Map(calls).values());
}

const SigninMachineRoot = ({
  navigate,
  children,
}: {
  navigate: jest.Mock;
  children: React.ReactNode;
}) => {
  const navigateWithQuery = useNavigateWithQuery();
  return (
    <AuthMachineProvider
      slices={[signinSlice]}
      env={{ navigate, navigateWithQuery } as unknown as EffectEnv}
      facts={{ queryParams: '' }}
    >
      {children}
    </AuthMachineProvider>
  );
};

/** Renders a sign-in page at `entry` inside the sign-in slice, and `elsewhere` at other routes. The test file must mock `useNavigate` with `navigate`. */
export function renderInSigninMachine(
  ui: React.ReactElement,
  {
    navigate,
    entry,
    elsewhere = null,
  }: {
    navigate: jest.Mock;
    elsewhere?: React.ReactNode;
    entry: { pathname: string; search?: string; state: unknown };
  }
) {
  return renderWithLocalizationProvider(
    <MemoryRouter initialEntries={[entry]}>
      <SigninMachineRoot navigate={navigate}>
        <Link to="/signin">Leave page</Link>
        <Routes>
          <Route path={entry.pathname} element={ui} />
          <Route path="*" element={elsewhere} />
        </Routes>
      </SigninMachineRoot>
    </MemoryRouter>
  );
}

/** Unmounts the page but keeps the provider, as in the app. The mocked navigate cannot do this. */
export const leavePage = () =>
  userEvent.click(screen.getByRole('link', { name: 'Leave page' }));

/** Runs the same steps with the sign-in flows off, then on, and returns the calls of each run. */
export async function runSigninFlowsOffAndOn<T>({
  setFlows,
  render,
  act,
  done,
  calls,
}: {
  setFlows: (flows: string[]) => void;
  render: () => void;
  act: () => Promise<void>;
  done: () => void;
  calls: () => T;
}) {
  const runs: T[] = [];
  let machineState: string | undefined;
  for (const flows of [[], ['signin', 'signinSync', 'signinOAuth']]) {
    jest.clearAllMocks();
    setFlows(flows);
    render();
    await act();
    await waitFor(done);
    runs.push(calls());
    machineState = document.documentElement.dataset.authMachineState;
    cleanup();
  }
  return { off: runs[0], on: runs[1], machineState };
}

/** Drops undefined arguments; the executor passes more optional arguments than the pages do. */
export function definedArgs(args: unknown[]) {
  return args.filter((arg) => arg !== undefined);
}
