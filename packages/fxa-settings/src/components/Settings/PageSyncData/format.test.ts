/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { formatSize, formatVisit } from './format';

describe('formatVisit', () => {
  beforeAll(() => jest.useFakeTimers({ now: new Date(2026, 5, 1) }));
  afterAll(() => jest.useRealTimers());

  it('shows the time for a visit in this year', () => {
    // Some versions of ICU put a narrow no-break space before "PM".
    expect(formatVisit(new Date(2026, 0, 15, 12))).toMatch(
      /^Jan 15, 12:00\sPM$/
    );
  });

  it('shows the year in place of the time for a visit in an earlier year', () => {
    expect(formatVisit(new Date(2025, 11, 3, 12))).toBe('Dec 3, 2025');
  });
});

describe('formatSize', () => {
  it.each([
    { kb: 0.6, expected: '0.6 kB' },
    { kb: 44, expected: '44 kB' },
    { kb: 1023, expected: '1,023 kB' },
    { kb: 1536, expected: '1.5 MB' },
    { kb: 20480, expected: '20 MB' },
  ])('formats $kb KB as $expected', ({ kb, expected }) => {
    expect(formatSize(kb)).toBe(expected);
  });
});
