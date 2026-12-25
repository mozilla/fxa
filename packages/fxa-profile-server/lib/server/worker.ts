/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import configuration = require('../config');
import loggerFactory = require('../logging');

import Hapi = require('@hapi/hapi');
import Joi = require('joi');

import AppError = require('../error');
import compute = require('../compute');
import validate = require('../validate');

import img = require('../img');

const logger = loggerFactory('server.worker');
const config = configuration.getProperties();

const SIZES = img.SIZES;

const params = Joi.object({
  id: Joi.string().regex(validate.hex).length(32).required(),
});

export const create = async function () {
  var server = new Hapi.Server({
    debug: false,
    host: config.worker.host,
    port: config.worker.port,
    routes: {
      cors: {
        additionalExposedHeaders: ['Timestamp', 'Accept-Language'],
        // If we're accepting CORS from any origin then use Hapi's "ignore" mode,
        // which is more forgiving of missing Origin header.
        origin: ['*'],
      },
    },
  });
  server.validator(Joi);

  server.route({
    method: 'GET',
    path: '/__heartbeat__',
    config: {
      handler: async function heartbeat() {
        return {};
      },
    },
  } as Hapi.ServerRoute);

  server.route({
    method: 'POST',
    path: '/a/{id}',
    config: {
      validate: {
        params,
        headers: Joi.object({
          'content-length': Joi.number().required(),
        }).unknown(),
      },
      payload: {
        output: 'stream',
        parse: false,
        allow: ['image/png', 'image/jpeg'],
        maxBytes: config.img.uploads.maxSize,
      },
      handler: async function upload(req: Hapi.Request) {
        logger.debug('worker.receive', {
          contentLength: req.headers['content-length'],
        });
        return compute.image(req.params.id, req.payload);
      },
    },
  } as Hapi.ServerRoute);

  server.route({
    method: 'DELETE',
    path: '/a/{id}',
    config: {
      validate: {
        params,
      },
      handler: async function delete_(req: Hapi.Request) {
        return Promise.all(
          Object.keys(SIZES).map(function (name) {
            if (name === 'default') {
              return img.delete(req.params.id);
            }
            return img.delete(req.params.id + '_' + name);
          })
        );
      },
    },
  } as Hapi.ServerRoute);

  server.ext('onPreResponse', function (request) {
    var response: any = request.response;
    if (response.isBoom) {
      response = AppError.translate(response);
    }
    return response;
  });

  return server;
};
