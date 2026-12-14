/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Names are object keys for clients, so they are a fixed slug shape.
const FLAG_NAME_RE = /^[a-z0-9]+([.-][a-z0-9]+)*$/;
const UID_RE = /^[0-9a-f]{32}$/;

export const MAX_NAME_LENGTH = 64;
export const MAX_DESCRIPTION_LENGTH = 255;
export const MAX_OWNER_LENGTH = 255;
export const MAX_ALLOWLIST_SIZE = 100;

/** The fields of a flag that an admin can set. */
export interface FlagInput {
  name: string;
  enabled: boolean;
  description: string;
  owner: string;
  /** Epoch milliseconds after which the flag should be gone, or null. */
  removeBy: number | null;
  /** False keeps the flag off the unauthenticated endpoint. */
  isPublic: boolean;
  rolloutPercent: number;
  /** Uids for whom an enabled flag is always on. */
  allowlist: string[];
}

export type FlagInputResult =
  | { ok: true; value: FlagInput }
  | { ok: false; error: string };

const fail = (error: string): FlagInputResult => ({ ok: false, error });

function parseText(
  field: string,
  raw: unknown,
  max: number
): { text: string } | { error: string } {
  if (raw === undefined || raw === null) {
    return { text: '' };
  }
  if (typeof raw !== 'string') {
    return { error: `${field} must be a string` };
  }
  const text = raw.trim();
  if (text.length > max) {
    return { error: `${field} exceeds maximum length of ${max} characters` };
  }
  return { text };
}

/** Trims and lowercases a flag name. Returns an error for an invalid one. */
export function parseFlagName(
  raw: unknown
): { name: string } | { error: string } {
  if (typeof raw !== 'string' || raw.trim().length === 0) {
    return { error: 'name must be a non-empty string' };
  }
  const name = raw.trim().toLowerCase();
  if (name.length > MAX_NAME_LENGTH) {
    return {
      error: `name exceeds maximum length of ${MAX_NAME_LENGTH} characters`,
    };
  }
  if (!FLAG_NAME_RE.test(name)) {
    return {
      error:
        'name must be lowercase alphanumeric segments separated by "-" or "."',
    };
  }
  return { name };
}

/**
 * Validates and normalizes an admin's flag input. Optional fields that are
 * absent get the values of a plain on/off flag: public, 100% rollout, no
 * allowlist, no owner and no remove-by date.
 */
export function parseFlagInput(body: unknown): FlagInputResult {
  const raw = (body ?? {}) as Record<string, unknown>;

  const parsedName = parseFlagName(raw.name);
  if ('error' in parsedName) {
    return fail(parsedName.error);
  }

  if (typeof raw.enabled !== 'boolean') {
    return fail('enabled must be a boolean');
  }

  const description = parseText(
    'description',
    raw.description,
    MAX_DESCRIPTION_LENGTH
  );
  if ('error' in description) {
    return fail(description.error);
  }

  const owner = parseText('owner', raw.owner, MAX_OWNER_LENGTH);
  if ('error' in owner) {
    return fail(owner.error);
  }

  const removeBy = raw.removeBy ?? null;
  if (
    removeBy !== null &&
    (typeof removeBy !== 'number' ||
      !Number.isInteger(removeBy) ||
      removeBy <= 0)
  ) {
    return fail('removeBy must be a timestamp in milliseconds or null');
  }

  const isPublic = raw.isPublic ?? true;
  if (typeof isPublic !== 'boolean') {
    return fail('isPublic must be a boolean');
  }

  const rolloutPercent = raw.rolloutPercent ?? 100;
  if (
    typeof rolloutPercent !== 'number' ||
    !Number.isInteger(rolloutPercent) ||
    rolloutPercent < 0 ||
    rolloutPercent > 100
  ) {
    return fail('rolloutPercent must be an integer from 0 to 100');
  }

  const rawAllowlist = raw.allowlist ?? [];
  if (
    !Array.isArray(rawAllowlist) ||
    !rawAllowlist.every((uid) => typeof uid === 'string')
  ) {
    return fail('allowlist must be an array of uids');
  }
  const allowlist = [
    ...new Set(rawAllowlist.map((uid: string) => uid.trim().toLowerCase())),
  ];
  if (allowlist.length > MAX_ALLOWLIST_SIZE) {
    return fail(`allowlist exceeds maximum of ${MAX_ALLOWLIST_SIZE} uids`);
  }
  const badUid = allowlist.find((uid) => !UID_RE.test(uid));
  if (badUid !== undefined) {
    return fail(`allowlist entry "${badUid}" is not a 32 character hex uid`);
  }

  return {
    ok: true,
    value: {
      name: parsedName.name,
      enabled: raw.enabled,
      description: description.text,
      owner: owner.text,
      removeBy,
      isPublic,
      rolloutPercent,
      allowlist,
    },
  };
}
