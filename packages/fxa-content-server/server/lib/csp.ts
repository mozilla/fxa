/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Middleware to take care of CSP. CSP headers are not sent unless config
// option 'csp.enabled' is set (default true in development), with a special
// exception for the /tests/index.html path, which are the frontend unit
// tests.

import type { NextFunction, Request, Response } from 'express';
import helmet = require('helmet');
import htmlOnly = require('./html-middleware');

function isCspRequired(req) {
  // is the user running tests? No CSP.
  return req.path !== '/tests/index.html';
}

function cspFactory(config) {
  const cspMiddleware = helmet.contentSecurityPolicy(config.rules);

  return htmlOnly((req: Request, res: Response, next: NextFunction) => {
    if (isCspRequired(req)) {
      cspMiddleware(req, res, next);
    } else {
      next();
    }
  });
}

cspFactory.isCspRequired = isCspRequired;

export = cspFactory;
