/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import config = require('../config');

// mozlog@3 depends on intel@1.x which calls util.isError(), removed in Node 24.
// Polyfill it before mozlog/intel loads. util is a singleton so this applies globally.
import util = require('util');
if (!(util as any).isError)
  (util as any).isError = (e: unknown) => e instanceof Error;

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
> & {
  VERBOSE: number;
  isEnabledFor: (level: number) => boolean;
  setLevel: (level: string | number) => void;
  getEffectiveLevel: () => number;
  addFilter: (filter: { filter: (record: any) => boolean }) => void;
  removeFilter: (filter: { filter: (record: any) => boolean }) => void;
};

export = mozlog(config.get('logging')) as unknown as (name?: string) => Logger;
