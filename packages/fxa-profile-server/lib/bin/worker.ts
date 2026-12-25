/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Important! Must be required first to get proper hooks in place.
import '../monitoring';

import Sentry = require('@sentry/node');
import loggerFactory = require('../logging');
import Server = require('../server/worker');

const logger = loggerFactory('bin.worker');

async function start() {
  const server = await Server.create();

  try {
    await server.start();
    logger.info('listening', server.info.uri);
    Sentry.captureMessage('Profile worker started', {
      level: 'info',
      tags: { service: 'fxa-profile-server' },
    });
  } catch (err) {
    logger.error('failed to start', err);
  }
}

start();
