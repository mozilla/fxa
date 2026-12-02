import {
  createServer,
  type IncomingMessage,
  type Server,
  type ServerResponse,
} from 'node:http';
import { WebSocketServer, WebSocket } from 'ws';
import * as Sentry from '@sentry/node';

import type { Settings } from './settings';
import type { Logger } from './logging';
import type { MetricsClient } from './metrics';
import { ChannelServer, CHANNEL_CLOSED_CODE, CHANNEL_GONE } from './server';
import { ChannelID } from './channelid';
import type { SenderData } from './meta';

export interface AppDeps {
  settings: Settings;
  log: Logger;
  metrics: MetricsClient;
  /** Describes the sender of a connection. */
  senderLookup: (req: IncomingMessage) => SenderData;
  /** Package version, reported by /__heartbeat__. */
  version: string;
  /** Body served by /__version__. */
  versionJson: string;
}

export interface App {
  /** The HTTP server; the caller listens on it and closes it. */
  server: Server;
  /** The WebSocket server attached to `server`'s upgrade requests. */
  wss: WebSocketServer;
}

/** Wires the HTTP endpoints and the WebSocket relay, without listening. */
export function createApp({
  settings,
  log,
  metrics,
  senderLookup,
  version,
  versionJson,
}: AppDeps): App {
  const channelServer = new ChannelServer(settings, log, metrics);

  // --- HTTP server ---

  function handleHttp(req: IncomingMessage, res: ServerResponse): void {
    const url = req.url ?? '/';

    if (url === '/__heartbeat__') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ version, status: 'ok' }));
      return;
    }

    if (url === '/__lbheartbeat__') {
      res.writeHead(200);
      res.end();
      return;
    }

    if (url === '/__version__') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(versionJson);
      return;
    }

    // Debug only: drop the newest participant of a channel to exercise resume.
    if (settings.debug && url.startsWith('/__drop__/')) {
      const channel = ChannelID.fromString(url.slice('/__drop__/'.length));
      const status = !channel
        ? 400
        : channelServer.dropNewest(channel.key)
          ? 200
          : 404;
      res.writeHead(status);
      res.end(status === 200 ? 'dropped' : undefined);
      return;
    }

    // All other non-websocket requests
    res.writeHead(404);
    res.end();
  }

  const server = createServer(handleHttp);

  // The resume token rides in Sec-WebSocket-Protocol as `resume.<32 hex>`,
  // not the URL, which proxies and load balancers tend to log.
  const RESUME_PROTOCOL = /^resume\.[0-9a-fA-F]{32}$/;

  const wss = new WebSocketServer({
    noServer: true,
    // A browser drops the connection unless the server echoes the protocol it asked for.
    handleProtocols: (protocols) =>
      [...protocols].find((p) => RESUME_PROTOCOL.test(p)) ?? false,
  });

  // --- WebSocket upgrade ---

  server.on('upgrade', (req, socket, head) => {
    const [path, query = ''] = (req.url ?? '').split('?');

    // Only accept /v1/ws/ and /v1/ws/{channelid}
    const wsMatch = path.match(/^\/v1\/ws\/(.*)?$/);
    if (!wsMatch) {
      metrics.increment('conn.upgrade', { tag: 'rejected' });
      socket.destroy();
      return;
    }

    wss.handleUpgrade(req, socket, head, (ws) => {
      metrics.increment('conn.upgrade', { tag: 'accepted' });
      // Only a client that asks for resume is held after a drop, so legacy
      // clients keep the old behavior.
      const resumable = query.split('&').includes('resume=1');
      handleWebSocket(ws, req, wsMatch[1] ?? '', resumable);
    });
  });

  function handleWebSocket(
    ws: WebSocket,
    req: IncomingMessage,
    channelParam: string,
    resumable: boolean
  ): void {
    // Registered before any early return: a socket being closed still reads
    // frames, and an 'error' event with no listener would crash the process.
    ws.on('error', (err) => {
      log.error('conn.error', { err });
      Sentry.captureException(err);
    });

    const sender = senderLookup(req);

    let channelKey: string;
    let initialConnection: boolean;

    if (!channelParam) {
      // New channel
      initialConnection = true;
      channelKey = ChannelID.generate().key;
      metrics.increment('conn.request', { tag: 'new' });
    } else {
      const parsed = ChannelID.fromString(channelParam);
      if (parsed) {
        initialConnection = false;
        channelKey = parsed.key;
        metrics.increment('conn.request', { tag: 'existing' });
      } else {
        log.warn('conn.invalidChannelId', { raw: channelParam });
        metrics.increment('conn.request', { tag: 'error' });
        ws.terminate();
        return;
      }
    }

    const result = channelServer.connect(
      ws,
      channelKey,
      sender.remote ?? null,
      initialConnection,
      ws.protocol ? ws.protocol.slice('resume.'.length) : null,
      resumable
    );

    if (result === CHANNEL_GONE) {
      // Tells a resuming client the channel is gone, so it stops retrying.
      ws.close(CHANNEL_CLOSED_CODE);
      return;
    }
    if (!result) {
      ws.terminate();
      return;
    }

    const { sessionId } = result;
    metrics.increment('conn.create');

    log.debug('conn.start', {
      session: sessionId,
      channel: channelKey,
      remote_ip: sender.remote,
    });

    // Tell the client what their channel is, and how to resume it, then
    // replay anything it missed while dropped.
    const channelInfo = JSON.stringify({
      link: `/v1/ws/${channelKey}`,
      channelid: channelKey,
      resume: result.resume,
    });
    ws.send(channelInfo);
    for (const message of result.pending) ws.send(message);

    // --- Heartbeat / timeout ---
    const connStart = Date.now();
    let lastActivity = Date.now();

    const heartbeatTimer = setInterval(() => {
      const now = Date.now();

      // Client timeout (no activity)
      if (now - lastActivity > settings.client_timeout * 1000) {
        log.info('conn.expired', {
          session: sessionId,
          channel: channelKey,
          remote_ip: sender.remote,
        });
        metrics.increment('conn.expired');
        cleanup(DisconnectReason.Timeout);
        return;
      }

      // Connection lifespan exceeded
      if (now - connStart > settings.conn_lifespan * 1000) {
        log.info('conn.timeout', {
          session: sessionId,
          channel: channelKey,
          remote_ip: sender.remote,
        });
        metrics.increment('conn.timeout');
        cleanup(DisconnectReason.Timeout);
        return;
      }

      // Send ping
      if (ws.readyState === WebSocket.OPEN) {
        ws.ping();
      }
    }, settings.heartbeat_interval * 1000);

    const enum DisconnectReason {
      None = 'none',
      Timeout = 'timeout',
      /** The client sent a close frame, so it is not coming back. */
      Closed = 'closed',
    }

    function cleanup(reason: DisconnectReason): void {
      clearInterval(heartbeatTimer);
      const duration = Date.now() - connStart;
      metrics.timing('conn.length', duration);
      log.debug('conn.end', {
        session: sessionId,
        remote_ip: sender.remote,
        reason,
      });
      metrics.increment('conn.disconnect', { tag: reason });
      channelServer.disconnect(
        channelKey,
        sessionId,
        reason === DisconnectReason.Closed
      );
    }

    // --- WebSocket event handlers ---

    ws.on('pong', () => {
      metrics.increment('conn.pong');
      lastActivity = Date.now();
    });

    ws.on('message', (data, isBinary) => {
      lastActivity = Date.now();
      metrics.increment('msg.received');

      if (isBinary) {
        log.info('msg.binary', { remote_ip: sender.remote });
        metrics.increment('msg.binary');
        return;
      }

      const text = data.toString('utf8').trim();

      log.debug('msg.received', { remote_ip: sender.remote });

      const envelope = JSON.stringify({
        message: text,
        sender: buildSenderJson(sender),
      });

      const sent = channelServer.sendMessage(channelKey, envelope, sessionId);
      metrics.increment('msg.send', { tag: sent ? 'ok' : 'channel_closed' });
    });

    ws.on('close', (code) => {
      // 1006 means the socket went away without a close frame.
      metrics.increment('conn.close', {
        tag: code === 1006 ? 'dropped' : 'clean',
      });
      cleanup(code === 1006 ? DisconnectReason.None : DisconnectReason.Closed);
    });

    ws.on('error', () => {
      cleanup(DisconnectReason.None);
    });
  }

  return { server, wss };
}

function buildSenderJson(sender: SenderData): Record<string, string> {
  const obj: Record<string, string> = {};
  if (sender.remote) obj.remote = sender.remote;
  if (sender.city) obj.city = sender.city;
  if (sender.region) obj.region = sender.region;
  if (sender.country) obj.country = sender.country;
  if (sender.ua) obj.ua = sender.ua;
  return obj;
}
