/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import { readdirSync, readFileSync } from 'fs';
import Redis, { RedisOptions } from 'ioredis';
import * as Sentry from '@sentry/node';
import { basename, extname, resolve } from 'path';
import { StatsD } from 'hot-shots';

import type { ILogger } from '@fxa/shared/log';
import { LUA_SCRIPTS } from './lua-scripts';
import { AccessToken as AccessToken } from './models/auth/access-token';
import { RefreshTokenMetadata } from './models/auth/refresh-token-meta-data';

import opentelemetry from '@opentelemetry/api';
const tracer = opentelemetry.trace.getTracer('redis-tracer');
const hex = (v: Buffer | string): string =>
  Buffer.isBuffer(v) ? v.toString('hex') : v;

export type Config = {
  enabled?: boolean;
  enableMetrics?: boolean;
  prefix?: string;
  recordLimit?: number;
  maxttl?: number | string;
  timeoutMs?: number;
  pruneSessionTokensServerSide?: boolean;
  touchSessionTokenServerSide?: boolean;
  storageMode?: SessionTokenStorageMode;
} & RedisOptions;

export type SessionTokenStorageMode = 'blob' | 'dualWrite' | 'hash' | 'migrate';

interface ICustomRedisCache {
  getAccessToken(uid: string): Promise<any>;
  getAccessTokens(uid: string): Promise<any>;
  pruneSessionTokens(uid: string, tokenIds: string): Promise<any>;
  touchSessionToken(uid: string, token: any): Promise<any>;
}

// Packing scheme written by packSessionToken; see
// https://github.com/mozilla/fxa-auth-server/pull/2254
const SESSION_TOKEN_PROPERTIES = [
  'lastAccessTime',
  'location',
  'uaBrowser',
  'uaBrowserVersion',
  'uaOS',
  'uaOSVersion',
  'uaDeviceType',
  'uaFormFactor',
];
const SESSION_TOKEN_LOCATION_PROPERTIES = [
  'city',
  'state',
  'stateCode',
  'country',
  'countryCode',
];

function unpackArray(keys: string[], values: unknown[]) {
  const result: Record<string, unknown> = {};
  keys.forEach((key, i) => {
    if (values[i] !== undefined) result[key] = values[i];
  });
  return result;
}

// Trailing undefined entries are dropped, as Lua drops trailing nils.
function packArray(values: unknown[]) {
  while (values.length && values[values.length - 1] === undefined) {
    values.pop();
  }
  return values;
}

// Throws if the blob is not a JSON object.
function parseSessionTokens(value: string | null): Record<string, unknown> {
  if (!value) return {};
  const tokens = JSON.parse(value);
  if (tokens === null || typeof tokens !== 'object') {
    throw new Error('session token blob is not an object');
  }
  return tokens;
}

/**
 * Packs a session-token update into the stored array format. A field that is
 * missing, null or false in `update` keeps its value from `oldPacked`.
 */
export function packSessionToken(
  update: Record<string, unknown>,
  oldPacked: unknown
) {
  const old = Array.isArray(oldPacked) ? oldPacked : [];
  return packArray(
    SESSION_TOKEN_PROPERTIES.map((name, i) => {
      const value = update[name];
      if (name === 'location' && value !== null && typeof value === 'object') {
        const location = value as Record<string, unknown>;
        return packArray(
          SESSION_TOKEN_LOCATION_PROPERTIES.map((key) => location[key])
        );
      }
      return value == null || value === false ? old[i] : value;
    })
  );
}

/**
 * Expands a stored session-token blob into `{ [tokenId]: token }`.
 * Entries that are not packed arrays pass through unchanged.
 * Throws if the blob is not a JSON object.
 */
export function unpackSessionTokens(value: string | null) {
  const tokens = parseSessionTokens(value);
  const result: Record<string, unknown> = {};
  for (const [id, values] of Object.entries(tokens)) {
    if (!Array.isArray(values)) {
      result[id] = values;
      continue;
    }
    const token = unpackArray(SESSION_TOKEN_PROPERTIES, values);
    if (Array.isArray(token.location)) {
      token.location = unpackArray(
        SESSION_TOKEN_LOCATION_PROPERTIES,
        token.location
      );
    }
    result[id] = token;
  }
  return result;
}

