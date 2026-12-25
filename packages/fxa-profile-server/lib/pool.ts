/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Poolee = require('poolee');

function parseUrl(url: string) {
  var match = /([a-zA-Z]+):\/\/(\S+)/.exec(url);
  if (match) {
    return {
      protocol: match[1],
      host: match[2],
    };
  }
  throw new Error('url is invalid: ' + url);
}

function Pool(this: any, url: string, options?: { timeout?: number }) {
  options = options || {};
  var parsedUrl = parseUrl(url);
  var protocol = require(parsedUrl.protocol);
  this.poolee = new Poolee(protocol, [parsedUrl.host], {
    timeout: options.timeout || 5000,
    keepAlive: true,
    maxRetries: 0,
  });
}

Pool.prototype.request = function (
  method: string,
  path: string,
  data?: unknown
) {
  var poolee = this.poolee;
  return new Promise<any>(function (resolve, reject) {
    poolee.request(
      {
        method: method || 'GET',
        path: path,
        headers: {
          'Content-Type': 'application/json',
        },
        data: data ? JSON.stringify(data) : undefined,
      },
      function handleResponse(err: Error | null, res: any, body: string) {
        var parsedBody = safeParse(body);

        if (err) {
          return reject(err);
        }

        if (res.statusCode < 200 || res.statusCode >= 300) {
          var error = parsedBody || new Error(body);
          error.statusCode = res.statusCode;
          return reject(error);
        }

        if (!body) {
          return resolve(undefined);
        }

        if (!parsedBody) {
          return reject(new Error('Invalid JSON'));
        }

        resolve(parsedBody);
      }
    );
  });
};

Pool.prototype.post = function (path: string, data?: unknown) {
  return this.request('POST', path, data);
};

Pool.prototype.close = function () {
  /*/
   This is a hack to coax the server to close its existing connections
   /*/
  var socketCount = this.poolee.options.maxSockets || 20;
  function noop() {}
  for (var i = 0; i < socketCount; i++) {
    this.poolee.request(
      {
        method: 'GET',
        path: '/',
        headers: {
          Connection: 'close',
        },
      },
      noop
    );
  }
};

export = Pool;

function safeParse(json: string) {
  try {
    return JSON.parse(json);
  } catch (e) {}
}
