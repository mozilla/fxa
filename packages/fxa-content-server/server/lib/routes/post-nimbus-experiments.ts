/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Request, Response } from 'express';
import joi = require('joi');
import Sentry = require('@sentry/node');
import { overrideJoiMessages } from '@fxa/shared/sentry-node';

const BODY_SCHEMA = {
  client_id: joi.string().required(),
  context: joi.object().required(),
};

export = function (config, statsd) {
  // Get nimbus options from config
  const options = config.get('nimbus');

  return {
    method: 'post',
    path: '/nimbus-experiments',
    validate: {
      body: overrideJoiMessages(BODY_SCHEMA),
    },
    process: async function (req: Request, res: Response) {
      const requestReceivedTime = Date.now();
      const body = JSON.stringify({
        client_id: req.body.client_id,
        context: req.body.context,
      });

      const queryParams = new URLSearchParams({
        nimbus_preview: (req.query &&
          req.query.nimbusPreview === 'true') as unknown as string,
      });

      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        controller.abort();
      }, options.timeout);

      try {
        const url = `${options.host}/v2/features/?${queryParams.toString()}`;
        const resp = await fetch(url, {
          method: 'POST',
          body,
          // A request to cirrus should not be more than 50ms,
          // but we give it a large enough padding.
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const features = await resp.text();
        res.end(features);

        // Record success
        if (statsd) {
          statsd.increment('cirrus.experiment-fetch-success');
        }
      } catch (err) {
        const isTimeout =
          err.name === 'AbortError' || err.name === 'TimeoutError';

        if (statsd) {
          statsd.increment('cirrus.experiment-fetch-error');

          if (isTimeout) {
            statsd.increment('cirrus.experiment-fetch-timeout');
          }
        }

        if (!isTimeout) {
          Sentry.captureException(err, {
            tags: {
              source: 'nimbus-experiments',
            },
          });
        }

        // Return a 'service unavailable' error. We essentially failed
        // to communicate with the cirrus server, so experiments are
        // now unavailable...
        res.status(503);
        res.end();
      } finally {
        clearTimeout(timeoutId);

        // Record processing time
        if (statsd) {
          statsd.timing(
            'cirrus.response-time',
            Date.now() - requestReceivedTime
          );
        }
      }
    },
  };
};
