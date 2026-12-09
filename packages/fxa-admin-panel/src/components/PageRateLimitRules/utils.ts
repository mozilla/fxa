/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { RateLimitRulesResponse } from 'fxa-admin-server/src/types';

const UNITS: [number, string][] = [
  [86400, 'day'],
  [3600, 'hour'],
  [60, 'minute'],
  [1, 'second'],
];

/** Largest unit that divides `seconds` evenly, e.g. 900 -> "15 minutes". */
export function formatDurationWords(seconds: number) {
  for (const [size, name] of UNITS) {
    if (seconds >= size && seconds % size === 0) {
      const n = seconds / size;
      return `${n} ${name}${n === 1 ? '' : 's'}`;
    }
  }
  return `${seconds}s`;
}

/** Keeps rules whose action or any route contains `query`, ignoring case. */
export function filterRules(
  rules: RateLimitRulesResponse['rules'],
  query: string
) {
  const q = query.trim().toLowerCase();
  if (!q) return rules;
  return rules.filter(
    (r) =>
      r.action.toLowerCase().includes(q) ||
      r.routes.some((route) => route.toLowerCase().includes(q))
  );
}
