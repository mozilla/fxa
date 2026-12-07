/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto from 'node:crypto';
import type { StatsD } from 'hot-shots';
import * as isA from 'joi';
import { AppError } from '@fxa/accounts/errors';
import { OAUTH_SCOPE_OLD_SYNC } from '@fxa/accounts/oauth';
import type { SecurityEventNames } from '@fxa/shared/db/mysql/legacy/models/auth/security-event';
import type { ConfigType } from '../../config';
import ACCOUNT_DOCS from '../../docs/swagger/account-api';
import type { GleanMetricsType } from '../metrics/glean';
import { sign as signOAuthJwt } from '../oauth/jwt';
import { reportSentryError } from '../sentry';
import { hasPasswordReauth } from '../tokens/session-reauth';
import type {
  AuthLogger,
  AuthRequest,
  SessionTokenAuthCredential,
} from '../types';
import type { Customs, DB } from './passkeys';
import { recordSecurityEvent } from './utils/security-event';
import {
  fetchSyncCredentials,
  readSyncArray,
  readSyncObject,
  syncStorageRequest,
  type SyncCredentials,
} from './utils/sync-storage-client';

/** MFA action the client must have verified; the token scope is `mfa:sync_data`. */
export const SYNC_DATA_MFA_SCOPE = 'sync_data';

/**
 * Tokenserver verifies the assertion with the FxA OAuth JWKs. `typ` and `aud`
 * mark it as a tokenserver-admin credential (its OAuth token path accepts
 * only `typ: at+jwt`, so it cannot double as a Sync access token); `scope`
 * names the one admin operation it authorizes.
 */
export const ADMIN_ASSERTION_TYP = 'tokenserver-admin+jwt';
export const ADMIN_ASSERTION_AUDIENCE = 'urn:mozilla:fxa:tokenserver';
export const DELETE_ASSERTION_SCOPE = 'sync_data:delete';
/** The assertion is used within milliseconds; tokenserver's own cap is 120s. */
const DELETE_ASSERTION_TTL_SEC = 30;
/** Tokenserver bounds the whole delete at 60s; 2s headroom lets its timeout response reach us. */
const REQUEST_TIMEOUT_MS = 62_000;

const CUSTOMS_ACTION = 'syncDataDestroy';
/**
 * Tagged `result:deleted|nothing_to_delete|failed`; failures also carry
 * `reason:timeout|connect|http_<status>|malformed_body`.
 */
const STATSD_METRIC = 'sync_data.destroy';
/** Round-trip time of the tokenserver call, success or not. */
const STATSD_TIMING = 'sync_data.destroy.tokenserver';

/**
 * Tagged `op:collections|records|write|destroy_collection` and
 * `result:ok|failed`; failures also carry `reason:sync_key_mismatch|
 * sync_conflict|timeout|connect|http_<status>|malformed_body|too_large|
 * bad_endpoint|unknown`.
 */
const MANAGE_METRIC = 'sync_data.manage';
/** Matches the header `typ` of the oldsync access tokens Firefox gets. */
const ACCESS_TOKEN_TYP = 'at+JWT';
/** The token is exchanged at tokenserver within milliseconds. */
const ACCESS_TOKEN_TTL_SEC = 30;
/** How long a password re-entry opens the manage routes. */
const MANAGE_REAUTH_MAX_AGE_MS = 15 * 60 * 1000;
/** The settings page writes tombstones to these, and bookmark folders. */
const WRITABLE_COLLECTIONS = [
  'history',
  'passwords',
  'addresses',
  'creditcards',
  'forms',
  'bookmarks',
];
/** A tombstone is under 300 bytes. */
const MAX_TOMBSTONE_BYTES = 512;
/** A bookmark folder lists its children at about 20 bytes each, so this holds about 13,000. */
const MAX_BOOKMARK_BYTES = 256 * 1024;
/** One full bookmark folder, 99 tombstones and the JSON around them. */
const MAX_WRITE_BYTES = 512 * 1024;
/** A delete rewrites only the folders that held the deleted bookmarks. */
const MAX_BOOKMARK_REWRITES = 20;

