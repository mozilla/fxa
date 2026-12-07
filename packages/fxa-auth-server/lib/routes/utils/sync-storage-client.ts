/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto from 'node:crypto';
import { AppError, ERRNO } from '@fxa/accounts/errors';

const REQUEST_TIMEOUT_MS = 15_000;
/**
 * Sync storage accepts records of up to 2 MB, so 4 MB holds any one record
 * (a caller that gets `too_large` can ask for a smaller page) and 100 records
 * of 40 KB.
 */
export const MAX_RESPONSE_BYTES = 4 * 1024 * 1024;

/** `reason` of the errno 107 response when the client's Sync key is not the one Sync storage holds. */
export const SYNC_KEY_MISMATCH_REASON = 'sync_key_mismatch';
/** `reason` of the errno 107 response when the collection changed after `ifUnmodifiedSince`. */
export const SYNC_CONFLICT_REASON = 'sync_conflict';

type Service = 'tokenserver' | 'syncstorage';

/** Hawk credentials for one Sync storage node, as tokenserver issues them. */
export type SyncCredentials = { id: string; key: string; endpoint: string };

// `reason` rides on the error so callers can tag their failure metric.
const failure = (service: Service, reason: string, cause?: Error) =>
  Object.assign(
    AppError.backendServiceFailure(service, 'syncData', { reason }, cause),
    { reason }
  );

// A 400 the settings page handles by `reason`.
const rejected = (reason: string, message: string) =>
  Object.assign(
    new AppError(
      {
        code: 400,
        error: 'Bad Request',
        errno: ERRNO.INVALID_PARAMETER,
        message,
      },
      { reason }
    ),
    { reason }
  );

