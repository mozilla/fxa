/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Request, ResponseToolkit } from '@hapi/hapi';
import Joi = require('joi');
import crypto = require('crypto');

import db = require('../../db');

export = {
  auth: {
    strategy: 'oauth',
    scope: ['profile:display_name'],
  },
  response: {
    schema: Joi.object({
      displayName: Joi.string().max(256),
    }),
  },
  handler: async function displayNameGet(req: Request, h: ResponseToolkit) {
    return db.getDisplayName(req.auth.credentials.user).then(function (result) {
      if (result && result.displayName) {
        return h
          .response({ displayName: result.displayName })
          .etag(crypto.hash('sha1', result.displayName, 'hex'));
      } else {
        return h.response({}).code(204);
      }
    });
  },
};
