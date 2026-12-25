/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import configuration = require('../config');
import loggerFactory = require('../logging');

import Hapi = require('@hapi/hapi');
import Boom = require('@hapi/boom');
import path = require('path');
import Inert = require('@hapi/inert');
import Joi = require('joi');

const logger = loggerFactory('server.static');
const config = configuration.getProperties();

const DEFAULT_AVATAR_DIR = path.resolve(__dirname, '..', '..', 'lib', 'assets');
const DEFAULT_AVATAR_ID = config.img.defaultAvatarId;
const DEFAULT_AVATAR = path.resolve(DEFAULT_AVATAR_DIR, 'default-profile.png');
const DEFAULT_AVATAR_LARGE = path.resolve(
  DEFAULT_AVATAR_DIR,
  'default-profile_large.png'
);
const DEFAULT_AVATAR_SMALL = path.resolve(
  DEFAULT_AVATAR_DIR,
  'default-profile_small.png'
);

export const create = async function () {
  var server = new Hapi.Server({
    debug: false,
    host: config.server.host,
    port: config.server.port + 1,
    routes: {
      cors: {
        additionalExposedHeaders: ['Timestamp', 'Accept-Language'],
        // If we're accepting CORS from any origin then use Hapi's "ignore" mode,
        // which is more forgiving of missing Origin header.
        origin:
          config.corsOrigin[0] === '*'
            ? 'ignore'
            : (config.corsOrigin[0] as any),
      },
      // These routes are loaded by `<img>`, so cookies ride along. See the
      // `state` note in server/web.ts.
      state: {
        parse: false,
      },
    },
  });
  server.validator(Joi);

  await server.register(Inert);

  server.route({
    method: 'GET',
    path: '/a/' + DEFAULT_AVATAR_ID + '{type?}',
    handler: async function (request, h) {
      switch (request.params.type) {
        case '':
          return h.file(DEFAULT_AVATAR);
        case '_small':
          return h.file(DEFAULT_AVATAR_SMALL);
        case '_large':
          return h.file(DEFAULT_AVATAR_LARGE);
        default:
          throw Boom.notFound();
      }
    },
  });

  server.route({
    method: 'GET',
    path: '/a/{id}',
    handler: {
      directory: {
        path: config.img.uploads.dest.public,
      },
    },
  });

  server.events.on('log', function onLog(evt) {
    logger.verbose('hapi.server', evt);
  });

  server.events.on('request', function onRequest(req, evt) {
    logger.verbose('hapi.request', evt);
  });

  return server;
};
