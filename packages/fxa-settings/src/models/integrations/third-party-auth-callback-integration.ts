/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { ModelDataStore } from '../../lib/model-data';
import { AUTH_PROVIDER } from 'fxa-auth-client/browser';
import { ThirdPartyAuthCallbackIntegrationData } from './data/data';
import { IntegrationFeatures } from './features';
import {
  GenericIntegration,
  Integration,
  IntegrationType,
} from './integration';

export const THIRD_PARTY_AUTH_NONCE_KEY = 'thirdPartyAuthNonce';
// The PKCE code_verifier of an oidc provider flow this tab started
export const THIRD_PARTY_AUTH_CODE_VERIFIER_KEY = 'thirdPartyAuthCodeVerifier';

// Ties the stored third-party provider to the session it was issued for
export function thirdPartyAuthSessionMarker(sessionToken: string) {
  return sessionToken.slice(0, 8);
}

export function isThirdPartyAuthCallbackIntegration(
  integration: null | Integration
): integration is ThirdPartyAuthCallbackIntegration {
  if (!integration) {
    return false;
  }

  return integration.type === IntegrationType.ThirdPartyAuthCallback;
}

export class ThirdPartyAuthCallbackIntegration extends GenericIntegration<
  IntegrationFeatures,
  ThirdPartyAuthCallbackIntegrationData
> {
  constructor(data: ModelDataStore) {
    super(
      IntegrationType.ThirdPartyAuthCallback,
      new ThirdPartyAuthCallbackIntegrationData(data),
      {
        allowUidChange: false,
        fxaStatus: false,
        handleSignedInNotification: true,
        reuseExistingSession: false,
        supportsPairing: false,
      }
    );
  }

  thirdPartyAuthParams() {
    const code = this.data.code;
    const providerFromParams = this.data.provider;

    let provider: AUTH_PROVIDER;
    if (providerFromParams === 'apple') {
      provider = AUTH_PROVIDER.APPLE;
    } else if (providerFromParams === 'oidc') {
      provider = AUTH_PROVIDER.OIDC;
    } else {
      provider = AUTH_PROVIDER.GOOGLE;
    }

    // RFC 9207: the issuer that sent the code, when the provider says
    const iss = this.data.iss;

    return { code, provider, iss };
  }

  getFxAParams() {
    const url = this.getStateUrl();
    if (!url) {
      return '';
    }
    url.searchParams.delete('tpaNonce');
    return url.search;
  }

  getStateNonce() {
    return this.getStateUrl()?.searchParams.get('tpaNonce') ?? undefined;
  }

  private getStateUrl() {
    const state = this.data.state;
    return state ? new URL(decodeURIComponent(state)) : undefined;
  }

  getError() {
    return this.data.error;
  }
}
