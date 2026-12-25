/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Request } from '@hapi/hapi';
import Joi = require('joi');

import AppError = require('../../error');
import config = require('../../config');
import db = require('../../db');
import loggerFactory = require('../../logging');
import notifyProfileUpdated = require('../../updates-queue');
import validate = require('../../validate');
import workers = require('../../img-workers');

const logger = loggerFactory('routes.avatar.delete');

const DEFAULT_AVATAR_ID = config.get('img.defaultAvatarId');
const EMPTY = Object.create(null);
const FXA_PROVIDER = 'fxa';

export = {
  auth: {
    strategy: 'oauth',
    scope: ['profile:avatar:write'],
  },
  validate: {
    params: Joi.object({
      id: Joi.string().length(32).regex(validate.hex).optional(),
    }),
  },
  handler: async function deleteAvatar(req: Request) {
    if (req.params.id === DEFAULT_AVATAR_ID) {
      // if we are clearing the default avatar then do nothing
      return {};
    }

    const uid = req.auth.credentials.user as string;
    let avatar: any, lookup;

    return req.server.methods.profileCache.drop(uid).then(() => {
      if (req.params.id) {
        lookup = getAvatar(req.params.id, uid);
      } else {
        lookup = getSelectedAvatar(uid);
      }

      return lookup
        .then((av) => {
          avatar = av;
          return Promise.all([
            db.deleteAvatar(avatar.id),
            db.getProviderById(avatar.providerId),
          ]);
        })
        .then(([, provider]): Promise<void> | void => {
          logger.debug('provider', provider);
          if (provider.name === FXA_PROVIDER) {
            return workers.delete(avatar.id);
          }
        })
        .then(() => {
          notifyProfileUpdated(uid); // Don't wait on promise
          return EMPTY;
        });
    });
  },
};

function getAvatar(id: string, uid: string) {
  return db.getAvatar(id).then(function (avatar) {
    logger.debug('avatar', avatar);
    if (!avatar) {
      throw AppError.notFound();
    } else if (avatar.userId.toString('hex') !== uid) {
      throw AppError.unauthorized('Avatar not owned by user');
    } else {
      return avatar;
    }
  });
}

function getSelectedAvatar(uid: string) {
  return db.getSelectedAvatar(uid).then(function (avatar) {
    if (avatar) {
      return avatar;
    } else {
      throw AppError.notFound();
    }
  });
}
