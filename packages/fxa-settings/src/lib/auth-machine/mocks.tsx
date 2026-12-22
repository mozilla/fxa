/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { MemoryRouter } from 'react-router';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { AuthMachineProvider } from './AuthMachineProvider';
import { resetSlice } from './reset-slice';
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

/** Drops undefined arguments; the executor passes more optional arguments than the pages do. */
export function definedArgs(args: unknown[]) {
  return args.filter((arg) => arg !== undefined);
}