const SESSION_TOKEN_UA_PROPERTIES = SESSION_TOKEN_PROPERTIES.slice(2);

const sessionTokenHashKey = (uid: string) => `sessionTokens:${uid}`;

/**
 * Hash fields for one session-token update, as a flat [field, value, ...]
 * list: `<id>` holds the packed UA, `<id>:t` lastAccessTime and `<id>:l` the
 * packed location. A part the update does not carry gets no field, so its
 * stored value is kept.
 */
export function sessionTokenHashFields(update: Record<string, unknown>) {
  const { id, lastAccessTime, location } = update;
  const pack = (keys: string[], source: Record<string, unknown>) =>
    packArray(
      keys.map((key) => {
        const value = source[key];
        return value == null || value === false ? undefined : value;
      })
    );
  const fields: string[] = [];
  const ua = pack(SESSION_TOKEN_UA_PROPERTIES, update);
  if (ua.length) {
    fields.push(`${id}`, JSON.stringify(ua));
  }
  if (lastAccessTime) {
    fields.push(`${id}:t`, `${lastAccessTime}`);
  }
  if (location !== null && typeof location === 'object') {
    const packed = pack(
      SESSION_TOKEN_LOCATION_PROPERTIES,
      location as Record<string, unknown>
    );
    if (packed.length) {
      fields.push(`${id}:l`, JSON.stringify(packed));
    }
  }
  return fields;
}

/**
 * Expands a session-token hash into `{ [tokenId]: token }`. Null entries and
 * fields that do not parse are left out, so they never mask a blob value.
 */
export function unpackSessionTokenHash(hash: Record<string, string>) {
  const tokens: Record<string, Record<string, unknown>> = {};
  const unpack = (keys: string[], value: string) => {
    const result: Record<string, unknown> = {};
    const values = JSON.parse(value);
    keys.forEach((key, i) => {
      if (values[i] != null) result[key] = values[i];
    });
    return result;
  };
  for (const [field, value] of Object.entries(hash)) {
    const [id, part] = field.split(':');
    const token = (tokens[id] ??= {});
    try {
      if (part === 't') {
        token.lastAccessTime = Number(value);
      } else if (part === 'l') {
        token.location = unpack(SESSION_TOKEN_LOCATION_PROPERTIES, value);
      } else {
        Object.assign(token, unpack(SESSION_TOKEN_UA_PROPERTIES, value));
      }
    } catch {
      // The other fields of the token are still usable.
    }
  }
  return tokens;
}

/**
 * Lays hash tokens over blob tokens, property by property, keeping the later
 * lastAccessTime of the two.
 */
export function mergeSessionTokenStores(
  blobTokens: Record<string, unknown>,
  hashTokens: Record<string, Record<string, unknown>>
) {
  const result: Record<string, unknown> = { ...blobTokens };
  for (const [id, token] of Object.entries(hashTokens)) {
    const old = blobTokens[id];
    const base: Record<string, unknown> =
      old !== null && typeof old === 'object'
        ? (old as Record<string, unknown>)
        : {};
    const merged = { ...base, ...token };
    if (
      (base['lastAccessTime'] as number) > (token['lastAccessTime'] as number)
    ) {
      merged['lastAccessTime'] = base['lastAccessTime'];
    }
    result[id] = merged;
  }
  return result;
}

// Type guard for ICustomRedisCache
function isCustomRedisCache(redis: any): redis is Redis & ICustomRedisCache {
  if (
    'getAccessToken' in redis &&
    'getAccessTokens' in redis &&
    'pruneSessionTokens' in redis &&
    'touchSessionToken' in redis
  ) {
    return true;
  }
  return false;
}

const TOUCH_SESSION_TOKEN_ATTEMPTS = 3;

export class RedisShared {
  public readonly redis: Redis & ICustomRedisCache;
  // WATCH state is per connection, so prunes share their own connection, one at a time.
  private pruneRedis?: Redis;
  private pruning = false;
  // WATCH is per connection and any EXEC clears it, so touches run one at a
  // time on their own connection.
  private touchRedis?: Redis;
  private touchQueue: Promise<unknown> = Promise.resolve();

