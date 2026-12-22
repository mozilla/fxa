/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { MemoryRouter, parsePath, useLocation } from 'react-router';
import Signup from '.';
import { MozServices } from '../../lib/types';
import { OAuthNativeServices } from '@fxa/accounts/oauth';
import { IntegrationType, RelierCmsInfo } from '../../models/integrations';
import {
  MOCK_REDIRECT_URI,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
  MOCK_AUTH_AT,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_SESSION_TOKEN,
  MOCK_EMAIL,
  MOCK_CLIENT_ID,
  mockGetWebChannelServices,
} from '../mocks';
import {
  BeginSignupHandler,
  SignupBaseIntegration,
  SignupIntegration,
  SignupOAuthIntegration,
} from './interfaces';
import { mockUseFxAStatus } from '../../lib/hooks/useFxAStatus/mocks';
import { useNavigateWithQuery } from '../../lib/hooks';
import { getDefault } from '../../lib/config';
import { AppContext } from '../../models';
import { mockAppContext } from '../../models/mocks';
import { AuthMachineProvider } from '../../lib/auth-machine/AuthMachineProvider';
import { signupSlice } from '../../lib/auth-machine/signup-slice';
import type { EffectEnv } from '../../lib/auth-machine/effects';
import type { AuthMachineFlow } from '../../lib/auth-machine/flag';

export function createMockSignupWebIntegration(): SignupBaseIntegration {
  return {
    type: IntegrationType.Web,
    getService: () => undefined,
    getClientId: () => undefined,
    isSync: () => false,
    isFirefoxClientServiceRelay: () => false,
    isFirefoxClientServiceSmartWindow: () => false,
    isFirefoxClientServiceVpn: () => false,
    isFirefoxNonSync: () => false,
    getWebChannelServices: mockGetWebChannelServices(),
    requiresKeys: () => false,
    wantsKeys: () => false,
    requiresPasswordForLogin: () => false,
    getCmsInfo: () => undefined,
    getLegalTerms: () => undefined,
  };
}

export function createMockSignupSyncDesktopV3Integration(): SignupBaseIntegration {
  return {
    type: IntegrationType.SyncDesktopV3,
    getService: () => 'sync',
    getClientId: () => undefined,
    isSync: () => true,
    isFirefoxClientServiceRelay: () => false,
    isFirefoxClientServiceSmartWindow: () => false,
    isFirefoxClientServiceVpn: () => false,
    isFirefoxNonSync: () => false,
    getWebChannelServices: mockGetWebChannelServices({ isSync: true }),
    requiresKeys: () => true,
    wantsKeys: () => true,
    requiresPasswordForLogin: () => true,
    getCmsInfo: () => undefined,
    getLegalTerms: () => undefined,
  };
}

export function createMockSignupOAuthWebIntegration(
  clientId?: string,
  service?: MozServices,
  cmsInfo?: RelierCmsInfo
): SignupOAuthIntegration {
  return {
    type: IntegrationType.OAuthWeb,
    getRedirectUri: () => MOCK_REDIRECT_URI,
    saveOAuthState: () => {},
    getService: () => service || MozServices.Default,
    getClientId: () => clientId || MOCK_CLIENT_ID,
    isSync: () => false,
    isFirefoxClientServiceRelay: () => false,
    isFirefoxClientServiceSmartWindow: () => false,
    isFirefoxClientServiceVpn: () => false,
    isFirefoxNonSync: () => false,
    getWebChannelServices: mockGetWebChannelServices(),
    requiresKeys: () => false,
    wantsKeys: () => false,
    requiresPasswordForLogin: () => false,
    getCmsInfo: () => cmsInfo,
    getLegalTerms: () => undefined,
  };
}

