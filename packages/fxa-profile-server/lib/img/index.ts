/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto = require('crypto');

import config = require('../config');
import loggerFactory = require('../logging');

const logger = loggerFactory('img');

const klass =
  config.get('img.driver') === 'aws' ? require('./aws') : require('./local');

type Img = {
  SIZES: Record<'small' | 'default' | 'large', { w: number; h: number }>;
  id: () => string;
  upload: (key: string, buf: Buffer, contentType?: string) => Promise<string>;
  delete: (key: string) => Promise<string>;
};
const img = {} as Img;

img.SIZES = Object.seal({
  small: { w: 100, h: 100 },
  default: { w: 200, h: 200 },
  large: { w: 600, h: 600 },
});

function unique() {
  return crypto.randomBytes(16).toString('hex'); // eslint-disable-line fxa/async-crypto-random
}

var driver: any;
function withDriver() {
  if (driver) {
    return Promise.resolve(driver);
  }
  var p;
  if (config.get('img.driver') === 'aws') {
    p = klass.connect();
  } else {
    p = klass.connect();
  }
  return p.then(function (store: any) {
    store.id = unique;
    logger.debug('connected', config.get('img.driver'));
    return (driver = store); // eslint-disable-line no-return-assign
  });
}

function proxy(method: string) {
  return function proxied() {
    var args = arguments;
    return withDriver()
      .then(function withDriverProxiedThen(driver: any) {
        logger.verbose('proxied', { method: method, args: args.length });
        return driver[method].apply(driver, args);
      })
      .catch(function (err: Error) {
        logger.error('proxied.error.' + method, err);
        throw err;
      });
  };
}
Object.keys(klass.prototype).forEach(function (key) {
  if (typeof klass.prototype[key] === 'function') {
    img[key as 'upload' | 'delete'] = proxy(key);
  }
});

img.id = unique;

export = img;
