/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * Return version info based on package.json, the git sha, and source repo
 *
 * @see lib/version.ts
 * @see lib/routes/get-version.json.ts
 */

import type { Request, Response } from 'express';
import version = require('../version');

export = {
  path: '/ver.json',
  method: 'get',
  process: function (req: Request, res: Response) {
    res.charset = 'utf-8';
    res.type('json').send(JSON.stringify(version, null, 2) + '\n');
  },
};
