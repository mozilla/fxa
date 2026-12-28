/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  PairingChannelClient,
  PairingChannelError,
  toRemoteMetadata,
} from './pairing-channel';
import { ResumableWebSocket } from './resumable-websocket';
import { bytesToBase64url } from '../base64url';

// Valid base64url key (decodes to 32 bytes of 0x01)
const KEY_BYTES = new Uint8Array(32).fill(1);
const VALID_KEY = bytesToBase64url(KEY_BYTES);
const SERVER = 'wss://channel.example.com';
const CHAN = 'channel-id-123';

// Mock the fxa-pairing-channel UMD module
let mockChannel: {
  send: jest.Mock;
  close: jest.Mock;
  addEventListener: jest.Mock;
  removeEventListener: jest.Mock;
  _channelId?: string;
  _channelKey?: Uint8Array;
  _connection?: { connected?: Promise<unknown> } | null;
  closed?: boolean;
};

jest.mock(
  'fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js',
  () => ({
    PairingChannel: {
      connect: jest.fn(() => Promise.resolve(mockChannel)),
      create: jest.fn(() => Promise.resolve(mockChannel)),
    },
  })
);

jest.mock('@fxa/shared/sentry-browser', () => ({
  captureException: jest.fn(),
  captureMessage: jest.fn(),
}));

function getMockHandler(eventName: string) {
  return mockChannel.addEventListener.mock.calls.find(
    ([type]: [string]) => type === eventName
  )?.[1];
}

class FakeNativeSocket extends EventTarget {
  static instances: FakeNativeSocket[] = [];
  readyState = 1;
  constructor() {
    super();
    FakeNativeSocket.instances.push(this);
  }
  send() {}
  close() {}
  greet() {
    this.dispatchEvent(
      new MessageEvent('message', {
        data: JSON.stringify({ channelid: CHAN, resume: 'f'.repeat(32) }),
      })
    );
  }
  drop(code: number) {
    this.readyState = 3;
    this.dispatchEvent(new CloseEvent('close', { code }));
  }
}

// Makes the bundle build its socket on a fake native one, as the real bundle does.
function buildSocketIn(
  call: 'create' | 'connect',
  settle: () => Promise<unknown>
) {
  const {
    PairingChannel,
  } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
  PairingChannel[call].mockImplementationOnce(() => {
    new window.WebSocket(SERVER);
    FakeNativeSocket.instances[0].greet();
    return settle();
  });
}

