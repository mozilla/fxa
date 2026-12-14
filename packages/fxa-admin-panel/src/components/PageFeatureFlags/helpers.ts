/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type {
  FeatureFlagDto,
  FeatureFlagIssue,
  FeatureFlagUpsertDto,
} from 'fxa-admin-server/src/types';

export const ISSUE_LABELS: Record<FeatureFlagIssue, string> = {
  expired: 'Past remove-by date',
  unregistered: 'Not in code',
  stale: 'No change in 90 days',
};

/** The admin-set fields of a flag, without its metadata. */
export function toUpsert(flag: FeatureFlagDto): FeatureFlagUpsertDto {
  return {
    name: flag.name,
    enabled: flag.enabled,
    description: flag.description,
    owner: flag.owner,
    removeBy: flag.removeBy,
    isPublic: flag.isPublic,
    rolloutPercent: flag.rolloutPercent,
    allowlist: flag.allowlist,
  };
}

/** A timestamp as the `YYYY-MM-DD` value of a date input, in UTC. */
export function toDateInput(timestamp: number | null): string {
  return timestamp === null
    ? ''
    : new Date(timestamp).toISOString().slice(0, 10);
}

/** The UTC midnight of a date input value. Null for an empty or bad value. */
export function fromDateInput(value: string): number | null {
  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return Number.isNaN(timestamp) ? null : timestamp;
}

/** Splits text on whitespace and commas into uids. */
export function parseAllowlist(text: string): string[] {
  return text
    .split(/[\s,]+/)
    .map((uid) => uid.trim().toLowerCase())
    .filter((uid) => uid.length > 0);
}

/** Who an enabled flag reaches, for example "25% of users + 2 allowlisted". */
export function describeAudience(
  flag: Pick<FeatureFlagUpsertDto, 'rolloutPercent' | 'allowlist'>
): string {
  const share =
    flag.rolloutPercent >= 100
      ? 'All users'
      : flag.rolloutPercent <= 0
        ? 'No users'
        : `${flag.rolloutPercent}% of users`;
  return flag.allowlist.length > 0
    ? `${share} + ${flag.allowlist.length} allowlisted`
    : share;
}

export function matchesSearch(flag: FeatureFlagDto, search: string): boolean {
  const term = search.trim().toLowerCase();
  return (
    term === '' ||
    [flag.name, flag.description, flag.owner].some((text) =>
      text.toLowerCase().includes(term)
    )
  );
}

function formatValue(
  field: keyof FeatureFlagUpsertDto,
  value: FeatureFlagUpsertDto[keyof FeatureFlagUpsertDto]
): string {
  if (field === 'removeBy') {
    return value === null ? 'none' : toDateInput(value as number);
  }
  if (field === 'allowlist') {
    return `${(value as string[]).length} uids`;
  }
  if (field === 'rolloutPercent') {
    return `${value}%`;
  }
  if (field === 'enabled') {
    return value ? 'ON' : 'OFF';
  }
  if (field === 'isPublic') {
    return value ? 'public' : 'server-only';
  }
  return value === '' ? '(empty)' : String(value);
}

const FIELD_LABELS: Partial<Record<keyof FeatureFlagUpsertDto, string>> = {
  enabled: 'State',
  description: 'Description',
  owner: 'Owner',
  removeBy: 'Remove by',
  isPublic: 'Visibility',
  rolloutPercent: 'Rollout',
  allowlist: 'Allowlist',
};

/**
 * One line for each field that differs between two snapshots of a flag, for
 * example "Rollout: 25% → 50%". A changed allowlist of the same size is
 * reported as "Allowlist: changed".
 */
export function describeChange(
  before: FeatureFlagUpsertDto,
  after: FeatureFlagUpsertDto
): string[] {
  const fields = Object.keys(FIELD_LABELS) as (keyof FeatureFlagUpsertDto)[];
  return fields
    .filter(
      (field) => JSON.stringify(before[field]) !== JSON.stringify(after[field])
    )
    .map((field) => {
      const from = formatValue(field, before[field]);
      const to = formatValue(field, after[field]);
      return from === to
        ? `${FIELD_LABELS[field]}: changed`
        : `${FIELD_LABELS[field]}: ${from} → ${to}`;
    });
}
