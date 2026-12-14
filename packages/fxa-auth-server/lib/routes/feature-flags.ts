/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import isA from 'joi';
import { FeatureFlag } from '@fxa/shared/db/mysql/legacy/models/auth';
import {
  FlagRules,
  applyOverrides,
  featureFlags,
  parseOverrides,
  toRules,
} from '@fxa/shared/feature-flags';
import { ConfigType } from '../../config';
import { AuthLogger, AuthRequest } from '../types';
import MISC_DOCS from '../../docs/swagger/misc-api';

const OVERRIDE_ENVS = ['dev', 'test'];

const RULES_SCHEMA = isA.object().pattern(
  isA.string(),
  isA.object({
    enabled: isA.boolean().required(),
    rollout: isA.number().integer().min(0).max(100).required(),
    allow: isA.array().items(isA.string()).required(),
  })
);

export const featureFlagsRoutes = (config: ConfigType, log: AuthLogger) => {
  const { cacheTtlMs, internalSecret } = config.featureFlags;
  FeatureFlag.setCacheTtlMs(cacheTtlMs);

  const overridesAllowed = OVERRIDE_ENVS.includes(config.env);
  const overrides = overridesAllowed
    ? parseOverrides(config.featureFlags.overrides)
    : {};
  if (!overridesAllowed && config.featureFlags.overrides) {
    log.warn('featureFlags.overridesIgnored', { env: config.env });
  }

  async function rules(includeServerOnly: boolean): Promise<FlagRules> {
    const flags = await FeatureFlag.getCachedFlags();
    const serverOnly = new Set(
      flags.filter((flag) => !flag.isPublic).map((flag) => flag.name)
    );
    // An override of a server-only flag stays off the public endpoint, so the
    // override cannot make the flag's name public.
    const visibleOverrides = Object.fromEntries(
      Object.entries(overrides).filter(
        ([name]) => includeServerOnly || !serverOnly.has(name)
      )
    );
    return applyOverrides(
      toRules(flags.filter((flag) => includeServerOnly || flag.isPublic)),
      visibleOverrides
    );
  }

  // Auth-server code reads flags through the shared lib too. Its source is the
  // model, not the HTTP endpoint, so the server does not poll itself.
  featureFlags.init({
    source: () => rules(true),
    ttlMs: cacheTtlMs,
    onError: (err) => log.error('featureFlags.refresh', { err }),
  });

  const routes = [
    {
      method: 'GET',
      path: '/feature-flags',
      options: {
        ...MISC_DOCS.FEATURE_FLAGS_GET,
        auth: false as const,
        response: { schema: RULES_SCHEMA },
      },
      handler: (request: AuthRequest) => {
        log.begin('featureFlags.get', request);
        return rules(false);
      },
    },
  ];

  if (!internalSecret) {
    return routes;
  }

  return [
    ...routes,
    {
      method: 'GET',
      path: '/feature-flags/internal',
      options: {
        ...MISC_DOCS.FEATURE_FLAGS_INTERNAL_GET,
        auth: { strategy: 'featureFlagsSecret' },
        response: { schema: RULES_SCHEMA },
      },
      handler: (request: AuthRequest) => {
        log.begin('featureFlags.getInternal', request);
        return rules(true);
      },
    },
  ];
};

export default featureFlagsRoutes;
