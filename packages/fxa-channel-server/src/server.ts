import type { WebSocket } from 'ws';
import { randomBytes } from 'node:crypto';
import type { MetricsClient } from './metrics';
import type { Logger } from './logging';
import type { Settings } from './settings';

/** Close code for a channel the server ended on purpose. */
export const CHANNEL_CLOSED_CODE = 4000;

/** Connect result for a resume into a channel that no longer exists. */
export const CHANNEL_GONE = 'gone';

export interface ConnectResult {
  /** Identifies this connection within its channel. */
  sessionId: string;
  /** The channel the connection joined. */
  channelKey: string;
  /** Token the client can use to resume after a drop. */
  resume?: string;
  /** Messages buffered while the participant was dropped. */
  pending: string[];
}

interface Session {
  /** Identifies the participant's current connection; changes on resume. */
  sessionId: string;
  /** When the participant first connected, in ms since the epoch. */
  started: number;
  /** Messages through the channel since the participant joined. */
  msgCount: number;
  /** Bytes through the channel since the participant joined. */
  dataExchanged: number;
  /** The participant's IP address, or null when it could not be resolved. */
  remote: string | null;
  /** The client asked to be held after a drop. */
  resumable: boolean;
  /** Lets this participant reconnect into its own place after a drop. */
  resumeToken: string;
  /** The token used for the last resume, kept until the client proves it got
   * the new one, in case the resumed socket dropped before the greeting. */
  prevToken?: string;
  /** When the participant dropped, in ms since the epoch; unset while live. */
  droppedAt?: number;
  /** Messages for this participant while it is dropped, replayed on resume. */
  pending: string[];
}

function newToken(): string {
  return randomBytes(16).toString('hex');
}

interface Participant {
  /** The participant's socket; already terminated while it is dropped. */
  ws: WebSocket;
  /** The participant's place in the channel, which outlives the socket. */
  session: Session;
}

export class ChannelServer {
  /** channelKey -> Map<sessionId, Participant> */
  private channels = new Map<string, Map<string, Participant>>();
  private log: Logger;
  private settings: Settings;
  private metrics: MetricsClient;

  constructor(settings: Settings, log: Logger, metrics: MetricsClient) {
    this.settings = settings;
    this.log = log;
    this.metrics = metrics;
    if (settings.resume_window > 0) {
      setInterval(
        () => this.expireDropped(),
        Math.max(settings.heartbeat_interval, 1) * 1000
      ).unref();
    }
  }

  connect(
    ws: WebSocket,
    channelKey: string,
    remote: string | null,
    initialConnect: boolean,
    resume: string | null = null,
    resumable = false
  ): ConnectResult | typeof CHANNEL_GONE | null {
    const sessionId = randomBytes(8).toString('hex');

    // A resume names an existing channel, so refuse it before one is created.
    if (resume && initialConnect) {
      return this.resumeRefused(channelKey, remote);
    }

    // Does the channel exist?
    if (!this.channels.has(channelKey)) {
      if (!initialConnect) {
        this.log.warn('connect.unknownChannel', {
          channel: channelKey,
          remote_ip: remote,
        });
        return resume ? CHANNEL_GONE : null;
      }
      this.channels.set(channelKey, new Map());
    }

    const group = this.channels.get(channelKey)!;

    if (resume) {
      // Only a participant the server saw drop can be resumed, so a leaked
      // token cannot kick a live client off its channel. The sweep runs
      // only once per heartbeat, so check the window here too.
      const windowMs = this.settings.resume_window * 1000;
      const now = Date.now();
      const old = [...group.values()].find(
        ({ session: s }) =>
          s.droppedAt !== undefined &&
          now - s.droppedAt <= windowMs &&
          (s.resumeToken === resume || s.prevToken === resume)
      );
      if (!old) return this.resumeRefused(channelKey, remote);

      const session = old.session;
      group.delete(session.sessionId);
      session.sessionId = sessionId;
      session.droppedAt = undefined;
      session.remote = remote;
      // A token works once, so one that leaks after use is worthless.
      session.prevToken = resume;
      session.resumeToken = newToken();
      const pending = session.pending;
      session.pending = [];
      group.set(sessionId, { ws, session });
      this.log.debug('connect.resumed', {
        channel: channelKey,
        session: sessionId,
        remote_ip: remote,
      });
      this.metrics.increment('conn.resume.ok');
      return { sessionId, channelKey, resume: session.resumeToken, pending };
    }

    if (group.size >= this.settings.max_channel_connections) {
      this.log.warn('connect.tooManyConnections', {
        channel: channelKey,
        remote_ip: remote,
      });
      this.metrics.increment('conn.max.conn');
      return null;
    }

    // Reconnection check: 3rd+ connection must be from a known IP
    if (group.size > 2 && !this.reconnectCheck(group, remote)) {
      this.log.error('connect.unexpectedRemote', { remote_ip: remote });
      return null;
    }

    const session: Session = {
      sessionId,
      started: Date.now(),
      msgCount: 0,
      dataExchanged: 0,
      remote,
      resumable,
      resumeToken: newToken(),
      pending: [],
    };

    group.set(sessionId, { ws, session });

    this.log.debug('connect.new', {
      channel: channelKey,
      session: sessionId,
      remote_ip: remote,
    });

    return {
      sessionId,
      channelKey,
      resume:
        this.settings.resume_window > 0 && resumable
          ? session.resumeToken
          : undefined,
      pending: [],
    };
  }

