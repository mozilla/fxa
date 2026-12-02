/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const path = require('path');

const PATH = process.env.PATH.split(':')
  .filter((p) => !p.includes(process.env.TMPDIR))
  .join(':');

module.exports = {
  apps: [
    {
      name: 'channel-server',
      script:
        'node -r ts-node/register/transpile-only -r tsconfig-paths/register src/index.ts',
      cwd: __dirname,
      max_restarts: '1',
      env: {
        NODE_ENV: 'development',
        // The content server advertises this address as
        // PAIRING_SERVER_BASE_URI (packages/fxa-content-server/pm2.config.js).
        PORT: '8040',
        PAIR_PORT: '8040',
        // The small test database the rest of the stack uses for geolocation.
        PAIR_MMDB_LOC: path.resolve(
          __dirname,
          '../../libs/shared/geodb/db/cities-db.mmdb'
        ),
        // Enables /__drop__/{channel}, which cuts a participant's socket to
        // exercise resume. Never set this in production.
        PAIR_DEBUG: 'true',
        PATH,
      },
      filter_env: ['npm_'],
      min_uptime: '2m',
      time: true,
    },
  ],
};
