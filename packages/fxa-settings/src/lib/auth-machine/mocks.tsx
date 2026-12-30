/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { act, cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter, Route, Routes } from 'react-router';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import * as ReactUtils from 'fxa-react/lib/utils';
import * as SigninUtils from '../../pages/Signin/utils';
import firefox from '../channels/firefox';
import GleanMetrics from '../glean';
import {
  AuthMachineProvider,
  type AuthMachineContextValue,
} from './AuthMachineProvider';
import { useNavigateWithQuery } from '../hooks';
import { resetSlice } from './reset-slice';
import { signinSlice } from './signin-slice';
import { useAuthMachine } from './useAuthMachine';
import type { EffectEnv } from './effects';
import type { AuthMachineEvent, AuthMachineSlice } from './types';

let probedSend: AuthMachineContextValue['send'];

/** Renders `children` as the page at `pathname`, with what `leavePage` and `moveMachine` need. */
export const LeavablePage = ({
  pathname,
  elsewhere = null,
  children,
}: {
  pathname: string;
  elsewhere?: React.ReactNode;
  children: React.ReactNode;
}) => {
  probedSend = useAuthMachine()!.send;
  return (
    <>
      <Link to="/signin">Leave page</Link>
      <Routes>
        <Route path={pathname} element={children} />
        <Route path="*" element={elsewhere} />
      </Routes>
    </>
  );
};

/** Unmounts the page but keeps the provider, as in the app. The mocked navigate cannot do this. */
export const leavePage = () =>
  userEvent.click(screen.getByRole('link', { name: 'Leave page' }));

/** Sends an event from outside the page, so the state changes while the page stays mounted. */
export const moveMachine = (event: AuthMachineEvent) =>
  act(async () => {
    await probedSend(event);
  });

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

/** Runs `submit` on the page `ui` with the reset flow off, then on. `drop` runs while `request` is pending, or before `submit` without a `request`. */
export async function runResetWithDrop({
  ui,
  navigate,
  pathname,
  state,
  setFlows,
  request,
  response,
  submit,
  drop,
}: {
  ui: React.ReactElement;
  navigate: jest.Mock;
  pathname: string;
  state?: unknown;
  setFlows: (flows: string[]) => void;
  request?: jest.Mock;
  response?: unknown;
  submit: () => Promise<void>;
  drop: () => Promise<void>;
}) {
  const reduce = jest.spyOn(resetSlice, 'reduce');
  const runs = [];
  for (const flows of [[], ['reset']]) {
    navigate.mockReset();
    reduce.mockClear();
    setFlows(flows);
    const pending = Promise.withResolvers<unknown>();
    request?.mockReturnValueOnce(pending.promise);
    renderInResetMachine(
      <LeavablePage pathname={pathname}>{ui}</LeavablePage>,
      { navigate, pathname, state }
    );
    if (!request) await drop();
    let submitted: Promise<void>;
    await act(async () => {
      submitted = submit();
    });
    if (request) await drop();
    await act(async () => {
      pending.resolve(response);
      await submitted;
    });
    runs.push({
      legacy: legacyNavigates(navigate),
      events: reduce.mock.calls.map(([, { type }]) => type),
    });
    cleanup();
  }
  reduce.mockRestore();
  return { off: runs[0], on: runs[1] };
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
  slices,
  children,
}: {
  navigate: jest.Mock;
  slices: AuthMachineSlice[];
  children: React.ReactNode;
}) => {
  const navigateWithQuery = useNavigateWithQuery();
  return (
    <AuthMachineProvider
      slices={slices}
      env={
        {
          navigate,
          navigateWithQuery,
          hardNavigate: ReactUtils.hardNavigate,
        } as unknown as EffectEnv
      }
      facts={{ queryParams: '' }}
    >
      {children}
    </AuthMachineProvider>
  );
};

/** Renders a sign-in page at `entry` inside `slices`, and `elsewhere` at other routes. `Shell` wraps the provider. The test file must mock `useNavigate` with `navigate`. */
export function renderInSigninMachine(
  ui: React.ReactElement,
  {
    navigate,
    entry,
    elsewhere = null,
    slices = [signinSlice],
    Shell = React.Fragment,
  }: {
    navigate: jest.Mock;
    slices?: AuthMachineSlice[];
    elsewhere?: React.ReactNode;
    Shell?: React.ComponentType<{ children: React.ReactNode }>;
    entry: { pathname: string; search?: string; state: unknown };
  }
) {
  return renderWithLocalizationProvider(
    <MemoryRouter initialEntries={[entry]}>
      <Shell>
        <SigninMachineRoot navigate={navigate} slices={slices}>
          <LeavablePage pathname={entry.pathname} elsewhere={elsewhere}>
            {ui}
          </LeavablePage>
        </SigninMachineRoot>
      </Shell>
    </MemoryRouter>
  );
}

/** Runs the same steps with the sign-in flows off, then on, and returns the calls of each run. */
export async function runSigninFlowsOffAndOn<T>({
  setFlows,
  render,
  act,
  done,
  calls,
  onFlows = ['signin', 'signinSync', 'signinOAuth'],
}: {
  onFlows?: string[];
  setFlows: (flows: string[]) => void;
  render: () => void;
  act: () => Promise<void>;
  done: () => void;
  calls: () => T;
}) {
  const runs: T[] = [];
  let machineState: string | undefined;
  for (const flows of [[], onFlows]) {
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

/** Spies on the calls that a routing decision makes. `mocks` adds the mocks of the test file, such as `navigate`. */
export function spyOnSigninCalls(mocks: Record<string, jest.Mock>) {
  const spies: Record<string, jest.Mock | jest.SpyInstance> = {
    ...mocks,
    hardNavigate: jest.spyOn(ReactUtils, 'hardNavigate').mockImplementation(),
    fxaLogin: jest.spyOn(firefox, 'fxaLogin').mockImplementation(),
    fxaOAuthLogin: jest.spyOn(firefox, 'fxaOAuthLogin').mockImplementation(),
    loginError: jest
      .spyOn(GleanMetrics.login, 'error')
      .mockImplementation(() => {}),
  };
  const handleNavigation = jest.spyOn(SigninUtils, 'handleNavigation');
  const reduce = jest.spyOn(signinSlice, 'reduce');
  return {
    /** The decision calls in order, and how many times each branch ran. */
    outcome: () => ({
      legacy: handleNavigation.mock.calls.length,
      sent: reduce.mock.calls.filter(([, { type }]) => type === 'SIGNIN_OK')
        .length,
      calls: Object.entries(spies)
        .flatMap(([name, { mock }]) =>
          mock.calls.map((args, i) => ({
            call: [name, ...definedArgs(args)],
            order: mock.invocationCallOrder[i],
          }))
        )
        .sort((a, b) => a.order - b.order)
        .map(({ call }) => call),
    }),
    /** Each event with the state that got it, when `signinSlice` comes before `entrySlice`. */
    events: () =>
      reduce.mock.calls.map(([state, { type }]) => `${state.name} ${type}`),
    /** Everything the reducer read and returned. */
    reducerData: () =>
      JSON.stringify([
        reduce.mock.calls.map(([state, event]) => [state, event]),
        reduce.mock.results.map(({ value }) => value),
      ]),
  };
}
