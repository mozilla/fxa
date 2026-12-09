/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  filterActions,
  formatAction,
  formatConsequence,
  formatDurationWords,
} from './utils';

describe('formatDurationWords', () => {
  it.each([
    { seconds: 0, expected: '0 seconds' },
    { seconds: 1, expected: '1 second' },
    { seconds: 90, expected: '90 seconds' },
    { seconds: 900, expected: '15 minutes' },
    { seconds: 5400, expected: '90 minutes' },
    { seconds: 3600, expected: '1 hour' },
    { seconds: 172800, expected: '2 days' },
  ])('formats $seconds seconds as "$expected"', ({ seconds, expected }) => {
    expect(formatDurationWords(seconds)).toBe(expected);
  });
});

describe('formatAction', () => {
  it.each([
    { action: 'accountLogin', expected: 'Account login' },
    {
      action: 'mfaOtpCodeRequestFor2fa',
      expected: 'Mfa otp code request for 2fa',
    },
    { action: 'default', expected: 'Any action without its own limits' },
  ])('formats $action as "$expected"', ({ action, expected }) => {
    expect(formatAction(action)).toBe(expected);
  });
});

describe('formatConsequence', () => {
  it.each([
    {
      blockPolicy: 'block' as const,
      expected: 'This action blocked for 15 minutes',
    },
    {
      blockPolicy: 'ban' as const,
      expected: 'All rate-limited actions blocked for 15 minutes',
    },
    {
      blockPolicy: 'report' as const,
      expected: 'Nothing blocked, only recorded in metrics',
    },
  ])('explains the $blockPolicy policy', ({ blockPolicy, expected }) => {
    expect(
      formatConsequence({
        blockPolicy,
        blockingOn: 'ip',
        maxAttempts: 5,
        windowDurationInSeconds: 60,
        blockDurationInSeconds: 900,
      })
    ).toBe(expected);
  });
});

describe('filterActions', () => {
  const rules = { accountLogin: [], passwordChange: [], default: [] };

  it.each([
    { query: '', expected: ['accountLogin', 'passwordChange', 'default'] },
    { query: 'accountLogin', expected: ['accountLogin'] },
    { query: ' Account LOGIN ', expected: ['accountLogin'] },
    { query: 'default', expected: ['default'] },
    { query: 'without its own', expected: ['default'] },
    { query: 'nothing', expected: [] },
  ])('returns $expected for query "$query"', ({ query, expected }) => {
    expect(filterActions(rules, query).map(([action]) => action)).toEqual(
      expected
    );
  });
});
