/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { lazy, Suspense } from 'react';
import { act, render, screen } from '@testing-library/react';
import {
  MemoryRouter,
  NavigateFunction,
  Route,
  Routes,
  useNavigate,
} from 'react-router';
import { AppContext } from '../../models';
import { mockAppContext } from '../../models/mocks';
import { AuthUiErrors } from '../auth-errors/auth-errors';
import { getDefault } from '../config';
import {
  AuthMachineProvider,
  type AuthMachineContextValue,
} from './AuthMachineProvider';
import type { EffectEnv } from './effects';
import type {
  AuthMachineEvent,
  AuthMachineSlice,
  AuthMachineState,
  EffectResult,
  Transition,
} from './types';
import { useAuthMachine } from './useAuthMachine';
import { AUTH_MACHINE_SLICES } from './slices';
import type { NavigationOptions } from '../../pages/Signin/interfaces';
import {
  createBeginSigninResponse,
  createMockSigninWebIntegration,
} from '../../pages/Signin/mocks';
import { toSigninFacts } from '../../pages/Signin/routeSignin';

// Compile-time guard: state, events and transitions carry no token-named field.
type TokenKey<T> = Extract<keyof T, `${string}${'token' | 'Token'}${string}`>;
const noTokenFields: [
  TokenKey<AuthMachineState>,
  TokenKey<AuthMachineEvent>,
  TokenKey<Transition>,
] extends [never, never, never]
  ? true
  : false = true;

const ROUTE_STATES: Record<string, AuthMachineState> = {
  '/signin': { name: 'enterPassword' },
  '/signin_token_code': { name: 'tokenCode' },
};

function createSlice(
  execute?: AuthMachineSlice['execute']
): jest.Mocked<AuthMachineSlice> {
  return {
    name: 'fake',
    flows: ['signin'],
    stateFromRoute: jest.fn<
      AuthMachineState | null,
      Parameters<AuthMachineSlice['stateFromRoute']>
    >((pathname) => ROUTE_STATES[pathname] ?? null),
    reduce: jest.fn<Transition | null, Parameters<AuthMachineSlice['reduce']>>(
      (_state, event) => {
        switch (event.type) {
          case 'SUBMIT':
            return {
              state: { name: 'tokenCode' },
              effects: [{ type: 'NAVIGATE', to: '/signin_token_code' }],
            };
          case 'RESEND':
            return {
              state: { name: 'resending' },
              effects: [{ type: 'RESEND_VERIFY_CODE' }],
            };
          case 'START':
            return { state: { name: 'started' }, effects: [] };
          case 'NEXT':
            return { state: { name: `round${event.round}` }, effects: [] };
          default:
            return null;
        }
      }
    ),
    ...(execute && { execute: jest.fn(execute) }),
  } as jest.Mocked<AuthMachineSlice>;
}

function createEnv() {
  const env = {
    navigate: jest.fn(),
    authClient: { sessionResendVerifyCode: jest.fn() },
  };
  return env as typeof env & EffectEnv;
}

let machine: ReturnType<typeof useAuthMachine>;
const Probe = () => {
  machine = useAuthMachine();
  return <p>state: {machine?.state?.name ?? 'none'}</p>;
};

let navigateTo: NavigateFunction;
const RouterProbe = () => {
  navigateTo = useNavigate();
  return null;
};

function renderProvider({
  slices,
  env = createEnv(),
  path = '/signin',
  flows = ['signin'],
}: {
  slices: AuthMachineSlice[];
  env?: EffectEnv;
  path?: string;
  flows?: string[];
}) {
  const config = {
    ...getDefault(),
    featureFlags: {
      authStateMachineFlows: flows,
      authStateMachineUrlOverride: true,
    },
  };
  return render(
    <AppContext.Provider value={mockAppContext({ config })}>
      <MemoryRouter initialEntries={[path]}>
        <AuthMachineProvider slices={slices} env={env}>
          <RouterProbe />
          <Probe />
        </AuthMachineProvider>
      </MemoryRouter>
    </AppContext.Provider>
  );
}

