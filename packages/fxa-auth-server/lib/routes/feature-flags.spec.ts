/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FeatureFlag } from '@fxa/shared/db/mysql/legacy/models/auth';
import { allowToken, featureFlags } from '@fxa/shared/feature-flags';
import { featureFlagsRoutes } from './feature-flags';

jest.mock('@fxa/shared/db/mysql/legacy/models/auth', () => ({
  FeatureFlag: {
    setCacheTtlMs: jest.fn(),
    getCachedFlags: jest.fn(),
  },
}));

const CACHE_TTL_MS = 10_000;
const MOCK_NOW = 1_700_000_000_000;
const UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';

function flag(name: string, overrides: Record<string, unknown> = {}) {
  return {
    name,
    enabled: true,
    description: '',
    owner: '',
    removeBy: null,
    isPublic: true,
    rolloutPercent: 100,
    allowlist: [] as string[],
    createdAt: MOCK_NOW,
    updatedAt: MOCK_NOW,
    updatedBy: 'admin@example.com',
    ...overrides,
  };
}

const ON = { enabled: true, rollout: 100, allow: [] };
const OFF = { enabled: false, rollout: 100, allow: [] };

describe('feature flag routes', () => {
  const model = jest.mocked(FeatureFlag);
  const request = {} as any;
  let log: { begin: jest.Mock; warn: jest.Mock; error: jest.Mock };

  function config(overrides: Record<string, unknown> = {}, env = 'dev') {
    return {
      env,
      featureFlags: {
        cacheTtlMs: CACHE_TTL_MS,
        internalSecret: '',
        overrides: '',
        ...overrides,
      },
    } as any;
  }

  function routes(conf = config()) {
    return featureFlagsRoutes(conf, log as any);
  }

  function route(path: string, conf = config()) {
    return routes(conf).find((r) => r.path === path);
  }

  beforeEach(() => {
    log = { begin: jest.fn(), warn: jest.fn(), error: jest.fn() };
    model.getCachedFlags.mockResolvedValue([
      flag('public-flag'),
      flag('server-flag', { isPublic: false }),
    ]);
  });

  it('passes the configured cache TTL to the model', () => {
    routes();
    expect(model.setCacheTtlMs).toHaveBeenCalledWith(CACHE_TTL_MS);
  });

  describe('GET /feature-flags', () => {
    it('needs no authentication', () => {
      expect(route('/feature-flags')?.options.auth).toBe(false);
    });

    it('returns the rules of public flags only', async () => {
      await expect(route('/feature-flags')?.handler(request)).resolves.toEqual({
        'public-flag': ON,
      });
    });

    it('returns the rollout percentage of a flag', async () => {
      model.getCachedFlags.mockResolvedValue([
        flag('public-flag', { rolloutPercent: 25 }),
      ]);
      await expect(route('/feature-flags')?.handler(request)).resolves.toEqual({
        'public-flag': { enabled: true, rollout: 25, allow: [] },
      });
    });

    it('returns allowlisted uids as tokens', async () => {
      model.getCachedFlags.mockResolvedValue([
        flag('public-flag', { allowlist: [UID] }),
      ]);
      await expect(route('/feature-flags')?.handler(request)).resolves.toEqual({
        'public-flag': {
          enabled: true,
          rollout: 100,
          allow: [allowToken('public-flag', UID)],
        },
      });
    });

    it('does not put an allowlisted uid in the response', async () => {
      model.getCachedFlags.mockResolvedValue([
        flag('public-flag', { allowlist: [UID] }),
      ]);
      const body = await route('/feature-flags')?.handler(request);
      expect(JSON.stringify(body)).not.toContain(UID);
    });

    it('rejects when the model has no flags to serve', async () => {
      model.getCachedFlags.mockRejectedValue(new Error('ECONNREFUSED'));
      await expect(route('/feature-flags')?.handler(request)).rejects.toThrow(
        'ECONNREFUSED'
      );
    });

    it.each([
      { label: 'a map of rules', body: { a: ON }, valid: true },
      { label: 'an empty map', body: {}, valid: true },
      { label: 'a bare boolean value', body: { a: true }, valid: false },
      {
        label: 'a rollout over 100',
        body: { a: { ...ON, rollout: 101 } },
        valid: false,
      },
      {
        label: 'a rule with an unknown field',
        body: { a: { ...ON, allowlist: [UID] } },
        valid: false,
      },
    ])('response schema: $label is valid=$valid', ({ body, valid }) => {
      const schema = route('/feature-flags')?.options.response.schema;
      expect(schema?.validate(body).error === undefined).toBe(valid);
    });
  });

  describe('GET /feature-flags/internal', () => {
    const withSecret = () => config({ internalSecret: 'YOUR_SECRET_HERE' });

    it('is not registered when no secret is configured', () => {
      expect(route('/feature-flags/internal')).toBeUndefined();
    });

    it('requires the feature flag secret', () => {
      expect(
        route('/feature-flags/internal', withSecret())?.options.auth
      ).toEqual({ strategy: 'featureFlagsSecret' });
    });

    it('returns the rules of public and server-only flags', async () => {
      await expect(
        route('/feature-flags/internal', withSecret())?.handler(request)
      ).resolves.toEqual({ 'public-flag': ON, 'server-flag': ON });
    });
  });

  describe('overrides', () => {
    const forced = (env: string, overrides: string) =>
      config({ overrides, internalSecret: 'YOUR_SECRET_HERE' }, env);

    it.each(['dev', 'test'])('force a flag value in %s', async (env) => {
      const conf = forced(env, '{"public-flag":false}');
      await expect(
        route('/feature-flags', conf)?.handler(request)
      ).resolves.toEqual({ 'public-flag': OFF });
    });

    it('add a flag that is not in the database', async () => {
      const conf = forced('dev', '{"new-flag":true}');
      await expect(
        route('/feature-flags', conf)?.handler(request)
      ).resolves.toEqual({ 'public-flag': ON, 'new-flag': ON });
    });

    it('keep an overridden server-only flag off the public endpoint', async () => {
      const conf = forced('dev', '{"server-flag":false}');
      await expect(
        route('/feature-flags', conf)?.handler(request)
      ).resolves.toEqual({ 'public-flag': ON });
    });

    it('force a server-only flag on the internal endpoint', async () => {
      const conf = forced('dev', '{"server-flag":false}');
      await expect(
        route('/feature-flags/internal', conf)?.handler(request)
      ).resolves.toEqual({ 'public-flag': ON, 'server-flag': OFF });
    });

    it.each(['stage', 'prod'])('are ignored in %s', async (env) => {
      const conf = forced(env, '{"public-flag":false}');
      await expect(
        route('/feature-flags', conf)?.handler(request)
      ).resolves.toEqual({ 'public-flag': ON });
    });

    it('log a warning when they are ignored', () => {
      routes(forced('prod', '{"public-flag":false}'));
      expect(log.warn).toHaveBeenCalledWith('featureFlags.overridesIgnored', {
        env: 'prod',
      });
    });

    it('fail at boot when they are not valid JSON', () => {
      expect(() => routes(forced('dev', '{public-flag:false}'))).toThrow(
        'overrides must be valid JSON'
      );
    });
  });

  describe('shared lib', () => {
    it('serves server-only flags to auth-server code', async () => {
      routes();
      await new Promise(setImmediate);
      expect(featureFlags.rules()).toEqual({
        'public-flag': ON,
        'server-flag': ON,
      });
    });

    it('logs a failed refresh', async () => {
      const err = new Error('ECONNREFUSED');
      model.getCachedFlags.mockRejectedValue(err);
      routes();
      await new Promise(setImmediate);
      expect(log.error).toHaveBeenCalledWith('featureFlags.refresh', { err });
    });
  });
});