  private resumeRefused(channelKey: string, remote: string | null): null {
    this.log.warn('connect.resumeRefused', {
      channel: channelKey,
      remote_ip: remote,
    });
    this.metrics.increment('conn.resume.rejected');
    return null;
  }

  sendMessage(
    channelKey: string,
    message: string,
    skipSessionId: string
  ): boolean {
    const group = this.channels.get(channelKey);
    if (!group) return true;

    // The client sends only after it reads the greeting, so it has the new token.
    const sender = group.get(skipSessionId);
    if (sender) sender.session.prevToken = undefined;

    const maxData = this.settings.max_data;
    const msgLen = Buffer.byteLength(message, 'utf8');

    for (const [, participant] of group) {
      const { session } = participant;
      const remote = session.remote ?? 'Unknown';

      if (
        maxData > 0 &&
        (session.dataExchanged > maxData || msgLen > maxData)
      ) {
        this.log.warn('send.tooMuchData', {
          channel: channelKey,
          remote_ip: remote,
        });
        this.metrics.increment('conn.max.data');
        this.shutdown(channelKey);
        return false;
      }
      session.dataExchanged += msgLen;

      const maxExchanges = this.settings.max_exchanges;
      session.msgCount += 1;
      if (maxExchanges > 0 && session.msgCount > maxExchanges) {
        this.log.warn('send.tooManyMessages', {
          channel: channelKey,
          remote_ip: remote,
        });
        this.metrics.increment('conn.max.msg');
        this.shutdown(channelKey);
        return false;
      }

      if (session.sessionId !== skipSessionId) {
        if (session.droppedAt !== undefined) {
          if (session.pending.length >= this.settings.resume_buffer) {
            this.metrics.increment('conn.resume.overflow');
            this.shutdown(channelKey);
            return false;
          }
          session.pending.push(message);
        } else if (participant.ws.readyState === participant.ws.OPEN) {
          participant.ws.send(message);
        }
      }
    }
    return true;
  }

  /**
   * A dropped participant keeps its place for `resume_window` seconds, so a
   * client whose socket died (e.g. a backgrounded mobile browser) can resume
   * the same encrypted session instead of failing the pairing.
   *
   * `closed`: the client sent a close frame, so it is not coming back.
   */
  disconnect(channelKey: string, sessionId: string, closed = false): void {
    const group = this.channels.get(channelKey);
    if (!group) return;

    const participant = group.get(sessionId);
    if (
      this.settings.resume_window > 0 &&
      !closed &&
      participant?.session.resumable
    ) {
      if (participant.session.droppedAt === undefined) {
        participant.session.droppedAt = Date.now();
        this.metrics.increment('conn.resume.held');
      }
      // Cut the old socket so only the resumed one can speak for this place.
      participant.ws.terminate();
      return;
    }
    if (participant) {
      this.log.debug('disconnect', { session: sessionId });
      this.closeWs(participant.ws);
    }

    group.delete(sessionId);

    if (group.size === 0) {
      this.shutdown(channelKey);
    }
  }

  shutdown(channelKey: string): void {
    const group = this.channels.get(channelKey);
    if (group) {
      for (const [, participant] of group) {
        this.closeWs(participant.ws);
      }
    }
    this.log.debug('channel.removed', { channel: channelKey });
    this.channels.delete(channelKey);
  }

  /**
   * Close channels whose dropped participant did not come back in time. The
   * peer still waiting would otherwise never learn the pairing is dead.
   */
  expireDropped(): void {
    const windowMs = this.settings.resume_window * 1000;
    const now = Date.now();
    for (const [channelKey, group] of this.channels) {
      for (const { session } of group.values()) {
        if (
          session.droppedAt !== undefined &&
          now - session.droppedAt > windowMs
        ) {
          this.metrics.increment('conn.resume.expired');
          this.shutdown(channelKey);
          break;
        }
      }
    }
  }

  /** Debug only: cut the newest participant's socket without a close frame,
   * as a network drop would, to exercise resume. */
  dropNewest(channelKey: string): boolean {
    let newest: Participant | undefined;
    for (const p of this.channels.get(channelKey)?.values() ?? []) {
      if (
        p.session.droppedAt === undefined &&
        (!newest || p.session.started >= newest.session.started)
      ) {
        newest = p;
      }
    }
    newest?.ws.terminate();
    return newest !== undefined;
  }

  /** Close with 4000, which tells a resuming client the channel is gone, so
   * it stops retrying. */
  private closeWs(ws: WebSocket): void {
    try {
      ws.close(CHANNEL_CLOSED_CODE);
    } catch {
      // ignore errors on close
    }
  }

  private reconnectCheck(
    group: Map<string, Participant>,
    newRemote: string | null
  ): boolean {
    if (!newRemote) return false;
    for (const [, participant] of group) {
      if (participant.session.remote === newRemote) {
        return true;
      }
    }
    return false;
  }
}