export function createMockSignupOAuthNativeIntegration(
  service?: string,
  isSync = true,
  cmsInfo?: RelierCmsInfo,
  requiresPasswordForLogin = true
): SignupOAuthIntegration {
  const isRelay = service === OAuthNativeServices.Relay;
  const isSmartWindow = service === OAuthNativeServices.SmartWindow;
  const isVpn = service === OAuthNativeServices.Vpn;
  return {
    type: IntegrationType.OAuthNative,
    getRedirectUri: () => MOCK_REDIRECT_URI,
    saveOAuthState: () => {},
    getService: () => service,
    getClientId: () => MOCK_CLIENT_ID,
    isSync: () => isSync,
    isFirefoxClientServiceRelay: () => isRelay,
    isFirefoxClientServiceSmartWindow: () => isSmartWindow,
    isFirefoxClientServiceVpn: () => isVpn,
    isFirefoxNonSync: () => isRelay || isSmartWindow || isVpn,
    getWebChannelServices: mockGetWebChannelServices({
      isSync,
      isRelay,
      isSmartWindow,
      isVpn,
    }),
    requiresKeys: () => true,
    wantsKeys: () => true,
    requiresPasswordForLogin: () => requiresPasswordForLogin,
    getCmsInfo: () => cmsInfo,
    getLegalTerms: () => undefined,
  };
}

export const BEGIN_SIGNUP_HANDLER_RESPONSE = {
  data: {
    signUp: {
      uid: MOCK_UID,
      sessionToken: MOCK_SESSION_TOKEN,
      authAt: MOCK_AUTH_AT,
      keyFetchToken: MOCK_KEY_FETCH_TOKEN,
    },
    unwrapBKey: MOCK_UNWRAP_BKEY,
  },
};

export const BEGIN_SIGNUP_HANDLER_RESPONSE_UNDER_18 = {
  data: {
    signUp: {
      uid: MOCK_UID,
      sessionToken: MOCK_SESSION_TOKEN,
      authAt: MOCK_AUTH_AT,
      keyFetchToken: MOCK_KEY_FETCH_TOKEN,
    },
    unwrapBKey: MOCK_UNWRAP_BKEY,
  },
};

export const BEGIN_SIGNUP_HANDLER_FAIL_RESPONSE = {
  error: {
    errno: 0,
    message: 'wham bam thank you Sam',
    ftlId: '',
  },
};

export const mockBeginSignupHandler: BeginSignupHandler = () =>
  Promise.resolve(BEGIN_SIGNUP_HANDLER_RESPONSE);

export const signupQueryParams = {
  email: MOCK_EMAIL,
};

export const signupQueryParamsWithContent = {
  ...signupQueryParams,
  emailStatusChecked: 'true',
};

export const Subject = ({
  integration = createMockSignupWebIntegration(),
  beginSignupHandler = mockBeginSignupHandler,
  email = MOCK_EMAIL,
  isMobile = false,
  supportsKeysOptionalLogin = false,
}: {
  email?: string;
  integration?: SignupIntegration;
  beginSignupHandler?: BeginSignupHandler;
  isMobile?: boolean;
  supportsKeysOptionalLogin?: boolean;
}) => {
  const mockUseFxAStatusResult = mockUseFxAStatus({
    supportsKeysOptionalLogin,
  });
  return (
    <MemoryRouter>
      <Signup
        {...{
          integration,
          beginSignupHandler,
          useFxAStatusResult: mockUseFxAStatusResult,
          email,
          isMobile,
        }}
      />
    </MemoryRouter>
  );
};

const SignupMachine = ({
  env: envOverrides,
  children,
}: {
  env?: Partial<EffectEnv>;
  children: React.ReactNode;
}) => {
  const navigateWithQuery = useNavigateWithQuery();
  const { search } = useLocation();
  const env = { navigateWithQuery, ...envOverrides } as EffectEnv;
  return (
    <AuthMachineProvider
      slices={[signupSlice]}
      env={env}
      facts={{ queryParams: search }}
    >
      {children}
    </AuthMachineProvider>
  );
};

/** Mounts the signup auth machine at `path`, with `flow` on or off. */
export const AuthMachineTestRoot = ({
  path,
  machineOn,
  flow = 'signup',
  state,
  env,
  children,
}: {
  path: string;
  machineOn: boolean;
  flow?: AuthMachineFlow;
  state?: unknown;
  env?: Partial<EffectEnv>;
  children: React.ReactNode;
}) => {
  const config = {
    ...getDefault(),
    featureFlags: { authStateMachineFlows: machineOn ? [flow] : [] },
  };
  return (
    <AppContext.Provider value={mockAppContext({ config })}>
      <MemoryRouter initialEntries={[{ ...parsePath(path), state }]}>
        <SignupMachine env={env}>{children}</SignupMachine>
      </MemoryRouter>
    </AppContext.Provider>
  );
};
