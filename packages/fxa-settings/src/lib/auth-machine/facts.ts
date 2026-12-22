/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { isAllowed } from '@fxa/shared/url-allow-list';
import {
  Integration,
  isOAuthIntegration,
  isSyncDesktopV3Integration,
  isWebIntegration,
} from '../../models';
import { isSendTabEntrypoint } from '../utilities';
import type { SignupFacts } from './signup-slice';

/** The integration facts that App gives to every slice. Never add a token, code or key. */
export function buildAuthMachineFacts(
  integration: Integration,
  search: string,
  redirectAllowlist: string[]
): SignupFacts {
  const { redirectTo, entrypoint } = integration.data;
  return {
    queryParams: search,
    isSyncDesktopV3: isSyncDesktopV3Integration(integration),
    isOAuth: isOAuthIntegration(integration),
    wantsTwoStepAuthentication:
      isOAuthIntegration(integration) &&
      integration.wantsTwoStepAuthentication(),
    isWeb: isWebIntegration(integration),
    hasRedirectTo: isWebIntegration(integration) && !!redirectTo,
    isRedirectToValid: isAllowed(
      redirectTo || '',
      window.location.href,
      redirectAllowlist
    ),
    redirectTo,
    isSync: integration.isSync(),
    isFirefoxDesktopClient: integration.isFirefoxDesktopClient(),
    isSendTabEntrypoint: isSendTabEntrypoint(entrypoint),
    isFirefoxNonSync: integration.isFirefoxNonSync(),
    isFirefoxClientServiceVpn: integration.isFirefoxClientServiceVpn(),
    isFirefoxMobileClient: integration.isFirefoxMobileClient(),
  };
}
