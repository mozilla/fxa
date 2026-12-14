/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FlagRegistry } from './registry';

export const STALE_AFTER_MS = 90 * 24 * 60 * 60 * 1000;

export type FlagHealthIssue =
  /** The remove-by date is in the past. */
  | 'expired'
  /** No code declares the flag, so nothing reads it. */
  | 'unregistered'
  /** Fully on or fully off, with no change for `STALE_AFTER_MS`. */
  | 'stale';

export interface FlagHealthInput {
  name: string;
  enabled: boolean;
  rolloutPercent: number;
  allowlist: string[];
  removeBy: number | null;
  updatedAt: number;
}

/** The reasons a flag is a candidate for removal. Empty when there are none. */
export function flagHealth(
  flag: FlagHealthInput,
  registry: FlagRegistry,
  now: number
): FlagHealthIssue[] {
  const issues: FlagHealthIssue[] = [];
  if (flag.removeBy !== null && flag.removeBy <= now) {
    issues.push('expired');
  }
  if (!Object.prototype.hasOwnProperty.call(registry, flag.name)) {
    issues.push('unregistered');
  }
  const settled =
    !flag.enabled ||
    flag.rolloutPercent >= 100 ||
    (flag.rolloutPercent <= 0 && flag.allowlist.length === 0);
  if (settled && now - flag.updatedAt >= STALE_AFTER_MS) {
    issues.push('stale');
  }
  return issues;
}