async function send(
  service: Service,
  url: URL,
  init: Parameters<typeof fetch>[1]
) {
  try {
    return await fetch(url, {
      ...init,
      redirect: 'error',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    const reason =
      (err as Error).name === 'TimeoutError' ? 'timeout' : 'connect';
    throw failure(service, reason, err as Error);
  }
}

async function readJson<T>(
  service: Service,
  res: Response,
  isValid: (body: any) => boolean
): Promise<T> {
  // `content-length` is a hint; the byte count holds for chunked responses.
  let size = Number(res.headers.get('content-length')) || 0;
  const chunks: Uint8Array[] = [];
  if (size <= MAX_RESPONSE_BYTES && res.body) {
    size = 0;
    try {
      for await (const chunk of res.body as unknown as AsyncIterable<Uint8Array>) {
        size += chunk.byteLength;
        if (size > MAX_RESPONSE_BYTES) {
          break;
        }
        chunks.push(chunk);
      }
    } catch (err) {
      // The request timeout also aborts a body that is still streaming.
      const reason =
        (err as Error).name === 'TimeoutError' ? 'timeout' : 'connect';
      throw failure(service, reason, err as Error);
    }
  }
  if (size > MAX_RESPONSE_BYTES) {
    await res.body?.cancel().catch(() => {});
    throw failure(service, 'too_large');
  }
  let body: unknown;
  try {
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch (err) {
    throw failure(service, 'malformed_body', err as Error);
  }
  if (!isValid(body)) {
    throw failure(service, 'malformed_body');
  }
  return body as T;
}

const isObject = (body: unknown) =>
  typeof body === 'object' && body !== null && !Array.isArray(body);

/** Hawk `Authorization` header (SHA-256, no payload hash) for one request. */
export function hawkHeader(
  credentials: Pick<SyncCredentials, 'id' | 'key'>,
  method: string,
  url: URL,
  ts = Math.floor(Date.now() / 1000),
  nonce: string = crypto.randomUUID()
) {
  const port = url.port || (url.protocol === 'https:' ? '443' : '80');
  const normalized = [
    'hawk.1.header',
    ts,
    nonce,
    method.toUpperCase(),
    url.pathname + url.search,
    url.hostname,
    port,
    '', // payload hash
    '', // ext
    '',
  ].join('\n');
  const mac = crypto
    .createHmac('sha256', credentials.key)
    .update(normalized)
    .digest('base64');
  return `Hawk id="${credentials.id}", ts="${ts}", nonce="${nonce}", mac="${mac}"`;
}

/**
 * Exchanges an oldsync access token for Hawk credentials at tokenserver.
 *
 * @param keyId - `X-KeyID`: `<keysChangedAt>-<clientState>`.
 * @throws errno 107 with `reason: sync_key_mismatch` when tokenserver holds a
 *   different client state for the account.
 */
export async function fetchSyncCredentials(
  tokenserverUrl: string,
  accessToken: string,
  keyId: string
): Promise<SyncCredentials> {
  const res = await send('tokenserver', new URL(tokenserverUrl), {
    headers: { authorization: `Bearer ${accessToken}`, 'x-keyid': keyId },
  });
  if (res.status === 401) {
    const body = await readJson<{ status?: unknown }>(
      'tokenserver',
      res,
      isObject
    ).catch((err) => {
      if (err.reason !== 'malformed_body') {
        throw err;
      }
      return null;
    });
    if (body?.status === 'invalid-client-state') {
      throw rejected(SYNC_KEY_MISMATCH_REASON, 'Sync key does not match');
    }
    throw failure('tokenserver', 'http_401');
  }
  if (res.status !== 200) {
    // Unread bodies hold the connection until garbage collection.
    await res.body?.cancel();
    throw failure('tokenserver', `http_${res.status}`);
  }
  const body = await readJson<{
    id: string;
    key: string;
    api_endpoint: string;
  }>(
    'tokenserver',
    res,
    (b) =>
      typeof b?.id === 'string' &&
      typeof b?.key === 'string' &&
      typeof b?.api_endpoint === 'string'
  );
  // Hawk-signed requests go to this URL, so a plain-text or credentialed one
  // is refused. Plain http passes only where tokenserver itself is http (local dev).
  const endpoint = URL.canParse(body.api_endpoint)
    ? new URL(body.api_endpoint)
    : null;
  if (
    !endpoint ||
    endpoint.username ||
    endpoint.password ||
    (endpoint.protocol !== 'https:' &&
      !(endpoint.protocol === 'http:' && tokenserverUrl.startsWith('http:')))
  ) {
    throw failure('tokenserver', 'bad_endpoint');
  }
  return { id: body.id, key: body.key, endpoint: body.api_endpoint };
}

/**
 * Sends one Hawk-signed Sync storage 1.5 request.
 *
 * @param path - Relative to the node endpoint, for example `info/collections`.
 * @param ifUnmodifiedSince - Sent as `X-If-Unmodified-Since`; Sync storage
 *   compares it with the last modified time of the collection.
 * @returns The 200 response; any other status throws errno 203.
 * @throws errno 107 with `reason: sync_conflict` when Sync storage answers 412.
 */
export async function syncStorageRequest(
  credentials: SyncCredentials,
  method: 'GET' | 'POST' | 'DELETE',
  path: string,
  body?: unknown,
  ifUnmodifiedSince?: number
): Promise<Response> {
  const url = new URL(`${credentials.endpoint.replace(/\/$/, '')}/${path}`);
  const res = await send('syncstorage', url, {
    method,
    headers: {
      authorization: hawkHeader(credentials, method, url),
      accept: 'application/json',
      ...(body !== undefined && { 'content-type': 'application/json' }),
      ...(ifUnmodifiedSince !== undefined && {
        'x-if-unmodified-since': String(ifUnmodifiedSince),
      }),
    },
    ...(body !== undefined && { body: JSON.stringify(body) }),
  });
  if (res.status !== 200) {
    await res.body?.cancel();
    if (res.status === 412) {
      throw rejected(SYNC_CONFLICT_REASON, 'Sync collection has changed');
    }
    throw failure('syncstorage', `http_${res.status}`);
  }
  return res;
}

export const readSyncObject = <T>(res: Response) =>
  readJson<T>('syncstorage', res, isObject);

export const readSyncArray = <T>(res: Response) =>
  readJson<T[]>('syncstorage', res, Array.isArray);
