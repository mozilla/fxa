/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto from 'node:crypto';
import { createMock } from '@golevelup/ts-jest';
import { securityEventsResponseSchema } from '@fxa/accounts/dto';
import { AuthLogger } from '../types';

const mocks = require('../../test/mocks');
const { getRoute } = require('../../test/routes_helpers');

let route: any, routes: any, request: any;
const TEST_EMAIL = 'foo@gmail.com';
const UID = crypto.randomBytes(16).toString('hex');

function makeRoutes(options: any = {}) {
  const log = options.log || createMock<AuthLogger>();
  const config = options.config || {};
  const db = options.db || mocks.mockDB();
  return require('./security-events')(log, db, config);
}

function runTest(route: any, request: any) {
  return route.handler(request);
}

function setup(path: string, requestOptions: any) {
  routes = makeRoutes({});
  route = getRoute(routes, path, requestOptions.method);
  request = mocks.mockRequest(requestOptions);
  return runTest(route, request);
}

describe('GET /securityEvents', () => {
  it('gets the security events', async () => {
    const requestOptions = {
      credentials: {
        email: TEST_EMAIL,
        uid: UID,
      },
      method: 'GET',
    };
    const res = await setup('/securityEvents', requestOptions);
    expect(res).toHaveLength(3);
    expect(res[0].name).toBe('account.create');
    expect(res[0].verified).toBe(1);
    expect(res[0].createdAt).toBeLessThan(Date.now());

    expect(res[1].name).toBe('account.login');
    expect(res[1].verified).toBe(1);
    expect(res[1].createdAt).toBeLessThan(Date.now());

    expect(res[2].name).toBe('account.reset');
    expect(res[2].verified).toBe(1);
    expect(res[2].createdAt).toBeLessThan(Date.now());
  });

  it('validates its response with the shared DTO', () => {
    routes = makeRoutes({});
    route = getRoute(routes, '/securityEvents', 'GET');
    expect(route.options.response.schema.zodSchema).toBe(
      securityEventsResponseSchema
    );
  });

  it('returns only the selected columns, so the response schema accepts it', async () => {
    const event = {
      name: 'account.login',
      verified: false,
      createdAt: 1700000000000,
      ipAddr: null,
      additionalInfo: null,
    };
    // Like an Objection model instance: extra enumerable fields.
    const db = mocks.mockDB();
    db.securityEventsByUid = jest
      .fn()
      .mockResolvedValue([{ ...event, $uuidFields: ['uid'] }]);
    routes = makeRoutes({ db });
    route = getRoute(routes, '/securityEvents', 'GET');
    const res = await runTest(
      route,
      mocks.mockRequest({ credentials: { uid: UID } })
    );
    expect(res).toEqual([event]);
    expect(() => route.options.response.schema.validate(res)).not.toThrow();
  });
});
