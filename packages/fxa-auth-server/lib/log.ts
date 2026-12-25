/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { EventEmitter } from 'events';
import util = require('util');
import mozlog = require('mozlog');
import { config } from '../config';
const logConfig = config.get('log');
const amplitudeConfig = config.get('amplitude');
import { amplitude } from '@fxa/shared/metrics/amplitude';
const validateAmplitudeEvent = amplitude.validate;
let statsd;
import Sentry = require('@sentry/node');
import notifier = require('./notifier');
import validators = require('./oauth/validators');
import { reportSentryMessage } from './sentry';

const ISSUER = config.get('domain') || '';
const CLIENT_ID_TO_SERVICE_NAMES = config.get('oauth.clientIds') || {};

// Keeps track of how many times a logger name has been used.
const _registered: Record<string, number> = {};

function Lug(this: any, options) {
  const name = options.name || 'fxa-auth-server';
  EventEmitter.call(this);

  // Ensure that names are unique. If two loggers are created with the same
  // name, a double log scenario occurs.
  if (_registered[name] === undefined) {
    this.name = name;
  } else {
    let i = 1;
    while (_registered[`${name}-${i}`] !== undefined) {
      i++;
    }
    this.name = `${name}-${i}`;
  }

  this.logger = (mozlog as any)({
    app: this.name,
    level: options.level,
    stream: options.stderr || process.stderr,
    fmt: options.fmt,
  })();
  _registered[this.name] = 1;

  this.stdout = options.stdout || process.stdout;

  this.nodeTracer = options.nodeTracer;

  this.notifier = notifier(this, statsd);

  // Encourage avoiding scenarios where loggers names have to be incremented.
  if (this.name !== name) {
    const msg = `Logger with name of ${name} already registered. Adjusting name to ${this.name} to prevent double log scenario.`;
    this.logger.warn('init', { msg });
  }
}
util.inherits(Lug, EventEmitter);

Lug.prototype.close = function (this: any) {};

Lug.prototype.getTraceId = function (this: any, data) {
  const result: Record<string, any> = {};

  // Try decorating result with otel traceId
  try {
    const otelTraceId = this.nodeTracer?.getTraceId();
    if (otelTraceId) {
      result.otelTraceId = otelTraceId;
    }
  } catch (err) {
    // Don't let a hiccup break logging
    result.otelTraceIdErr = err;
  }

  // Try decorating result with sentry trace id
  try {
    const spanContext = Sentry.getActiveSpan()?.spanContext();
    if (spanContext) {
      result.sentryTraceId = spanContext.traceId;
    }
  } catch (err) {
    // Don't let a hiccup break logging
    result.sentryTraceIdError = err;
  }

  return result;
};

// Polyfill to make this compatible with nestjs logger which always supports a 'log' method.
Lug.prototype.log = function (this: any, op, data) {
  this.logger.info(op, Object.assign({}, data, this.getTraceId()));
};

// Expose the standard error/warn/info/debug/etc log methods.

Lug.prototype.trace = function (this: any, op, data) {
  this.logger.debug(op, Object.assign({}, data, this.getTraceId()));
};

Lug.prototype.debug = function (this: any, op, data) {
  this.logger.debug(op, Object.assign({}, data, this.getTraceId()));
};

Lug.prototype.error = function (this: any, op, data) {
  // If the error object contains an email address,
  // lift it into top-level fields so that our
  // PII-scrubbing tool is able to find it.
  if (data && data.err && data.err.email) {
    if (!data.email) {
      data.email = data.err.email;
    }
    data.err.email = null;
  }
  this.logger.error(op, { ...(data || {}), ...this.getTraceId() });
};

Lug.prototype.fatal = function (this: any, op, data) {
  this.logger.critical(op, Object.assign({}, data, this.getTraceId()));
};

Lug.prototype.warn = function (this: any, op, data) {
  this.logger.warn(op, Object.assign({}, data, this.getTraceId()));
};

Lug.prototype.info = function (this: any, op, data) {
  this.logger.info(op, Object.assign({}, data, this.getTraceId()));
};

Lug.prototype.begin = function (this: any, op, request) {
  this.logger.debug(op);
};

Lug.prototype.stat = function (this: any, stats) {
  this.logger.info('stat', stats);
};

// Log a request summary line.
// This gets called once for each completed request.
// See https://mana.mozilla.org/wiki/display/CLOUDSERVICES/Logging+Standard
// for a discussion of this format and why it's used.

