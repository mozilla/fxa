/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { BaseAuthModel } from './base-auth';

/** The fields of a flag that an admin sets. */
export interface FeatureFlagFields {
  name: string;
  enabled: boolean;
  description: string;
  owner: string;
  removeBy: number | null;
  isPublic: boolean;
  rolloutPercent: number;
  allowlist: string[];
}

export interface FeatureFlagRow extends FeatureFlagFields {
  createdAt: number;
  updatedAt: number;
  updatedBy: string;
}

export type FeatureFlagHistoryAction = 'create' | 'update' | 'delete';

export interface FeatureFlagHistoryRow {
  id: number;
  name: string;
  action: FeatureFlagHistoryAction;
  /** The flag before the change. Null for a create. */
  before: FeatureFlagFields | null;
  /** The flag after the change. Null for a delete. */
  after: FeatureFlagFields | null;
  changedAt: number;
  changedBy: string;
}

const FLAG_TABLE = 'featureFlags';
const HISTORY_TABLE = 'featureFlagHistory';
const FLAG_COLUMNS = [
  'name',
  'enabled',
  'description',
  'owner',
  'removeBy',
  'isPublic',
  'rolloutPercent',
  'allowlist',
  'createdAt',
  'updatedAt',
  'updatedBy',
];
export const MAX_HISTORY_LIMIT = 200;

// Set from host config at boot; reads throw until it is.
let cacheTtlMs: number | undefined;
let cachedFlags: FeatureFlagRow[] | null = null;
let cacheExpiresAt = 0;
let inflight: Promise<FeatureFlagRow[]> | null = null;

