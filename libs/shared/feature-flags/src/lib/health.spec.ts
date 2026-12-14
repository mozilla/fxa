/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FlagHealthInput, STALE_AFTER_MS, flagHealth } from './health';
import { FlagRegistry } from './registry';

const NOW = 1_700_000_000_000;
const UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';

const REGISTRY: FlagRegistry = {
  'new-checkout': { description: '', owner: 'payments', default: false },
};

function flag(overrides: Partial<FlagHealthInput> = {}): FlagHealthInput {
  return {
    name: 'new-checkout',
    enabled: true,
    rolloutPercent: 50,
    allowlist: [],
    removeBy: null,
    updatedAt: NOW,
    ...overrides,
  };
}

describe('flagHealth', () => {
  it('reports no issues for a registered flag in mid rollout', () => {
    expect(flagHealth(flag(), REGISTRY, NOW)).toEqual([]);
  });

  it('reports expired when the remove-by date is now', () => {
    expect(flagHealth(flag({ removeBy: NOW }), REGISTRY, NOW)).toEqual([
      'expired',
    ]);
  });

  it('does not report expired before the remove-by date', () => {
    expect(flagHealth(flag({ removeBy: NOW + 1 }), REGISTRY, NOW)).toEqual([]);
  });

  it('reports unregistered for a flag that no code declares', () => {
    expect(flagHealth(flag({ name: 'orphan' }), REGISTRY, NOW)).toEqual([
      'unregistered',
    ]);
  });

  it('does not treat an Object.prototype key as registered', () => {
    expect(flagHealth(flag({ name: 'constructor' }), REGISTRY, NOW)).toEqual([
      'unregistered',
    ]);
  });

  it.each([
    { label: 'fully on', fields: { rolloutPercent: 100 } },
    { label: 'disabled', fields: { enabled: false } },
    { label: 'at 0% with no allowlist', fields: { rolloutPercent: 0 } },
  ])(
    'reports stale for a flag $label and unchanged for 90 days',
    ({ fields }) => {
      const old = flag({ ...fields, updatedAt: NOW - STALE_AFTER_MS });
      expect(flagHealth(old, REGISTRY, NOW)).toEqual(['stale']);
    }
  );

  it('does not report stale one millisecond before 90 days', () => {
    const recent = flag({
      rolloutPercent: 100,
      updatedAt: NOW - STALE_AFTER_MS + 1,
    });
    expect(flagHealth(recent, REGISTRY, NOW)).toEqual([]);
  });

  it.each([
    { label: 'in mid rollout', fields: { rolloutPercent: 50 } },
    {
      label: 'at 0% with an allowlist',
      fields: { rolloutPercent: 0, allowlist: [UID] },
    },
  ])('does not report stale for an old flag $label', ({ fields }) => {
    const old = flag({ ...fields, updatedAt: NOW - STALE_AFTER_MS });
    expect(flagHealth(old, REGISTRY, NOW)).toEqual([]);
  });

  it('reports every issue that applies', () => {
    const bad = flag({
      name: 'orphan',
      rolloutPercent: 100,
      removeBy: NOW - 1,
      updatedAt: NOW - STALE_AFTER_MS,
    });
    expect(flagHealth(bad, REGISTRY, NOW)).toEqual([
      'expired',
      'unregistered',
      'stale',
    ]);
  });
});
