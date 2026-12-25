/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { NextFunction, Request, Response } from 'express';

// Route to test 500 errors
export = function () {
  return {
    method: 'get',
    path: '/boom',
    process: (req: Request, res: Response, next: NextFunction) => {
      next(new Error('Uh oh!'));
    },
  };
};
