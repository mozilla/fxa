/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import conf = require('../configuration');
const config = conf.getProperties();

import mozlog = require('mozlog');

type LogMethod = (type: any, ...fields: any[]) => void;
type Logger = Record<
  | 'trace'
  | 'verbose'
  | 'debug'
  | 'info'
  | 'warn'
  | 'warning'
  | 'error'
  | 'critical',
  LogMethod
>;

export = mozlog(config.logging) as unknown as (typePrefix?: string) => Logger;
