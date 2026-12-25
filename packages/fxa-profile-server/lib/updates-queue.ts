/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import config = require('./config');
import loggerFactory = require('./logging');
import SQSSenderFactory = require('./sqs');

const logger = loggerFactory('updates_queue');
const SQSSender = SQSSenderFactory(logger);

const profileUpdatedQueue = new SQSSender(
  config.get('authServerMessaging.region'),
  config.get('authServerMessaging.profileUpdatesQueueUrl')
);

function notifyProfileUpdated(uid: Buffer | string) {
  return profileUpdatedQueue.send({ uid: uid.toString('hex') });
}

export = notifyProfileUpdated;