// Canonical padded base64, as `btoa` writes it.
const isBase64 = (value: unknown): value is string =>
  typeof value === 'string' &&
  Buffer.from(value, 'base64').toString('base64') === value;

/**
 * Ciphertext byte length of a Sync envelope, or -1 when `payload` is not
 * byte for byte what the settings page's `encryptRecord` writes.
 */
function envelopeCiphertextBytes(payload: string) {
  let envelope: { ciphertext?: unknown; IV?: unknown; hmac?: unknown } | null;
  try {
    envelope = JSON.parse(payload);
  } catch {
    return -1;
  }
  const { ciphertext, IV, hmac } = envelope ?? {};
  if (
    !isBase64(ciphertext) ||
    !isBase64(IV) ||
    Buffer.from(IV, 'base64').length !== 16 ||
    typeof hmac !== 'string' ||
    !/^[0-9a-f]{64}$/.test(hmac) ||
    payload !== JSON.stringify({ ciphertext, IV, hmac })
  ) {
    return -1;
  }
  const bytes = Buffer.from(ciphertext, 'base64').length;
  return bytes > 0 && bytes % 16 === 0 ? bytes : -1;
}

// AES-CBC with PKCS#7 always pads, so the cleartext length fixes the ciphertext length.
const tombstoneCiphertextBytes = (id: string) =>
  16 *
  (Math.floor(
    Buffer.byteLength(JSON.stringify({ id, deleted: true }), 'utf8') / 16
  ) +
    1);

/** Records are encrypted, so ciphertext length is what tells a tombstone from a real record. */
function validateWrite(
  value: {
    collection: string;
    records: Array<{ id: string; payload: string }>;
  },
  helpers: isA.CustomHelpers
) {
  let rewrites = 0;
  for (const { id, payload } of value.records) {
    const bytes = envelopeCiphertextBytes(payload);
    if (bytes < 0) {
      return helpers.error('any.invalid');
    }
    if (bytes !== tombstoneCiphertextBytes(id)) {
      rewrites++;
    }
  }
  const allowed = value.collection === 'bookmarks' ? MAX_BOOKMARK_REWRITES : 0;
  return rewrites > allowed ? helpers.error('any.invalid') : value;
}

type SyncAccount = Awaited<ReturnType<DB['account']>>;
type ManageOp = 'collections' | 'records' | 'write' | 'destroy_collection';

export class SyncDataHandler {
  constructor(
    private readonly config: ConfigType,
    private readonly db: DB,
    private readonly customs: Customs,
    private readonly glean: GleanMetricsType,
    private readonly statsd: StatsD,
    private readonly log: Pick<AuthLogger, 'info'>
  ) {}

  /**
   * Handles `POST /account/sync_data/destroy`.
   *
   * Asks tokenserver to delete every Sync collection for the account. The
   * account keeps syncing afterwards if the user does not turn Sync off or
   * sign out of syncing devices; only the stored data is gone.
   *
   * Requires an `mfa:sync_data` token on a session that has re-entered its
   * password via /session/reauth (Security review SA-1022); otherwise errno 237.
   *
   * @returns `{ deleted: boolean }` — false when the user had no Sync data to
   *   delete (never synced, or no storage node assigned).
   */
  async destroy(request: AuthRequest) {
    const { uid } = request.auth.credentials as SessionTokenAuthCredential;
    await this.gate(request, CUSTOMS_ACTION);

    let deleted: boolean;
    try {
      deleted = await this.deleteFromTokenserver(uid);
    } catch (err) {
      this.statsd.increment(STATSD_METRIC, [
        'result:failed',
        `reason:${(err as { reason?: string }).reason ?? 'unknown'}`,
      ]);
      throw err;
    }
    this.statsd.increment(STATSD_METRIC, [
      `result:${deleted ? 'deleted' : 'nothing_to_delete'}`,
    ]);

    // Only when data was actually destroyed; a user with nothing stored
    // leaves no audit trail.
    if (deleted) {
      await this.recordEvent(request, 'account.sync_data_deleted');
      this.glean.syncData.deleteSuccess(request);
    }
    return { deleted };
  }