describe('PairingChannelClient', () => {
  let client: PairingChannelClient;

  const nativeWebSocket = window.WebSocket;

  beforeEach(() => {
    FakeNativeSocket.instances = [];
    window.WebSocket = FakeNativeSocket as unknown as typeof WebSocket;
    mockChannel = {
      send: jest.fn().mockResolvedValue(undefined),
      close: jest.fn().mockResolvedValue(undefined),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      _channelId: CHAN,
      _channelKey: KEY_BYTES,
      closed: false,
    };
    jest.clearAllMocks();
    client = new PairingChannelClient();
  });

  afterEach(() => {
    window.WebSocket = nativeWebSocket;
  });

  describe('open', () => {
    it('connects and dispatches connected event', async () => {
      const onConnected = jest.fn();
      client.addEventListener('connected', onConnected);
      await client.open(SERVER, CHAN, VALID_KEY);

      expect(client.isConnected).toBe(true);
      expect(onConnected).toHaveBeenCalled();
    });

    // A message can land in the same tick the handshake completes, so the
    // listeners have to be attached by the time `connected` observers run.
    it('registers channel listeners before dispatching connected', async () => {
      let listenersAtConnected = 0;
      client.addEventListener('connected', () => {
        listenersAtConnected = mockChannel.addEventListener.mock.calls.length;
      });

      await client.open(SERVER, CHAN, VALID_KEY);

      expect(listenersAtConnected).toBe(3);
    });

    it('throws for missing params', async () => {
      await expect(client.open('', CHAN, VALID_KEY)).rejects.toThrow(
        'Invalid channel server configuration'
      );
    });

    it('passes a 32-byte key to PairingChannel.connect', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');

      await client.open(SERVER, CHAN, VALID_KEY);

      expect(PairingChannel.connect).toHaveBeenCalledWith(
        SERVER,
        CHAN,
        KEY_BYTES
      );
    });

    it.each([
      ['1 byte', 'AA'],
      ['8 bytes', 'dGVzdGtleTE'],
      ['33 bytes', bytesToBase64url(new Uint8Array(33).fill(1))],
    ])('throws for a key of %s', async (_, key) => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');

      const err = await client.open(SERVER, CHAN, key).catch((e) => e);

      expect(err).toBeInstanceOf(PairingChannelError);
      expect(err.errno).toBe(1000);
      expect(PairingChannel.connect).not.toHaveBeenCalled();
    });

    it('throws if already connected', async () => {
      await client.open(SERVER, CHAN, VALID_KEY);
      await expect(client.open(SERVER, CHAN, VALID_KEY)).rejects.toThrow(
        'Already connected'
      );
    });
  });

  // The authority mints a channel rather than joining one, so the ids come back
  // on the client and get encoded into the QR the supplicant scans.
  describe.each([
    ['create', (c: PairingChannelClient) => c.create(SERVER)],
    ['open', (c: PairingChannelClient) => c.open(SERVER, CHAN, VALID_KEY)],
  ] as const)('%s', (method, run) => {
    it('gives the pairing channel bundle a resumable socket', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      let socketClass: unknown;
      const call = method === 'create' ? 'create' : 'connect';
      PairingChannel[call].mockImplementationOnce(() => {
        socketClass = window.WebSocket;
        return Promise.resolve(mockChannel);
      });

      await run(client);

      expect(
        (socketClass as { prototype: object }).prototype instanceof
          ResumableWebSocket
      ).toBe(true);
    });

    it('restores the global WebSocket afterwards', async () => {
      const nativeWebSocket = window.WebSocket;

      await run(client);

      expect(window.WebSocket).toBe(nativeWebSocket);
    });
  });

  describe('handshake failure', () => {
    const onUnhandledRejection = jest.fn();

    beforeEach(() => {
      process.on('unhandledRejection', onUnhandledRejection);
    });

    afterEach(() => {
      process.off('unhandledRejection', onUnhandledRejection);
    });

    it.each([
      ['create', (c: PairingChannelClient) => c.create(SERVER)],
      ['open', (c: PairingChannelClient) => c.open(SERVER, CHAN, VALID_KEY)],
    ] as const)(
      '%s handles a rejected connected promise',
      async (_method, run) => {
        mockChannel._connection = {
          connected: Promise.reject(new Error('decode_error')),
        };

        await run(client);
        await new Promise((r) => setTimeout(r, 0));

        expect(onUnhandledRejection).not.toHaveBeenCalled();
      }
    );
  });

  describe('create', () => {
    it('connects and dispatches connected event', async () => {
      const onConnected = jest.fn();
      client.addEventListener('connected', onConnected);

      await client.create(SERVER);

      expect(client.isConnected).toBe(true);
      expect(onConnected).toHaveBeenCalled();
    });

    it('passes the channel server uri to the pairing channel bundle', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');

      await client.create(SERVER);

      expect(PairingChannel.create).toHaveBeenCalledWith(SERVER);
    });

    it('exposes the channel id and base64url-encoded key', async () => {
      await client.create(SERVER);

      expect(client.channelId).toBe(CHAN);
      expect(client.channelKey).toBe(VALID_KEY);
    });

    it('has no channel id or key before a channel exists', () => {
      expect(client.channelId).toBeNull();
      expect(client.channelKey).toBeNull();
    });

    it('has no channel id or key after close', async () => {
      await client.create(SERVER);
      await client.close();

      expect(client.channelId).toBeNull();
      expect(client.channelKey).toBeNull();
    });

    it('throws for a missing channel server uri', async () => {
      await expect(client.create('')).rejects.toThrow(
        'Invalid channel server configuration'
      );
    });

    it('throws if already connected', async () => {
      await client.create(SERVER);

      await expect(client.create(SERVER)).rejects.toThrow('Already connected');
    });

    // The caller has to be able to tell a failed create from a successful one:
    // resolving anyway would encode `channel_id=null` into a real QR code.
    it('rethrows and dispatches error when the bundle rejects', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      const err = new Error('channel server unreachable');
      PairingChannel.create.mockRejectedValueOnce(err);
      const onError = jest.fn();
      client.addEventListener('error', onError);

      await expect(client.create(SERVER)).rejects.toThrow(
        'channel server unreachable'
      );
      expect(client.isConnected).toBe(false);
      expect(onError).toHaveBeenCalled();
    });

    it('reports a failed create without a close reason when no socket closed', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      const sentryMetrics = require('@fxa/shared/sentry-browser');
      const err = new Error('channel server unreachable');
      PairingChannel.create.mockRejectedValueOnce(err);

      await expect(client.create(SERVER)).rejects.toThrow(err);

      expect(sentryMetrics.captureException).toHaveBeenCalledWith(err);
      expect(sentryMetrics.captureException.mock.calls[0]).toHaveLength(1);
    });

    it('tags a failed create with the socket close reason', async () => {
      const sentryMetrics = require('@fxa/shared/sentry-browser');
      const err = new Error('WebSocket unexpectedly closed');
      buildSocketIn('create', () => {
        FakeNativeSocket.instances[0].drop(4000);
        return Promise.reject(err);
      });

      await expect(client.create(SERVER)).rejects.toThrow(err);

      expect(sentryMetrics.captureException).toHaveBeenCalledWith(err, {
        'pairing.close_reason': 'server_closed',
      });
    });

    // Firefox stops network activity before unloading the page, which rejects
    // a create still in flight. The page is leaving, so there is nothing to
    // report and no failure for the caller to act on.
    it('does not report a create the page unload cut short', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      const sentryMetrics = require('@fxa/shared/sentry-browser');
      PairingChannel.create.mockRejectedValueOnce(
        new Error('Error while creating the pairing channel')
      );
      const onError = jest.fn();
      client.addEventListener('error', onError);

      const pending = client.create(SERVER);
      window.dispatchEvent(new Event('beforeunload'));

      await expect(pending).rejects.toThrow(
        'Error while creating the pairing channel'
      );
      expect(client.isUnloading).toBe(true);
      expect(onError).not.toHaveBeenCalled();
      expect(sentryMetrics.captureException).not.toHaveBeenCalled();
    });

    it('allows a retry after a failed create', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      PairingChannel.create.mockRejectedValueOnce(new Error('nope'));
      await expect(client.create(SERVER)).rejects.toThrow('nope');

      await client.create(SERVER);

      expect(client.isConnected).toBe(true);
    });
  });

  describe('send', () => {
    it('sends message with data', async () => {
      await client.open(SERVER, CHAN, VALID_KEY);
      await client.send('pair:supp:request', { client_id: 'abc' });

      expect(mockChannel.send).toHaveBeenCalledWith({
        message: 'pair:supp:request',
        data: { client_id: 'abc' },
      });
    });

    it('throws when not connected', async () => {
      await expect(client.send('msg')).rejects.toThrow('Not connected');
    });

    it('throws CONNECTION_CLOSED when the channel is torn down', async () => {
      await client.open(SERVER, CHAN, VALID_KEY);
      mockChannel.closed = true;

      await expect(client.send('pair:supp:authorize')).rejects.toMatchObject({
        errno: 1006,
      });
      expect(mockChannel.send).not.toHaveBeenCalled();
    });

    it('throws for empty message', async () => {
      await client.open(SERVER, CHAN, VALID_KEY);
      await expect(client.send('')).rejects.toThrow('malformed message');
    });
  });

  describe('open failure', () => {
    it('dispatches error when connect rejects', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      PairingChannel.connect.mockRejectedValueOnce(
        new Error('connection refused')
      );

      const onError = jest.fn();
      client.addEventListener('error', onError);
      await expect(client.open(SERVER, CHAN, VALID_KEY)).rejects.toThrow(
        'connection refused'
      );

      expect(client.isConnected).toBe(false);
      expect(onError).toHaveBeenCalled();
    });

    it('reports an unexpected connect rejection to Sentry', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      const sentryMetrics = require('@fxa/shared/sentry-browser');
      const err = new Error('connection refused');
      PairingChannel.connect.mockRejectedValueOnce(err);

      await expect(client.open(SERVER, CHAN, VALID_KEY)).rejects.toThrow(err);

      expect(sentryMetrics.captureException).toHaveBeenCalledWith(err);
    });

    // The channel server drops the socket for any channel it will not serve,
    // which the supplicant hits routinely on its post-pairing reload.
    it('dispatches a CONNECTION_CLOSED error when the socket closes during connect', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      PairingChannel.connect.mockRejectedValueOnce(
        new Error('WebSocket unexpectedly closed')
      );
      const onError = jest.fn();
      client.addEventListener('error', onError);

      await expect(client.open(SERVER, CHAN, VALID_KEY)).rejects.toThrow(
        'Connection to remote device closed, please try again'
      );

      expect(client.isConnected).toBe(false);
      const detail = onError.mock.calls[0][0].detail;
      expect(detail).toBeInstanceOf(PairingChannelError);
      expect(detail.errno).toBe(1006);
      expect(detail.message).toBe(
        'Connection to remote device closed, please try again'
      );
    });

    it('does not report a closed socket during connect to Sentry', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      const sentryMetrics = require('@fxa/shared/sentry-browser');
      PairingChannel.connect.mockRejectedValueOnce(
        new Error('WebSocket unexpectedly closed')
      );

      await expect(client.open(SERVER, CHAN, VALID_KEY)).rejects.toThrow(
        PairingChannelError
      );

      expect(sentryMetrics.captureException).not.toHaveBeenCalled();
    });

    it('does not report an open the page unload cut short', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      const sentryMetrics = require('@fxa/shared/sentry-browser');
      PairingChannel.connect.mockRejectedValueOnce(
        new Error('Error while creating the pairing channel')
      );
      const onError = jest.fn();
      client.addEventListener('error', onError);

      const pending = client.open(SERVER, CHAN, VALID_KEY);
      window.dispatchEvent(new Event('beforeunload'));

      await expect(pending).rejects.toThrow(
        'Error while creating the pairing channel'
      );
      expect(client.isUnloading).toBe(true);
      expect(onError).not.toHaveBeenCalled();
      expect(sentryMetrics.captureException).not.toHaveBeenCalled();
    });

    it('allows a retry after a failed open', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      PairingChannel.connect.mockRejectedValueOnce(
        new Error('WebSocket unexpectedly closed')
      );
      await expect(client.open(SERVER, CHAN, VALID_KEY)).rejects.toThrow(
        PairingChannelError
      );

      await client.open(SERVER, CHAN, VALID_KEY);

      expect(client.isConnected).toBe(true);
    });

    it('rejects concurrent open during in-flight connect', async () => {
      const {
        PairingChannel,
      } = require('fxa-pairing-channel/dist/FxAccountsPairingChannel.babel.umd.js');
      let resolveConnect: Function;
      PairingChannel.connect.mockImplementationOnce(
        () =>
          new Promise((r) => {
            resolveConnect = r;
          })
      );

      const openPromise = client.open(SERVER, CHAN, VALID_KEY);
      await expect(client.open(SERVER, CHAN, VALID_KEY)).rejects.toThrow(
        'Already connected'
      );
      resolveConnect!(mockChannel);
      await openPromise;
    });
  });

  describe('close', () => {
    it('cleans up channel', async () => {
      await client.open(SERVER, CHAN, VALID_KEY);
      await client.close();

      expect(client.isConnected).toBe(false);
      expect(mockChannel.close).toHaveBeenCalled();
      expect(mockChannel.removeEventListener).toHaveBeenCalled();
    });

    it('is safe when already closed', async () => {
      await client.close();
      expect(client.isConnected).toBe(false);
    });

    it('swallows errors from underlying channel.close()', async () => {
      mockChannel.close.mockRejectedValueOnce(new Error('close failed'));
      await client.open(SERVER, CHAN, VALID_KEY);
      await expect(client.close()).resolves.toBeUndefined();
      expect(client.isConnected).toBe(false);
    });

    // A socket error disconnects the channel without a matching `close` event,
    // and the integrations tear down in response — so close() runs against a
    // channel the package has already unwired.
    it('skips the underlying close once the socket is gone', async () => {
      await client.open(SERVER, CHAN, VALID_KEY);
      getMockHandler('error')(
        new CustomEvent('error', { detail: new Error('ws fail') })
      );
      mockChannel._connection = null;

      await expect(client.close()).resolves.toBeUndefined();

      expect(mockChannel.close).not.toHaveBeenCalled();
      expect(mockChannel.removeEventListener).toHaveBeenCalled();
      expect(client.isConnected).toBe(false);
    });
  });

  describe('incoming messages', () => {
    it('dispatches remote:<message> events with sender metadata', async () => {
      await client.open(SERVER, CHAN, VALID_KEY);

      const messageHandler = getMockHandler('message');
      expect(messageHandler).toBeDefined();

      const onRemote = jest.fn();
      client.addEventListener('remote:pair:auth:metadata', onRemote);

      messageHandler(
        new CustomEvent('message', {
          detail: {
            data: {
              message: 'pair:auth:metadata',
              data: { email: 'test@example.com' },
            },
            sender: { city: 'Portland', ua: 'Firefox/125' },
          },
        })
      );

      expect(onRemote).toHaveBeenCalled();
      const detail = onRemote.mock.calls[0][0].detail;
      expect(detail.email).toBe('test@example.com');
      expect(detail.remoteMetaData.city).toBe('Portland');
    });

    it('dispatches error for invalid messages', async () => {
      await client.open(SERVER, CHAN, VALID_KEY);

      const messageHandler = getMockHandler('message');

      const onError = jest.fn();
      client.addEventListener('error', onError);
      messageHandler(new CustomEvent('message', { detail: null }));

      expect(onError).toHaveBeenCalled();
    });
  });

  describe('error event from channel', () => {
    it('dispatches wrapped UNEXPECTED_ERROR', async () => {
      await client.open(SERVER, CHAN, VALID_KEY);

      const errorHandler = getMockHandler('error');
      expect(errorHandler).toBeDefined();

      const onError = jest.fn();
      client.addEventListener('error', onError);
      errorHandler(new CustomEvent('error', { detail: new Error('ws fail') }));

      expect(onError).toHaveBeenCalled();
      const detail = onError.mock.calls[0][0].detail;
      expect(detail.errno).toBe(999);
    });

    it('reports the error without a close reason while the socket is open', async () => {
      const sentryMetrics = require('@fxa/shared/sentry-browser');
      buildSocketIn('connect', () => Promise.resolve(mockChannel));
      await client.open(SERVER, CHAN, VALID_KEY);
      const err = new Error('ws fail');

      getMockHandler('error')(new CustomEvent('error', { detail: err }));

      expect(sentryMetrics.captureException).toHaveBeenCalledWith(err);
      expect(sentryMetrics.captureException.mock.calls[0]).toHaveLength(1);
    });

    it.each([
      ['open', (c: PairingChannelClient) => c.open(SERVER, CHAN, VALID_KEY)],
      ['create', (c: PairingChannelClient) => c.create(SERVER)],
    ] as const)(
      'tags an error after %s with the socket close reason',
      async (method, run) => {
        const sentryMetrics = require('@fxa/shared/sentry-browser');
        buildSocketIn(method === 'open' ? 'connect' : 'create', () =>
          Promise.resolve(mockChannel)
        );
        await run(client);
        const err = new Error('ws fail');

        FakeNativeSocket.instances[0].drop(4000);
        getMockHandler('error')(new CustomEvent('error', { detail: err }));

        expect(sentryMetrics.captureException).toHaveBeenCalledWith(err, {
          'pairing.close_reason': 'server_closed',
        });
      }
    );

    it('does not report a socket lost mid-flow to Sentry', async () => {
      const sentryMetrics = require('@fxa/shared/sentry-browser');
      await client.open(SERVER, CHAN, VALID_KEY);

      getMockHandler('error')(
        new CustomEvent('error', {
          detail: new Error('WebSocket unexpectedly closed'),
        })
      );

      expect(sentryMetrics.captureException).not.toHaveBeenCalled();
    });

    it('still dispatches an error for a socket lost mid-flow', async () => {
      await client.open(SERVER, CHAN, VALID_KEY);
      const onError = jest.fn();
      client.addEventListener('error', onError);

      getMockHandler('error')(
        new CustomEvent('error', {
          detail: new Error('WebSocket unexpectedly closed'),
        })
      );

      expect(onError.mock.calls[0][0].detail.errno).toBe(999);
    });
  });

  describe('resumed event from socket', () => {
    it('reports one message with the attempt count', async () => {
      const sentryMetrics = require('@fxa/shared/sentry-browser');
      buildSocketIn('connect', () => Promise.resolve(mockChannel));
      await client.open(SERVER, CHAN, VALID_KEY);

      FakeNativeSocket.instances[0].drop(1006);
      FakeNativeSocket.instances[1].greet();

      expect(sentryMetrics.captureMessage.mock.calls).toEqual([
        ['Pairing socket resumed', 'info', { 'pairing.resume_attempts': 1 }],
      ]);
    });

    it('stops listening once the client closes', async () => {
      const sentryMetrics = require('@fxa/shared/sentry-browser');
      buildSocketIn('connect', () => Promise.resolve(mockChannel));
      await client.open(SERVER, CHAN, VALID_KEY);
      // A null _connection makes close() skip the bundle, so the socket lives on.
      mockChannel._connection = null;
      await client.close();

      FakeNativeSocket.instances[0].drop(1006);
      FakeNativeSocket.instances[1].greet();

      expect(sentryMetrics.captureMessage).not.toHaveBeenCalled();
    });
  });

  describe('close event from channel', () => {
    it('dispatches close and marks disconnected', async () => {
      await client.open(SERVER, CHAN, VALID_KEY);

      const closeHandler = getMockHandler('close');
      expect(closeHandler).toBeDefined();

      const onClose = jest.fn();
      client.addEventListener('close', onClose);
      closeHandler();

      expect(client.isConnected).toBe(false);
      expect(onClose).toHaveBeenCalled();
    });
  });

  // On a reload, Firefox stops the document's network activity before
  // unloading it, so the socket closes while page script still runs. Reporting
  // that as a failure pushes the timeout route in the page's last moments, and
  // the reload can commit that route instead of the one the user reloaded
  // (FXA-14485).
  describe('page unload', () => {
    let onError: jest.Mock;
    let onClose: jest.Mock;

    beforeEach(async () => {
      onError = jest.fn();
      onClose = jest.fn();
      client.addEventListener('error', onError);
      client.addEventListener('close', onClose);
      await client.create(SERVER);
    });

    afterEach(async () => {
      await client.close();
    });

    it('ignores a socket close that follows beforeunload', () => {
      const sentryMetrics = require('@fxa/shared/sentry-browser');
      window.dispatchEvent(new Event('beforeunload'));

      getMockHandler('error')(
        new CustomEvent('error', {
          detail: new Error('WebSocket unexpectedly closed'),
        })
      );
      getMockHandler('close')(new Event('close'));

      expect(onError).not.toHaveBeenCalled();
      expect(onClose).not.toHaveBeenCalled();
      expect(sentryMetrics.captureException).not.toHaveBeenCalled();
      // The channel itself is gone either way.
      expect(client.isConnected).toBe(false);
    });

    it('treats pagehide as unloading too', () => {
      window.dispatchEvent(new Event('pagehide'));

      getMockHandler('close')(new Event('close'));

      expect(onClose).not.toHaveBeenCalled();
    });

    // Restored from the back-forward cache, the page is live again.
    it('reports a close as usual after pageshow', () => {
      window.dispatchEvent(new Event('beforeunload'));
      window.dispatchEvent(new Event('pageshow'));

      getMockHandler('close')(new Event('close'));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('stops watching the page once closed', async () => {
      await client.close();
      window.dispatchEvent(new Event('beforeunload'));

      // Reported straight away: a closed client no longer tracks the unload.
      getMockHandler('close')(new Event('close'));

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});

describe('PairingChannelError', () => {
  it('has correct errno and message', () => {
    const err = new PairingChannelError('NOT_CONNECTED');
    expect(err.errno).toBe(1002);
    expect(err.message).toBe('Not connected to channel server');
    expect(err.name).toBe('PairingChannelError');
  });
});

// Both sides of the flow show the remote device's details so the user can
// confirm which device is asking, so the derivation is shared.
describe('toRemoteMetadata', () => {
  const FIREFOX_IOS_UA =
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) FxiOS/119.0 Mobile/15E148 Safari/605.1.15';
  const REMOTE = {
    city: 'Vancouver',
    country: 'Canada',
    region: 'British Columbia',
    ipAddress: '127.0.0.1',
    ua: FIREFOX_IOS_UA,
  };

  it('derives the device family and OS from the user agent', () => {
    expect(toRemoteMetadata(REMOTE)).toEqual({
      city: 'Vancouver',
      country: 'Canada',
      region: 'British Columbia',
      ipAddress: '127.0.0.1',
      deviceFamily: 'Firefox',
      deviceOS: 'iOS',
      deviceName: undefined,
    });
  });

  it('keeps a device name that was sent', () => {
    expect(toRemoteMetadata(REMOTE, "Dana's iPhone").deviceName).toBe(
      "Dana's iPhone"
    );
  });

  // Without a name, the v2 card shows the operating system.
  it.each([undefined, ''])(
    'leaves the device name empty when %p is sent',
    (deviceName) => {
      expect(toRemoteMetadata(REMOTE, deviceName).deviceName).toBeUndefined();
    }
  );

  it('normalizes the OS name reported by the user agent', () => {
    const androidUa =
      'Mozilla/5.0 (Android 14; Mobile; rv:120.0) Gecko/120.0 Firefox/120.0';

    expect(toRemoteMetadata({ ...REMOTE, ua: androidUa }).deviceOS).toBe(
      'Android'
    );
  });

  // The channel server does not guarantee any of the sender fields.
  it('falls back to Unknown when the user agent cannot be parsed', () => {
    expect(toRemoteMetadata({ ...REMOTE, ua: 'not-a-user-agent' })).toEqual({
      city: 'Vancouver',
      country: 'Canada',
      region: 'British Columbia',
      ipAddress: '127.0.0.1',
      deviceFamily: 'Unknown',
      deviceOS: 'Unknown',
      deviceName: undefined,
    });
  });

  it('defaults a missing ip address to an empty string', () => {
    expect(toRemoteMetadata({ ua: FIREFOX_IOS_UA }).ipAddress).toBe('');
  });
});
