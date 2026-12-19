/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

'use strict';

const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const PROVIDER_ENV = ['GOOGLE_AUTH_ENABLED', 'APPLE_AUTH_ENABLED'];
const GOOGLE_AUTH = 'https://accounts.google.com';
const APPLE_AUTH = 'https://appleid.apple.com';

// The configuration reads the environment and the config files when it is
// first required, so each case loads a fresh copy with only the given provider
// variables set and an empty config file (not a developer's local.json). The
// copy other test files share is put back afterwards.
function loadWithEnv(env) {
  const emptyConfig = path.join(
    fs.mkdtempSync(path.join(os.tmpdir(), 'fxa-content-config-')),
    'empty.json'
  );
  fs.writeFileSync(emptyConfig, '{}');
  const vars = { ...env, CONFIG_FILES: emptyConfig };
  for (const key of PROVIDER_ENV) {
    if (!(key in vars)) {
      vars[key] = undefined;
    }
  }

  const savedEnv = {};
  for (const [key, value] of Object.entries(vars)) {
    savedEnv[key] = process.env[key];
    if (value === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = value;
    }
  }
  const modulePath = require.resolve('./configuration');
  const savedModule = require.cache[modulePath];
  delete require.cache[modulePath];
  try {
    return require('./configuration');
  } finally {
    if (savedModule) {
      require.cache[modulePath] = savedModule;
    } else {
      delete require.cache[modulePath];
    }
    for (const [key, value] of Object.entries(savedEnv)) {
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }
    fs.rmSync(path.dirname(emptyConfig), { recursive: true, force: true });
  }
}

function formAction(config) {
  return require('./csp/blocking')(config).directives.formAction;
}

describe('configuration', () => {
  describe('third-party auth providers', () => {
    it('enables Google and Apple by default, and allows both in the CSP form-action', () => {
      const config = loadWithEnv({});
      assert.strictEqual(config.get('googleAuthConfig.enabled'), true);
      assert.strictEqual(config.get('appleAuthConfig.enabled'), true);
      assert.ok(formAction(config).includes(GOOGLE_AUTH));
      assert.ok(formAction(config).includes(APPLE_AUTH));
    });

    for (const value of [
      'false',
      'FALSE',
      '',
      '0',
      'no',
      'off',
      'Off',
      ' off ',
      'false\n',
    ]) {
      it(`turns both off with ${JSON.stringify(
        value
      )}, and leaves them out of the CSP form-action`, () => {
        const config = loadWithEnv({
          GOOGLE_AUTH_ENABLED: value,
          APPLE_AUTH_ENABLED: value,
        });
        assert.strictEqual(config.get('googleAuthConfig.enabled'), false);
        assert.strictEqual(config.get('appleAuthConfig.enabled'), false);
        assert.ok(!formAction(config).includes(GOOGLE_AUTH));
        assert.ok(!formAction(config).includes(APPLE_AUTH));
      });
    }

    for (const value of ['true', 'TRUE', '1', 'yes', 'on']) {
      it(`keeps both on with ${JSON.stringify(
        value
      )}, and allows both in the CSP form-action`, () => {
        const config = loadWithEnv({
          GOOGLE_AUTH_ENABLED: value,
          APPLE_AUTH_ENABLED: value,
        });
        assert.strictEqual(config.get('googleAuthConfig.enabled'), true);
        assert.strictEqual(config.get('appleAuthConfig.enabled'), true);
        assert.ok(formAction(config).includes(GOOGLE_AUTH));
        assert.ok(formAction(config).includes(APPLE_AUTH));
      });
    }

    it('turns Apple off on its own', () => {
      const config = loadWithEnv({ APPLE_AUTH_ENABLED: 'false' });
      assert.strictEqual(config.get('googleAuthConfig.enabled'), true);
      assert.strictEqual(config.get('appleAuthConfig.enabled'), false);
      assert.ok(formAction(config).includes(GOOGLE_AUTH));
      assert.ok(!formAction(config).includes(APPLE_AUTH));
    });

    it('turns Google off on its own', () => {
      const config = loadWithEnv({ GOOGLE_AUTH_ENABLED: 'false' });
      assert.strictEqual(config.get('googleAuthConfig.enabled'), false);
      assert.strictEqual(config.get('appleAuthConfig.enabled'), true);
      assert.ok(!formAction(config).includes(GOOGLE_AUTH));
      assert.ok(formAction(config).includes(APPLE_AUTH));
    });
  });
});