  /** Handles `POST /account/sync_data/collections`. */
  collections(request: AuthRequest) {
    return this.manage(
      request,
      'collections',
      'syncDataRead',
      async (creds) => {
        const [modified, counts, usage] = await Promise.all(
          ['collections', 'collection_counts', 'collection_usage'].map(
            async (name) =>
              readSyncObject<Record<string, number>>(
                await syncStorageRequest(creds, 'GET', `info/${name}`)
              )
          )
        );
        return {
          collections: Object.keys(modified).map((name) => ({
            name,
            modified: modified[name],
            count: counts[name] ?? 0,
            usageKb: usage[name] ?? 0,
          })),
        };
      }
    );
  }

  /** Handles `POST /account/sync_data/records`. Records stay encrypted. */
  records(request: AuthRequest) {
    const { collection, limit, offset, ids } = request.payload as {
      collection: string;
      limit: number;
      offset?: string;
      ids?: string[];
    };
    return this.manage(request, 'records', 'syncDataRead', async (creds) => {
      const params = new URLSearchParams({
        full: '1',
        sort: 'newest',
        limit: String(limit),
      });
      if (offset) {
        params.set('offset', offset);
      }
      if (ids) {
        params.set('ids', ids.join(','));
      }
      const res = await syncStorageRequest(
        creds,
        'GET',
        `storage/${collection}?${params}`
      );
      const bsos = await readSyncArray<{
        id: string;
        modified: number;
        payload: string;
      }>(res);
      const nextOffset = res.headers.get('x-weave-next-offset');
      const lastModified = Number(res.headers.get('x-last-modified'));
      return {
        records: bsos.map(({ id, modified, payload }) => ({
          id,
          modified,
          payload,
        })),
        ...(nextOffset && { nextOffset }),
        ...(lastModified > 0 && { lastModified }),
      };
    });
  }

  /** Handles `POST /account/sync_data/records/write`. */
  writeRecords(request: AuthRequest) {
    const { uid } = request.auth.credentials as SessionTokenAuthCredential;
    const { collection, records, ifUnmodifiedSince } = request.payload as {
      collection: string;
      records: Array<{ id: string; payload: string }>;
      ifUnmodifiedSince?: number;
    };
    return this.manage(request, 'write', 'syncDataWrite', async (creds) => {
      const res = await syncStorageRequest(
        creds,
        'POST',
        `storage/${collection}`,
        records,
        ifUnmodifiedSince
      );
      // The write happened; an incomplete body must not lose the audit log.
      const body = await readSyncObject<{
        success?: unknown;
        failed?: unknown;
        modified?: unknown;
      }>(res);
      const success: string[] = Array.isArray(body.success) ? body.success : [];
      const failed: Record<string, string> =
        typeof body.failed === 'object' &&
        body.failed !== null &&
        !Array.isArray(body.failed)
          ? (body.failed as Record<string, string>)
          : {};
      const lastModified =
        Number(res.headers.get('x-last-modified')) || Number(body.modified);
      this.log.info('account.syncData.recordsWritten', {
        uid,
        collection,
        count: success.length,
        failed: Object.keys(failed).length,
      });
      return { success, failed, ...(lastModified > 0 && { lastModified }) };
    });
  }

