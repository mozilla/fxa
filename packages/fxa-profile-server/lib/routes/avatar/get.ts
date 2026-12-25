/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Request, ResponseToolkit } from '@hapi/hapi';
import Joi = require('joi');

import db = require('../../db');
import validate = require('../../validate');
import loggerFactory = require('../../logging');
import avatarShared = require('./_shared');

const logger = loggerFactory('routes.avatar.get');

async function avatarOrDefault(uid: unknown) {
  const avatar = await db.getSelectedAvatar(uid);
  if (avatar) {
    return {
      avatar: avatar.url,
      avatarDefault: false,
      id: avatar.id.toString('hex'),
    };
  }
  return avatarShared.DEFAULT_AVATAR;
}

export = {
  auth: {
    strategy: 'oauth',
    scope: ['profile:avatar'],
  },
  response: {
    schema: Joi.object({
      id: Joi.string().regex(validate.hex).length(32),
      avatarDefault: Joi.boolean(),
      avatar: Joi.string().max(256),
    }),
  },
  handler: async function avatar(req: Request, h: ResponseToolkit) {
    var uid = req.auth.credentials.user;
    const avatar = await avatarOrDefault(uid);
    logger.info('activityEvent', { event: 'avatar.get', uid });
    return h.response(avatar).etag(avatar.id);
  },
};
