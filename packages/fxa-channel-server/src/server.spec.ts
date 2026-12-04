import type { WebSocket } from 'ws';

import type { Logger } from './logging';
import type { MetricsClient } from './metrics';
import {
  ChannelServer,
  CHANNEL_GONE,
  CHANNEL_CLOSED_CODE,
  type ConnectResult,
} from './server';
import { loadSettings, type Settings } from './settings';

const CHANNEL = 'chan';
const OPEN = 1;
const CLOSED = 3;
const MOCK_NOW = 1_700_000_000_000;
const UNKNOWN_TOKEN = '0'.repeat(32);

class FakeWs {
  OPEN = OPEN;
  readyState = OPEN;
  sent: string[] = [];
  closeCode?: number;
  send(m: string) {
    this.sent.push(m);
  }
  close(code: number) {
    this.closeCode = code;
    this.readyState = CLOSED;
  }
  terminate() {
    this.readyState = CLOSED;
  }
}

interface ConnectOptions {
  initial?: boolean;
  resume?: string | null;
  ws?: FakeWs;
  resumable?: boolean;
  remote?: string | null;
}

describe('ChannelServer', () => {
  let increment: jest.Mock;
  let log: jest.Mocked<Logger>;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(MOCK_NOW);
    increment = jest.fn();
    log = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  function server(overrides: Partial<Settings> = {}): ChannelServer {
    return new ChannelServer({ ...loadSettings(), ...overrides }, log, {
      increment,
    } as unknown as MetricsClient);
  }

  function connect(
    srv: ChannelServer,
    {
      initial = false,
      resume = null,
      ws = new FakeWs(),
      resumable = true,
      remote = null,
    }: ConnectOptions = {}
  ) {
    return srv.connect(
      ws as unknown as WebSocket,
      CHANNEL,
      remote,
      initial,
      resume,
      resumable
    );
  }

  function connected(
    result: ConnectResult | typeof CHANNEL_GONE | null
  ): ConnectResult {
    if (!result || result === CHANNEL_GONE) {
      throw new Error(`Expected a connection, got ${result}`);
    }
    return result;
  }

  /** Creates the channel and joins a second, resumable participant. */
  function join(srv: ChannelServer) {
    const first = new FakeWs();
    const firstId = connected(
      connect(srv, { initial: true, ws: first })
    ).sessionId;
    const second = new FakeWs();
    const result = connected(connect(srv, { ws: second }));
    return {
      first,
      firstId,
      second,
      id: result.sessionId,
      token: result.resume as string,
    };
  }

  describe('connect', () => {
    it('creates a channel on an initial connection', () => {
      expect(connect(server(), { initial: true })).toEqual({
        sessionId: expect.stringMatching(/^[0-9a-f]{16}$/),
        channelKey: CHANNEL,
        resume: expect.stringMatching(/^[0-9a-f]{32}$/),
        pending: [],
      });
    });

    it('refuses to join a channel that does not exist', () => {
      expect(connect(server())).toBeNull();
    });

    it('issues no resume token to a client that did not ask to be held', () => {
      const result = connect(server(), { initial: true, resumable: false });
      expect(connected(result).resume).toBeUndefined();
    });

    it('issues no resume token when resume is disabled', () => {
      const result = connect(server({ resume_window: 0 }), { initial: true });
      expect(connected(result).resume).toBeUndefined();
    });

    it('refuses a connection beyond max_channel_connections', () => {
      const srv = server({ max_channel_connections: 2 });
      join(srv);
      expect(connect(srv)).toBeNull();
      expect(increment).toHaveBeenCalledWith('conn.max.conn');
    });

    describe('with more than two participants', () => {
      function threeParticipants() {
        const srv = server({ max_channel_connections: 4 });
        connect(srv, { initial: true, remote: '203.0.113.1' });
        connect(srv, { remote: '203.0.113.2' });
        connect(srv, { remote: '203.0.113.1' });
        return srv;
      }

      it('accepts another connection from a known address', () => {
        const result = connect(threeParticipants(), { remote: '203.0.113.2' });
        expect(connected(result).channelKey).toBe(CHANNEL);
      });

      it('refuses another connection from an unknown address', () => {
        expect(
          connect(threeParticipants(), { remote: '198.51.100.9' })
        ).toBeNull();
      });

      it('refuses another connection with no address', () => {
        expect(connect(threeParticipants(), { remote: null })).toBeNull();
      });
    });
  });

  describe('sendMessage', () => {
    it('relays a message to the other participants only', () => {
      const srv = server();
      const { first, firstId, second } = join(srv);
      srv.sendMessage(CHANNEL, 'hello', firstId);
      expect({ first: first.sent, second: second.sent }).toEqual({
        first: [],
        second: ['hello'],
      });
    });

    it('reports success for a channel that does not exist', () => {
      expect(server().sendMessage('nope', 'hello', 'session')).toBe(true);
    });

    it('closes the channel on a message larger than max_data', () => {
      const srv = server({ max_data: 5 });
      const { first, firstId, second } = join(srv);
      expect(srv.sendMessage(CHANNEL, 'abcdef', firstId)).toBe(false);
      expect([first.closeCode, second.closeCode]).toEqual([
        CHANNEL_CLOSED_CODE,
        CHANNEL_CLOSED_CODE,
      ]);
      expect(increment).toHaveBeenCalledWith('conn.max.data');
    });

    it('closes the channel once more than max_data bytes went through it', () => {
      const srv = server({ max_data: 5 });
      const { firstId } = join(srv);
      const results = ['abc', 'abc', 'abc'].map((message) =>
        srv.sendMessage(CHANNEL, message, firstId)
      );
      expect(results).toEqual([true, true, false]);
    });

    it('closes the channel after max_exchanges messages', () => {
      const srv = server({ max_exchanges: 2 });
      const { first, firstId } = join(srv);
      const results = ['one', 'two', 'three'].map((message) =>
        srv.sendMessage(CHANNEL, message, firstId)
      );
      expect(results).toEqual([true, true, false]);
      expect(first.closeCode).toBe(CHANNEL_CLOSED_CODE);
      expect(increment).toHaveBeenCalledWith('conn.max.msg');
    });

    it('closes the channel when a dropped participant misses more than resume_buffer messages', () => {
      const srv = server({ resume_buffer: 1, max_exchanges: 0 });
      const { first, firstId, id } = join(srv);
      srv.disconnect(CHANNEL, id);
      const results = ['one', 'two'].map((message) =>
        srv.sendMessage(CHANNEL, message, firstId)
      );
      expect(results).toEqual([true, false]);
      expect(first.closeCode).toBe(CHANNEL_CLOSED_CODE);
      expect(increment).toHaveBeenCalledWith('conn.resume.overflow');
    });
  });

  describe('disconnect', () => {
    it('removes the channel when its last participant leaves', () => {
      const srv = server();
      const { sessionId } = connected(
        connect(srv, { initial: true, resumable: false })
      );
      srv.disconnect(CHANNEL, sessionId);
      expect(connect(srv)).toBeNull();
    });

    it('closes the socket of a participant that is not held', () => {
      const srv = server();
      const ws = new FakeWs();
      const { sessionId } = connected(
        connect(srv, { initial: true, resumable: false, ws })
      );
      srv.disconnect(CHANNEL, sessionId);
      expect(ws.closeCode).toBe(CHANNEL_CLOSED_CODE);
    });

    it('cuts the socket of a held participant without a close frame', () => {
      const srv = server();
      const { second, id } = join(srv);
      srv.disconnect(CHANNEL, id);
      expect(second).toMatchObject({
        readyState: CLOSED,
        closeCode: undefined,
      });
      expect(increment).toHaveBeenCalledWith('conn.resume.held');
    });

    it('ignores a channel that does not exist', () => {
      expect(() => server().disconnect('nope', 'session')).not.toThrow();
    });
  });

  describe('resume', () => {
    it('replays the messages a dropped participant missed', () => {
      const srv = server();
      const { firstId, id, token } = join(srv);
      srv.disconnect(CHANNEL, id);
      srv.sendMessage(CHANNEL, 'missed', firstId);
      expect(connected(connect(srv, { resume: token })).pending).toEqual([
        'missed',
      ]);
      expect(increment).toHaveBeenCalledWith('conn.resume.ok');
    });

    it('rotates the resume token', () => {
      const srv = server();
      const { id, token } = join(srv);
      srv.disconnect(CHANNEL, id);
      const { resume } = connected(connect(srv, { resume: token }));
      expect(resume).toMatch(/^[0-9a-f]{32}$/);
      expect(resume).not.toBe(token);
    });

    it('relays live messages to and from the resumed socket', () => {
      const srv = server();
      const { first, firstId, id, token } = join(srv);
      srv.disconnect(CHANNEL, id);
      const resumedWs = new FakeWs();
      const resumed = connected(connect(srv, { resume: token, ws: resumedWs }));
      srv.sendMessage(CHANNEL, 'live', firstId);
      srv.sendMessage(CHANNEL, 'reply', resumed.sessionId);
      expect({ resumed: resumedWs.sent, first: first.sent }).toEqual({
        resumed: ['live'],
        first: ['reply'],
      });
    });

    it('ignores the late close event of the socket that was resumed over', () => {
      const srv = server();
      const { firstId, id, token } = join(srv);
      srv.disconnect(CHANNEL, id);
      const resumedWs = new FakeWs();
      connect(srv, { resume: token, ws: resumedWs });
      srv.disconnect(CHANNEL, id);
      srv.sendMessage(CHANNEL, 'live', firstId);
      expect(resumedWs.sent).toEqual(['live']);
    });

    it('refuses a participant that closed its connection', () => {
      const srv = server();
      const { id, token } = join(srv);
      srv.disconnect(CHANNEL, id, true);
      expect(connect(srv, { resume: token })).toBeNull();
      expect(increment).toHaveBeenCalledWith('conn.resume.rejected');
    });

    it('refuses to resume over a live participant', () => {
      const srv = server();
      const { token } = join(srv);
      expect(connect(srv, { resume: token })).toBeNull();
    });

    it('refuses a participant that did not ask to be held', () => {
      const srv = server();
      connect(srv, { initial: true });
      const legacy = connected(connect(srv, { resumable: false }));
      srv.disconnect(CHANNEL, legacy.sessionId);
      expect(connect(srv, { resume: UNKNOWN_TOKEN })).toBeNull();
    });

    it('refuses a resume after resume_window', () => {
      // A heartbeat longer than the window keeps the sweep from running.
      const srv = server({ resume_window: 10, heartbeat_interval: 60 });
      const { id, token } = join(srv);
      srv.disconnect(CHANNEL, id);
      jest.advanceTimersByTime(10_001);
      expect(connect(srv, { resume: token })).toBeNull();
    });

    it('accepts a resume at the end of resume_window', () => {
      const srv = server({ resume_window: 10, heartbeat_interval: 60 });
      const { id, token } = join(srv);
      srv.disconnect(CHANNEL, id);
      jest.advanceTimersByTime(10_000);
      expect(connected(connect(srv, { resume: token })).channelKey).toBe(
        CHANNEL
      );
    });

    it('accepts the previous token when the new one never reached the client', () => {
      const srv = server();
      const { id, token } = join(srv);
      srv.disconnect(CHANNEL, id);
      const resumed = connected(connect(srv, { resume: token }));
      srv.disconnect(CHANNEL, resumed.sessionId);
      expect(connected(connect(srv, { resume: token })).channelKey).toBe(
        CHANNEL
      );
    });

    it('retires the previous token once the client sends a message', () => {
      const srv = server();
      const { id, token } = join(srv);
      srv.disconnect(CHANNEL, id);
      const resumed = connected(connect(srv, { resume: token }));
      srv.sendMessage(CHANNEL, 'hi', resumed.sessionId);
      srv.disconnect(CHANNEL, resumed.sessionId);
      expect(connect(srv, { resume: token })).toBeNull();
    });

    it('reports a channel that no longer exists as gone', () => {
      expect(connect(server(), { resume: UNKNOWN_TOKEN })).toBe(CHANNEL_GONE);
    });

    it('creates no channel for a refused initial resume', () => {
      const srv = server();
      connect(srv, { initial: true, resume: UNKNOWN_TOKEN });
      expect(connect(srv)).toBeNull();
    });

    it('refuses an initial connection that carries a resume token', () => {
      expect(
        connect(server(), { initial: true, resume: UNKNOWN_TOKEN })
      ).toBeNull();
    });
  });

  describe('expireDropped', () => {
    it('keeps a channel whose dropped participant is inside resume_window', () => {
      const srv = server({ resume_window: 10, heartbeat_interval: 60 });
      const { first, id } = join(srv);
      srv.disconnect(CHANNEL, id);
      srv.expireDropped();
      expect(first.closeCode).toBeUndefined();
    });

    it('closes a channel whose dropped participant did not come back', () => {
      const srv = server({ resume_window: 10, heartbeat_interval: 60 });
      const { first, id } = join(srv);
      srv.disconnect(CHANNEL, id);
      jest.advanceTimersByTime(10_001);
      srv.expireDropped();
      expect(first.closeCode).toBe(CHANNEL_CLOSED_CODE);
      expect(increment).toHaveBeenCalledWith('conn.resume.expired');
    });

    it('runs on every heartbeat', () => {
      const srv = server({ resume_window: 10, heartbeat_interval: 5 });
      const { first, id } = join(srv);
      srv.disconnect(CHANNEL, id);
      jest.advanceTimersByTime(15_000);
      expect(first.closeCode).toBe(CHANNEL_CLOSED_CODE);
    });
  });

  describe('dropNewest', () => {
    it('cuts the socket of the newest live participant', () => {
      const srv = server();
      const { first, second } = join(srv);
      expect(srv.dropNewest(CHANNEL)).toBe(true);
      expect([first.readyState, second.readyState]).toEqual([OPEN, CLOSED]);
    });

    it('reports a channel with nobody to drop', () => {
      expect(server().dropNewest('nope')).toBe(false);
    });
  });
});