  protected get keyPrefix() {
    return this.config.keyPrefix;
  }
  protected get recordLimit() {
    return this.config.recordLimit;
  }
  protected get maxttl() {
    return this.config.maxttl;
  }
  protected get timeoutMs() {
    return this.config.timeoutMs || 1000;
  }
  protected get storageMode(): SessionTokenStorageMode {
    return this.config.storageMode ?? 'dualWrite';
  }

  constructor(
    protected readonly config: Config,
    protected readonly log?: ILogger,
    protected readonly metrics?: StatsD
  ) {
    if (!config.keyPrefix && config.prefix) {
      config.keyPrefix = config.prefix;
    }

    const redis = new Redis(config);

    // Listen to all client events
    redis.on('connect', () => {
      this.metrics?.increment('redis.connect');
    });

    redis.on('ready', () => {
      this.metrics?.increment('redis.ready');
    });

    redis.on('error', (err) => {
      this.metrics?.increment('redis.error');
      log?.error('RedisShared', {
        msg: `RedisShared: Redis error encountered ${err}`,
        host: config.host,
        port: config.port,
        error: err,
      });
    });

    redis.on('close', () => {
      this.metrics?.increment('redis.close');
    });

    redis.on('reconnecting', () => {
      this.metrics?.increment('redis.reconnecting');
    });

    redis.on('end', () => {
      this.metrics?.increment('redis.end');
    });

    // Applies custom scripts which are turned into methods on
    // the redis object.
    for (const [scriptName, lua] of Object.entries(LUA_SCRIPTS)) {
      const [name, numberOfKeys] = scriptName.split('_');
      redis.defineCommand(name, { lua, numberOfKeys: +numberOfKeys });
    }

    // Invoke type guard to make sure custom scripts were loaded
    // properly. Fail hard otherwise.
    if (isCustomRedisCache(redis)) {
      this.redis = redis;
    } else {
      this.log?.warn('RedisShared', {
        msg: 'RedisShared: Missing scripts to fully define a customized redis instance.',
      });
      throw new Error(
        'Missing scripts to fully define a customized redis instance.'
      );
    }
  }

  protected defineCommands(redis: Redis, directory: string) {
    this.getScriptNames(directory).forEach((name: string) =>
      this.defineCommand(redis, name, directory)
    );
  }

  protected resolveInMs(
    cancel: Promise<any>,
    ms: number,
    value?: any
  ): Promise<any> {
    return new Promise((resolve) =>
      this.cacellableAction(() => resolve(value), ms, cancel)
    );
  }

  protected async rejectInMs(
    cancel: Promise<any>,
    ms: number,
    err = new Error('redis timeout')
  ) {
    return new Promise((_, reject) =>
      this.cacellableAction(() => reject(err), ms, cancel)
    );
  }

  protected cacellableAction(cb: () => void, ms: number, cancel: Promise<any>) {
    const id = setTimeout(cb, ms);
    cancel.then(() => clearTimeout(id));
  }

  private defineCommand(redis: Redis, scriptName: string, directory: string) {
    const [name, numberOfKeys] = scriptName.split('_');

    redis.defineCommand(name, {
      lua: this.readScript(directory, scriptName),
      numberOfKeys: +numberOfKeys,
    });
  }

  private readScript(directory: string, name: string) {
    return readFileSync(resolve(directory, `${name}.lua`), {
      encoding: 'utf8',
    });
  }

  private getScriptNames(directory: string) {
    const dir = resolve(directory);
    const scriptNames = readdirSync(dir, { withFileTypes: true })
      .filter(
        (dirent: any) => dirent.isFile() && extname(dirent.name) === '.lua'
      )
      .map((dirent: any) => basename(dirent.name, '.lua'));

    return scriptNames;
  }

  async close() {
    try {
      await this.pruneRedis?.quit();
    } catch (error) {
      // Stops the reconnect loop of a prune connection that cannot QUIT.
      this.pruneRedis?.disconnect();
      this.log?.error('RedisShared', {
        msg: 'RedisShared: prune connection quit failed',
        error,
      });
    } finally {
      await Promise.all([this.redis.quit(), this.touchRedis?.quit()]);
    }
  }

  async del(key: string): Promise<number | undefined> {
    const result = await this.redis.del(key);
    return result;
  }

