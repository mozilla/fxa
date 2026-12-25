/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { RouteDefinition } from '@fxa/shared/express';
import type { Request, Response } from 'express';

export = function () {
  const route = {} as RouteDefinition;

  route.method = 'get';
  route.path = '/__lbheartbeat__';

  route.process = function (req: Request, res: Response) {
    res.status(200).json({});
  };

  return route;
};
