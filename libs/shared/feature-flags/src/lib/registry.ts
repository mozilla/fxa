/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export interface FlagDefinition {
  description: string;
  /** The team to ask before the flag is changed or removed. */
  owner: string;
  /** The value when the flag is not in the database or cannot be fetched. */
  default: boolean;
}

export type FlagRegistry = Record<string, FlagDefinition>;

/**
 * Every flag the code reads. Add an entry here before you call
 * `featureFlags.get()` with a new name, and remove it when the flag retires.
 */
export const FLAGS = {} as const satisfies FlagRegistry;

export type FlagName = keyof typeof FLAGS;
