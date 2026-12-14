/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/** A flag as consumers receive it. Safe to serve from a public endpoint. */
export interface FlagRule {
  /** The kill switch. When false, the flag is off for every user. */
  enabled: boolean;
  /** Percentage of users, 0 to 100, for whom an enabled flag is on. */
  rollout: number;
  /** `allowToken` values of users for whom an enabled flag is always on. */
  allow: string[];
}

export type FlagRules = Record<string, FlagRule>;

/** Who a flag is evaluated for. Without a uid, only global rules apply. */
export interface FlagContext {
  uid?: string;
}

/** The stored fields a rule is built from. */
export interface FlagRuleInput {
  name: string;
  enabled: boolean;
  rolloutPercent: number;
  allowlist: string[];
}

const FNV_OFFSET_BASIS = 0x811c9dc5;
const FNV_PRIME = 0x01000193;
const ALLOW_TOKEN_SECOND_SEED = 0x9747b28c;

/** 32-bit FNV-1a over the UTF-16 code units of `input`. */
export function fnv1a(input: string, seed = FNV_OFFSET_BASIS): number {
  let hash = seed;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, FNV_PRIME);
  }
  return hash >>> 0;
}

function key(name: string, uid: string): string {
  return `${name}:${uid.toLowerCase()}`;
}

/**
 * The public stand-in for a uid on a flag's allowlist. It keeps 64 bits of a
 * 128-bit uid, so the uid cannot be recovered from it, and it differs per flag,
 * so tokens cannot be matched across flags.
 */
export function allowToken(name: string, uid: string): string {
  const input = key(name, uid);
  const hex = (n: number) => n.toString(16).padStart(8, '0');
  return hex(fnv1a(input)) + hex(fnv1a(input, ALLOW_TOKEN_SECOND_SEED));
}

/**
 * A stable bucket from 0 to 99 for a user on a flag. The flag name is part of
 * the hash so that a user is not in the same bucket for every flag.
 */
export function rolloutBucket(name: string, uid: string): number {
  return fnv1a(key(name, uid)) % 100;
}

/**
 * Whether a flag is on for a context. `fallback` is the answer when there is
 * no rule for the flag.
 */
export function evaluate(
  name: string,
  rule: FlagRule | undefined,
  context: FlagContext = {},
  fallback = false
): boolean {
  if (!rule) {
    return fallback;
  }
  if (!rule.enabled) {
    return false;
  }
  const { uid } = context;
  if (uid && rule.allow.includes(allowToken(name, uid))) {
    return true;
  }
  if (rule.rollout >= 100) {
    return true;
  }
  if (rule.rollout <= 0 || !uid) {
    return false;
  }
  return rolloutBucket(name, uid) < rule.rollout;
}

export function toRule(flag: FlagRuleInput): FlagRule {
  return {
    enabled: flag.enabled,
    rollout: flag.rolloutPercent,
    allow: flag.allowlist.map((uid) => allowToken(flag.name, uid)),
  };
}

export function toRules(flags: FlagRuleInput[]): FlagRules {
  return Object.fromEntries(flags.map((flag) => [flag.name, toRule(flag)]));
}

/** A rule that is on, or off, for every user. */
export function forcedRule(on: boolean): FlagRule {
  return { enabled: on, rollout: 100, allow: [] };
}

function isRule(value: unknown): value is FlagRule {
  const rule = value as FlagRule;
  return (
    typeof rule === 'object' &&
    rule !== null &&
    typeof rule.enabled === 'boolean' &&
    typeof rule.rollout === 'number' &&
    Array.isArray(rule.allow) &&
    rule.allow.every((token) => typeof token === 'string')
  );
}

/** Keeps the well-formed rules of an untrusted payload and drops the rest. */
export function sanitizeRules(payload: unknown): FlagRules {
  if (typeof payload !== 'object' || payload === null) {
    return {};
  }
  return Object.fromEntries(
    Object.entries(payload).filter((entry): entry is [string, FlagRule] =>
      isRule(entry[1])
    )
  );
}

/**
 * Parses forced flag values, such as the `FEATURE_FLAGS_OVERRIDES` env var:
 * a JSON object of flag name to boolean. Throws on any other shape, so that a
 * typo fails at boot and not as a flag that silently keeps its stored value.
 */
export function parseOverrides(
  raw: string | undefined
): Record<string, boolean> {
  if (!raw || raw.trim() === '') {
    return {};
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('feature-flags: overrides must be valid JSON');
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('feature-flags: overrides must be a JSON object');
  }
  for (const [name, value] of Object.entries(parsed)) {
    if (typeof value !== 'boolean') {
      throw new Error(`feature-flags: override "${name}" must be a boolean`);
    }
  }
  return parsed as Record<string, boolean>;
}

/** Replaces the rule of each overridden flag with one that is forced on or off. */
export function applyOverrides(
  rules: FlagRules,
  overrides: Record<string, boolean>
): FlagRules {
  const forced = Object.entries(overrides).map(
    ([name, on]) => [name, forcedRule(on)] as const
  );
  return { ...rules, ...Object.fromEntries(forced) };
}
