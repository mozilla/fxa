/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto from 'node:crypto';
import {
  rejectUnblockCodeRequestSchema,
  sendUnblockCodeRequestSchema,
  unblockCodeResponseSchema,
} from '@fxa/accounts/dto';
import { createMock } from '@golevelup/ts-jest';
import Joi from 'joi';
import { AuthLogger } from '../types';
import {
  installMockFxaMailer,
  uninstallMockFxaMailer,
} from '../../test/fixtures/fxa-mailer';

const mocks = require('../../test/mocks');
const { getRoute } = require('../../test/routes_helpers');
const validators = require('./validators');
const METRICS_CONTEXT_SCHEMA = require('../metrics/context').schema;

// FxaMailer is resolved from the TypeDI Container at route-factory construction
// time, so it must be installed before makeRoutes() runs (see the describe-scope
// install below). Tear it down once for the whole file to keep cross-file isolation.
afterAll(() => {
  uninstallMockFxaMailer();
});

function makeRoutes(options: any = {}) {
  const config = options.config || {};
  const log = options.log || createMock<AuthLogger>();
  const db = options.db || mocks.mockDB();
  const customs = options.customs || {
    check: function () {
      return Promise.resolve(true);
    },
  };

  return require('./unblock-codes')(
    log,
    db,
    options.mailer || {},
    config.signinUnblock || {},
    customs
  );
}

function runTest(route: any, request: any, assertions?: (res: any) => void) {
  return route.handler(request).then((res: any) => {
    if (assertions) assertions(res);
    return res;
  });
}

describe('/account/login/send_unblock_code', () => {
  const uid = crypto.randomBytes(16).toString('hex');
  const email = 'unblock@example.com';
  const mockLog = createMock<AuthLogger>();
  const mockRequest = mocks.mockRequest({
    log: mockLog,
    payload: {
      email: email,
      metricsContext: {
        flowBeginTime: Date.now(),
        flowId:
          'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
      },
    },
  });
  // Mock the modern FxaMailer; `makeRoutes` leaves `mailer` as the default stub.
  const mockFxaMailer = installMockFxaMailer();
  const mockDb = mocks.mockDB({
    uid: uid,
    email: email,
  });
  const config = {
    signinUnblock: {},
  };
  const accountRoutes = makeRoutes({
    config: config,
    db: mockDb,
    log: mockLog,
  });
  const route = getRoute(accountRoutes, '/account/login/send_unblock_code');

  afterEach(() => {
    mockDb.accountRecord.mockClear();
    mockDb.createUnblockCode.mockClear();
    mockFxaMailer.sendUnblockCodeEmail.mockClear();
  });

  it('signin unblock enabled', () => {
    return runTest(route, mockRequest, (response) => {
      expect(response).not.toBeInstanceOf(Error);
      expect(response).toEqual({});

      expect(mockDb.accountRecord).toHaveBeenCalledTimes(1);
      expect(mockDb.accountRecord).toHaveBeenNthCalledWith(1, email);

      expect(mockDb.createUnblockCode).toHaveBeenCalledTimes(1);
      expect(mockDb.createUnblockCode).toHaveBeenNthCalledWith(1, uid);

      expect(mockFxaMailer.sendUnblockCodeEmail).toHaveBeenCalledTimes(1);

      expect(mockLog.flowEvent).toHaveBeenCalledTimes(1);
      expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ event: 'account.login.sentUnblockCode' })
      );
      mockLog.flowEvent.mockClear();
    });
  });

  it('uses normalized email address for feature flag', () => {
    mockRequest.payload.email = 'UNBLOCK@example.com';

    return runTest(route, mockRequest, (response) => {
      expect(response).not.toBeInstanceOf(Error);
      expect(response).toEqual({});

      expect(mockDb.accountRecord).toHaveBeenCalledTimes(1);
      expect(mockDb.accountRecord).toHaveBeenNthCalledWith(
        1,
        mockRequest.payload.email
      );
      expect(mockDb.createUnblockCode).toHaveBeenCalledTimes(1);
      expect(mockFxaMailer.sendUnblockCodeEmail).toHaveBeenCalledTimes(1);
    });
  });
});

