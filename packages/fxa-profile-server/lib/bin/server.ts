/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Important! Must be required first to get proper hooks in place.
import '../monitoring';

// Proves @fxa/* resolves at runtime. Remove once a real @fxa import lands.
import '@fxa/shared/l10n';
import configuration = require('../config');
import db = require('../db');
import loggerFactory = require('../logging');
import Server = require('../server');

const logger = loggerFactory('bin.server');

// The stringify/parse is to force the output back to unindented json.
logger.info('config', JSON.stringify(JSON.parse(configuration.toString())));

async function start() {
  const server = await Server.create();
  const events = require('../events')(server);
  try {
    await db.ping();
    await server.start();
    logger.info('listening', server.info.uri);
    events.start();
  } catch (err) {
    logger.critical('server.start', err);
    process.exit(1);
  }
}

start();