const { dataset } = document.documentElement;

describe('AuthMachineProvider', () => {
  beforeEach(() => {
    delete dataset.authMachine;
    delete dataset.authMachineState;
  });

  it('is null outside a provider', () => {
    render(<Probe />);
    expect(machine).toBeNull();
  });

  it('renders children and sets no marker with no slices', async () => {
    renderProvider({ slices: [] });

    expect(screen.getByText('state: none')).toBeInTheDocument();
    expect(dataset.authMachine).toBeUndefined();
    await act(async () => {
      expect(await machine!.send({ type: 'SUBMIT' })).toEqual({
        handled: false,
      });
    });
    expect(dataset.authMachineState).toBeUndefined();
  });

  it('takes events from the old page while a lazy route loads', async () => {
    const slice = createSlice();
    const NeverLoads = lazy(() => new Promise<never>(() => {}));
    let navigate: NavigateFunction;
    const OldPage = () => {
      navigate = useNavigate();
      return <Probe />;
    };
    const config = {
      ...getDefault(),
      featureFlags: { authStateMachineFlows: ['signin'] },
    };
    render(
      <AppContext.Provider value={mockAppContext({ config })}>
        <MemoryRouter initialEntries={['/signin']}>
          <Suspense fallback={<p>loading</p>}>
            <AuthMachineProvider slices={[slice]} env={createEnv()}>
              <Routes>
                <Route path="/signin" element={<OldPage />} />
                <Route path="/signin_token_code" element={<NeverLoads />} />
              </Routes>
            </AuthMachineProvider>
          </Suspense>
        </MemoryRouter>
      </AppContext.Provider>
    );

    await act(async () => navigate('/signin_token_code'));
    expect(screen.getByText('state: enterPassword')).toBeInTheDocument();
    await act(async () => {
      await machine!.send({ type: 'START' });
    });

    expect(slice.reduce).toHaveBeenCalledWith(
      { name: 'enterPassword' },
      { type: 'START' },
      undefined
    );
  });

  it('takes its state from the route and marks the active flows', () => {
    const slice = createSlice();
    renderProvider({ slices: [slice] });

    expect(screen.getByText('state: enterPassword')).toBeInTheDocument();
    expect(dataset.authMachine).toBe('signin');
    expect(dataset.authMachineState).toBe('enterPassword');
    expect(slice.stateFromRoute).toHaveBeenCalledWith('/signin', null, [
      'signin',
    ]);
  });

  it('derives the state again on a deep-link mount', () => {
    renderProvider({ slices: [createSlice()], path: '/signin_token_code' });

    expect(screen.getByText('state: tokenCode')).toBeInTheDocument();
  });

  it('applies the transition, runs its effects and marks the new state on send', async () => {
    const env = createEnv();
    renderProvider({ slices: [createSlice()], env });

    let result:
      | Awaited<ReturnType<AuthMachineContextValue['send']>>
      | undefined;
    await act(async () => {
      result = await machine!.send({ type: 'SUBMIT' });
    });

    expect(result).toEqual({ error: undefined, handled: true });
    expect(env.navigate).toHaveBeenCalledWith('/signin_token_code', {
      state: undefined,
      replace: undefined,
    });
    expect(screen.getByText('state: tokenCode')).toBeInTheDocument();
    expect(dataset.authMachineState).toBe('tokenCode');
  });

  it('gives /signin to the entry slice until SIGNIN_OK when both flows are on', async () => {
    renderProvider({
      slices: AUTH_MACHINE_SLICES,
      flows: ['entry', 'signin'],
    });
    expect(
      screen.getByText('state: identifying.checkingAccount')
    ).toBeInTheDocument();

    await act(async () => {
      await machine!.send({
        type: 'ACCOUNT_STATUS',
        facts: { status: { exists: true }, hasPassword: true },
      });
    });
    expect(
      screen.getByText('state: authenticating.password')
    ).toBeInTheDocument();

    const navigate = jest.fn();
    const options = {
      navigate,
      email: 'user@example.com',
      signinData: createBeginSigninResponse().data!.signIn,
      integration: createMockSigninWebIntegration(),
      finishOAuthFlowHandler: jest.fn(),
      queryParams: '',
    } as unknown as NavigationOptions;
    await act(async () => {
      await machine!.send(
        { type: 'SIGNIN_OK', facts: toSigninFacts(options) },
        { ...options }
      );
    });
    expect(screen.getByText('state: signin.done')).toBeInTheDocument();
    expect(navigate.mock.calls[0][0]).toBe('/settings');
  });

  it('takes the route state again after a browser Back', async () => {
    let routerNavigate: NavigateFunction;
    const NavigateProbe = () => {
      routerNavigate = useNavigate();
      return null;
    };
    const env = {
      ...createEnv(),
      navigate: jest.fn((to, options) => routerNavigate(to, options)),
    } as unknown as EffectEnv;
    const config = {
      ...getDefault(),
      featureFlags: { authStateMachineFlows: ['signin'] },
    };
    render(
      <AppContext.Provider value={mockAppContext({ config })}>
        <MemoryRouter initialEntries={['/signin']}>
          <AuthMachineProvider slices={[createSlice()]} env={env}>
            <NavigateProbe />
            <Probe />
          </AuthMachineProvider>
        </MemoryRouter>
      </AppContext.Provider>
    );

    await act(async () => {
      await machine!.send({ type: 'SUBMIT' });
    });
    expect(screen.getByText('state: tokenCode')).toBeInTheDocument();

    act(() => routerNavigate(-1));

    expect(screen.getByText('state: enterPassword')).toBeInTheDocument();
    expect(dataset.authMachineState).toBe('enterPassword');
  });

  it('resolves handled: false and calls nothing when the slice flow is disabled', async () => {
    const slice = createSlice();
    const env = createEnv();
    renderProvider({ slices: [slice], env, flows: [] });

    await act(async () => {
      expect(await machine!.send({ type: 'SUBMIT' })).toEqual({
        handled: false,
      });
    });

    expect(slice.stateFromRoute).not.toHaveBeenCalled();
    expect(slice.reduce).not.toHaveBeenCalled();
    expect(env.navigate).not.toHaveBeenCalled();
    expect(dataset.authMachine).toBeUndefined();
  });

  it('resolves handled: false and keeps the state when no slice takes the event', async () => {
    const env = createEnv();
    renderProvider({ slices: [createSlice()], env });

    await act(async () => {
      expect(await machine!.send({ type: 'UNKNOWN' })).toEqual({
        handled: false,
      });
    });

    expect(screen.getByText('state: enterPassword')).toBeInTheDocument();
    expect(dataset.authMachineState).toBe('enterPassword');
    expect(env.navigate).not.toHaveBeenCalled();
  });

  it('resolves the effect error', async () => {
    const error = AuthUiErrors.UNEXPECTED_ERROR;
    const env = createEnv();
    env.authClient.sessionResendVerifyCode.mockRejectedValue(error);
    renderProvider({ slices: [createSlice()], env });

    await act(async () => {
      expect(
        await machine!.send({ type: 'RESEND' }, { sessionToken: 'st' })
      ).toEqual({ error, handled: true });
    });
  });

  it('reduces and executes a follow-up event', async () => {
    const execute = async (transition: Transition): Promise<EffectResult> =>
      transition.state.name === 'started'
        ? { followUp: { type: 'NEXT', round: 1 } }
        : {};
    const slice = createSlice(execute);
    renderProvider({ slices: [slice] });

    await act(async () => {
      await machine!.send({ type: 'START' });
    });

    expect(slice.execute).toHaveBeenCalledTimes(2);
    expect(screen.getByText('state: round1')).toBeInTheDocument();
    expect(dataset.authMachineState).toBe('round1');
  });

  it('resolves handled: true when no slice takes a follow-up event', async () => {
    const execute = async (): Promise<EffectResult> => ({
      followUp: { type: 'UNKNOWN' },
    });
    renderProvider({ slices: [createSlice(execute)] });

    await act(async () => {
      expect(await machine!.send({ type: 'START' })).toEqual({ handled: true });
    });
    expect(screen.getByText('state: started')).toBeInTheDocument();
  });

  it('reduces a second send from the last committed state', async () => {
    const slice = createSlice();
    renderProvider({ slices: [slice] });

    await act(async () => {
      await Promise.all([
        machine!.send({ type: 'START' }),
        machine!.send({ type: 'NEXT', round: 1 }),
      ]);
    });

    expect(slice.reduce.mock.calls.map(([state]) => state.name)).toEqual([
      'enterPassword',
      'enterPassword',
    ]);
    expect(screen.getByText('state: round1')).toBeInTheDocument();
    expect(dataset.authMachineState).toBe('round1');
  });

  it('marks the route state after a navigation without send', () => {
    renderProvider({ slices: [createSlice()] });

    act(() => navigateTo('/signin_token_code'));
    expect(dataset.authMachineState).toBe('tokenCode');

    act(() => navigateTo('/no_machine_state'));
    expect('authMachineState' in dataset).toBe(false);
  });

  it('keeps the state marker when only the enabled flows change', () => {
    const slice = { ...createSlice(), flows: ['signin', 'signinSync'] };
    renderProvider({
      slices: [slice as AuthMachineSlice],
      path: '/signin?authMachineFlows=signin',
    });

    act(() => navigateTo('/signin?authMachineFlows=signin,signinSync'));

    expect(dataset.authMachine).toBe('signin,signinSync');
    expect(dataset.authMachineState).toBe('enterPassword');
  });

  it('keeps the route state marker when a follow-up ends after the location changed', async () => {
    let finishStart: (result: EffectResult) => void;
    const execute = (transition: Transition): Promise<EffectResult> =>
      transition.state.name === 'started'
        ? new Promise((resolve) => (finishStart = resolve))
        : Promise.resolve({});
    renderProvider({ slices: [createSlice(execute)] });

    let sent: Promise<unknown>;
    await act(async () => {
      sent = machine!.send({ type: 'START' });
    });
    act(() => navigateTo('/signin?changed=1'));
    expect(dataset.authMachineState).toBe('enterPassword');

    await act(async () => {
      finishStart({ followUp: { type: 'NEXT', round: 1 } });
      await sent;
    });

    expect(screen.getByText('state: enterPassword')).toBeInTheDocument();
    expect(dataset.authMachineState).toBe('enterPassword');
  });

  it('throws on a sixth round', async () => {
    let round = 0;
    const execute = async (): Promise<EffectResult> => ({
      followUp: { type: 'NEXT', round: ++round },
    });
    const slice = createSlice(execute);
    renderProvider({ slices: [slice] });

    await act(async () => {
      await expect(machine!.send({ type: 'START' })).rejects.toThrow(
        'Auth machine follow-up events exceeded 5'
      );
    });
    expect(slice.execute).toHaveBeenCalledTimes(5);
  });

  it('passes secrets to execute but never to reduce', async () => {
    const execute = jest.fn(async (): Promise<EffectResult> => ({}));
    const slice = createSlice(execute);
    const secrets = { sessionToken: 'st' };
    const env = createEnv();
    renderProvider({ slices: [slice], env });

    await act(async () => {
      await machine!.send({ type: 'START' }, secrets);
    });

    expect(slice.reduce).toHaveBeenCalledWith(
      { name: 'enterPassword' },
      { type: 'START' },
      undefined
    );
    expect(slice.execute).toHaveBeenCalledWith(
      { state: { name: 'started' }, effects: [] },
      { type: 'START' },
      secrets,
      env
    );
  });

  it('keeps token-named fields out of state, events and transitions', () => {
    expect(noTokenFields).toBe(true);
  });

  it('removes both markers on unmount', async () => {
    const { unmount } = renderProvider({ slices: [createSlice()] });
    await act(async () => {
      await machine!.send({ type: 'SUBMIT' });
    });

    unmount();

    expect(dataset.authMachine).toBeUndefined();
    expect(dataset.authMachineState).toBeUndefined();
  });
});
