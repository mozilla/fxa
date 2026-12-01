/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const PATH = process.env.PATH.split(':')
  .filter((p) => !p.includes(process.env.TMPDIR))
  .join(':');

const apps = [];

apps.push({
  name: 'content',
  script:
    'node --inspect=9130 -r ts-node/register/transpile-only -r tsconfig-paths/register server/bin/fxa-content-server.js',
  cwd: __dirname,
  watch: ['server/**/*.js', 'server/**/*.html', 'server/**/*.json'],
  env: {
    NODE_ENV: 'development',
    NODE_OPTIONS:
      `${process.env.NODE_OPTIONS || ''} --openssl-legacy-provider --dns-result-order=ipv4first`.trim(),
    CONFIG_FILES: 'server/config/local.json',
    PORT: 3030,
    // Local mock IdP (packages/fxa-auth-server/test/mock-idp); the auth-server
    // dev config points its token endpoints and JWKS at the same service.
    GOOGLE_AUTH_AUTHORIZATION_ENDPOINT: 'http://localhost:9300/authorize',
    APPLE_AUTH_AUTHORIZATION_ENDPOINT: 'http://localhost:9300/authorize',
    APPLE_AUTH_REDIRECT_URI:
      'http://localhost:3030/post_verify/third_party_auth/callback',
    // The stack's own pairing channel server (packages/fxa-channel-server)
    // instead of production.
    PAIRING_SERVER_BASE_URI:
      process.env.PAIRING_SERVER_BASE_URI || 'ws://localhost:8040',
    PATH,
    SENTRY_ENV: 'local',
    SENTRY_DSN: process.env.SENTRY_DSN_CONTENT,
    TRACING_SERVICE_NAME: 'fxa-content-server',
    TRACING_CLIENT_NAME: 'fxa-content-client',
  },
});

module.exports = {
  apps,
};