  /**
   * Handles `POST /account/sync_data/collection/destroy`. Removes the server
   * copy only; a device that still holds the collection uploads it again.
   */
  destroyCollection(request: AuthRequest) {
    const { uid } = request.auth.credentials as SessionTokenAuthCredential;
    const { collection } = request.payload as { collection: string };
    return this.manage(
      request,
      'destroy_collection',
      'syncDataWrite',
      async (creds) => {
        const res = await syncStorageRequest(
          creds,
          'DELETE',
          `storage/${collection}`
        );
        await res.body?.cancel();
        this.log.info('account.syncData.collectionDeleted', {
          uid,
          collection,
        });
        return { deleted: true };
      }
    );
  }

  /** Rate limits, then requires a session that re-entered its password. */
  private async gate(request: AuthRequest, customsAction: string) {
    const session = request.auth.credentials as SessionTokenAuthCredential;
    const account = await this.db.account(session.uid);
    await this.customs.checkAuthenticated(
      request,
      session.uid,
      account.primaryEmail.email,
      customsAction
    );
    if (!hasPasswordReauth(session)) {
      throw AppError.passwordReauthRequired();
    }
    return account;
  }

  private async manage<T>(
    request: AuthRequest,
    op: ManageOp,
    customsAction: string,
    run: (credentials: SyncCredentials) => Promise<T>
  ): Promise<T> {
    const account = await this.gate(request, customsAction);
    const { uid, authAt } = request.auth
      .credentials as SessionTokenAuthCredential;
    if (Date.now() - authAt > MANAGE_REAUTH_MAX_AGE_MS) {
      throw AppError.passwordReauthRequired();
    }
    const { clientState } = request.payload as { clientState: string };
    try {
      const result = await run(
        await this.syncCredentials(uid, account, clientState)
      );
      this.statsd.increment(MANAGE_METRIC, [`op:${op}`, 'result:ok']);
      return result;
    } catch (err) {
      this.statsd.increment(MANAGE_METRIC, [
        `op:${op}`,
        'result:failed',
        `reason:${(err as { reason?: string }).reason ?? 'unknown'}`,
      ]);
      throw err;
    }
  }

  private async syncCredentials(
    uid: string,
    account: SyncAccount,
    clientState: string
  ) {
    const accessToken = await signOAuthJwt(
      {
        sub: uid,
        aud: this.config.syncTokenserverUrl,
        // Tokenserver requires the claim; Firefox Desktop is the first of the
        // registered Sync clients.
        client_id: this.config.oauth.oldSyncClientIds[0],
        scope: OAUTH_SCOPE_OLD_SYNC,
        jti: crypto.randomUUID(),
        'fxa-generation': account.verifierSetAt,
      },
      { expiresIn: ACCESS_TOKEN_TTL_SEC, header: { typ: ACCESS_TOKEN_TYP } }
    );
    return fetchSyncCredentials(
      this.config.syncTokenserverUrl,
      accessToken,
      `${account.keysChangedAt}-${clientState}`
    );
  }

