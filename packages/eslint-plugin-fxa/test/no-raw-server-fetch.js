/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

'use strict';

const RuleTester = require('eslint').RuleTester;
const rule = require('../lib/rules/no-raw-server-fetch');

const ruleTester = new RuleTester({ parserOptions: { ecmaVersion: 2022 } });

const error = {
  message:
    'Use typedFetch() from src/lib/typed-fetch.ts for auth-server and profile-server calls, not a raw fetch().',
};

ruleTester.run('no-raw-server-fetch', rule, {
  valid: [
    `fetch('/metrics', { method: 'POST' })`,
    'fetch(`/nimbus-experiments${query}`)',
    'fetch(`${EMAIL_VALIDATION_ENDPOINT}?domain=${domain}`)',
    'typedFetch(`${config.servers.auth.url}/v1/oauth/client/${id}`)',
    'fetch(`${config.servers.paymentsNext.url}/x`)',
    // Same-origin: the server URL is only query data.
    'fetch(`/metrics?server=${config.servers.auth.url}`)',
    // Reassigned: the initializer is stale.
    "let url = config.servers.auth.url; url = '/metrics'; fetch(url)",
  ],
  invalid: [
    {
      code: 'var u = u || config.servers.auth.url; fetch(u)',
      errors: [error],
    },
    {
      code: 'fetch(`${config.servers.auth.url}/v1/account`)',
      errors: [error],
    },
    {
      code: 'window.fetch(config.servers.profile.url + "/v1/profile")',
      errors: [error],
    },
    {
      code: `const authUrl = config?.servers.oauth.url;
        const url = new URL('/v1/cms/config', authUrl);
        fetch(url.toString())`,
      errors: [error],
    },
    {
      code: 'fetch(flag ? config.servers.auth.url : `${config.servers.profile.url}/v1`)',
      errors: [error],
    },
  ],
});