  async getRefreshTokens(uid: Buffer | string) {
    this.metrics?.increment('redis.getRefreshTokens');
    const span = tracer.startSpan('redis.getRefreshTokens');
    try {
      const p1 = this.redis.hgetall(hex(uid));
      const p2 = this.resolveInMs(p1, this.timeoutMs, {});
      const tokens = await Promise.race([p1, p2]);
      span.setAttribute(
        'redis.getRefreshTokens.tokens.length',
        Object.keys(tokens).length
      );
      this.metrics?.histogram(
        'redis.getRefreshTokens.tokens.length',
        Object.keys(tokens).length
      );
      for (const id of Object.keys(tokens)) {
        tokens[id] = RefreshTokenMetadata.parse(tokens[id]);
      }
      return tokens;
    } catch (e) {
      this.metrics?.increment('redis.getRefreshTokens.error');
      this.log?.error('RedisShared', { error: e });
      return {};
    } finally {
      span.end();
    }
  }

  /** Removes the session token cache of an account, in both formats. */
  async deleteSessionTokens(uid: string) {
    return this.redis.del(uid, sessionTokenHashKey(uid));
  }

  async pruneSessionTokens(uid: string, tokenIds: string[] = []) {
    this.metrics?.increment('redis.pruneSessionTokens');
    // Both stores are pruned in every storage mode, so a mode change or a
    // rollback never finds entries the other format left behind.
    const [hash, blob] = await Promise.allSettled([
      this.pruneSessionTokenHash(uid, tokenIds),
      this.pruneSessionTokenBlob(uid, tokenIds),
    ]);
    if (blob.status === 'rejected') {
      throw blob.reason;
    }
    if (hash.status === 'rejected') {
      throw hash.reason;
    }
    return blob.value;
  }

  private async pruneSessionTokenHash(uid: string, tokenIds: string[]) {
    if (tokenIds.length === 0) {
      return 0;
    }
    try {
      const p1 = this.redis.hdel(
        sessionTokenHashKey(uid),
        ...tokenIds.flatMap((id) => [id, `${id}:t`, `${id}:l`])
      );
      // See claimLastAccessTimeWrite: the cancel promise must not reject.
      const p2 = this.rejectInMs(
        p1.catch(() => undefined),
        this.timeoutMs
      );
      return await Promise.race([p1, p2]);
    } catch (error) {
      this.metrics?.increment('redis.pruneSessionTokens.hash.error');
      this.log?.error('RedisShared', {
        msg: 'RedisShared: pruneSessionTokens failed on the hash',
        error,
      });
      throw error;
    }
  }

