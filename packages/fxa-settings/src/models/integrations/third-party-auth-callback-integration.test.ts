/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { ModelDataStore, GenericData } from '../../lib/model-data';
import { ThirdPartyAuthCallbackIntegration } from './third-party-auth-callback-integration';
import { AUTH_PROVIDER } from 'fxa-auth-client/browser';

describe('models/integrations/third-party-auth-callback-integration', function () {
  let data: ModelDataStore;
  let model: ThirdPartyAuthCallbackIntegration;

  beforeEach(function () {
    data = new GenericData({});
    data.set('code', 'test-code');
    data.set('provider', 'apple');
    data.set('error', 'access_denied');
    const state = encodeURIComponent(
      'https://example.com?param=value&tpaNonce=abc123'
    );
    data.set('state', state);
    model = new ThirdPartyAuthCallbackIntegration(data);
  });

  it('exists', () => {
    expect(model).toBeDefined();
  });

  it('should return third party auth params', () => {
    const params = model.thirdPartyAuthParams();
    expect(params).toEqual({
      code: 'test-code',
      provider: AUTH_PROVIDER.APPLE,
    });
  });

  it('should return the oidc provider', () => {
    data.set('provider', 'oidc');
    expect(model.thirdPartyAuthParams().provider).toBe(AUTH_PROVIDER.OIDC);
  });

  it('should return the iss of the authorization response', () => {
    data.set('iss', 'https://sso.example.org/realms/fxa');
    expect(model.thirdPartyAuthParams().iss).toBe(
      'https://sso.example.org/realms/fxa'
    );
  });

  it('should default to google without a provider', () => {
    data.set('provider', undefined);
    expect(model.thirdPartyAuthParams().provider).toBe(AUTH_PROVIDER.GOOGLE);
  });

  it('should return FxA params from state', () => {
    const fxaParams = model.getFxAParams();
    expect(fxaParams).toBe('?param=value');
  });

  it('should return the nonce from state', () => {
    expect(model.getStateNonce()).toBe('abc123');
  });

  it('should return no nonce when state has none', () => {
    data.set('state', encodeURIComponent('https://example.com?param=value'));
    expect(model.getStateNonce()).toBeUndefined();
  });

  it('should return error if exists', () => {
    const error = model.getError();
    expect(error).toBe('access_denied');
  });
});
