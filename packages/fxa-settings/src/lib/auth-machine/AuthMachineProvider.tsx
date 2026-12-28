/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, {
  createContext,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Location, useLocation } from 'react-router';
import { useConfig } from '../../models';
import { EffectEnv, runEffects } from './effects';
import { isAuthMachineFlowEnabled } from './flag';
import type {
  AuthMachineEvent,
  AuthMachineSlice,
  AuthMachineState,
  AuthSecrets,
  EffectResult,
} from './types';

const MAX_ROUNDS = 5;

export interface AuthMachineContextValue {
  state: AuthMachineState | null;
  /** `handled` is false when the machine dropped the event and ran no effect. */
  send: (
    event: AuthMachineEvent,
    secrets?: AuthSecrets
  ) => Promise<Pick<EffectResult, 'error'> & { handled: boolean }>;
}

export const AuthMachineContext = createContext<AuthMachineContextValue | null>(
  null
);

export const AuthMachineProvider = ({
  slices,
  env,
  facts,
  children,
}: {
  slices: AuthMachineSlice[];
  env: EffectEnv;
  facts?: unknown;
  children: React.ReactNode;
}) => {
  const location = useLocation();
  const config = useConfig();

  const enabledFlows = useMemo(
    () =>
      Array.from(
        new Set(
          slices
            .flatMap((slice) => slice.flows)
            .filter((flow) =>
              isAuthMachineFlowEnabled(flow, location.search, config)
            )
        )
      ),
    [slices, location.search, config]
  );
  const activeSlices = useMemo(
    () =>
      slices.filter((slice) =>
        slice.flows.some((flow) => enabledFlows.includes(flow))
      ),
    [slices, enabledFlows]
  );

  const routeState = useMemo(() => {
    for (const slice of activeSlices) {
      const state = slice.stateFromRoute(
        location.pathname,
        location.state,
        enabledFlows
      );
      if (state) return state;
    }
    return null;
  }, [activeSlices, location.pathname, location.state, enabledFlows]);

  // The route is the source of truth; a sent state holds only for the same location object (Back reuses a key).
  const [sent, setSent] = useState<{
    location: Location;
    state: AuthMachineState;
  } | null>(null);
  const state = sent?.location === location ? sent.state : routeState;

  const latest = useRef({ state, activeSlices, facts, env, location });
  // Set on commit: while a lazy route loads, the old page can still send its events.
  useLayoutEffect(() => {
    latest.current = { state, activeSlices, facts, env, location };
  });

  const hasActiveSlice = activeSlices.length > 0;
  const flowKeys = enabledFlows.join(',');
  useEffect(() => {
    if (!hasActiveSlice) return;
    const { dataset } = document.documentElement;
    dataset.authMachine = flowKeys;
    return () => {
      delete dataset.authMachine;
      delete dataset.authMachineState;
    };
  }, [hasActiveSlice, flowKeys]);

  const stateName = state?.name;
  // `flowKeys` and `sent`: the cleanup above and a late `send` change the attribute without a new name.
  useEffect(() => {
    const { dataset } = document.documentElement;
    if (stateName) {
      dataset.authMachineState = stateName;
    } else {
      delete dataset.authMachineState;
    }
  }, [stateName, flowKeys, sent]);

  const send = useCallback<AuthMachineContextValue['send']>(
    async (event, secrets = {}) => {
      const { activeSlices, facts, env, location } = latest.current;
      let current = latest.current.state;
      let nextEvent = event;
      for (let round = 0; round < MAX_ROUNDS; round++) {
        if (!current) return { handled: false };
        let slice: AuthMachineSlice | undefined;
        let transition = null;
        for (const candidate of activeSlices) {
          transition = candidate.reduce(current, nextEvent, facts);
          if (transition) {
            slice = candidate;
            break;
          }
        }
        if (!slice || !transition) return { handled: round > 0 };

        current = transition.state;
        setSent({ location, state: current });
        document.documentElement.dataset.authMachineState = current.name;

        const result = slice.execute
          ? await slice.execute(transition, nextEvent, secrets, env)
          : await runEffects(transition.effects, secrets, env);
        const error = result.error ?? transition.error;
        if (error || !result.followUp) return { error, handled: true };
        nextEvent = result.followUp;
      }
      throw new Error(`Auth machine follow-up events exceeded ${MAX_ROUNDS}`);
    },
    []
  );

  const value = useMemo(() => ({ state, send }), [state, send]);

  return (
    <AuthMachineContext.Provider value={value}>
      {children}
    </AuthMachineContext.Provider>
  );
};
