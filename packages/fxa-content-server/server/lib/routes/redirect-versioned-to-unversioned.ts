/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { NextFunction, Request, Response } from 'express';

/**
 * Redirects a versioned route to an unversioned route.
 */

export = function (path) {
  const VERSION_PREFIX = '/v1';
  const VERSION_PREFIX_REGEXP = new RegExp('^' + VERSION_PREFIX);

  function removeVersionPrefix(versionedUrl) {
    return versionedUrl.replace(VERSION_PREFIX_REGEXP, '');
  }

  return {
    method: 'get',
    path: VERSION_PREFIX + '/' + path,
    process: (req: Request, res: Response, next: NextFunction) => {
      res.redirect(removeVersionPrefix(req.originalUrl));
    },
  };
};
