/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import fs = require('fs');
import path = require('path');

import config = require('../config');
import loggerFactory = require('../logging');

const logger = loggerFactory('img.local');

const PUBLIC_DIR = config.get('img.uploads.dest.public');

if (!fs.existsSync(PUBLIC_DIR)) {
  throw new Error('PUBLIC_DIR does not exist: ' + PUBLIC_DIR);
}

function LocalDriver(this: any, options?: unknown) {
  var env = config.get('env');
  if (env !== 'development' && env !== 'test') {
    logger.warn('sanity-check', 'using img.local driver with non-dev env!');
  }
}

LocalDriver.connect = function localConnect(options?: unknown) {
  return Promise.resolve(new (LocalDriver as any)(options));
};

LocalDriver.prototype = {
  upload: function localUpload(name: string, buf: Buffer) {
    return new Promise(function uploadPromise(resolve, reject) {
      var dir = PUBLIC_DIR;
      logger.debug('upload.start', name);
      if (/[^a-zA-Z0-9_-]/.test(name)) {
        return reject(new Error('Illegal characters in key'));
      }
      fs.writeFile(path.join(dir, name), buf, function (err) {
        if (err) {
          logger.error('upload', err);
          reject(err);
        } else {
          logger.debug('upload.end', name);
          resolve(name);
        }
      });
    });
  },

  delete: function localDelete(key: string) {
    return new Promise(function deletePromise(resolve, reject) {
      var dir = PUBLIC_DIR;
      logger.debug('delete.start', key);
      // eslint-disable-next-line no-useless-escape
      if (/[^a-zA-Z0-9\_\-]/.test(key)) {
        return reject(new Error('Illegal characters in key'));
      }
      fs.unlink(path.join(dir, key), function (err) {
        if (err) {
          logger.error('delete', err);
          reject(err);
        } else {
          logger.debug('delete.end', key);
          resolve(key);
        }
      });
    });
  },
};

export = LocalDriver;
