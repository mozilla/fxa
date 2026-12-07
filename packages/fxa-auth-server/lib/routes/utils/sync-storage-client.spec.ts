/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { ERRNO } from '@fxa/accounts/errors';
import {
  fetchSyncCredentials,
  hawkHeader,
  MAX_RESPONSE_BYTES,
  readSyncArray,
  readSyncObject,
  syncStorageRequest,
} from './sync-storage-client';

const TOKENSERVER_URL = 'https://token.example.com/1.0/sync/1.5';
const CREDENTIALS = {
  id: 'hawk-id',
  key: 'werxhqb98rpaxn39848xrunpaw3489ruxnpa98w4rxn',
  endpoint: 'https://sync.example.com/1.5/42',
};

const jsonResponse = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status });

describe('sync storage client', () => {
  let fetchMock: jest.Mock;

  beforeEach(() => {
    fetchMock = jest.fn();
    global.fetch = fetchMock;
  });

  describe('hawkHeader', () => {
    // MACs computed independently with Python hmac over the Hawk 1 header string.
    it('signs the method, path, query, host and explicit port', () => {
      expect(
        hawkHeader(
          { id: 'dh37fgj492je', key: CREDENTIALS.key },
          'GET',
          new URL('http://example.com:8000/resource/1?b=1&a=2'),
          1353832234,
          'j4h3g2'
        )
      ).toBe(
        'Hawk id="dh37fgj492je", ts="1353832234", nonce="j4h3g2", mac="nfp3t5BVkMvjhU3PrD0ftTp7NcVpETEX2HEi/Fo4S2g="'
      );
    });

    it('signs port 443 for an https URL without a port', () => {
      expect(
        hawkHeader(
          { id: 'dh37fgj492je', key: CREDENTIALS.key },
          'DELETE',
          new URL('https://sync.example.com/1.5/42/storage/history'),
          1353832234,
          'j4h3g2'
        )
      ).toBe(
        'Hawk id="dh37fgj492je", ts="1353832234", nonce="j4h3g2", mac="gNt2+1pf3HpMUnmWMEtdleyGos6krs+dEEEv5U8pJVc="'
      );
    });
  });

  describe('fetchSyncCredentials', () => {
    const exchange = () =>
      fetchSyncCredentials(TOKENSERVER_URL, 'access-token', '1700-state');

    it('sends the access token and key id to tokenserver', async () => {
      fetchMock.mockResolvedValue(
        jsonResponse(200, {
          id: 'hawk-id',
          key: 'hawk-key',
          api_endpoint: 'https://sync.example.com/1.5/42',
          duration: 3600,
        })
      );

      await expect(exchange()).resolves.toEqual({
        id: 'hawk-id',
        key: 'hawk-key',
        endpoint: 'https://sync.example.com/1.5/42',
      });
      const [url, init] = fetchMock.mock.calls[0];
      expect(url.toString()).toBe(TOKENSERVER_URL);
      expect(init.headers).toEqual({
        authorization: 'Bearer access-token',
        'x-keyid': '1700-state',
      });
    });

    it('refuses redirects and sets a timeout', async () => {
      fetchMock.mockResolvedValue(jsonResponse(500, {}));

      await expect(exchange()).rejects.toMatchObject({ errno: 203 });
      const init = fetchMock.mock.calls[0][1];
      expect(init.redirect).toBe('error');
      expect(init.signal).toBeInstanceOf(AbortSignal);
    });

    it('maps invalid-client-state to the sync key mismatch error', async () => {
      fetchMock.mockResolvedValue(
        jsonResponse(401, { status: 'invalid-client-state', errors: [] })
      );

      await expect(exchange()).rejects.toMatchObject({
        errno: ERRNO.INVALID_PARAMETER,
        reason: 'sync_key_mismatch',
        output: {
          statusCode: 400,
          payload: { errno: 107, reason: 'sync_key_mismatch' },
        },
      });
    });

    it.each([
      [
        'another 401 status',
        jsonResponse(401, { status: 'invalid-credentials' }),
      ],
      ['a 401 without a JSON body', new Response('nope', { status: 401 })],
    ])('treats %s as a tokenserver failure', async (_name, response) => {
      fetchMock.mockResolvedValue(response);

      await expect(exchange()).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason: 'http_401',
        output: { payload: { service: 'tokenserver' } },
      });
    });

    it('refuses a 401 body over the size cap', async () => {
      fetchMock.mockResolvedValue(
        new Response(`["${'x'.repeat(MAX_RESPONSE_BYTES)}"]`, { status: 401 })
      );

      await expect(exchange()).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason: 'too_large',
      });
    });

    it('fails on a non-200 status', async () => {
      fetchMock.mockResolvedValue(jsonResponse(503, {}));

      await expect(exchange()).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason: 'http_503',
      });
    });

    const credentialsFor = (tokenserverUrl: string, api_endpoint: string) => {
      fetchMock.mockResolvedValue(
        jsonResponse(200, { id: 'hawk-id', key: 'hawk-key', api_endpoint })
      );
      return fetchSyncCredentials(tokenserverUrl, 'access-token', '1700-state');
    };

    it.each([
      ['a plain http endpoint', 'http://sync.example.com/1.5/42'],
      [
        'credentials in the endpoint',
        'https://user:pw@sync.example.com/1.5/42',
      ],
      ['another scheme', 'file:///etc/hosts'],
      ['an endpoint that is not a URL', 'sync.example.com'],
    ])('refuses %s from an https tokenserver', async (_name, endpoint) => {
      await expect(
        credentialsFor(TOKENSERVER_URL, endpoint)
      ).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason: 'bad_endpoint',
        output: { payload: { service: 'tokenserver' } },
      });
    });

    it('accepts a plain http endpoint from an http tokenserver', async () => {
      await expect(
        credentialsFor(
          'http://localhost:8000/token',
          'http://localhost:8000/1.5/1'
        )
      ).resolves.toMatchObject({ endpoint: 'http://localhost:8000/1.5/1' });
    });

    it('fails when the response lacks Hawk credentials', async () => {
      fetchMock.mockResolvedValue(jsonResponse(200, { id: 'hawk-id' }));

      await expect(exchange()).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason: 'malformed_body',
      });
    });

    it('tags a timeout', async () => {
      fetchMock.mockRejectedValue(
        new DOMException('The operation was aborted', 'TimeoutError')
      );

      await expect(exchange()).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason: 'timeout',
      });
    });

    it('tags a connection failure', async () => {
      fetchMock.mockRejectedValue(new Error('ECONNREFUSED'));

      await expect(exchange()).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason: 'connect',
      });
    });
  });

  describe('syncStorageRequest', () => {
    it('signs the request for the node endpoint', async () => {
      fetchMock.mockResolvedValue(jsonResponse(200, {}));

      await syncStorageRequest(CREDENTIALS, 'GET', 'info/collections');

      const [url, init] = fetchMock.mock.calls[0];
      expect(url.toString()).toBe(
        'https://sync.example.com/1.5/42/info/collections'
      );
      expect(init.method).toBe('GET');
      expect(init.redirect).toBe('error');
      expect(init.signal).toBeInstanceOf(AbortSignal);
      expect(init.headers.authorization).toMatch(
        /^Hawk id="hawk-id", ts="\d+", nonce="[0-9a-f-]{36}", mac="[A-Za-z0-9+/]{43}="$/
      );
      expect(init.body).toBeUndefined();
    });

    it('sends a body as JSON', async () => {
      fetchMock.mockResolvedValue(jsonResponse(200, {}));

      await syncStorageRequest(CREDENTIALS, 'POST', 'storage/history', [
        { id: 'a', payload: 'p' },
      ]);

      const init = fetchMock.mock.calls[0][1];
      expect(init.headers['content-type']).toBe('application/json');
      expect(init.body).toBe('[{"id":"a","payload":"p"}]');
    });

    it('sends ifUnmodifiedSince as X-If-Unmodified-Since', async () => {
      fetchMock.mockResolvedValue(jsonResponse(200, {}));

      await syncStorageRequest(
        CREDENTIALS,
        'POST',
        'storage/bookmarks',
        [],
        1700000001.25
      );

      expect(fetchMock.mock.calls[0][1].headers['x-if-unmodified-since']).toBe(
        '1700000001.25'
      );
    });

    it('maps a 412 to the sync conflict error', async () => {
      fetchMock.mockResolvedValue(jsonResponse(412, {}));

      await expect(
        syncStorageRequest(CREDENTIALS, 'POST', 'storage/bookmarks', [], 1)
      ).rejects.toMatchObject({
        errno: ERRNO.INVALID_PARAMETER,
        reason: 'sync_conflict',
        output: {
          statusCode: 400,
          payload: { errno: 107, reason: 'sync_conflict' },
        },
      });
    });

    it('fails on a non-200 status', async () => {
      fetchMock.mockResolvedValue(jsonResponse(503, {}));

      await expect(
        syncStorageRequest(CREDENTIALS, 'GET', 'info/collections')
      ).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason: 'http_503',
        output: { payload: { service: 'syncstorage' } },
      });
    });

    it('tags a connection failure', async () => {
      fetchMock.mockRejectedValue(new Error('ECONNREFUSED'));

      await expect(
        syncStorageRequest(CREDENTIALS, 'GET', 'info/collections')
      ).rejects.toMatchObject({ reason: 'connect' });
    });
  });

  describe('response readers', () => {
    it('readSyncObject rejects a body that is not an object', async () => {
      await expect(readSyncObject(jsonResponse(200, []))).rejects.toMatchObject(
        { errno: ERRNO.BACKEND_SERVICE_FAILURE, reason: 'malformed_body' }
      );
    });

    it('readSyncArray rejects a body that is not an array', async () => {
      await expect(readSyncArray(jsonResponse(200, {}))).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason: 'malformed_body',
      });
    });

    it('reads a body at the size cap', async () => {
      const body = `["${'x'.repeat(MAX_RESPONSE_BYTES - 4)}"]`;

      await expect(
        readSyncArray(new Response(body, { status: 200 }))
      ).resolves.toHaveLength(1);
    });

    it('rejects a body over the size cap without a content-length', async () => {
      const body = `["${'x'.repeat(MAX_RESPONSE_BYTES - 3)}"]`;

      await expect(
        readSyncArray(new Response(body, { status: 200 }))
      ).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason: 'too_large',
        output: { payload: { service: 'syncstorage' } },
      });
    });

    it('rejects a small body whose content-length is over the size cap', async () => {
      const res = new Response('[]', {
        status: 200,
        headers: { 'content-length': String(MAX_RESPONSE_BYTES + 1) },
      });

      await expect(readSyncArray(res)).rejects.toMatchObject({
        reason: 'too_large',
      });
    });

    it.each([
      ['timeout', new DOMException('The operation timed out', 'TimeoutError')],
      ['connect', new Error('socket hang up')],
    ])('tags a body stream that fails as %s', async (reason, error) => {
      const body = new ReadableStream({
        pull(controller) {
          controller.error(error);
        },
      });

      await expect(
        readSyncArray(new Response(body, { status: 200 }))
      ).rejects.toMatchObject({
        errno: ERRNO.BACKEND_SERVICE_FAILURE,
        reason,
      });
    });

    it('readSyncArray rejects a body that is not JSON', async () => {
      await expect(
        readSyncArray(new Response('<html>', { status: 200 }))
      ).rejects.toMatchObject({ reason: 'malformed_body' });
    });
  });
});