Lug.prototype.summary = function (this: any, request, response) {
  if (request.method === 'options') {
    return;
  }

  request.emitRouteFlowEvent(response);

  const payload = request.payload || {};
  const query = request.query || {};
  const credentials = (request.auth && request.auth.credentials) || {};
  const responseBody = (response && response.source) || {};

  const line: Record<string, any> = {
    status: response.isBoom ? response.output.statusCode : response.statusCode,
    errno: response.errno || (response.source && response.source.errno) || 0,
    rid: request.id,
    path: request.path,
    lang: request.app.acceptLanguage,
    agent: request.headers['user-agent'],
    sigsciRequestId: request.headers['x-sigsci-requestid'],
    clientJa4: request.headers['client-ja4'],
    remoteAddressChain: request.app.remoteAddressChain,
    accountRecreated: request.app.accountRecreated,
    t: Date.now() - request.info.received,
    uid:
      credentials.uid ||
      payload.uid ||
      query.uid ||
      response.uid ||
      responseBody.uid ||
      '00',
    service: payload.service || query.service,
    reason: payload.reason || query.reason,
    redirectTo: payload.redirectTo || query.redirectTo,
    keys: !!query.keys,

    // Additional data used by the DataFlow fraud detection pipeline.
    // Logging PII for the fraud detection pipeline has been given
    // the green light so that the fraud detection logic can
    // handle much of the logic the customs server currently does.
    method: request.method,
    email: credentials.email || payload.email || query.email,
    phoneNumber: responseBody.formattedPhoneNumber,
  };

  if (line.status >= 500) {
    line.trace = request.app.traced;
    line.stack = response.stack;
    this.error('request.summary', line);
  }
};

// Broadcast an event to attached services, such as sync.
// In production, these events are broadcast to relying services over SNS/SQS.
Lug.prototype.notifyAttachedServices = async function (
  this: any,
  name,
  request,
  data,
  onSent
) {
  let metricsContextData = {};
  if (request.gatherMetricsContext) {
    metricsContextData = await request.gatherMetricsContext({});
  }

  // Add a timestamp that this event occurred to help attached services resolve any
  // potential timing issues
  const now = Date.now();
  data.timestamp = data.timestamp || now; // Leave as milliseconds
  data.ts = data.ts || now / 1000; // Convert to float seconds

  // Tag all events with the issuing service.
  data.iss = ISSUER;

  // convert an oauth client-id to a human readable format, if a name is available.
  // If no name is available, continue to use the client_id. Note that oauth client
  // IDs are always hex strings. So values like sync or none aren't valid...
  if (data.service && validators.HEX_STRING.test(data.service)) {
    data.clientId = data.service;
    data.service = CLIENT_ID_TO_SERVICE_NAMES[data.service] || data.service;
  }

  const e = {
    event: name,
    data,
  };
  e.data.metricsContext = metricsContextData;

  this.debug('notify.attached', e);
  if (onSent) {
    this.notifier.send(e, onSent);
  } else {
    this.notifier.send(e);
  }
};

// Log an activity metrics event.
// These events indicate key points at which a particular
// user has interacted with the service.

Lug.prototype.activityEvent = function (this: any, data) {
  if (!data || !data.event || !data.uid) {
    this.error('log.activityEvent', { data });
    return;
  }

  this.logger.info('activityEvent', data);
};

// Log a flow metrics event.
// These events help understand the user's sign-in or sign-up journey.

Lug.prototype.flowEvent = function (this: any, data) {
  if (!data || !data.event || !data.flow_id || !data.flow_time || !data.time) {
    return;
  }

  this.logger.info('flowEvent', data);
};

Lug.prototype.amplitudeEvent = function (this: any, data) {
  // @TODO We can remove this guard once we return early after a schema
  // validation failure.
  if (!data || !data.event_type || (!data.device_id && !data.user_id)) {
    this.error('amplitude.missingData', { data });
    return;
  }

  if (amplitudeConfig.schemaValidation) {
    try {
      validateAmplitudeEvent(data);
    } catch (err) {
      this.error('amplitude.validationError', { err, amplitudeEvent: data });

      // Since we are adding a schema retroactively, let's be conservative:
      // temporarily capture any validation "errors" with Sentry to ensure
      // that the schema is not too strict against existing events.  We'll
      // update the schema accordingly.  And allow the events in the
      // meantime.
      Sentry.withScope((scope) => {
        scope.setContext('amplitude.validationError', {
          event_type: data.event_type,
          flow_id: data.user_properties.flow_id,
          error: err.message,
        });
        reportSentryMessage('Amplitude event failed validation', 'error');
      });
    }
  }

  this.logger.info('amplitudeEvent', data);
};

export = function (level, name?, options: Record<string, any> = {}): any {
  if (arguments.length === 1 && typeof level === 'object') {
    options = level;
    level = options.level;
    name = options.name;
  }
  options.name = name;
  options.level = level;
  options.fmt = logConfig.fmt;
  const log = new Lug(options);

  log.stdout.on('error', (err) => {
    if (err.code === 'EPIPE') {
      log.emit('error', err);
    }
  });

  if (options.statsd) {
    statsd = options.statsd;
  }

  return log;
};
