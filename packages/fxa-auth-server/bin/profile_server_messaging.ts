/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Important! Must be required first to get proper hooks in place.
import '../lib/monitoring';
import Sentry = require('@sentry/node');

const config = require('../config').default.getProperties();
import { StatsD } from 'hot-shots';
const statsd = new StatsD(config.statsd);
import logFactory = require('../lib/log');
import TokenFactory = require('../lib/tokens');
import SQSReceiverFactory = require('../lib/sqs');
import profileUpdatesFactory = require('../lib/profile/updates');
import push = require('../lib/push');

import { createDB } from '../lib/db';

const log = logFactory(config.log.level, 'profile-server-messaging', statsd);
const Token = TokenFactory(log, config);
const SQSReceiver = SQSReceiverFactory(log, statsd);
const profileUpdates = profileUpdatesFactory(log);
const DB = createDB(config, log, Token);

const profileUpdatesQueue = new SQSReceiver(
  config.profileServerMessaging.region,
  [config.profileServerMessaging.profileUpdatesQueueUrl]
);

DB.connect(config).then((db) => {
  Sentry.captureMessage('Auth Server Profile Message Queue Started', {
    level: 'info',
    tags: {
      service: 'fxa-auth-server-profile-server-messaging',
      env: config.env,
    },
  });

  profileUpdates(profileUpdatesQueue, push(log, db, config, statsd), db);
});
