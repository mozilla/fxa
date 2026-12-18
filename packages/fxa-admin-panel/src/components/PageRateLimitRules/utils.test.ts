/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { filterRules, formatDurationWords } from './utils';

describe('formatDurationWords', () => {
  it.each([
    { seconds: 1, expected: '1 second' },
    { seconds: 30, expected: '30 seconds' },
    { seconds: 60, expected: '1 minute' },
    { seconds: 900, expected: '15 minutes' },
    { seconds: 3600, expected: '1 hour' },
    { seconds: 14400, expected: '4 hours' },
    { seconds: 86400, expected: '1 day' },
    { seconds: 172800, expected: '2 days' },
    { seconds: 90, expected: '90 seconds' },
    { seconds: 5400, expected: '90 minutes' },
    { seconds: 0, expected: '0s' },
  ])('formats $seconds seconds as "$expected"', ({ seconds, expected }) => {
    expect(formatDurationWords(seconds)).toBe(expected);
  });
});

describe('filterRules', () => {
  const rule = { blockingOn: 'ip', maxAttempts: 1 } as any;
  const rules = [
    {
      action: 'accountLogin',
      routes: ['POST /account/login'],
      checkedInternally: false,
      rules: [rule],
    },
    {
      action: 'passwordChange',
      routes: ['POST /password/change/start'],
      checkedInternally: false,
      rules: [rule],
    },
  ];

  it.each([
    { query: '', expected: ['accountLogin', 'passwordChange'] },
    { query: '   ', expected: ['accountLogin', 'passwordChange'] },
    { query: 'login', expected: ['accountLogin'] },
    { query: 'PASSWORD', expected: ['passwordChange'] },
    { query: '/change/start', expected: ['passwordChange'] },
    { query: 'nothing', expected: [] },
  ])('returns $expected for query "$query"', ({ query, expected }) => {
    expect(filterRules(rules, query).map((r) => r.action)).toEqual(expected);
  });
});
