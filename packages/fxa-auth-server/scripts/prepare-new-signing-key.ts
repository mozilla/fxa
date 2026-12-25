#!/usr/bin/env node -r ts-node/register/transpile-only -r tsconfig-paths/register
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/*

 Usage:
 scripts/prepare-new-signing-key.ts

 Will generate a new signing key and write it into ./config/newKey.json.

 */

//eslint-disable no-console

import fs = require('fs');
import assert = require('assert');
const keys = require('../lib/oauth/keys');
import { config } from '../config';

function main(cb?: () => void) {
  cb = cb || (() => {});

  const newKeyPath = config.get('oauthServer.openid.newKeyFile');
  if (!newKeyPath) {
    assert(false, 'openid.newKeyFile not specified');
  }

  if (config.get('oauthServer.openid.newKey')) {
    assert(false, 'new key already exists; perhaps you meant to activate it?');
  }

  const privKey = keys.generatePrivateKey();
  fs.writeFileSync(newKeyPath, JSON.stringify(privKey, undefined, 2));
  console.log('NewKey saved:', newKeyPath);

  console.log(
    'Please restart the server to begin advertising the incoming signing key'
  );
  return cb();
}

export = main;

if (require.main === module) {
  main();
}
