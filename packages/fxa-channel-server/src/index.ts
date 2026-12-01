import { readFileSync } from 'node:fs';
import { initSentry } from '@fxa/shared/sentry-node';

import { version } from '../package.json';
import { loadSettings } from './settings';
import { createLogger } from './logging';
import { createMetrics } from './metrics';
import { createApp } from './app';
import { createSenderLookup } from './meta';

const settings = loadSettings();
const log = createLogger(settings.human_logs);
const metrics = createMetrics(settings, log);

if (settings.sentry_dsn) {
  initSentry(
    {
      release: version,
      sentry: {
        dsn: settings.sentry_dsn,
        env: settings.sentry_env,
        serverName: 'fxa-channel-server',
      },
    },
    log
  );
}

// The release build writes packages/version.json; a source checkout has none.
function readVersionJson(): string {
  try {
    return readFileSync('../version.json', 'utf8');
  } catch {
    return '{}';
  }
}

const { server, wss } = createApp({
  settings,
  log,
  metrics,
  senderLookup: createSenderLookup(settings, log),
  version,
  versionJson: readVersionJson(),
});

// --- Start ---

const addr = `${settings.hostname}:${settings.port}`;
server.listen(settings.port, settings.hostname, () => {
  log.info('server.start', { addr });
  metrics.increment('server.start');
});

// Graceful shutdown
function shutdown(): void {
  log.info('server.shutdown', {});
  metrics.increment('server.shutdown');
  wss.close();
  server.close();
  // Exiting from the callback lets the buffered metrics go out first.
  metrics.close(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
