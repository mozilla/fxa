/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  FlagRule,
  allowToken,
  applyOverrides,
  evaluate,
  fnv1a,
  forcedRule,
  parseOverrides,
  rolloutBucket,
  sanitizeRules,
  toRule,
  toRules,
} from './rules';

const FLAG = 'new-checkout';
const UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';
const OTHER_UID = '0123456789abcdef0123456789abcdef';

/** Deterministic uids: the index as 32 hex characters. */
function uids(count: number): string[] {
  return Array.from({ length: count }, (_, i) =>
    (i * 2654435761).toString(16).padStart(32, '0')
  );
}

function rule(overrides: Partial<FlagRule> = {}): FlagRule {
  return { enabled: true, rollout: 100, allow: [], ...overrides };
}

describe('fnv1a', () => {
  // Reference vectors from the FNV specification (draft-eastlake-fnv).
  it.each([
    { input: '', expected: 0x811c9dc5 },
    { input: 'a', expected: 0xe40c292c },
    { input: 'foobar', expected: 0xbf9cf968 },
  ])('hashes "$input" to the reference value', ({ input, expected }) => {
    expect(fnv1a(input)).toBe(expected);
  });
});

describe('allowToken', () => {
  it('is 16 hex characters', () => {
    expect(allowToken(FLAG, UID)).toMatch(/^[0-9a-f]{16}$/);
  });

  it('is the same for a uid in upper case', () => {
    expect(allowToken(FLAG, UID.toUpperCase())).toBe(allowToken(FLAG, UID));
  });

  it('differs between flags for the same uid', () => {
    expect(allowToken('other-flag', UID)).not.toBe(allowToken(FLAG, UID));
  });

  it('does not contain the uid', () => {
    expect(UID).not.toContain(allowToken(FLAG, UID));
  });
});

describe('rolloutBucket', () => {
  it('is stable for the same flag and uid', () => {
    expect(rolloutBucket(FLAG, UID)).toBe(rolloutBucket(FLAG, UID));
  });

  it('stays inside 0 to 99', () => {
    const buckets = uids(1000).map((uid) => rolloutBucket(FLAG, uid));
    expect([Math.min(...buckets), Math.max(...buckets)]).toEqual([0, 99]);
  });

  it('puts about half of the users under 50', () => {
    const sample = uids(10_000);
    const under = sample.filter((uid) => rolloutBucket(FLAG, uid) < 50).length;
    expect(Math.abs(under / sample.length - 0.5)).toBeLessThan(0.03);
  });

  it('buckets users differently for a different flag', () => {
    const sample = uids(1000);
    const same = sample.filter(
      (uid) => rolloutBucket(FLAG, uid) === rolloutBucket('other-flag', uid)
    ).length;
    expect(same).toBeLessThan(50);
  });
});

describe('evaluate', () => {
  it.each([
    { fallback: true, expected: true },
    { fallback: false, expected: false },
  ])(
    'returns the fallback $fallback when there is no rule',
    ({ fallback, expected }) => {
      expect(evaluate(FLAG, undefined, { uid: UID }, fallback)).toBe(expected);
    }
  );

  it('defaults the fallback to off', () => {
    expect(evaluate(FLAG, undefined)).toBe(false);
  });

  it('ignores the fallback when there is a rule', () => {
    expect(evaluate(FLAG, rule({ enabled: false }), {}, true)).toBe(false);
  });

  it('is on for everyone at 100% rollout', () => {
    expect(evaluate(FLAG, rule())).toBe(true);
  });

  it('is off for everyone when disabled', () => {
    expect(evaluate(FLAG, rule({ enabled: false }), { uid: UID })).toBe(false);
  });

  it('is off for an allowlisted user when disabled', () => {
    const killed = rule({ enabled: false, allow: [allowToken(FLAG, UID)] });
    expect(evaluate(FLAG, killed, { uid: UID })).toBe(false);
  });

  it('is on for an allowlisted user at 0% rollout', () => {
    const targeted = rule({ rollout: 0, allow: [allowToken(FLAG, UID)] });
    expect(evaluate(FLAG, targeted, { uid: UID })).toBe(true);
  });

  it('is off at 0% rollout for a user who is not allowlisted', () => {
    const targeted = rule({ rollout: 0, allow: [allowToken(FLAG, UID)] });
    expect(evaluate(FLAG, targeted, { uid: OTHER_UID })).toBe(false);
  });

  it('is off under 100% rollout when there is no uid', () => {
    expect(evaluate(FLAG, rule({ rollout: 99 }))).toBe(false);
  });

  it('is on for a user whose bucket is under the rollout', () => {
    const bucket = rolloutBucket(FLAG, UID);
    expect(evaluate(FLAG, rule({ rollout: bucket + 1 }), { uid: UID })).toBe(
      true
    );
  });

  it('is off for a user whose bucket is at the rollout', () => {
    const bucket = rolloutBucket(FLAG, UID);
    expect(evaluate(FLAG, rule({ rollout: bucket }), { uid: UID })).toBe(false);
  });

  it('keeps a user on when the rollout grows', () => {
    const sample = uids(1000);
    const onAt = (rollout: number) =>
      sample.filter((uid) => evaluate(FLAG, rule({ rollout }), { uid }));
    expect(onAt(60)).toEqual(expect.arrayContaining(onAt(30)));
  });
});