  private async deleteFromTokenserver(uid: string): Promise<boolean> {
    // syncTokenserverUrl is the oldsync token endpoint; the delete endpoint
    // lives on the same origin.
    const url = new URL(
      `/1.0/users/${uid}/storage`,
      this.config.syncTokenserverUrl
    );
    const assertion = await signOAuthJwt(
      {
        sub: uid,
        aud: ADMIN_ASSERTION_AUDIENCE,
        scope: DELETE_ASSERTION_SCOPE,
        jti: crypto.randomUUID(),
      },
      {
        expiresIn: DELETE_ASSERTION_TTL_SEC,
        header: { typ: ADMIN_ASSERTION_TYP },
      }
    );

    // `reason` rides on the error so destroy() can tag the failure metric.
    const failure = (reason: string, cause?: Error) =>
      Object.assign(
        AppError.backendServiceFailure(
          'tokenserver',
          'deleteSyncData',
          { reason },
          cause
        ),
        { reason }
      );

    const startedAt = Date.now();
    let res: Response;
    try {
      res = await fetch(url, {
        method: 'DELETE',
        headers: { authorization: `Bearer ${assertion}` },
        redirect: 'error',
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
    } catch (err) {
      this.statsd.timing(STATSD_TIMING, Date.now() - startedAt);
      const reason =
        (err as Error).name === 'TimeoutError' ? 'timeout' : 'connect';
      throw failure(reason, err as Error);
    }
    this.statsd.timing(STATSD_TIMING, Date.now() - startedAt);

    if (res.status === 200) {
      let body: unknown;
      try {
        body = await res.json();
      } catch (err) {
        throw failure('malformed_body', err as Error);
      }
      const deleted = (body as { deleted?: unknown } | null)?.deleted;
      if (typeof deleted !== 'boolean') {
        throw failure('malformed_body');
      }
      return deleted;
    }
    // Tokenserver answers 404 with its JSON error body when the account never
    // synced or has been retired. A bare 404 is actix's: the endpoint is
    // missing or disabled, and nothing was deleted.
    if (res.status === 404) {
      let body: unknown;
      try {
        body = await res.json();
      } catch {
        throw failure('http_404');
      }
      if ((body as { status?: unknown } | null)?.status !== 'error') {
        throw failure('http_404');
      }
      return false;
    }
    // Unread bodies hold the connection until garbage collection.
    await res.body?.cancel();
    throw failure(`http_${res.status}`);
  }

  private async recordEvent(request: AuthRequest, name: SecurityEventNames) {
    try {
      await recordSecurityEvent(name, { db: this.db, request });
    } catch (err) {
      reportSentryError(err, request);
    }
  }
}

export const syncDataRoutes = (
  customs: Customs,
  db: DB,
  config: ConfigType,
  log: any,
  glean: GleanMetricsType,
  statsd: StatsD
) => {
  const handler = new SyncDataHandler(config, db, customs, glean, statsd, log);
  const enabledCheck = () => {
    if (!config.syncDataDeletion.enabled) {
      throw AppError.featureNotEnabled();
    }
    return true;
  };
  const manageEnabledCheck = () => {
    if (!config.syncDataManagement.enabled) {
      throw AppError.featureNotEnabled();
    }
    return true;
  };
  const manageOptions = {
    pre: [{ method: manageEnabledCheck }],
    auth: {
      strategy: 'mfa',
      scope: [`mfa:${SYNC_DATA_MFA_SCOPE}`],
      payload: false,
    },
  };
  const clientState = isA
    .string()
    .regex(/^[A-Za-z0-9_-]{22}$/)
    .required();
  // `.` and `..` would resolve to another storage path. Lowercase only, so the
  // exclusions hold on a storage backend that compares names without case.
  const anyCollection = isA
    .string()
    .regex(/^[a-z0-9._-]{1,32}$/)
    .invalid('.', '..')
    .required();
  // `meta` holds the storage version; the settings page has no use for it.
  const readableCollection = anyCollection.invalid('meta');
  // `crypto` holds the Sync keys and `clients` the device list.
  const destroyableCollection = anyCollection.invalid(
    'crypto',
    'meta',
    'clients'
  );
  const writableCollection = isA
    .string()
    .valid(...WRITABLE_COLLECTIONS)
    .required();
  // Printable ASCII without `/`.
  const recordId = isA.string().regex(/^[ -.0-~]{1,64}$/);

  return [
    {
      method: 'POST',
      path: '/account/sync_data/destroy',
      options: {
        ...ACCOUNT_DOCS.ACCOUNT_SYNC_DATA_DESTROY_POST,
        pre: [{ method: enabledCheck }],
        auth: {
          strategy: 'mfa',
          scope: [`mfa:${SYNC_DATA_MFA_SCOPE}`],
          payload: false,
        },
        response: {
          schema: isA.object({
            deleted: isA.boolean().required(),
          }),
        },
      },
      handler: function (request: AuthRequest) {
        log.begin('Account.syncDataDestroy', request);
        return handler.destroy(request);
      },
    },
    {
      method: 'POST',
      path: '/account/sync_data/collections',
      options: {
        ...ACCOUNT_DOCS.ACCOUNT_SYNC_DATA_COLLECTIONS_POST,
        ...manageOptions,
        validate: { payload: isA.object({ clientState }) },
        response: {
          schema: isA.object({
            collections: isA
              .array()
              .items(
                isA.object({
                  name: isA.string().required(),
                  modified: isA.number().required(),
                  count: isA.number().required(),
                  usageKb: isA.number().required(),
                })
              )
              .required(),
          }),
        },
      },
      handler: function (request: AuthRequest) {
        log.begin('Account.syncDataCollections', request);
        return handler.collections(request);
      },
    },
    {
      method: 'POST',
      path: '/account/sync_data/records',
      options: {
        ...ACCOUNT_DOCS.ACCOUNT_SYNC_DATA_RECORDS_POST,
        ...manageOptions,
        validate: {
          payload: isA.object({
            clientState,
            collection: readableCollection,
            limit: isA.number().integer().min(1).max(100).default(50),
            offset: isA.string().regex(/^[\w:.-]{1,128}$/),
            // The storage API separates ids with commas.
            ids: isA
              .array()
              .items(recordId.regex(/,/, { invert: true }))
              .min(1)
              .max(100),
          }),
        },
        response: {
          schema: isA.object({
            records: isA
              .array()
              .items(
                isA.object({
                  id: isA.string().required(),
                  modified: isA.number().required(),
                  payload: isA.string().allow('').required(),
                })
              )
              .required(),
            nextOffset: isA.string(),
            lastModified: isA.number(),
          }),
        },
      },
      handler: function (request: AuthRequest) {
        log.begin('Account.syncDataRecords', request);
        return handler.records(request);
      },
    },
    {
      method: 'POST',
      path: '/account/sync_data/records/write',
      options: {
        ...ACCOUNT_DOCS.ACCOUNT_SYNC_DATA_RECORDS_WRITE_POST,
        ...manageOptions,
        payload: { maxBytes: MAX_WRITE_BYTES },
        validate: {
          payload: isA
            .object({
              clientState,
              collection: writableCollection,
              ifUnmodifiedSince: isA.number().positive(),
              records: isA
                .array()
                .items(
                  isA.object({
                    id: recordId.required(),
                    payload: isA
                      .string()
                      .required()
                      .when(isA.ref('collection', { ancestor: 3 }), {
                        is: 'bookmarks',
                        then: isA.string().max(MAX_BOOKMARK_BYTES, 'utf8'),
                        otherwise: isA
                          .string()
                          .max(MAX_TOMBSTONE_BYTES, 'utf8'),
                      }),
                  })
                )
                .min(1)
                .max(100)
                .unique('id')
                .required(),
            })
            .custom(validateWrite),
        },
        response: {
          schema: isA.object({
            success: isA.array().items(isA.string()).required(),
            failed: isA.object().pattern(isA.string(), isA.string()).required(),
            lastModified: isA.number(),
          }),
        },
      },
      handler: function (request: AuthRequest) {
        log.begin('Account.syncDataWriteRecords', request);
        return handler.writeRecords(request);
      },
    },
    {
      method: 'POST',
      path: '/account/sync_data/collection/destroy',
      options: {
        ...ACCOUNT_DOCS.ACCOUNT_SYNC_DATA_COLLECTION_DESTROY_POST,
        ...manageOptions,
        validate: {
          payload: isA.object({
            clientState,
            collection: destroyableCollection,
          }),
        },
        response: {
          schema: isA.object({ deleted: isA.boolean().required() }),
        },
      },
      handler: function (request: AuthRequest) {
        log.begin('Account.syncDataDestroyCollection', request);
        return handler.destroyCollection(request);
      },
    },
  ];
};
