/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Sink = require('./sink');

import configuration = require('./config');
import db = require('./db');
import env = require('./env');
import loggerFactory = require('./logging');
import workers = require('./img-workers');

import { hex as HEX_STRING } from './validate';

const logger = loggerFactory('events');
const config = configuration.getProperties();

type ProfileEvent = { event: string; uid: string; del: () => void };

export = function (server: { methods: Record<string, any> }) {
  function getUserId(message: ProfileEvent) {
    var userId = message.uid.split('@')[0];
    if (!HEX_STRING.test(userId)) {
      message.del();
      logger.warn('getUserId', { userId: userId });
      throw Error('Unable get uid from message event ' + message.event);
    }

    return userId;
  }

  function deleteUser(message: ProfileEvent) {
    var userId = getUserId(message);
    return Promise.all([
      db
        .getSelectedAvatar(userId)
        .then(function (avatar): Promise<void> | void {
          if (avatar) {
            // if there is an avatar set then also delete it
            return workers.delete(avatar.id).then(function () {
              return db.deleteAvatar(avatar.id);
            });
          }
        }),
      db.removeProfile(userId),
    ]).then(function () {
      logger.info(message.event, { uid: userId });
    });
  }

  function primaryEmailChanged(message: ProfileEvent) {
    var userId = getUserId(message);
    return Promise.resolve()
      .then(() => {
        // Nothing waits on the drop, so it has to handle its own failure.
        server.methods.profileCache
          .drop(userId)
          .then(() => {
            logger.info('primaryEmailChanged:cacheCleared', { uid: userId });
          })
          .catch((err: Error) => {
            logger.error('primaryEmailChanged:cacheClearFailed', err);
          });
      })
      .then(function () {
        logger.info(message.event, { uid: userId });
      });
  }

  function profileDataChange(message: ProfileEvent) {
    var userId = getUserId(message);
    return Promise.resolve()
      .then(function () {
        // Nothing waits on the drop, so it has to handle its own failure.
        server.methods.profileCache
          .drop(userId)
          .then(() => {
            logger.info('profileDataChange:cacheCleared', { uid: userId });
          })
          .catch((err: Error) => {
            logger.error('profileDataChange:cacheClearFailed', err);
          });
      })
      .then(function () {
        logger.info(message.event, { uid: userId });
      });
  }

  function onData(message: ProfileEvent) {
    logger.verbose('data', message);
    var messageEvent = message.event;
    return Promise.resolve()
      .then(function () {
        switch (messageEvent) {
          case 'delete':
            return deleteUser(message);
          case 'primaryEmailChanged':
            return primaryEmailChanged(message);
          case 'profileDataChange':
            return profileDataChange(message);
          default:
            return;
        }
      })
      .then(
        function () {
          message.del();
        },
        function (err) {
          logger.error(message.event, err);
          // The message visibility timeout (in SQS terms) will expire
          // and be reissued again.
        }
      );
  }

  function onError(err: Error) {
    logger.error('accountEvent', err);
  }

  function start() {
    if (!config.events.region || !config.events.queueUrl) {
      if (env.isProdLike() && config.events.enabled) {
        throw new Error('config.events must be included in prod');
      } else {
        logger.warn('accountEvent.unconfigured');
      }
    } else {
      var fxaEvents = new Sink(config.events.region, config.events.queueUrl);
      fxaEvents.on('data', onData);
      fxaEvents.on('error', onError);
      fxaEvents.fetch();
    }
  }

  return {
    start: start,
    onError: onError,
    onData: onData,
  };
};