function parseJson<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== 'string' || raw === '') {
    return fallback;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** MySQL hands back TINYINT(1) as 0/1; normalize to booleans at the boundary. */
function toRow(raw: any): FeatureFlagRow {
  return {
    name: raw.name,
    enabled: !!raw.enabled,
    description: raw.description ?? '',
    owner: raw.owner ?? '',
    removeBy: raw.removeBy === null ? null : Number(raw.removeBy),
    isPublic: !!raw.isPublic,
    rolloutPercent: Number(raw.rolloutPercent),
    allowlist: parseJson<string[]>(raw.allowlist, []),
    createdAt: Number(raw.createdAt),
    updatedAt: Number(raw.updatedAt),
    updatedBy: raw.updatedBy,
  };
}

function toFields(row: FeatureFlagRow): FeatureFlagFields {
  return {
    name: row.name,
    enabled: row.enabled,
    description: row.description,
    owner: row.owner,
    removeBy: row.removeBy,
    isPublic: row.isPublic,
    rolloutPercent: row.rolloutPercent,
    allowlist: row.allowlist,
  };
}

function toHistoryRow(raw: any): FeatureFlagHistoryRow {
  return {
    id: Number(raw.id),
    name: raw.name,
    action: raw.action,
    before: parseJson<FeatureFlagFields | null>(raw.beforeState, null),
    after: parseJson<FeatureFlagFields | null>(raw.afterState, null),
    changedAt: Number(raw.changedAt),
    changedBy: raw.changedBy,
  };
}

export class FeatureFlag extends BaseAuthModel {
  public static tableName = FLAG_TABLE;
  public static idColumn = 'name';

  name!: string;
  enabled!: boolean;
  description!: string;
  owner!: string;
  removeBy!: number | null;
  isPublic!: boolean;
  rolloutPercent!: number;
  allowlist!: string[];
  createdAt!: number;
  updatedAt!: number;
  updatedBy!: string;

  /**
   * Sets how long reads are served from the in-process cache. The host passes
   * its config value once at boot so the TTL is tunable without a deploy. A
   * TTL of 0 reads through to the database on every call.
   */
  static setCacheTtlMs(ms: number): void {
    cacheTtlMs = ms;
    FeatureFlag.invalidateCache();
  }

  /** Every flag with its metadata. Bypasses the cache. */
  static async findAll(): Promise<FeatureFlagRow[]> {
    const rows = await FeatureFlag.knex()(FLAG_TABLE)
      .select(FLAG_COLUMNS)
      .orderBy('name', 'asc');
    return rows.map(toRow);
  }

  /**
   * Creates the flag, or overwrites every field of an existing one, and
   * records the change in the history table in the same transaction.
   */
  static async upsert(
    flag: FeatureFlagFields,
    updatedBy: string
  ): Promise<void> {
    const now = Date.now();
    await FeatureFlag.knex().transaction(async (txn) => {
      const existing = await txn(FLAG_TABLE)
        .select(FLAG_COLUMNS)
        .where({ name: flag.name })
        .forUpdate()
        .first();
      const stored = {
        ...flag,
        allowlist: JSON.stringify(flag.allowlist),
        updatedAt: now,
        updatedBy,
      };
      if (existing) {
        const { name, ...changes } = stored;
        await txn(FLAG_TABLE).where({ name }).update(changes);
      } else {
        await txn(FLAG_TABLE).insert({ ...stored, createdAt: now });
      }
      await txn(HISTORY_TABLE).insert({
        name: flag.name,
        action: existing ? 'update' : 'create',
        beforeState: existing
          ? JSON.stringify(toFields(toRow(existing)))
          : null,
        afterState: JSON.stringify(flag),
        changedAt: now,
        changedBy: updatedBy,
      });
    });
    FeatureFlag.invalidateCache();
  }

  /** Deletes the flag and records the delete. False if there was no flag. */
  static async remove(name: string, removedBy: string): Promise<boolean> {
    const removed = await FeatureFlag.knex().transaction(async (txn) => {
      const existing = await txn(FLAG_TABLE)
        .select(FLAG_COLUMNS)
        .where({ name })
        .forUpdate()
        .first();
      if (!existing) {
        return false;
      }
      await txn(FLAG_TABLE).where({ name }).delete();
      await txn(HISTORY_TABLE).insert({
        name,
        action: 'delete',
        beforeState: JSON.stringify(toFields(toRow(existing))),
        afterState: null,
        changedAt: Date.now(),
        changedBy: removedBy,
      });
      return true;
    });
    FeatureFlag.invalidateCache();
    return removed;
  }

  /**
   * The most recent changes, newest first. With a name, only the changes of
   * that flag, which includes flags that are now deleted.
   */
  static async findHistory(
    opts: { name?: string; limit?: number } = {}
  ): Promise<FeatureFlagHistoryRow[]> {
    const limit = Math.min(Math.max(opts.limit ?? 50, 1), MAX_HISTORY_LIMIT);
    const query = FeatureFlag.knex()(HISTORY_TABLE)
      .select(
        'id',
        'name',
        'action',
        'beforeState',
        'afterState',
        'changedAt',
        'changedBy'
      )
      .orderBy('id', 'desc')
      .limit(limit);
    if (opts.name) {
      query.where({ name: opts.name });
    }
    return (await query).map(toHistoryRow);
  }

  static invalidateCache(): void {
    cachedFlags = null;
    cacheExpiresAt = 0;
  }

  /**
   * Every flag, served from an in-process cache.
   *
   * The cache is per-process and writes land in a different process (the admin
   * server), so a flip takes up to one TTL to reach any given auth-server pod,
   * plus skew between pods. Size the TTL against how fast a flip must land.
   */
  static async getCachedFlags(): Promise<FeatureFlagRow[]> {
    if (cacheTtlMs === undefined) {
      throw new Error(
        'FeatureFlag cache TTL is not configured; call setCacheTtlMs at boot'
      );
    }
    let flags = cachedFlags;
    if (!flags || Date.now() >= cacheExpiresAt) {
      // Concurrent callers share one query. If it fails, keep serving the last
      // good flags and retry after a TTL; with no prior flags, the error surfaces.
      const query = (inflight ??= FeatureFlag.findAll().finally(() => {
        inflight = null;
      }));
      try {
        flags = cachedFlags = await query;
      } catch (err) {
        if (!flags) throw err;
      }
      cacheExpiresAt = Date.now() + cacheTtlMs;
    }

    return flags;
  }
}
