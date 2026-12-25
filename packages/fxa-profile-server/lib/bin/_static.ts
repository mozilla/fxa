/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Important! Must be required first to get proper hooks in place.
import '../monitoring';

import configuration = require('../config');
import loggerFactory = require('../logging');
import Server = require('../server/_static');

const logger = loggerFactory('bin._static');
const config = configuration.getProperties();

if (config.env !== 'development') {
  logger.warn('sanity-check', 'static bin should only be used for local dev!');
}

async function start() {
  const server = await Server.create();

  try {
    await server.start();
    logger.info('listening', server.info.uri);
  } catch (err) {
    logger.error('failed to start', err);
  }
}

start();
