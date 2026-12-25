/* eslint-disable camelcase */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Middleware to log the requests

import type { NextFunction, Request, Response } from 'express';
import loggerFactory = require('./log');
const logger = loggerFactory('server.requests');
import morgan = require('morgan');
import conf = require('../configuration');
const config = conf.getProperties();
import { remoteAddress as createRemoteAddress } from '@fxa/shared/express';
const remoteAddress = createRemoteAddress(config.clientAddressDepth);

/**
 * Enhances connect logger middleware - custom formats.
 * See lib/configuration for usage.
 */

// Used when logging is disabled
const disabled = function (req: Request, res: Response, next: NextFunction) {
  next();
};

function defaultFxaFormat(tokens, req, res) {
  const { clientAddress, addresses } = remoteAddress(req);
  return JSON.stringify({
    clientAddress,
    contentLength: tokens.res(req, res, 'content-length'),
    method: tokens.method(req, res),
    path: tokens.url(req, res),
    referer: req.headers['referer'],
    remoteAddressChain: addresses,
    status: tokens.status(req, res),
    t: tokens['response-time'](req, res),
    userAgent: req.headers['user-agent'],
  });
}

const formats = {
  default_fxa: defaultFxaFormat,
  dev_fxa: (tokens, req, res) =>
    [
      tokens.method(req, res),
      tokens.url(req, res),
      tokens['response-time'](req, res),
      tokens.status(req, res),
    ].join(' '),
};

export = function () {
  return config.disable_route_logging
    ? disabled
    : morgan(formats[config.route_log_format], {
        stream: {
          write: (x) => {
            const logBody =
              config.route_log_format === 'dev_fxa' ? x.trim() : JSON.parse(x);
            logger.info('route', logBody);
          },
        },
      });
};
