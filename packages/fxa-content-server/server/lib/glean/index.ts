/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import serverGleanEvents = require('./server_events');
import { userAgent as ua } from '@fxa/shared/user-agent';
import { remoteAddress } from '@fxa/shared/express';
import { PATTERNS } from '../validation';
const { CLIENT_ID } = PATTERNS;

let appConfig;
let gleanServerEventLogger;
let getRemoteAddress;

const getMetricMethod = (eventName) => {
  const uppercaseWords = eventName
    .split('_')
    .map((word) => `${word[0].toUpperCase()}${word.slice(1)}`)
    .join('');
  const methodName = `record${uppercaseWords}`;

  if (!gleanServerEventLogger[methodName]) {
    process.stderr.write(
      `Method ${methodName} not found in gleanServerEventLogger`
    );
    process.exit(1);
  }

  return gleanServerEventLogger[methodName];
};

const createEventFn = (eventName, options) => {
  // Glean event metric method based on string event name
  const method = getMetricMethod(eventName);
  const eventOptions = options || {};

  return (req, metricsData: Record<string, any> = {}) => {
    if (!appConfig.serverGleanMetrics.enabled) {
      return;
    }

    const userAgent = ua.parseToScalars(
      req.headers && req.headers['user-agent']
    );
    const maybeMetrics = { ...(req.query || {}) };
    // `/metrics-flow` callers may pass an OAuth client id as `service` (the RP
    // engage ping does). Report it only as the client id so the two Glean fields
    // stay distinct; see FXA-13872.
    const service = maybeMetrics.service || '';
    const serviceIsClientId = CLIENT_ID.test(service);
    const commonMetrics = {
      user_agent: req.headers['user-agent'],
      ip_address: getRemoteAddress(req).clientAddress,
      account_user_id: '',
      account_user_id_sha256: '',
      relying_party_oauth_client_id: serviceIsClientId ? service : '',
      relying_party_service: serviceIsClientId ? '' : service,
      session_device_type: userAgent.deviceType || '',
      session_entrypoint: maybeMetrics.entrypoint || '',
      session_entrypoint_experiment: maybeMetrics.entrypoint_experiment || '',
      session_entrypoint_variation: maybeMetrics.entrypoint_variation || '',
      session_flow_id: metricsData.flowId || maybeMetrics.flowId || '',
      utm_campaign: maybeMetrics.utm_campaign || '',
      utm_content: maybeMetrics.utm_content || '',
      utm_medium: maybeMetrics.utm_medium || '',
      utm_source: maybeMetrics.utm_source || '',
      utm_term: maybeMetrics.utm_term || '',
    };

    // Glean events with event metric type
    const moreMetrics = eventOptions.additionalMetrics
      ? eventOptions.additionalMetrics({
          ...commonMetrics,
          ...metricsData,
        })
      : {};
    method.call(gleanServerEventLogger, { ...commonMetrics, ...moreMetrics });
  };
};

export = function (config) {
  appConfig = config;
  getRemoteAddress = remoteAddress(config.clientAddressDepth);

  gleanServerEventLogger = serverGleanEvents.createEventsServerEventLogger({
    applicationId: config.serverGleanMetrics.applicationId,
    appDisplayVersion: config.version,
    channel: config.serverGleanMetrics.channel,
    logger_options: { app: config.serverGleanMetrics.loggerAppName },
  });

  return {
    rp: {
      formView: createEventFn('relying_party_form_view', {
        additionalMetrics: (metrics) => ({ type: metrics.reason }),
      }),
    },
  };
};
