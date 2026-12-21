/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useLocation } from 'react-router';
import { IntegrationType, isOAuthIntegration, useConfig } from '../../models';
import type { Config } from '../config';

export const AUTH_MACHINE_FLOWS = [
  'signin',
  'signinSync',
  'signinOAuth',
  'entry',
  'reset',
  'signup',
  'inlineSetup',
] as const;
export type AuthMachineFlow = (typeof AUTH_MACHINE_FLOWS)[number];

export const AUTH_MACHINE_FLOWS_PARAM = 'authMachineFlows';

export function isAuthMachineFlowEnabled(
  flow: AuthMachineFlow,
  search: string | undefined,
  config: Pick<Config, 'featureFlags'>
): boolean {
  const override = new URLSearchParams(search ?? '').get(
    AUTH_MACHINE_FLOWS_PARAM
  );
  const { authStateMachineUrlOverride, authStateMachineFlows = [] } =
    config.featureFlags ?? {};
  // The override replaces the list, so an empty value or "none" turns every flow off
  const list =
    authStateMachineUrlOverride === true && override !== null
      ? override.split(',').map((entry) => entry.trim())
      : authStateMachineFlows;
  return list.includes(flow);
}

/** Each integration kind rolls out on its own flow key. */
export function isSigninMachineEnabled(
  integration: { type: IntegrationType; isSync: () => boolean },
  search: string | undefined,
  config: Pick<Config, 'featureFlags'>
): boolean {
  const flow = integration.isSync()
    ? 'signinSync'
    : isOAuthIntegration(integration)
      ? 'signinOAuth'
      : 'signin';
  return isAuthMachineFlowEnabled(flow, search, config);
}

export function useAuthMachineFlow(flow: AuthMachineFlow): boolean {
  return isAuthMachineFlowEnabled(flow, useLocation().search, useConfig());
}
