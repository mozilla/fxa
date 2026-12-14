/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { parseFlagInput, parseFlagName } from './validation';

const UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';
const OTHER_UID = '0123456789abcdef0123456789abcdef';
const REMOVE_BY = 1_800_000_000_000;

const MINIMAL = { name: 'new-checkout', enabled: true };

function errorOf(body: unknown): string | undefined {
  const result = parseFlagInput(body);
  return result.ok ? undefined : result.error;
}

function valueOf(body: unknown) {
  const result = parseFlagInput(body);
  return result.ok ? result.value : undefined;
}

describe('parseFlagName', () => {
  it('trims and lowercases the name', () => {
    expect(parseFlagName('  New-Checkout ')).toEqual({ name: 'new-checkout' });
  });

  it.each(['a', 'new-checkout', 'payments.new-checkout', 'v2', 'a'.repeat(64)])(
    'accepts "%s"',
    (name) => {
      expect(parseFlagName(name)).toEqual({ name });
    }
  );

  it.each([
    { label: 'undefined', name: undefined },
    { label: 'a blank string', name: '   ' },
    { label: 'a number', name: 42 },
    { label: 'more than 64 characters', name: 'a'.repeat(65) },
    { label: 'a space', name: 'new checkout' },
    { label: 'an underscore', name: 'new_checkout' },
    { label: 'a leading separator', name: '-checkout' },
    { label: 'a trailing separator', name: 'checkout.' },
    { label: 'two separators in a row', name: 'new..checkout' },
  ])('returns an error for $label', ({ name }) => {
    expect(parseFlagName(name)).toEqual({ error: expect.any(String) });
  });
});

describe('parseFlagInput', () => {
  it('fills the defaults of a plain on/off flag', () => {
    expect(valueOf(MINIMAL)).toEqual({
      name: 'new-checkout',
      enabled: true,
      description: '',
      owner: '',
      removeBy: null,
      isPublic: true,
      rolloutPercent: 100,
      allowlist: [],
    });
  });

  it('returns every field that is given', () => {
    const full = {
      name: 'new-checkout',
      enabled: false,
      description: 'New checkout flow',
      owner: 'payments',
      removeBy: REMOVE_BY,
      isPublic: false,
      rolloutPercent: 25,
      allowlist: [UID],
    };
    expect(valueOf(full)).toEqual(full);
  });

  it('trims the description and the owner', () => {
    const value = valueOf({ ...MINIMAL, description: ' a ', owner: ' b ' });
    expect([value?.description, value?.owner]).toEqual(['a', 'b']);
  });

  it('lowercases, trims and dedupes the allowlist', () => {
    const value = valueOf({
      ...MINIMAL,
      allowlist: [UID.toUpperCase(), ` ${UID} `, OTHER_UID],
    });
    expect(value?.allowlist).toEqual([UID, OTHER_UID]);
  });

  it.each([0, 1, 50, 100])('accepts a rollout of %i', (rolloutPercent) => {
    expect(valueOf({ ...MINIMAL, rolloutPercent })?.rolloutPercent).toBe(
      rolloutPercent
    );
  });

  it('accepts an allowlist of 100 uids', () => {
    const allowlist = Array.from({ length: 100 }, (_, i) =>
      i.toString(16).padStart(32, '0')
    );
    expect(valueOf({ ...MINIMAL, allowlist })?.allowlist).toHaveLength(100);
  });

  it.each([
    { label: 'no body', body: undefined, error: 'name must be' },
    {
      label: 'an invalid name',
      body: { ...MINIMAL, name: 'A B' },
      error: 'name must be',
    },
    {
      label: 'a missing enabled',
      body: { name: 'a' },
      error: 'enabled must be a boolean',
    },
    {
      label: 'a string enabled',
      body: { name: 'a', enabled: 'true' },
      error: 'enabled must be a boolean',
    },
    {
      label: 'a description that is not a string',
      body: { ...MINIMAL, description: 1 },
      error: 'description must be a string',
    },
    {
      label: 'a description over 255 characters',
      body: { ...MINIMAL, description: 'a'.repeat(256) },
      error: 'description exceeds',
    },
    {
      label: 'an owner that is not a string',
      body: { ...MINIMAL, owner: {} },
      error: 'owner must be a string',
    },
    {
      label: 'an owner over 255 characters',
      body: { ...MINIMAL, owner: 'a'.repeat(256) },
      error: 'owner exceeds',
    },
    {
      label: 'a removeBy date string',
      body: { ...MINIMAL, removeBy: '2027-01-01' },
      error: 'removeBy must be',
    },
    {
      label: 'a negative removeBy',
      body: { ...MINIMAL, removeBy: -1 },
      error: 'removeBy must be',
    },
    {
      label: 'a fractional removeBy',
      body: { ...MINIMAL, removeBy: 1.5 },
      error: 'removeBy must be',
    },
    {
      label: 'an isPublic that is not a boolean',
      body: { ...MINIMAL, isPublic: 0 },
      error: 'isPublic must be a boolean',
    },
    {
      label: 'a rollout under 0',
      body: { ...MINIMAL, rolloutPercent: -1 },
      error: 'rolloutPercent must be',
    },
    {
      label: 'a rollout over 100',
      body: { ...MINIMAL, rolloutPercent: 101 },
      error: 'rolloutPercent must be',
    },
    {
      label: 'a fractional rollout',
      body: { ...MINIMAL, rolloutPercent: 12.5 },
      error: 'rolloutPercent must be',
    },
    {
      label: 'a string rollout',
      body: { ...MINIMAL, rolloutPercent: '50' },
      error: 'rolloutPercent must be',
    },
    {
      label: 'an allowlist that is not an array',
      body: { ...MINIMAL, allowlist: UID },
      error: 'allowlist must be an array',
    },
    {
      label: 'an allowlist with a number',
      body: { ...MINIMAL, allowlist: [1] },
      error: 'allowlist must be an array',
    },
    {
      label: 'an allowlist with an email',
      body: { ...MINIMAL, allowlist: ['a@example.com'] },
      error: 'is not a 32 character hex uid',
    },
    {
      label: 'an allowlist with a short uid',
      body: { ...MINIMAL, allowlist: ['abc123'] },
      error: 'is not a 32 character hex uid',
    },
    {
      label: 'an allowlist of 101 uids',
      body: {
        ...MINIMAL,
        allowlist: Array.from({ length: 101 }, (_, i) =>
          i.toString(16).padStart(32, '0')
        ),
      },
      error: 'allowlist exceeds maximum of 100',
    },
  ])('returns an error for $label', ({ body, error }) => {
    expect(errorOf(body)).toContain(error);
  });
});