  private async pruneSessionTokenBlob(uid: string, tokenIds: string[]) {
    if (this.config.pruneSessionTokensServerSide === false) {
      return this.pruneSessionTokensWithLua(uid, tokenIds);
    }
    // A busy connection or a conflict skips the prune, and an error rejects.
    // The entries left behind are removed the next time db.sessions reads the
    // account.
    if (this.pruning) {
      this.metrics?.increment('redis.pruneSessionTokens.skipped');
      return;
    }
    const span = tracer.startSpan('redis.pruneSessionTokens');
    this.pruning = true;
    try {
      if (!this.pruneRedis) {
        // WATCH belongs to a connection, and any EXEC on that connection clears
        // it. On the shared connection, another caller's MULTI/EXEC landing
        // between our WATCH and EXEC would drop the watch and let a stale write
        // through. duplicate() opens a separate connection with the same
        // options, key prefix included, so WATCH and touches use the same key.
        // commandTimeout bounds each command, so a hung prune releases
        // `pruning` instead of leaving every later prune skipped.
        this.pruneRedis = this.redis.duplicate({
          commandTimeout: this.timeoutMs,
          // A replay after a reconnect would send MULTI/EXEC without the WATCH.
          autoResendUnfulfilledCommands: false,
        });
        // Logged, not sent to Sentry: ioredis emits this on every failed
        // reconnect, so an outage would flood Sentry.
        this.pruneRedis.on('error', (error) => {
          this.metrics?.increment('redis.pruneSessionTokens.connectionError');
          this.log?.error('RedisShared', {
            msg: 'RedisShared: prune connection error',
            error,
          });
        });
      }
      const redis = this.pruneRedis;
      await redis.watch(uid);
      const value = await redis.get(uid);
      let tokens: Record<string, unknown>;
      let unparseable = false;
      try {
        tokens = parseSessionTokens(value);
      } catch (error) {
        // Treated as holding no tokens, so the blob is deleted below.
        this.metrics?.increment('redis.pruneSessionTokens.unparseable');
        Sentry.captureException(error);
        tokens = {};
        unparseable = true;
      }

      // Prune unneeded tokens
      const cached = Object.keys(tokens).length;
      for (const id of tokenIds) {
        delete tokens[id];
      }
      const remaining = Object.keys(tokens).length;

      // Session creation prunes an id that is never cached, so most prunes
      // remove nothing. Those release the WATCH instead of rewriting the blob.
      if (!unparseable && remaining === cached) {
        redis.unwatch().catch(() => {});
        this.metrics?.increment('redis.pruneSessionTokens.noop');
        return;
      }

      // WATCH only applies to EXEC, so the write must go through MULTI/EXEC
      // even though it is a single command; a bare SET would ignore the WATCH.
      const tx = redis.multi();
      if (remaining === 0) {
        tx.del(uid);
      } else {
        tx.set(uid, JSON.stringify(tokens));
      }
      // EXEC resolves null when another client changed the key after WATCH.
      const results = await tx.exec();
      if (!results) {
        this.metrics?.increment('redis.pruneSessionTokens.conflict');
        return;
      }
      const [err, result] = results[0];
      if (err) {
        throw err;
      }
      this.metrics?.increment('redis.pruneSessionTokens.success');
      return result;
    } catch (error) {
      // A stale WATCH would abort the next prune's EXEC.
      this.pruneRedis?.unwatch().catch(() => {});
      this.metrics?.increment('redis.pruneSessionTokens.error');
      // Logged, not sent to Sentry: a Redis outage fails every prune.
      this.log?.error('RedisShared', {
        msg: 'RedisShared: pruneSessionTokens failed',
        error,
      });
      // Rejects, as the Lua prune does, so callers can count the failure.
      throw error;
    } finally {
      this.pruning = false;
      span.end();
    }
  }

  // The earlier prune, kept so the flag can switch back to it.
  private async pruneSessionTokensWithLua(uid: string, tokenIds: string[]) {
    const span = tracer.startSpan('redis.pruneSessionTokens');
    try {
      const p1 = this.redis.pruneSessionTokens(uid, JSON.stringify(tokenIds));
      // See claimLastAccessTimeWrite: the cancel promise must not reject.
      const p2 = this.rejectInMs(
        p1.catch(() => undefined),
        this.timeoutMs
      );
      return await Promise.race([p1, p2]);
    } finally {
      span.end();
    }
  }

  async pruneRefreshTokens(
    uid: Buffer | string,
    tokenIdsToPrune: Buffer[] | string[]
  ) {
    this.metrics?.increment('redis.pruneRefreshTokens');
    const span = tracer.startSpan('redis.pruneRefreshTokens');
    const p1 = this.redis.hdel(hex(uid), ...tokenIdsToPrune.map((v) => hex(v)));
    const p2 = this.resolveInMs(p1, this.timeoutMs);
    const result = await Promise.race([p1, p2]);
    span.end();
    return result;
  }