describe('/account/login/reject_unblock_code', () => {
  it('should consume the unblock code', () => {
    const uid = crypto.randomBytes(16).toString('hex');
    const unblockCode = 'A1B2C3D4';
    const mockRequest = mocks.mockRequest({
      payload: {
        uid: uid,
        unblockCode: unblockCode,
      },
    });
    const mockDb = mocks.mockDB();
    const accountRoutes = makeRoutes({
      db: mockDb,
    });
    const route = getRoute(accountRoutes, '/account/login/reject_unblock_code');

    return runTest(route, mockRequest, (response) => {
      expect(response).not.toBeInstanceOf(Error);
      expect(response).toEqual({});

      expect(mockDb.consumeUnblockCode).toHaveBeenCalledTimes(1);
      const args = mockDb.consumeUnblockCode.mock.calls[0];
      expect(args).toHaveLength(2);
      expect(args[0].toString('hex')).toBe(uid);
      expect(args[1]).toBe(unblockCode);
    });
  });
});

describe('unblock code route validation', () => {
  installMockFxaMailer();
  const routes = makeRoutes({ config: { signinUnblock: { codeLength: 8 } } });
  const options = (path: string) => getRoute(routes, path, 'POST').options;

  // Joi reference schemas for the parity checks.
  const joiSend = Joi.object({
    email: validators.email().required(),
    metricsContext: METRICS_CONTEXT_SCHEMA,
  });
  const joiReject = Joi.object({
    uid: Joi.string().max(32).regex(validators.HEX_STRING).required(),
    unblockCode: Joi.string().regex(validators.BASE_36).length(8).required(),
  });

  // Request validation runs with the server's stripUnknown: true.
  const joiResult = (schema: Joi.Schema, value: unknown) => {
    const { error, value: out } = schema.validate(value, {
      stripUnknown: true,
    });
    return error ? 'invalid' : out;
  };
  const zodResult = (validator: any, value: unknown) => {
    try {
      return validator.validate(value);
    } catch {
      return 'invalid';
    }
  };

  it.each([
    ['/account/login/send_unblock_code', sendUnblockCodeRequestSchema],
    ['/account/login/reject_unblock_code', rejectUnblockCodeRequestSchema],
  ])('%s uses the shared DTOs', (path, request) => {
    const { validate, response } = options(path);
    expect(validate.payload.zodSchema).toBeDefined();
    expect(Object.keys(validate.payload.zodSchema.shape)).toEqual(
      Object.keys(request.shape)
    );
    expect(response.schema.zodSchema).toBe(unblockCodeResponseSchema);
  });

  it.each([
    {},
    { email: 'user@example.com' },
    { email: 'user@example.com', other: 'x' },
    { email: 'user@é' },
    { email: 'bad' },
    { email: '' },
    { email: 'user@example.com', metricsContext: { flowId: 'x' } },
  ])('send_unblock_code payload %p matches Joi', (payload) => {
    const { validate } = options('/account/login/send_unblock_code');
    expect(zodResult(validate.payload, payload)).toEqual(
      joiResult(joiSend, payload)
    );
  });

  const uid = 'ab'.repeat(16);
  it.each([
    {},
    { uid, unblockCode: 'ABCD1234' },
    { uid, unblockCode: 'abcd1234', other: 'x' },
    { uid, unblockCode: 'ABC' },
    { uid, unblockCode: 'ABCD12345' },
    { uid, unblockCode: 'ABCD-123' },
    { uid: 'ab'.repeat(17), unblockCode: 'ABCD1234' },
    { uid: 'abc', unblockCode: 'ABCD1234' },
  ])('reject_unblock_code payload %p matches Joi', (payload) => {
    const { validate } = options('/account/login/reject_unblock_code');
    expect(zodResult(validate.payload, payload)).toEqual(
      joiResult(joiReject, payload)
    );
  });
});
