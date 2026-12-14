/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FeatureFlag } from '@fxa/shared/db/mysql/legacy/models/auth';
import { featureFlagsRoutes } from './feature-flags';

jest.mock('@fxa/shared/db/mysql/legacy/models/auth', () => ({
  FeatureFlag: {
    setCacheTtlMs: jest.fn(),
    getFlagMap: jest.fn(),
  },
}));

const CACHE_TTL_MS = 10_000;

describe('GET /feature-flags', () => {
  const model = jest.mocked(FeatureFlag);
  const config = { featureFlags: { cacheTtlMs: CACHE_TTL_MS } } as any;
  const log = { begin: jest.fn() } as any;
  const request = {} as any;

  function route() {
    return featureFlagsRoutes(config, log)[0];
  }

  it('passes the configured cache TTL to the model', () => {
    route();
    expect(model.setCacheTtlMs).toHaveBeenCalledWith(CACHE_TTL_MS);
  });

  it('needs no authentication', () => {
    expect(route().options.auth).toBe(false);
  });

  it('returns the flag map', async () => {
    model.getFlagMap.mockResolvedValue({ 'new-checkout': true });
    await expect(route().handler(request)).resolves.toEqual({
      'new-checkout': true,
    });
  });

  it('rejects when the model has no map to serve', async () => {
    model.getFlagMap.mockRejectedValue(new Error('ECONNREFUSED'));
    await expect(route().handler(request)).rejects.toThrow('ECONNREFUSED');
  });

  it.each([
    { label: 'a map of booleans', body: { 'new-checkout': true }, valid: true },
    { label: 'an empty map', body: {}, valid: true },
    { label: 'a value that is not a boolean', body: { a: 'on' }, valid: false },
  ])('response schema: $label is valid=$valid', ({ body, valid }) => {
    const { error } = route().options.response.schema.validate(body);
    expect(error === undefined).toBe(valid);
  });
});