  async getSessionTokens(uid: string) {
    this.metrics?.increment('redis.getSessionTokens');
    const span = tracer.startSpan('redis.getSessionTokens');
    try {
      const mode = this.storageMode;
      const p1 = Promise.all([
        this.redis.get(uid),
        mode === 'blob'
          ? {}
          : this.redis.hgetall(sessionTokenHashKey(uid)).catch((error) => {
              this.metrics?.increment('redis.getSessionTokens.hash.error');
              this.log?.error('RedisShared', {
                msg: 'RedisShared: getSessionTokens failed on the hash',
                error,
              });
              return {};
            }),
      ]);
      // See claimLastAccessTimeWrite: the cancel promise must not reject.
      const p2 = this.rejectInMs(
        p1.catch(() => undefined),
        this.timeoutMs
      );
      const [value, hash] = (await Promise.race([p1, p2])) as [
        string | null,
        Record<string, string>,
      ];
      const hashTokens = unpackSessionTokenHash(hash);

      if (value && value.length > 0) {
        span.setAttribute('redis.getSessionTokens.tokens.length', value.length);
        this.metrics?.histogram(
          'redis.getSessionTokens.tokens.length',
          value.length
        );
      }
      try {
        const blobTokens = unpackSessionTokens(value);
        this.metrics?.increment('redis.getSessionTokens.unpack.success');
        if (mode === 'blob') {
          return blobTokens;
        }
        if (value) {
          this.metrics?.increment('redis.getSessionTokens.legacyBlob');
          if (mode === 'migrate') {
            this.migrateSessionTokenBlob(uid, blobTokens, hashTokens);
          }
        }
        return mergeSessionTokenStores(blobTokens, hashTokens);
      } catch (e) {
        this.metrics?.increment('redis.getSessionTokens.unpack.err');
        this.log?.error('RedisShared', {
          msg: 'RedisShared: deleting unparseable session token blob',
          error: e,
        });
        this.redis.del(uid).catch(() => {});
        return hashTokens;
      }
    } catch (e) {
      this.metrics?.increment('redis.getSessionTokens.error');
      this.log?.error('RedisShared', {
        error: e,
      });
      return {};
    } finally {
      span.end();
    }
  }

  // Not awaited by the read that triggers it. HSETNX keeps what the hash
  // already holds, except a lastAccessTime the blob has later, and the blob
  // goes in the same transaction as the copy.
  private migrateSessionTokenBlob(
    uid: string,
    blobTokens: Record<string, unknown>,
    hashTokens: Record<string, Record<string, unknown>>
  ) {
    const key = sessionTokenHashKey(uid);
    const tx = this.redis.multi();
    for (const [id, token] of Object.entries(blobTokens)) {
      if (token === null || typeof token !== 'object') {
        continue;
      }
      const fields = sessionTokenHashFields({ ...token, id });
      const blobIsLater =
        ((token as Record<string, unknown>)['lastAccessTime'] as number) >
        (hashTokens[id]?.['lastAccessTime'] as number);
      for (let i = 0; i < fields.length; i += 2) {
        if (blobIsLater && fields[i] === `${id}:t`) {
          tx.hset(key, fields[i], fields[i + 1]);
        } else {
          tx.hsetnx(key, fields[i], fields[i + 1]);
        }
      }
    }
    tx.del(uid);
    tx.exec().then(
      () => {
        this.metrics?.increment('redis.getSessionTokens.legacyBlob.migrated');
      },
      (error) => {
        this.metrics?.increment('redis.getSessionTokens.legacyBlob.error');
        this.log?.error('RedisShared', {
          msg: 'RedisShared: session token blob migration failed',
          error,
        });
      }
    );
  }

  async getAccessTokens(uid: Buffer | string) {
    this.metrics?.increment('redis.getAccessTokens');
    const span = tracer.startSpan('redis.getAccessTokens');
    try {
      const values = await this.redis.getAccessTokens(hex(uid));

      if (values?.length) {
        span.setAttribute('redis.getAccessTokens.tokens.length', values.length);
        this.metrics?.histogram(
          'redis.getAccessTokens.tokens.length',
          values.length
        );
      }
      return values.map((v: string) => AccessToken.parse(v));
    } catch (e) {
      this.log?.error('RedisShared', {
        error: e,
      });
      return [];
    } finally {
      span.end();
    }
  }

  async getAccessToken(uid: Buffer | string) {
    this.metrics?.increment('redis.getAccessToken');
    const span = tracer.startSpan('redis.getAccessToken');
    try {
      const value = await this.redis.getAccessToken(hex(uid));
      if (value) return AccessToken.parse(value);
    } catch (e) {
      this.log?.error('RedisShared', {
        error: e,
      });
    } finally {
      span.end();
    }

    return null;
  }

  /**
   * Resolves true if no other lastAccessTime write for this token has been
   * claimed in the last `seconds`. Resolves false on timeout or error, so
   * callers skip the write when Redis is struggling.
   */
  async claimLastAccessTimeWrite(tokenId: string, seconds: number) {
    try {
      const p1 = this.redis.set(
        `lastAccessTime:${tokenId}`,
        1,
        'EX',
        seconds,
        'NX'
      );
      // resolveInMs chains .then on its cancel promise; a rejecting one would
      // surface as an unhandled rejection.
      const p2 = this.resolveInMs(
        p1.catch(() => undefined),
        this.timeoutMs,
        null
      );
      return (await Promise.race([p1, p2])) === 'OK';
    } catch (e) {
      this.log?.error('RedisShared', { error: e });
      return false;
    }
  }

