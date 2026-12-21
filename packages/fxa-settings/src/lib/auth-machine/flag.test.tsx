/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { AppContext, IntegrationType } from '../../models';
import { mockAppContext } from '../../models/mocks';
import { getDefault } from '../config';
import {
  isAuthMachineFlowEnabled,
  isSigninMachineEnabled,
  useAuthMachineFlow,
} from './flag';

const flags = (
  authStateMachineFlows: string[],
  authStateMachineUrlOverride: boolean
) => ({ featureFlags: { authStateMachineFlows, authStateMachineUrlOverride } });

describe('isAuthMachineFlowEnabled', () => {
  it.each`
    override | search                               | list             | expected
    ${false} | ${''}                                | ${[]}            | ${false}
    ${false} | ${''}                                | ${['signin']}    | ${true}
    ${false} | ${'?authMachineFlows=signin'}        | ${[]}            | ${false}
    ${false} | ${'?authMachineFlows=none'}          | ${['signin']}    | ${true}
    ${true}  | ${'?authMachineFlows=signin'}        | ${[]}            | ${true}
    ${true}  | ${'?authMachineFlows=reset, signin'} | ${[]}            | ${true}
    ${true}  | ${'?authMachineFlows='}              | ${['signin']}    | ${false}
    ${true}  | ${'?authMachineFlows=none'}          | ${['signin']}    | ${false}
    ${true}  | ${'?authMachineFlows=reset'}         | ${['signin']}    | ${false}
    ${true}  | ${''}                                | ${['signin']}    | ${true}
    ${true}  | ${undefined}                         | ${[]}            | ${false}
    ${false} | ${''}                                | ${['', 'bogus']} | ${false}
    ${true}  | ${'?authMachineFlows=,bogus'}        | ${[]}            | ${false}
  `(
    'is $expected with override $override, search "$search" and list $list',
    ({ override, search, list, expected }) => {
      expect(
        isAuthMachineFlowEnabled('signin', search, flags(list, override))
      ).toBe(expected);
    }
  );

  it('is false when the config has no featureFlags', () => {
    expect(isAuthMachineFlowEnabled('signin', '', {})).toBe(false);
  });
});

describe('isSigninMachineEnabled', () => {
  const web = { type: IntegrationType.Web, isSync: () => false };
  const syncDesktop = {
    type: IntegrationType.SyncDesktopV3,
    isSync: () => true,
  };
  const oauthSync = { type: IntegrationType.OAuthNative, isSync: () => true };
  const oauthWeb = { type: IntegrationType.OAuthWeb, isSync: () => false };

  it.each`
    name            | integration    | list               | expected
    ${'Web'}        | ${web}         | ${['signin']}      | ${true}
    ${'Web'}        | ${web}         | ${['signinSync']}  | ${false}
    ${'Sync'}       | ${syncDesktop} | ${['signin']}      | ${false}
    ${'Sync'}       | ${syncDesktop} | ${['signinSync']}  | ${true}
    ${'OAuth Sync'} | ${oauthSync}   | ${['signinOAuth']} | ${false}
    ${'OAuth Sync'} | ${oauthSync}   | ${['signinSync']}  | ${true}
    ${'OAuth'}      | ${oauthWeb}    | ${['signin']}      | ${false}
    ${'OAuth'}      | ${oauthWeb}    | ${['signinOAuth']} | ${true}
  `(
    'is $expected for $name with list $list',
    ({ integration, list, expected }) => {
      expect(isSigninMachineEnabled(integration, '', flags(list, false))).toBe(
        expected
      );
    }
  );
});

describe('useAuthMachineFlow', () => {
  const render = (entry: string, list: string[], override: boolean) =>
    renderHook(() => useAuthMachineFlow('signin'), {
      wrapper: ({ children }) => (
        <AppContext.Provider
          value={mockAppContext({
            config: { ...getDefault(), ...flags(list, override) },
          })}
        >
          <MemoryRouter initialEntries={[entry]}>{children}</MemoryRouter>
        </AppContext.Provider>
      ),
    }).result.current;

  it('reads the list from the app config', () => {
    expect(render('/signin', ['signin'], false)).toBe(true);
  });

  it('reads the override param from the location', () => {
    expect(render('/signin?authMachineFlows=signin', [], true)).toBe(true);
  });
});
