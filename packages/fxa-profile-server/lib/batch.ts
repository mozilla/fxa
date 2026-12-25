/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import AppError = require('./error');
import Boom = require('@hapi/boom');
import type { Request } from '@hapi/hapi';
import loggerFactory = require('./logging');

const logger = loggerFactory('batch');

// Make multiple internal requests to routes, and merge their responses
// into a single object.
//
// This should be called `batch(req, map)`, where map is an Object mapping
// route paths to the fields that should be extracted from their response.
// Mapping a route to `true` will include all of its returned fields,
// while mapping it to an array will include only the fields named
// in the array.  For example:
//
//   batch(req, {
//     // Include all fields returned by /v1/email
//     '/v1/email': true
//     // Include only two of the fields returned by /v1/avatar
//     '/v1/avatar': ['avatar', 'avatarDefault']
//   })
//
// Would return (a promise of) an object like:
//
//  {
//    email: 'test@example.com',
//    avatar: 'https://example.com/avatar/test',
//    avatarDefault: false
//  }
//
// Failing requests will be excluded from the response, which allows
// for partial reads.  If *all* requests fail with a permission error
// then this function will throw a permission error in return.
//
function batch(
  request: Request,
  routeFieldsMap: Record<string, true | string[]>
) {
  const result: Record<string, any> = {};
  let numForbidden = 0;
  const routeFieldsKeys = Object.keys(routeFieldsMap);

  // Drop range/conditional headers before fanning out — internal JSON routes
  // shouldn't honour client byte-range requests, and forwarding `range` triggers
  // Hapi's 206 partial-content path with an empty body (FXA-13625).
  const injectHeaders: Record<string, any> = Object.assign({}, request.headers);
  delete injectHeaders.range;
  delete injectHeaders['if-range'];

  return Promise.all(
    routeFieldsKeys.map((url) => {
      return request.server
        .inject<any>({
          allowInternals: true,
          method: 'get',
          url: url,
          headers: injectHeaders,
          auth: {
            credentials: request.auth.credentials,
            // As of Hapi 18: "To use the new format simply wrap the credentials and optional
            // artifacts with an auth object and add a new strategy key with a name matching
            // a configured authentication strategy."
            // Ref: https://github.com/hapijs/hapi/issues/3871
            strategy: 'oauth',
          },
        })
        .then((res) => {
          let fields: true | string[];
          switch (res.statusCode) {
            case 200:
              fields = routeFieldsMap[url];
              if (fields === true) {
                fields = Object.keys(res.result);
              }
              fields.forEach((field) => {
                result[field] = res.result[field];
              });
              break;
            // @ts-expect-error noFallthroughCasesInSwitch, the fall through is deliberate
            case 403:
              numForbidden++;
            // This deliberately falls through to the following case.
            case 204:
            case 404:
              logger.debug(url + ':' + res.statusCode, {
                scope: request.auth.credentials.scope,
                response: res.result,
              });
              break;
            default:
              logger.error(url + ':' + res.statusCode, res.result);
              throw AppError.from(res.result, {
                batchUrl: url,
                batchStatusCode: res.statusCode,
              });
          }
        });
    })
  ).then(() => {
    // If *all* of the batch requests failed, fail out.
    if (numForbidden === routeFieldsKeys.length) {
      throw Boom.forbidden();
    }
    return result;
  });
}

export = batch;