  async touchSessionToken(uid: string, token: any) {
    this.metrics?.increment('redis.touchSessionToken');
    const span = tracer.startSpan('redis.touchSessionToken');
    // remove keys with null values
    const json = JSON.stringify(token, (k, v) => (v == null ? undefined : v));
    span.setAttribute('redis.touchSessionToken.json.size', json.length);
    const mode = this.storageMode;
    try {
      if (mode === 'blob') {
        return await this.touchSessionTokenBlob(uid, json);
      }
      const hashWrite = this.touchSessionTokenHash(uid, JSON.parse(json));
      if (mode !== 'dualWrite') {
        return await hashWrite;
      }
      // The blob is what a rolled-back release reads, so its outcome is the
      // one reported. A failed hash write is counted and does not reject.
      const [result] = await Promise.all([
        this.touchSessionTokenBlob(uid, json),
        hashWrite.catch((error) => {
          this.metrics?.increment('redis.touchSessionToken.hash.error');
          this.log?.error('RedisShared', {
            msg: 'RedisShared: touchSessionToken failed on the hash',
            error,
          });
        }),
      ]);
      return result;
    } finally {
      span.end();
    }
  }

  private async touchSessionTokenHash(
    uid: string,
    update: Record<string, unknown>
  ) {
    const fields = sessionTokenHashFields(update);
    if (fields.length === 0) {
      return 0;
    }
    const p1 = this.redis.hset(sessionTokenHashKey(uid), ...fields);
    // See claimLastAccessTimeWrite: the cancel promise must not reject.
    const p2 = this.resolveInMs(
      p1.catch(() => undefined),
      this.timeoutMs
    );
    return Promise.race([p1, p2]);
  }

  private async touchSessionTokenBlob(uid: string, json: string) {
    if (this.config.touchSessionTokenServerSide === false) {
      const p1 = this.redis.touchSessionToken(uid, json);
      // See claimLastAccessTimeWrite: the cancel promise must not reject.
      const p2 = this.resolveInMs(
        p1.catch(() => undefined),
        this.timeoutMs
      );
      return Promise.race([p1, p2]);
    }
    const p1 = this.touchQueue.then(() =>
      this.touchSessionTokenInTransaction(uid, JSON.parse(json))
    );
    this.touchQueue = p1.catch(() => undefined);
    const p2 = this.resolveInMs(this.touchQueue, this.timeoutMs);
    return Promise.race([p1, p2]);
  }

  private async touchSessionTokenInTransaction(
    uid: string,
    update: Record<string, unknown> & { id: string }
  ) {
    if (!this.touchRedis) {
      this.touchRedis = this.redis.duplicate();
      this.touchRedis.on('error', (error) => {
        this.metrics?.increment('redis.error');
        this.log?.error('RedisShared', {
          msg: `RedisShared: touch connection error ${error}`,
          host: this.config.host,
          port: this.config.port,
          error,
        });
      });
    }
    const redis = this.touchRedis;
    for (let i = 0; i < TOUCH_SESSION_TOKEN_ATTEMPTS; i++) {
      let tokens;
      try {
        const [, value] = await Promise.all([redis.watch(uid), redis.get(uid)]);
        tokens = parseSessionTokens(value);
      } catch (e) {
        await redis.unwatch().catch(() => undefined);
        throw e;
      }
      tokens[update.id] = packSessionToken(update, tokens[update.id]);
      const result = await redis
        .multi()
        .set(uid, JSON.stringify(tokens))
        .exec();
      // A null result means another client changed the key after WATCH.
      if (result) {
        const [err, reply] = result[0];
        if (err) throw err;
        return reply;
      }
      this.metrics?.increment('redis.touchSessionToken.conflict');
    }
    this.log?.error('RedisShared', {
      msg: 'RedisShared: touchSessionToken gave up after write conflicts',
    });
    return null;
  }
}
