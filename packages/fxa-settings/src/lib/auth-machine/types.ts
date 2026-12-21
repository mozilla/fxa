/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { AuthUiError } from '../auth-errors/auth-errors';
import type { EffectEnv } from './effects';
import type { AuthMachineFlow } from './flag';

// State and events never hold tokens; tokens ride in AuthSecrets.
export interface AuthMachineState {
  name: string;
  context?: Record<string, unknown>;
}
export type AuthMachineEvent = { type: string } & Record<string, unknown>;

export type AuthEffect =
  | {
      type: 'NAVIGATE';
      to: string;
      state?: unknown;
      replace?: boolean;
      withQuery?: boolean;
    }
  | {
      type: 'HARD_NAVIGATE';
      to: string;
      params?: Record<string, string>;
      replace?: boolean;
    }
  | { type: 'FXA_LOGIN' }
  | { type: 'RESOLVE_OAUTH'; mode?: string }
  | {
      type: 'FXA_OAUTH_LOGIN';
      action: 'signin' | 'signup';
      withSyncEngines?: boolean;
    }
  | { type: 'RESEND_VERIFY_CODE' }
  | { type: 'LOG_LOGIN_ERROR' }
  | { type: 'ALERT_SUCCESS'; ftlId: string; fallback: string };

export interface Transition {
  state: AuthMachineState;
  effects: AuthEffect[];
  error?: AuthUiError;
}

/** Passed to the executor beside the event. The reducer never receives it. */
export type AuthSecrets = Record<string, unknown>;

export interface EffectResult {
  error?: AuthUiError;
  followUp?: AuthMachineEvent;
}

export interface AuthMachineSlice {
  name: string;
  /** The slice is active when any of these flows is enabled. */
  flows: AuthMachineFlow[];
  stateFromRoute(
    pathname: string,
    locationState: unknown,
    /** The enabled flows, for a slice that maps routes of several flows. */
    flows: AuthMachineFlow[]
  ): AuthMachineState | null;
  /** Returns null when the event is not for this slice. */
  reduce(
    state: AuthMachineState,
    event: AuthMachineEvent,
    facts: unknown
  ): Transition | null;
  /** When absent, the provider runs `transition.effects` with runEffects. */
  execute?(
    transition: Transition,
    event: AuthMachineEvent,
    secrets: AuthSecrets,
    env: EffectEnv
  ): Promise<EffectResult>;
}
