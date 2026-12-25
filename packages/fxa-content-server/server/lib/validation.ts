/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * Common patterns and types used for POST data validation.
 */

import joi = require('joi');

// Experiment names that metrics events may still carry.
const EXPERIMENT_NAMES = [
  'communicationPrefsVisible',
  'isSampledUser',
  'sentryEnabled',
  'generalizedReactApp',
  'keyStretchV2',
];

const PATTERNS = {
  ACTION: /^(email|signin|signup)$/,
  ADJUST_CHANNEL_APP_ID: /^(beta|nightly|release)$/,
  // eslint-disable-next-line no-useless-escape
  BASE64: /^[A-Za-z0-9\/+]+={0,2}$/,
  BASE64_URL_SAFE: /^[A-Za-z0-9_-]+$/,
  BROKER: /^[0-9a-z-]+$/,
  CLIENT_ID: /^[0-9a-f]{16}/,
  CONTEXT: /^[0-9a-z_-]+$/,
  DOMAIN: /^[0-9A-Za-z-.]+$/,
  ENTRYPOINT: /^[\w.:-]+$/,
  EVENT_TYPE: /^[\w\s.:-]+$/, // the space is to allow for error contexts that contain spaces, e.g., `error.unknown context.auth.108`
  EXPERIMENT: /^[\w.-]+$/,
  FORM_TYPE: /^(email|other|button|subscribe)$/,
  PRODUCT_ID: /^prod_[0-9A-Za-z]+$/,
  SERVICE: /^([a-zA-Z0-9\-]{1,16})$/,
  SYNC_ENGINE: /^[a-z]+$/,
  UNIQUE_USER_ID: /^[0-9a-z-]{36}$/,
  UTM: /^[\w\/.%-]+$/,
};

const BASE_TYPES = {
  ACTION: joi.string().regex(PATTERNS.ACTION),
  ADJUST_CHANNEL_APP_ID: joi.string().regex(PATTERNS.ADJUST_CHANNEL_APP_ID),
  BOOLEAN: joi.boolean(),
  DIMENSION: joi.number().integer().min(0),
  DOMAIN: joi.string().max(32).regex(PATTERNS.DOMAIN),
  EXPERIMENT: joi.string().valid(...EXPERIMENT_NAMES),
  FLOW_ID: joi.string().hex().length(64),
  HEX32: joi.string().regex(/^[0-9a-f]{32}$/),
  INTEGER: joi.number().integer(),
  NEWSLETTERS: joi.array().items(joi.string().max(30)).allow('none'),
  OFFSET: joi.number().integer(),
  REFERRER: joi
    .string()
    .max(2048)
    .uri({ scheme: ['android-app', 'http', 'https'] })
    .allow('none'),
  RESUME: joi.string().regex(PATTERNS.BASE64),
  SIGNIN_CODE: joi.string().regex(PATTERNS.BASE64_URL_SAFE).length(8),
  STRING: joi.string().max(1024), // 10k is arbitrary, seems like it should give CSP reports plenty of space.
  LONG_STRING: joi.string().max(10 * 1024),
  SYNC_ENGINES: joi.array().items(joi.string().regex(PATTERNS.SYNC_ENGINE)),
  TIME: joi.number().integer().min(0),
  URL: joi
    .string()
    .max(2048)
    .uri({ scheme: ['http', 'https'] }), // 2048 is also arbitrary, the same limit we use on the front end.
  LONG_URI: joi
    .string()
    .max(64 * 1024) // 64k is the upper bounds of what is supported for URLs by browsers
    .uri()
    .regex(/^telnet/i, { invert: true }),
  USER_PREFERENCES: joi.object().keys({
    'account-recovery': joi.boolean(),
    emails: joi.boolean(),
    'two-step-authentication': joi.boolean(),
  }),
  UTM: joi
    .string()
    .max(128)
    // eslint-disable-next-line no-useless-escape
    .regex(PATTERNS.UTM), // values here can be 'firefox/sync'
};

// the crazy long allow comes from the firstrun page.
const TYPES = {
  ...BASE_TYPES,
  UTM_CAMPAIGN: BASE_TYPES.UTM.allow('page+referral+-+not+part+of+a+campaign'),
};

export { PATTERNS, TYPES };
