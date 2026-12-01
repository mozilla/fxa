import { once } from 'node:events';
import { connect as connectTcp, type AddressInfo } from 'node:net';
import * as Sentry from '@sentry/node';
import { WebSocket } from 'ws';

import { createApp, type App } from './app';
import type { Logger } from './logging';
import type { MetricsClient } from './metrics';
import { CHANNEL_CLOSED_CODE } from './server';
import { loadSettings, type Settings } from './settings';

jest.mock('@sentry/node', () => ({ captureException: jest.fn() }));

const SENDER = { remote: '203.0.113.7', city: 'Paris', ua: 'Firefox' };
const UNKNOWN_CHANNEL = 'IZ5B8Wj2qR1NlsNbSXQ2Fg';
const UNKNOWN_TOKEN = '0'.repeat(32);
const NO_CLOSE_FRAME = 1006;

interface Client {
  ws: WebSocket;
  /** Resolves with the next message, in arrival order. */
  next: () => Promise<any>;
  /** Resolves with the close code once the socket closes. */
  closed: Promise<number>;
}

describe('createApp', () => {
  let app: App;
  let port: number;
  let increment: jest.Mock;
  let timing: jest.Mock;
  let log: jest.Mocked<Logger>;
  let clients: WebSocket[];

  async function start(overrides: Partial<Settings> = {}) {
    app = createApp({
      settings: { ...loadSettings(), ...overrides },
      log,
      metrics: { increment, timing } as unknown as MetricsClient,
      senderLookup: () => SENDER,
      version: '1.2.3',
      versionJson: '{"version":"1.2.3","commit":"abc"}',
    });
    await new Promise<void>((resolve) =>
      app.server.listen(0, '127.0.0.1', resolve)
    );
    port = (app.server.address() as AddressInfo).port;
  }

  function get(path: string) {
    return fetch(`http://127.0.0.1:${port}${path}`);
  }

  function connect(path = '/v1/ws/', protocol?: string): Client {
    const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`, protocol);
    clients.push(ws);
    const queue: unknown[] = [];
    const waiters: ((message: unknown) => void)[] = [];
    ws.on('message', (data) => {
      const message = JSON.parse(data.toString());
      const waiter = waiters.shift();
      if (waiter) waiter(message);
      else queue.push(message);
    });
    // A refused upgrade surfaces as an error before the close event.
    ws.on('error', () => undefined);
    return {
      ws,
      next: () =>
        new Promise((resolve) =>
          queue.length ? resolve(queue.shift()) : waiters.push(resolve)
        ),
      closed: new Promise((resolve) => ws.on('close', resolve)),
    };
  }

  /** Opens a channel and joins a second participant to it. */
  async function pair(joinQuery = '') {
    const first = connect();
    const { link, channelid } = await first.next();
    const second = connect(`${link}${joinQuery}`);
    const greeting = await second.next();
    return { first, second, link, channelid, resume: greeting.resume };
  }

  /** Metrics are counted after the socket event the test waits on. */
  async function metric(...expected: unknown[]) {
    for (let i = 0; i < 200; i++) {
      if (
        increment.mock.calls.some(
          (call) => JSON.stringify(call) === JSON.stringify(expected)
        )
      ) {
        break;
      }
      await new Promise((resolve) => setTimeout(resolve, 5));
    }
    expect(increment).toHaveBeenCalledWith(...expected);
  }

  beforeEach(() => {
    clients = [];
    increment = jest.fn();
    timing = jest.fn();
    log = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };
    jest.mocked(Sentry.captureException).mockClear();
  });

  afterEach(async () => {
    for (const ws of clients) ws.terminate();
    for (const ws of app.wss.clients) ws.terminate();
    app.wss.close();
    app.server.closeAllConnections();
    await new Promise((resolve) => app.server.close(resolve));
  });

  describe('HTTP', () => {
    it('reports the package version on /__heartbeat__', async () => {
      await start();
      const res = await get('/__heartbeat__');
      expect([res.status, await res.json()]).toEqual([
        200,
        { version: '1.2.3', status: 'ok' },
      ]);
    });

    it('answers /__lbheartbeat__ with an empty 200', async () => {
      await start();
      const res = await get('/__lbheartbeat__');
      expect([res.status, await res.text()]).toEqual([200, '']);
    });

    it('serves the version file on /__version__', async () => {
      await start();
      const res = await get('/__version__');
      expect(await res.json()).toEqual({ version: '1.2.3', commit: 'abc' });
    });

    it('answers any other path with 404', async () => {
      await start();
      expect((await get('/v1/ws/')).status).toBe(404);
    });

    it('does not expose /__drop__ unless debug is set', async () => {
      await start({ debug: false });
      const { channelid } = await pair();
      expect((await get(`/__drop__/${channelid}`)).status).toBe(404);
    });

    describe('/__drop__ with debug set', () => {
      it('cuts the newest participant without a close frame', async () => {
        await start({ debug: true });
        const { second, channelid } = await pair();
        const res = await get(`/__drop__/${channelid}`);
        expect([res.status, await res.text(), await second.closed]).toEqual([
          200,
          'dropped',
          NO_CLOSE_FRAME,
        ]);
      });

      it('answers 400 for an invalid channel id', async () => {
        await start({ debug: true });
        expect((await get('/__drop__/nope')).status).toBe(400);
      });

      it('answers 404 for a channel that does not exist', async () => {
        await start({ debug: true });
        expect((await get(`/__drop__/${UNKNOWN_CHANNEL}`)).status).toBe(404);
      });
    });
  });

  describe('WebSocket', () => {
    it('greets a new connection with its channel id and link', async () => {
      await start();
      const greeting = await connect().next();
      expect(greeting).toEqual({
        channelid: expect.stringMatching(/^[A-Za-z0-9_-]{22}$/),
        link: `/v1/ws/${greeting.channelid}`,
      });
      await metric('conn.request', { tag: 'new' });
    });

    it('greets a joining connection with the channel it joined', async () => {
      await start();
      const first = connect();
      const { link, channelid } = await first.next();
      expect(await connect(link).next()).toEqual({ channelid, link });
      await metric('conn.request', { tag: 'existing' });
    });

    it('issues a resume token to a client that asks with ?resume=1', async () => {
      await start();
      const greeting = await connect('/v1/ws/?resume=1').next();
      expect(greeting.resume).toMatch(/^[0-9a-f]{32}$/);
    });

    it('relays a message to the other participant with the sender attached', async () => {
      await start();
      const { first, second } = await pair();
      first.ws.send('  hello  ');
      expect(await second.next()).toEqual({
        message: 'hello',
        sender: SENDER,
      });
      await metric('msg.send', { tag: 'ok' });
    });

    it('does not echo a message back to its sender', async () => {
      await start();
      const { first, second } = await pair();
      first.ws.send('ping');
      await second.next();
      second.ws.send('pong');
      expect((await first.next()).message).toBe('pong');
    });

    it('drops a binary message', async () => {
      await start();
      const { first, second } = await pair();
      first.ws.send(Buffer.from([1, 2, 3]));
      first.ws.send('text');
      expect((await second.next()).message).toBe('text');
      await metric('msg.binary');
    });

    it('reports a message that closed the channel', async () => {
      await start({ max_exchanges: 1 });
      const { first, second } = await pair();
      first.ws.send('one');
      first.ws.send('two');
      expect(await second.closed).toBe(CHANNEL_CLOSED_CODE);
      await metric('msg.send', { tag: 'channel_closed' });
    });

    it('cuts a connection to an invalid channel id', async () => {
      await start();
      expect(await connect('/v1/ws/nope').closed).toBe(NO_CLOSE_FRAME);
      await metric('conn.request', { tag: 'error' });
    });

    it('cuts a connection to a channel that does not exist', async () => {
      await start();
      expect(await connect(`/v1/ws/${UNKNOWN_CHANNEL}`).closed).toBe(
        NO_CLOSE_FRAME
      );
    });

    it('refuses an upgrade outside /v1/ws/', async () => {
      await start();
      expect(await connect('/v2/ws/').closed).toBe(NO_CLOSE_FRAME);
      await metric('conn.upgrade', { tag: 'rejected' });
    });

    it('closes a resume into a channel that is gone with 4000', async () => {
      await start();
      const client = connect(
        `/v1/ws/${UNKNOWN_CHANNEL}`,
        `resume.${UNKNOWN_TOKEN}`
      );
      expect(await client.closed).toBe(CHANNEL_CLOSED_CODE);
    });

    it('survives an invalid frame sent after a refused resume', async () => {
      await start();
      // A raw socket, because a WebSocket client would answer the close
      // frame and could not send a malformed one.
      const socket = connectTcp(port, '127.0.0.1');
      socket.write(
        [
          `GET /v1/ws/${UNKNOWN_CHANNEL} HTTP/1.1`,
          'Host: localhost',
          'Upgrade: websocket',
          'Connection: Upgrade',
          'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==',
          'Sec-WebSocket-Version: 13',
          `Sec-WebSocket-Protocol: resume.${UNKNOWN_TOKEN}`,
          '',
          '',
        ].join('\r\n')
      );
      await once(socket, 'data');
      socket.write(Buffer.from([0xff, 0xff]));
      await once(socket, 'close');

      expect(log.error).toHaveBeenCalledWith('conn.error', {
        err: expect.objectContaining({ code: 'WS_ERR_UNEXPECTED_RSV_2_3' }),
      });
      expect((await get('/__lbheartbeat__')).status).toBe(200);
    });

    it('replays missed messages to a participant that resumes', async () => {
      await start({ debug: true });
      const { first, second, link, channelid, resume } =
        await pair('?resume=1');
      await get(`/__drop__/${channelid}`);
      await second.closed;
      await metric('conn.disconnect', { tag: 'none' });
      first.ws.send('missed');

      const resumed = connect(`${link}?resume=1`, `resume.${resume}`);
      const greeting = await resumed.next();
      expect([greeting.resume === resume, await resumed.next()]).toEqual([
        false,
        { message: 'missed', sender: SENDER },
      ]);
    });

    it('closes the channel when its last participant closes', async () => {
      await start();
      const first = connect();
      const { link } = await first.next();
      first.ws.close();
      await first.closed;
      await metric('conn.disconnect', { tag: 'closed' });
      expect(await connect(link).closed).toBe(NO_CLOSE_FRAME);
    });

    it('counts a pong from the client', async () => {
      await start({ heartbeat_interval: 0.01 });
      await connect().next();
      await metric('conn.pong');
    });

    it('closes a connection older than conn_lifespan', async () => {
      await start({ conn_lifespan: 0, heartbeat_interval: 0.01 });
      expect(await connect().closed).toBe(CHANNEL_CLOSED_CODE);
      await metric('conn.timeout');
    });

    it('closes a connection idle for longer than client_timeout', async () => {
      await start({ client_timeout: 0, heartbeat_interval: 0.01 });
      expect(await connect().closed).toBe(CHANNEL_CLOSED_CODE);
      await metric('conn.expired');
    });

    it('reports a socket error to Sentry', async () => {
      await start();
      await connect().next();
      const err = new Error('boom');
      const [serverSocket] = app.wss.clients;
      serverSocket.emit('error', err);
      expect(Sentry.captureException).toHaveBeenCalledWith(err);
    });

    it('records how long a connection lasted', async () => {
      await start();
      const client = connect();
      await client.next();
      client.ws.close();
      await client.closed;
      await metric('conn.close', { tag: 'clean' });
      expect(timing).toHaveBeenCalledWith('conn.length', expect.any(Number));
    });
  });
});
