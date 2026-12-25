/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import loggerFactory = require('./logging/log');
const logger = loggerFactory('route.500');
import type { NextFunction, Request, Response } from 'express';
import { serveSettingsPage } from './settings';

// It's a 500 server error response.

export = function (err, req: Request, res: Response, next: NextFunction) {
  res.status(500);

  logger.error(err);

  if (req.accepts('html')) {
    res.locals.errorPage = 500;
    return serveSettingsPage(req, res, next);
  }

  if (req.accepts('json')) {
    return res.send({
      error: 'System unavailable, try again soon',
    });
  }

  res.type('txt').send('System unavailable, try again soon');
};
