/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import sharp from 'sharp';
import config = require('../config');
import img = require('../img');
import loggerFactory = require('../logging');

const logger = loggerFactory('compute.image-cc');

const CONTENT_TYPE_PNG = 'image/png';

logger.info('worker.config', { config: config.get('img') });

type ComputeMessage = {
  id: string;
  suffix: string;
  width: number;
  height: number;
  payload: Buffer;
};
type ComputeResult = { id: string; error?: string };

function processImage(src: Buffer, width: number, height: number) {
  return sharp(src)
    .resize(width, height, { withoutEnlargement: true })
    .png()
    .toBuffer();
}

function compute(msg: ComputeMessage, callback: (res: ComputeResult) => void) {
  var id = msg.id;
  var variant = msg.suffix || 'default';
  var suffix = msg.suffix ? '_' + msg.suffix : '';
  var src = Buffer.from(msg.payload);
  var start = Date.now();
  var s3Start = start;
  logger.debug('process.start', { bytes: src.length, variant: variant });
  processImage(src, msg.width, msg.height)
    .then(function (out) {
      s3Start = Date.now();
      logger.info('time.ms.gm.' + variant, { duration: s3Start - start });
      logger.debug('process.end', { bytes: out.length, variant: variant });
      return img.upload(id + suffix, out, CONTENT_TYPE_PNG);
    })
    .then(
      function () {
        logger.info('time.ms.s3.' + variant, {
          duration: Date.now() - s3Start,
        });
        callback({ id: id });
      },
      function (err) {
        logger.error('compute', err);
        callback({ id: id, error: err.message });
      }
    );
}
export { compute };

function response(res: ComputeResult) {
  (process.send as (message: ComputeResult) => boolean)(res);
}

process.on('message', function onMessage(msg: ComputeMessage) {
  logger.debug('onMessage', msg.id);
  compute(msg, response);
});
