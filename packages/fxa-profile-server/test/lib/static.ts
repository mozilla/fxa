/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Static = require('../../lib/server/_static');

function request(options: any) {
  return Static.create().then((server) => {
    return server.inject(options);
  });
}

function opts(options: string | Record<string, any>) {
  if (typeof options === 'string') {
    options = { url: options };
  }
  return options;
}

export const get = function get(options: string | Record<string, any>) {
  options = opts(options);
  options.url = options.url.replace('http://localhost:1112', '');
  options.method = 'GET';
  return request(options);
};
