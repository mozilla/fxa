/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

'use strict';

const assert = require('node:assert');
const { configFilesToLoad } = require('./config-files');

const DEV = '/config/local.json';
const existsOnly =
  (...paths) =>
  (p) =>
    paths.includes(p);

describe('configFilesToLoad', () => {
  it('loads no file without CONFIG_FILES when NODE_ENV is unset or production', () => {
    const exists = existsOnly(DEV);
    assert.deepStrictEqual(
      configFilesToLoad(undefined, undefined, DEV, exists),
      []
    );
    assert.deepStrictEqual(
      configFilesToLoad(undefined, 'production', DEV, exists),
      []
    );
  });

  for (const env of ['development', 'test']) {
    it(`loads the dev config without CONFIG_FILES in ${env} only when it exists`, () => {
      assert.deepStrictEqual(
        configFilesToLoad(undefined, env, DEV, existsOnly(DEV)),
        [DEV]
      );
      assert.deepStrictEqual(
        configFilesToLoad(undefined, env, DEV, existsOnly()),
        []
      );
    });
  }

  for (const env of [undefined, 'production', 'development']) {
    it(`loads the existing CONFIG_FILES entries in order when NODE_ENV is ${env}`, () => {
      const exists = existsOnly('/b.json', '/a.json', DEV);
      assert.deepStrictEqual(
        configFilesToLoad('/b.json,/missing.json,/a.json', env, DEV, exists),
        ['/b.json', '/a.json']
      );
    });
  }

  it('treats a blank CONFIG_FILES as unset', () => {
    const exists = existsOnly(DEV);
    assert.deepStrictEqual(
      configFilesToLoad('  ', 'production', DEV, exists),
      []
    );
    assert.deepStrictEqual(configFilesToLoad('', 'development', DEV, exists), [
      DEV,
    ]);
  });
});
