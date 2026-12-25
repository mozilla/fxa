/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const pick = (obj, keys) =>
  Object.fromEntries(keys.filter((k) => k in obj).map((k) => [k, obj[k]]));
import amplitude = require('./amplitude');
import config = require('./configuration');
import flowMetrics = require('./flow-metrics');
import loggerFactory = require('./logging/log');
const log = loggerFactory('server.flow-event');
const geodbConfig = config.get('geodb');
import { createGeoDBLookup } from '@fxa/shared/geodb';
const geodb = createGeoDBLookup(geodbConfig.dbPath);
import { remoteAddress as createRemoteAddress } from '@fxa/shared/express';
const remoteAddress = createRemoteAddress(config.get('clientAddressDepth'));
import { geolocate as createGeolocate } from '@fxa/shared/express';
const geolocate = createGeolocate(geodb)(remoteAddress)(log);
import os = require('os');
import statsd = require('./statsd');
import {
  VERSION,
  PERFORMANCE_TIMINGS,
  limitLength,
  isValidTime,
} from './flow-performance';

import { PATTERNS as VALIDATION_PATTERNS } from './validation';
const DNT_ALLOWED_DATA = ['context', 'entrypoint', 'service'];
const NO_DNT_ALLOWED_DATA = DNT_ALLOWED_DATA.concat([
  'utm_campaign',
  'utm_content',
  'utm_medium',
  'utm_source',
]);
const HOSTNAME = os.hostname();

const FLOW_BEGIN_EVENT = 'flow.begin';
const FLOW_ID_KEY = config.get('flow_id_key');
const FLOW_ID_EXPIRY = config.get('flow_id_expiry');
const FLOW_METRICS_DISABLED = config.get('flow_metrics_disabled');

const ENTRYPOINT_PATTERN = /^[\w.:-]+$/;
const VALID_FLOW_EVENT_PROPERTIES = [
  { key: 'client_id', pattern: VALIDATION_PATTERNS.SERVICE },
  { key: 'context', pattern: VALIDATION_PATTERNS.CONTEXT },
  { key: 'entryPoint', pattern: ENTRYPOINT_PATTERN },
  { key: 'entrypoint', pattern: ENTRYPOINT_PATTERN },
  { key: 'flowId', pattern: /^[0-9a-f]{64}$/ },
  { key: 'service', pattern: VALIDATION_PATTERNS.SERVICE },
];

const UTM_PATTERN = /^[\w.%-]+$/;

const metricsRequest = (req, metrics, requestReceivedTime) => {
  if (FLOW_METRICS_DISABLED || !isValidFlowData(metrics, requestReceivedTime)) {
    return;
  }

  metrics.location = geodbConfig.enabled ? geolocate(req) : {};

  const events = metrics.events || [];
  const { initialView } = metrics;
  events.forEach((event) => {
    if (event.type === FLOW_BEGIN_EVENT) {
      event.time = metrics.flowBeginTime;
      event.flowTime = 0;
    } else {
      event.time = estimateTime({
        start: metrics.startTime,
        offset: event.offset,
        sent: metrics.flushTime,
        received: requestReceivedTime,
      });

      if (event.type === 'loaded') {
        event = Object.assign({}, event, {
          type: `flow.performance.${initialView}`,
        });
      }

      if (!isValidTime(event.time, requestReceivedTime, FLOW_ID_EXPIRY)) {
        return;
      }

      if (/^flow\.timing\./.test(event.type)) {
        const separatorIndex = event.type.lastIndexOf('.');
        event.flowTime = event.type.substr(separatorIndex + 1);
        event.type = event.type.substr(0, separatorIndex);
      } else {
        event.flowTime = event.time - metrics.flowBeginTime;
      }
    }

    amplitude(event, req, metrics);

    if (event.type.substr(0, 7) === 'screen.') {
      event = Object.assign({}, event, {
        type: `flow.${event.type.substr(7)}.view`,
      });
    }

    if (event.type.substr(0, 5) === 'flow.') {
      logFlowEvent(event, metrics, req);
    }
  });
};

function isValidFlowData(metrics, requestReceivedTime) {
  if (!metrics.flowId) {
    return false;
  }

  if (
    !isValidTime(metrics.flowBeginTime, requestReceivedTime, FLOW_ID_EXPIRY)
  ) {
    return false;
  }

  if (
    !VALID_FLOW_EVENT_PROPERTIES.every((p) =>
      isValidProperty(metrics[p.key], p.pattern)
    )
  ) {
    return false;
  }

  return flowMetrics.validate(
    FLOW_ID_KEY,
    metrics.flowId,
    metrics.flowBeginTime
  );
}

function isValidProperty(propertyValue, pattern) {
  if (propertyValue) {
    return pattern.test(propertyValue);
  }

  return true;
}

function estimateTime(times) {
  const skew = times.received - times.sent;
  return times.start + times.offset + skew;
}

function logFlowEvent(event, data, request) {
  const { location } = data;
  const eventData = Object.assign(
    {
      country: location && location.country,
      event: event.type,
      flow_id: data.flowId, //eslint-disable-line camelcase
      flow_time: Math.floor(event.flowTime), //eslint-disable-line camelcase
      hostname: HOSTNAME,
      op: 'flowEvent',
      pid: process.pid,
      region: location && location.state,
      userAgent: request.headers['user-agent'],
      v: VERSION,
    },
    Object.fromEntries(
      Object.entries(pickFlowData(data, request)).map(([k, v]) => [
        k,
        sanitiseData(v),
      ])
    )
  );

  optionallySetFallbackData(eventData, 'service', data.client_id);
  optionallySetFallbackData(eventData, 'entrypoint', data.entryPoint);

  // The data pipeline listens on stderr.
  process.stderr.write(JSON.stringify(eventData) + '\n');
  logStatsdPerfEvent(eventData);
}

function logStatsdPerfEvent(eventData) {
  // See https://github.com/mozilla/fxa/blob/main/packages/fxa-auth-server/docs/metrics-events.md#success-event-names
  if (eventData.event.startsWith('flow.performance.')) {
    const navTimingMetricNames = PERFORMANCE_TIMINGS.map((x) => x.event);
    const perfMetricNameParts = eventData.event.split('.');
    const view = perfMetricNameParts[2];
    if (perfMetricNameParts.length === 3) {
      statsd.timing('nt.total', eventData.flow_time, { view });
    } else if (navTimingMetricNames.includes(perfMetricNameParts[3])) {
      statsd.timing(`nt.${perfMetricNameParts[3]}`, eventData.flow_time, {
        view,
      });
    }
  }
}

function pickFlowData(data, request) {
  if (isDNT(request)) {
    return pick(data, DNT_ALLOWED_DATA);
  }

  const pickedData = pick(data, NO_DNT_ALLOWED_DATA);

  return Object.fromEntries(
    Object.entries(pickedData).filter(([key, value]) => {
      if (key.indexOf('utm_') === 0) {
        // Silently drop utm_ properties that contain unexpected characters.
        return UTM_PATTERN.test(value);
      }

      return true;
    })
  );
}

function isDNT(request) {
  return request.headers.dnt === '1';
}

function sanitiseData(data) {
  if (!data || data === 'none') {
    return undefined;
  }

  return limitLength(data);
}

function optionallySetFallbackData(eventData, key, fallback) {
  if (!eventData[key] && fallback) {
    eventData[key] = limitLength(fallback);
  }
}

export { logFlowEvent, metricsRequest };
