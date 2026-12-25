#!/usr/bin/env node

/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import cp = require('child_process');
import fs = require('fs');
import path = require('path');

(process.env as Record<string, string>).NODE_ENV = 'development';
const execArgv = ['-r', 'ts-node/register/transpile-only'];

var childServer = cp.fork(
  path.join(__dirname, '..', 'lib', 'bin', 'server.ts'),
  { execArgv }
);
childServer.on('exit', process.exit);

var childWorker = cp.fork(
  path.join(__dirname, '..', 'lib', 'bin', 'worker.ts'),
  { execArgv }
);
childWorker.on('exit', process.exit);

fs.mkdirSync(path.join(__dirname, '..', 'var', 'public'), { recursive: true });
var childStatic = cp.fork(
  path.join(__dirname, '..', 'lib', 'bin', '_static.ts'),
  { execArgv }
);
childStatic.on('exit', process.exit);

process.on('exit', function () {
  try {
    // if one of the child processes crashes or exits then we stop everything else.
    childServer.kill();
    childWorker.kill();
    childStatic.kill();
  } catch (e) {
    console.log(e); // eslint-disable-line no-console
  }
  fs.rmSync(path.join(__dirname, '..', 'var', 'public'), {
    recursive: true,
    force: true,
  });
});
