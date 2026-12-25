/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import config = require('../../lib/config');
import Server = require('../../lib/server');

const version = config.get('api.version');
const client: Record<string, any> = {};
const api: Record<string, any> = {};
let server: any;

async function create() {
  const wrap: Record<string, any> = {};
  server = await Server.create();
  await expose();

  wrap.api = api;
  wrap.server = server;
  return wrap;
}

function request(options: Record<string, any>) {
  return new Promise((resolve) => {
    server.inject(options).then((res: unknown) => {
      return resolve(res);
    });
  });
}

function opts(options: string | Record<string, any>) {
  if (typeof options === 'string') {
    options = { url: options };
  }
  return options;
}

async function expose() {
  ['GET', 'POST', 'PUT', 'DELETE'].forEach(function (method) {
    client[method.toLowerCase()] = client[method] = async function (
      options: string | Record<string, any>
    ) {
      options = opts(options);
      options.method = method;
      return request(options);
    };
  });

  Object.keys(client).forEach(function (key) {
    api[key] = function api(options: string | Record<string, any>) {
      options = opts(options);
      options.url = '/v' + version + options.url;
      return client[key](options);
    };
  });
}

client.api = api;
client.create = create;

export = client;
