/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Request, Response } from 'express';

/**
 * Redirects a retired route to another route, keeping the query string.
 */

export = function (fromPath, toPath) {
  return {
    method: 'get',
    path: '/' + fromPath,
    process: (req: Request, res: Response) => {
      const queryIndex = req.originalUrl.indexOf('?');
      const query = queryIndex === -1 ? '' : req.originalUrl.slice(queryIndex);
      res.redirect('/' + toPath + query);
    },
  };
};
