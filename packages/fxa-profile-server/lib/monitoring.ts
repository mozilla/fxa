/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Sentry = require('@sentry/node');
const { version } = require('../package.json');

// config registers the @fxa/* path aliases, so it must load before them.
import configuration = require('./config');
import { initTracing } from '@fxa/shared/otel';
import { initSentry } from '@fxa/shared/sentry-node';
import loggerFactory = require('./logging');

const log = loggerFactory('configure-sentry');
const config: ReturnType<typeof configuration.getProperties> & {
  tracing: { sentry?: { enabled: boolean } };
  sentry: { skipOpenTelemetrySetup?: boolean };
} = configuration.getProperties();

// Sentry also uses OTEL under the hood. Tracing must start first, and each side
// must know about the other, or traces and breadcrumbs bleed between requests.
if (config.sentry?.dsn) {
  config.tracing.sentry = { enabled: true };
}
if (initTracing(config.tracing, log)) {
  config.sentry.skipOpenTelemetrySetup = true;
}
initSentry(
  {
    ...config,
    release: version,
    integrations: [Sentry.linkedErrorsIntegration({ key: 'jse_cause' })],
  },
  log
);