describe('toRule', () => {
  it('replaces allowlisted uids with their tokens', () => {
    const built = toRule({
      name: FLAG,
      enabled: true,
      rolloutPercent: 25,
      allowlist: [UID],
    });
    expect(built).toEqual({
      enabled: true,
      rollout: 25,
      allow: [allowToken(FLAG, UID)],
    });
  });
});

describe('toRules', () => {
  it('keys each rule by its flag name', () => {
    const built = toRules([
      { name: 'a', enabled: true, rolloutPercent: 100, allowlist: [] },
      { name: 'b', enabled: false, rolloutPercent: 10, allowlist: [] },
    ]);
    expect(built).toEqual({
      a: { enabled: true, rollout: 100, allow: [] },
      b: { enabled: false, rollout: 10, allow: [] },
    });
  });
});

describe('forcedRule', () => {
  it.each([true, false])('evaluates to %s for a user', (on) => {
    expect(evaluate(FLAG, forcedRule(on), { uid: UID })).toBe(on);
  });
});

describe('sanitizeRules', () => {
  it('keeps a well-formed rule', () => {
    expect(sanitizeRules({ [FLAG]: rule() })).toEqual({ [FLAG]: rule() });
  });

  it.each([
    { label: 'null', payload: null },
    { label: 'a string', payload: 'on' },
    { label: 'undefined', payload: undefined },
  ])('returns no rules for $label', ({ payload }) => {
    expect(sanitizeRules(payload)).toEqual({});
  });

  it.each([
    { label: 'a bare boolean', value: true },
    { label: 'null', value: null },
    { label: 'a rule with no rollout', value: { enabled: true, allow: [] } },
    {
      label: 'a rule with no allow list',
      value: { enabled: true, rollout: 1 },
    },
    {
      label: 'a rule whose allow list holds a number',
      value: { enabled: true, rollout: 1, allow: [1] },
    },
    {
      label: 'a rule whose enabled is a string',
      value: { enabled: 'true', rollout: 1, allow: [] },
    },
  ])('drops $label', ({ value }) => {
    expect(sanitizeRules({ good: rule(), bad: value })).toEqual({
      good: rule(),
    });
  });
});

describe('parseOverrides', () => {
  it.each([
    { label: 'undefined', raw: undefined },
    { label: 'an empty string', raw: '' },
    { label: 'whitespace', raw: '  ' },
  ])('returns no overrides for $label', ({ raw }) => {
    expect(parseOverrides(raw)).toEqual({});
  });

  it('returns the parsed map', () => {
    expect(parseOverrides('{"a":true,"b":false}')).toEqual({
      a: true,
      b: false,
    });
  });

  it.each([
    { label: 'invalid JSON', raw: '{a:true}', error: 'must be valid JSON' },
    { label: 'an array', raw: '[true]', error: 'must be a JSON object' },
    { label: 'a JSON null', raw: 'null', error: 'must be a JSON object' },
    {
      label: 'a value that is not a boolean',
      raw: '{"a":"true"}',
      error: 'override "a" must be a boolean',
    },
  ])('throws for $label', ({ raw, error }) => {
    expect(() => parseOverrides(raw)).toThrow(error);
  });
});

describe('applyOverrides', () => {
  it('forces an overridden flag on over its stored rule', () => {
    const result = applyOverrides(
      { [FLAG]: rule({ enabled: false }) },
      { [FLAG]: true }
    );
    expect(result[FLAG]).toEqual(forcedRule(true));
  });

  it('adds a rule for an overridden flag that has none', () => {
    expect(applyOverrides({}, { [FLAG]: false })).toEqual({
      [FLAG]: forcedRule(false),
    });
  });

  it('leaves other flags as they are', () => {
    const stored = rule({ rollout: 10 });
    expect(applyOverrides({ other: stored }, { [FLAG]: true }).other).toBe(
      stored
    );
  });
});
