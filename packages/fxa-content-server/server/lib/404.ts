/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { NextFunction, Request, Response } from 'express';
import { serveSettingsPage } from './settings';

// It's a 404 not found response.

export = function (req: Request, res: Response, next: NextFunction) {
  res.status(404);

  if (req.accepts('html')) {
    res.locals.errorPage = 404;
    return serveSettingsPage(req, res, next);
  }

  if (req.accepts('json')) {
    return res.send({ error: 'Not found' });
  }

  res.type('txt').send('Not found');
};
