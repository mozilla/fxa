/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import ComputeCluster = require('compute-cluster');
import toArray = require('stream-to-array');
import type { Readable } from 'stream';

import AppError = require('../error');
import config = require('../config');
import loggerFactory = require('../logging');

const FILE_SIGS = (function () {
  var types = config.get('img.uploads.types');
  var sigs: number[][] = [];
  for (var type in types) {
    sigs = sigs.concat(types[type]);
  }
  return sigs;
})();
const MAX_PROCESSES = config.get('img.compute.maxProcesses');
import { SIZES } from '../img';

const logger = loggerFactory('compute');

type Variant = {
  id: string;
  suffix: string;
  height: number;
  width: number;
  payload: Buffer;
};

var imageCc: any;
if (MAX_PROCESSES > 0) {
  /*jshint camelcase: false*/
  imageCc = new ComputeCluster({
    module: require.resolve('./image-cc'),
    max_backlog: config.get('img.compute.maxBacklog'),
    max_request_time: config.get('img.compute.maxRequestTime'),
    max_processes: MAX_PROCESSES,
  });

  imageCc
    .on('error', function (e: Error) {
      logger.critical('image-cc.error', e);
      process.exit(1);
    })
    .on('info', function (msg: unknown) {
      logger.info('image-cc', msg);
    })
    .on('debug', function (msg: unknown) {
      logger.debug('image-cc', msg);
    });
} else {
  logger.info('compute-cluster.disabled');
  imageCc = {
    enqueue: function sameProcessEnqueue(
      msg: Variant,
      callback: (err: Error | null, res: unknown) => void
    ) {
      require('./image-cc').compute(msg, function (res: unknown) {
        callback(null, res);
      });
    },
  };
}

function enqueue(msg: Variant) {
  return new Promise(function enqueuePromise(resolve, reject) {
    imageCc.enqueue(msg, function (err: Error | null, res: unknown) {
      if (err) {
        logger.error('process.error', err);
        reject(AppError.processingError(err));
      } else {
        resolve(res);
      }
    });
  });
}

export const image = function image(id: string, payload: Readable) {
  return new Promise(function (resolve, reject) {
    toArray(payload, function (err: Error | null, arr: Buffer[]) {
      if (err) {
        return reject(err);
      }
      var buf = Buffer.concat(arr);
      var bufLen = buf.length;

      var validSignature = false;

      // check magic bytes before ordering a bunch of variants
      sigs: for (var i = 0, sigsLen = FILE_SIGS.length; i < sigsLen; i++) {
        var sig = FILE_SIGS[i];

        if (sig.length < bufLen) {
          for (var s = 0, len = sig.length; s < len; s++) {
            if (sig[s] !== buf[s]) {
              continue sigs;
            }
          }
          validSignature = true;
          break sigs;
        }
      }

      if (!validSignature) {
        return reject(AppError.processingError('unknown file signature'));
      }

      resolve(
        Promise.all(
          (Object.keys(SIZES) as (keyof typeof SIZES)[]).map(
            function (variant) {
              var size = SIZES[variant];
              return enqueue({
                id: id,
                suffix: variant === 'default' ? '' : variant,
                height: size.h,
                width: size.w,
                payload: buf,
              });
            }
          )
        )
      );
    });
  });
};
