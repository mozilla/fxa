/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FLAGS, FlagRegistry } from './registry';
import {
  FlagContext,
  FlagRules,
  applyOverrides,
  evaluate,
  sanitizeRules,
} from './rules';

export type RuleSource = () => Promise<FlagRules>;

interface CommonInitOptions {
  /** Forced values that win over fetched rules. For local dev and tests. */
  overrides?: Record<string, boolean>;
  /** The context for `get()` calls that pass none. For single-user hosts. */
  context?: FlagContext;
}

export type FeatureFlagsInitOptions = CommonInitOptions &
  (
    | {
        /** Where rules come from. Polled; `ttlMs` comes from host config. */
        source: RuleSource;
        /** How long a fetched set is served before a background refresh. */
        ttlMs: number;
        /** Called when a refresh fails. The last good rules stay in place. */
        onError?: (err: unknown) => void;
      }
    | {
        /** Already-fetched rules, for the browser. Never refreshed. */
        rules: unknown;
      }
  );

export interface HttpSourceOptions {
  timeoutMs?: number;
  /**
   * The auth server's feature flag secret. With it, the source reads the
   * authenticated endpoint, which includes server-only flags. Never set this
   * in code that runs in a browser.
   */
  secret?: string;
}

/**
 * Polls the auth server's flag endpoint.
 */
export function httpSource(
  authServerUrl: string,
  { timeoutMs = 2000, secret }: HttpSourceOptions = {}
): RuleSource {
  const base = `${authServerUrl.replace(/\/$/, '')}/v1/feature-flags`;
  const url = secret ? `${base}/internal` : base;
  const headers = secret ? { authorization: `Bearer ${secret}` } : undefined;
  return async () => {
    const res = await fetch(url, {
      headers,
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) {
      throw new Error(`feature-flags: ${url} responded ${res.status}`);
    }
    return sanitizeRules(await res.json());
  };
}

export function createFeatureFlags<R extends FlagRegistry>(registry: R) {
  type Name = keyof R & string;

  let rules: FlagRules = {};
  let overrides: Record<string, boolean> = {};
  let defaultContext: FlagContext = {};
  let source: RuleSource | undefined;
  let ttlMs = 0;
  let expiresAt = Infinity;
  let inflight: Promise<void> | null = null;
  let onError: (err: unknown) => void = () => {};

  async function refresh() {
    try {
      rules = await (source as RuleSource)();
    } catch (err) {
      onError(err);
    } finally {
      expiresAt = Date.now() + ttlMs;
      inflight = null;
    }
  }

  function refreshIfStale() {
    if (source && Date.now() >= expiresAt && !inflight) {
      inflight = refresh();
    }
  }

  function currentRules(): FlagRules {
    refreshIfStale();
    return applyOverrides(rules, overrides);
  }

  return {
    /**
     * Primes the cache. Resolves once the first fetch settles, successfully
     * or not, so callers can boot without the auth server being reachable.
     */
    async init(opts: FeatureFlagsInitOptions): Promise<void> {
      overrides = { ...opts.overrides };
      defaultContext = { ...opts.context };
      if ('source' in opts) {
        source = opts.source;
        ttlMs = opts.ttlMs;
        onError = opts.onError ?? (() => {});
        rules = {};
        expiresAt = 0;
        refreshIfStale();
        await inflight;
        return;
      }
      source = undefined;
      rules = sanitizeRules(opts.rules);
      expiresAt = Infinity;
    },

    /** Sets the context for `get()` calls that pass none. */
    setContext(context: FlagContext): void {
      defaultContext = { ...context };
    },

    /**
     * Whether the flag is on for the context. A flag with no rule, because it
     * is not in the database or the rules could not be fetched, has its
     * registry default.
     */
    get(name: Name, context: FlagContext = defaultContext): boolean {
      return evaluate(
        name,
        currentRules()[name],
        context,
        registry[name]?.default ?? false
      );
    },

    /**
     * Every registered or fetched flag, evaluated for the context. Intended
     * for debugging and metrics, not for gating.
     */
    all(context: FlagContext = defaultContext): Record<string, boolean> {
      const current = currentRules();
      const names = new Set([
        ...Object.keys(registry),
        ...Object.keys(current),
      ]);
      return Object.fromEntries(
        [...names].map((name) => [
          name,
          evaluate(
            name,
            current[name],
            context,
            registry[name]?.default ?? false
          ),
        ])
      );
    },

    /**
     * The rules themselves, with overrides applied. Intended for injecting
     * into a page, where the browser evaluates them for its own user.
     */
    rules(): FlagRules {
      return currentRules();
    },
  };
}

export type FeatureFlags = ReturnType<typeof createFeatureFlags>;

export const featureFlags = createFeatureFlags(FLAGS);
