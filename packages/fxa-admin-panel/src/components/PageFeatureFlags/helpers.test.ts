/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type {
  FeatureFlagDto,
  FeatureFlagUpsertDto,
} from 'fxa-admin-server/src/types';
import {
  describeAudience,
  describeChange,
  fromDateInput,
  matchesSearch,
  parseAllowlist,
  toDateInput,
  toUpsert,
} from './helpers';

const UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';
const OTHER_UID = '0123456789abcdef0123456789abcdef';
const JAN_1_2027 = Date.UTC(2027, 0, 1);

const FIELDS: FeatureFlagUpsertDto = {
  name: 'new-checkout',
  enabled: false,
  description: 'New checkout flow',
  owner: 'payments',
  removeBy: null,
  isPublic: true,
  rolloutPercent: 100,
  allowlist: [],
};

const FLAG: FeatureFlagDto = {
  ...FIELDS,
  createdAt: 1_700_000_000_000,
  updatedAt: 1_700_000_000_000,
  updatedBy: 'admin@example.com',
  issues: [],
};

describe('toUpsert', () => {
  it('drops the metadata of a flag', () => {
    expect(toUpsert(FLAG)).toEqual(FIELDS);
  });
});

describe('toDateInput', () => {
  it('formats a timestamp as a UTC date', () => {
    expect(toDateInput(JAN_1_2027)).toBe('2027-01-01');
  });

  it('returns an empty string for null', () => {
    expect(toDateInput(null)).toBe('');
  });
});

describe('fromDateInput', () => {
  it('returns the UTC midnight of the date', () => {
    expect(fromDateInput('2027-01-01')).toBe(JAN_1_2027);
  });

  it.each(['', 'soon'])('returns null for "%s"', (value) => {
    expect(fromDateInput(value)).toBeNull();
  });
});

describe('parseAllowlist', () => {
  it('splits on new lines, spaces and commas', () => {
    expect(parseAllowlist(`${UID}\n${OTHER_UID}, ${UID} ${OTHER_UID}`)).toEqual(
      [UID, OTHER_UID, UID, OTHER_UID]
    );
  });

  it('lowercases uids', () => {
    expect(parseAllowlist(UID.toUpperCase())).toEqual([UID]);
  });

  it('returns no uids for blank text', () => {
    expect(parseAllowlist('  \n ')).toEqual([]);
  });
});

describe('describeAudience', () => {
  it.each([
    { rolloutPercent: 100, allowlist: [], expected: 'All users' },
    { rolloutPercent: 0, allowlist: [], expected: 'No users' },
    { rolloutPercent: 25, allowlist: [], expected: '25% of users' },
    {
      rolloutPercent: 0,
      allowlist: [UID, OTHER_UID],
      expected: 'No users + 2 allowlisted',
    },
    {
      rolloutPercent: 25,
      allowlist: [UID],
      expected: '25% of users + 1 allowlisted',
    },
  ])(
    'describes $rolloutPercent% with $allowlist.length allowlisted as "$expected"',
    ({ rolloutPercent, allowlist, expected }) => {
      expect(describeAudience({ rolloutPercent, allowlist })).toBe(expected);
    }
  );
});

describe('matchesSearch', () => {
  it.each([
    { label: 'an empty search', search: '' },
    { label: 'part of the name', search: 'checkout' },
    { label: 'part of the description', search: 'flow' },
    { label: 'the owner', search: 'payments' },
    { label: 'a search in another case', search: 'NEW-CHECK' },
    { label: 'a search with spaces around it', search: ' checkout ' },
  ])('matches $label', ({ search }) => {
    expect(matchesSearch(FLAG, search)).toBe(true);
  });

  it('does not match text that is not in the flag', () => {
    expect(matchesSearch(FLAG, 'passkeys')).toBe(false);
  });
});

describe('describeChange', () => {
  it('returns nothing when the snapshots are equal', () => {
    expect(describeChange(FIELDS, { ...FIELDS })).toEqual([]);
  });

  it.each([
    { change: { enabled: true }, expected: 'State: OFF → ON' },
    { change: { rolloutPercent: 25 }, expected: 'Rollout: 100% → 25%' },
    {
      change: { isPublic: false },
      expected: 'Visibility: public → server-only',
    },
    { change: { owner: '' }, expected: 'Owner: payments → (empty)' },
    {
      change: { description: 'New' },
      expected: 'Description: New checkout flow → New',
    },
    {
      change: { removeBy: JAN_1_2027 },
      expected: 'Remove by: none → 2027-01-01',
    },
    { change: { allowlist: [UID] }, expected: 'Allowlist: 0 uids → 1 uids' },
  ])('reports "$expected"', ({ change, expected }) => {
    expect(describeChange(FIELDS, { ...FIELDS, ...change })).toEqual([
      expected,
    ]);
  });

  it('reports an allowlist of the same size with other uids as changed', () => {
    expect(
      describeChange(
        { ...FIELDS, allowlist: [UID] },
        { ...FIELDS, allowlist: [OTHER_UID] }
      )
    ).toEqual(['Allowlist: changed']);
  });

  it('reports every field that changed', () => {
    expect(
      describeChange(FIELDS, { ...FIELDS, enabled: true, rolloutPercent: 10 })
    ).toEqual(['State: OFF → ON', 'Rollout: 100% → 10%']);
  });
});
