/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { OAuthNativeClients, OAuthNativeServices } from '@fxa/accounts/oauth';
import { ENTRYPOINTS } from '../../constants';
import {
  Integration,
  OAuthNativeIntegration,
  OAuthWebIntegration,
  RelierClientInfo,
  SyncDesktopV3Integration,
  WebIntegration,
} from '../../models';
import { GenericData } from '../model-data';
import { buildAuthMachineFacts } from './facts';
import type { SignupFacts } from './signup-slice';

const SEARCH = '?service=sync&email=user%40example.com';
const ALLOWLIST = ['allowed.example.com'];
const OAUTH_OPTS = {
  scopedKeysEnabled: false,
  scopedKeysValidation: {},
  isPromptNoneEnabled: false,
  isPromptNoneEnabledClientIds: [],
};

const web = (redirectTo?: string) =>
  new WebIntegration(new GenericData({ redirect_to: redirectTo }));

const oauthWeb = (acrValues?: string) =>
  new OAuthWebIntegration(
    new GenericData({ acr_values: acrValues }),
    new GenericData({}),
    OAUTH_OPTS
  );

function oauthNative(
  clientId: OAuthNativeClients,
  data: Record<string, string>
) {
  const integration = new OAuthNativeIntegration(
    new GenericData(data),
    new GenericData({}),
    OAUTH_OPTS
  );
  integration.clientInfo = { clientId } as RelierClientInfo;
  return integration;
}

// An empty redirectTo resolves to the current host, which ALLOWLIST does not have.
const none: SignupFacts = {
  queryParams: SEARCH,
  isSyncDesktopV3: false,
  isOAuth: false,
  wantsTwoStepAuthentication: false,
  isWeb: false,
  hasRedirectTo: false,
  isRedirectToValid: false,
  redirectTo: undefined,
  isSync: false,
  isFirefoxDesktopClient: false,
  isSendTabEntrypoint: false,
  isFirefoxNonSync: false,
  isFirefoxClientServiceVpn: false,
  isFirefoxMobileClient: false,
};

const ROWS: [string, Integration, Partial<SignupFacts>][] = [
  ['web', web(), { isWeb: true }],
  [
    'web with an allowed redirectTo',
    web('https://allowed.example.com/a'),
    {
      isWeb: true,
      hasRedirectTo: true,
      isRedirectToValid: true,
      redirectTo: 'https://allowed.example.com/a',
    },
  ],
  [
    'web with a redirectTo that is not allowed',
    web('https://other.example.com/'),
    {
      isWeb: true,
      hasRedirectTo: true,
      redirectTo: 'https://other.example.com/',
    },
  ],
  ['OAuth web', oauthWeb(), { isOAuth: true }],
  [
    'OAuth web with AAL2',
    oauthWeb('AAL2'),
    { isOAuth: true, wantsTwoStepAuthentication: true },
  ],
  [
    'Sync desktop v3',
    new SyncDesktopV3Integration(new GenericData({})),
    { isSyncDesktopV3: true, isSync: true, isFirefoxDesktopClient: true },
  ],
  [
    'OAuth Sync desktop from send tab',
    oauthNative(OAuthNativeClients.FirefoxDesktop, {
      service: OAuthNativeServices.Sync,
      entrypoint: ENTRYPOINTS.SEND_TAB_TAB_CONTEXT_MENU,
    }),
    {
      isOAuth: true,
      isSync: true,
      isFirefoxDesktopClient: true,
      isSendTabEntrypoint: true,
    },
  ],
  [
    'VPN on mobile',
    oauthNative(OAuthNativeClients.Fenix, { service: OAuthNativeServices.Vpn }),
    {
      isOAuth: true,
      isFirefoxNonSync: true,
      isFirefoxClientServiceVpn: true,
      isFirefoxMobileClient: true,
    },
  ],
];

describe('buildAuthMachineFacts', () => {
  // toEqual on the whole object also proves that no other field, such as a token, is present.
  it.each(ROWS)('%s', (_name, integration, expected) => {
    expect(buildAuthMachineFacts(integration, SEARCH, ALLOWLIST)).toEqual({
      ...none,
      ...expected,
    });
  });
});
