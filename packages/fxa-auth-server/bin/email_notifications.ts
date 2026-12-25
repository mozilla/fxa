/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Important! Must be required first to get proper hooks in place.
import '../lib/monitoring';

import Sentry = require('@sentry/node');
const config = require('../config').default.getProperties();
import { StatsD } from 'hot-shots';
import { CurrencyHelper } from '../lib/payments/currencies';

import { Container } from 'typedi';
import { AuthFirestore, AppConfig, AuthLogger } from '../lib/types';
import { StripeHelper } from '../lib/payments/stripe';
import { setupFirestore } from '../lib/firestore-db';
import { gleanMetrics } from '../lib/metrics/glean';
const glean = gleanMetrics(config);

const statsd = new StatsD(config.statsd);
Container.set(StatsD, statsd);
import logFactory = require('../lib/log');
const log = logFactory(config.log.level, 'fxa-email-bouncer', {
  statsd,
});

Container.set(AppConfig, config);
Container.set(AuthLogger, log);

// Set currencyHelper before stripe and paypal helpers, so they can use it.
try {
  // eslint-disable-next-line
  const currencyHelper = new CurrencyHelper(config);
  Container.set(CurrencyHelper, currencyHelper);
} catch (err) {
  log.error('Invalid currency configuration', {
    err: { message: err.message },
  });
  process.exit(1);
}

const authFirestore = setupFirestore(config);
Container.set(AuthFirestore, authFirestore);

let stripeHelper: StripeHelper | undefined = undefined;
if (config.subscriptions && config.subscriptions.stripeApiKey) {
  const { createStripeHelper } = require('../lib/payments/stripe');
  stripeHelper = createStripeHelper(log, config, statsd);
  Container.set(StripeHelper, stripeHelper);

  if (config.subscriptions.paypalNvpSigCredentials.enabled) {
    const { PayPalClient } = require('@fxa/payments/paypal');
    const { PayPalHelper } = require('../lib/payments/paypal/helper');
    const paypalClient = new PayPalClient(
      config.subscriptions.paypalNvpSigCredentials,
      statsd
    );
    Container.set(PayPalClient, paypalClient);
    const paypalHelper = new PayPalHelper({ log });
    Container.set(PayPalHelper, paypalHelper);
  }
}

import { AppError as error } from '@fxa/accounts/errors';
import TokenFactory = require('../lib/tokens');
import SQSReceiverFactory = require('../lib/sqs');
import bouncesFactory = require('../lib/email/bounces');
import deliveryFactory = require('../lib/email/delivery');
import deliveryDelayFactory = require('../lib/email/delivery-delay');
import notificationsFactory = require('../lib/email/notifications');

import { createDB } from '../lib/db';

const Token = TokenFactory(log, config);
const SQSReceiver = SQSReceiverFactory(log, statsd);
const bounces = bouncesFactory(log, error, config, statsd);
const delivery = deliveryFactory(log, glean);
const deliveryDelay = deliveryDelayFactory(log, statsd);
const notifications = notificationsFactory(log, error);
const DB = createDB(config, log, Token);

const {
  bounceQueueUrl,
  complaintQueueUrl,
  deliveryQueueUrl,
  deliveryDelayQueueUrl,
  notificationQueueUrl,
  region,
} = config.emailNotifications;

const bounceQueue = new SQSReceiver(region, [
  bounceQueueUrl,
  complaintQueueUrl,
]);
const deliveryQueue = new SQSReceiver(region, [deliveryQueueUrl]);
const deliveryDelayQueue = new SQSReceiver(region, [deliveryDelayQueueUrl]);
const notificationQueue = new SQSReceiver(region, [notificationQueueUrl]);

DB.connect(config).then((db) => {
  Sentry.captureMessage('Auth Server Email Notifications Queue Started', {
    level: 'info',
    tags: {
      service: 'fxa-auth-server-email-notifications',
      env: config.env,
    },
  });

  bounces(bounceQueue, db);
  delivery(deliveryQueue);
  deliveryDelay(deliveryDelayQueue);
  notifications(notificationQueue, db);
});
