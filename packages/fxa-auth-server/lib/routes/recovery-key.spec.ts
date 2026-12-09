/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto from 'node:crypto';
import { AppError as errors } from '@fxa/accounts/errors';
import { createMock } from '@golevelup/ts-jest';
import { AuthLogger } from '../types';
import Joi from 'joi';
import {
  recoveryKeyCreateRequestSchema,
  recoveryKeyExistsRequestSchema,
  recoveryKeyExistsResponseSchema,
  recoveryKeyGetResponseSchema,
  recoveryKeyHintRequestSchema,
  recoveryKeyParamsSchema,
  recoveryKeyUpdateResponseSchema,
} from '@fxa/accounts/dto';
import {
  installMockFxaMailer,
  uninstallMockFxaMailer,
} from '../../test/fixtures/fxa-mailer';

const mocks = require('../../test/mocks');
const validators = require('./validators');
const getRoute = require('../../test/routes_helpers').getRoute;
const { OAUTH_SCOPE_OLD_SYNC } = require('@fxa/accounts/oauth');

let log: any,
  db: any,
  customs: any,
  mailer: any,
  fxaMailer: any,
  glean: any,
  routes: any,
  route: any,
  request: any,
  response: any;
const email = 'test@email.com';
const recoveryKeyId = '000000';
const recoveryData = '11111111111';
const hint = 'super secret location';
const uid = crypto.randomBytes(16).toString('hex');

let mockAuthorizedClientsList: any = jest.fn().mockResolvedValue([]);

jest.mock('../oauth/authorized_clients', () => ({
  list: (...args: any[]) => mockAuthorizedClientsList(...args),
}));

let mockAccountEventsManager: any;

function setup(results: any, _errors: any, path: string, requestOptions: any) {
  results = results || {};
  _errors = _errors || {};

  log = createMock<AuthLogger>();
  db = mocks.mockDB(results.db, _errors.db);
  customs = mocks.mockCustoms(_errors.customs);
  mailer = mocks.mockMailer();
  glean = mocks.mockGlean();
  mockAuthorizedClientsList = results.mockAuthorizedClients
    ? results.mockAuthorizedClients.list
    : jest.fn().mockResolvedValue([]);
  routes = makeRoutes({
    log,
    db,
    customs,
    mailer,
    glean,
  });
  route = getRoute(routes, path, requestOptions.method);
  request = mocks.mockRequest(requestOptions);
  request.emitMetricsEvent = jest.fn(() => Promise.resolve({}));
  return route.handler(request);
}

function makeRoutes(options: any = {}) {
  const log = options.log || createMock<AuthLogger>();
  const db = options.db || mocks.mockDB();
  const customs = options.customs || mocks.mockCustoms();
  const config = options.config || { signinConfirmation: {} };
  const Password = require('../crypto/password')(log, config);
  const mailer = options.mailer || mocks.mockMailer();
  return require('./recovery-key')(
    log,
    db,
    Password,
    config.verifierVersion,
    customs,
    mailer,
    glean
  );
}

describe('POST /recoveryKey', () => {
  beforeEach(() => {
    mockAccountEventsManager = mocks.mockAccountEventsManager();
    fxaMailer = installMockFxaMailer();
  });

  afterEach(() => {
    mocks.unMockAccountEventsManager();
  });

  describe('should create an account recovery key', () => {
    let requestOptions: any;

    beforeEach(async () => {
      requestOptions = {
        credentials: { uid, email },
        log,
        payload: {
          recoveryKeyId,
          recoveryData,
          enabled: true,
        },
      };
      response = await setup(
        { db: { email } },
        {},
        '/recoveryKey',
        requestOptions
      );
    });

    it('returned the correct response', () => {
      expect(response).toEqual({});
    });

    it('recorded security event', () => {
      expect(mockAccountEventsManager.recordSecurityEvent).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          name: 'account.recovery_key_added',
          ipAddr: '63.245.221.32',
          uid: requestOptions.credentials.uid,
          tokenId: requestOptions.credentials.id,
        })
      );
    });

    it('called log.begin correctly', () => {
      expect(log.begin).toHaveBeenCalledTimes(1);
      expect(log.begin).toHaveBeenNthCalledWith(
        1,
        'createRecoveryKey',
        request
      );
    });

    it('called db.createRecoveryKey correctly', () => {
      expect(db.createRecoveryKey).toHaveBeenCalledTimes(1);
      expect(db.createRecoveryKey).toHaveBeenNthCalledWith(
        1,
        uid,
        recoveryKeyId,
        recoveryData,
        true
      );
    });

    it('did not call db.deleteRecoveryKey', () => {
      expect(db.deleteRecoveryKey).toHaveBeenCalledTimes(0);
    });

    it('called log.info correctly', () => {
      expect(log.info).toHaveBeenCalledTimes(1);
      expect(log.info).toHaveBeenNthCalledWith(
        1,
        'account.recoveryKey.created',
        expect.anything()
      );
    });

    it('called request.emitMetricsEvent correctly', () => {
      expect(request.emitMetricsEvent).toHaveBeenCalledTimes(1);
      expect(request.emitMetricsEvent).toHaveBeenNthCalledWith(
        1,
        'recoveryKey.created',
        expect.objectContaining({ uid })
      );
    });

    it('called mailer.sendPostAddAccountRecoveryEmail correctly', () => {
      expect(fxaMailer.sendPostAddAccountRecoveryEmail).toHaveBeenCalledTimes(
        1
      );
      expect(fxaMailer.sendPostAddAccountRecoveryEmail).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ to: email })
      );
    });
  });

  describe('should change account recovery key when an enabled key exists and replaceKey is true', () => {
    let requestOptions: any;

    beforeEach(async () => {
      requestOptions = {
        credentials: { uid, email },
        log,
        payload: {
          recoveryKeyId,
          recoveryData,
          enabled: true,
          replaceKey: true,
        },
      };
      response = await setup(
        {
          db: {
            recoveryData,
            email,
            uid,
          },
        },
        {},
        '/recoveryKey',
        requestOptions
      );
    });

    it('returned the correct response', () => {
      expect(response).toEqual({});
    });

    it('recorded security event for the key deletion', () => {
      expect(mockAccountEventsManager.recordSecurityEvent).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          name: 'account.recovery_key_removed',
          ipAddr: '63.245.221.32',
          uid: requestOptions.credentials.uid,
          tokenId: requestOptions.credentials.id,
        })
      );
    });

    it('recorded security event for the key creation', () => {
      expect(mockAccountEventsManager.recordSecurityEvent).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          name: 'account.recovery_key_added',
          ipAddr: '63.245.221.32',
          uid: requestOptions.credentials.uid,
          tokenId: requestOptions.credentials.id,
        })
      );
    });

    it('called log.begin correctly', () => {
      expect(log.begin).toHaveBeenCalledTimes(1);
      expect(log.begin).toHaveBeenNthCalledWith(
        1,
        'createRecoveryKey',
        request
      );
    });

    it('called db.createRecoveryKey correctly', () => {
      expect(db.createRecoveryKey).toHaveBeenCalledTimes(1);
      expect(db.createRecoveryKey).toHaveBeenNthCalledWith(
        1,
        uid,
        recoveryKeyId,
        recoveryData,
        true
      );
    });

    it('called db.deleteRecoveryKey correctly', () => {
      expect(db.deleteRecoveryKey).toHaveBeenCalledTimes(1);
      expect(db.deleteRecoveryKey).toHaveBeenNthCalledWith(1, uid);
    });

    it('called log.info correctly', () => {
      expect(log.info).toHaveBeenCalledTimes(1);
      expect(log.info).toHaveBeenNthCalledWith(
        1,
        'account.recoveryKey.changed',
        expect.anything()
      );
    });

    it('called request.emitMetricsEvent correctly', () => {
      expect(request.emitMetricsEvent).toHaveBeenCalledTimes(1);
      expect(request.emitMetricsEvent).toHaveBeenNthCalledWith(
        1,
        'recoveryKey.changed',
        expect.objectContaining({ uid })
      );
    });

    it('called mailer.sendPostChangeAccountRecoveryEmail correctly', () => {
      expect(
        fxaMailer.sendPostChangeAccountRecoveryEmail
      ).toHaveBeenCalledTimes(1);
      expect(
        fxaMailer.sendPostChangeAccountRecoveryEmail
      ).toHaveBeenNthCalledWith(1, expect.objectContaining({ to: email }));
    });
  });

  describe('should not change account recovery key when a key exists and replaceKey is false', () => {
    let requestOptions: any;
    let error: any;

    beforeEach(async () => {
      requestOptions = {
        credentials: { uid, email },
        log,
        payload: {
          recoveryKeyId,
          recoveryData,
          enabled: true,
          replaceKey: false,
        },
      };

      try {
        response = await setup(
          { db: { recoveryData, email } },
          {},
          '/recoveryKey',
          requestOptions
        );
      } catch (e) {
        error = e;
      }
    });

    it('returned the correct response', () => {
      expect(error.errno).toBe(errors.ERRNO.RECOVERY_KEY_EXISTS);
    });

    it('recorded a security event', () => {
      expect(
        mockAccountEventsManager.recordSecurityEvent
      ).toHaveBeenCalledTimes(0);
    });

    it('called log.begin correctly', () => {
      expect(log.begin).toHaveBeenCalledTimes(1);
      expect(log.begin).toHaveBeenNthCalledWith(
        1,
        'createRecoveryKey',
        request
      );
    });

    it('db.createRecoveryKey is not called', () => {
      expect(db.createRecoveryKey).toHaveBeenCalledTimes(0);
    });

    it('did not call db.deleteRecoveryKey', () => {
      expect(db.deleteRecoveryKey).toHaveBeenCalledTimes(0);
    });

    it('did not call log.info', () => {
      expect(log.info).toHaveBeenCalledTimes(0);
    });

    it('did not call request.emitMetricsEvent', () => {
      expect(request.emitMetricsEvent).toHaveBeenCalledTimes(0);
    });

    it('did not call fxaMailer.sendPostAddAccountRecoveryEmail', () => {
      expect(fxaMailer.sendPostAddAccountRecoveryEmail).toHaveBeenCalledTimes(
        0
      );
    });
  });

  describe('ignores a request to create a disabled account recovery key', () => {
    beforeEach(async () => {
      const requestOptions = {
        credentials: { uid, email },
        log,
        payload: { recoveryKeyId, recoveryData, enabled: false },
      };
      response = await setup(
        { db: { email } },
        {},
        '/recoveryKey',
        requestOptions
      );
    });

    it('returned the correct response', () => {
      expect(response).toEqual({});
    });

    it('created the key enabled despite the payload asking for disabled', () => {
      expect(db.createRecoveryKey).toHaveBeenCalledTimes(1);
      expect(db.createRecoveryKey).toHaveBeenNthCalledWith(
        1,
        uid,
        recoveryKeyId,
        recoveryData,
        true
      );
    });

    it('logged that the enabled flag was ignored', () => {
      expect(log.warn).toHaveBeenCalledTimes(1);
      expect(log.warn).toHaveBeenNthCalledWith(
        1,
        'account.recoveryKey.enabledFalseIgnored',
        { uid }
      );
    });

    it('notified the account owner that a key was added', () => {
      expect(fxaMailer.sendPostAddAccountRecoveryEmail).toHaveBeenCalledTimes(
        1
      );
      expect(fxaMailer.sendPostAddAccountRecoveryEmail).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ to: email })
      );
    });

    it('recorded a security event for the key creation', () => {
      expect(mockAccountEventsManager.recordSecurityEvent).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          name: 'account.recovery_key_added',
          uid,
        })
      );
    });
  });

  describe('should verify account recovery key', () => {
    beforeEach(async () => {
      mockAccountEventsManager = mocks.mockAccountEventsManager();
      const requestOptions = {
        credentials: { uid, email, tokenVerified: true },
        log,
        payload: { recoveryKeyId },
      };
      response = await setup(
        { db: { email } },
        {},
        '/recoveryKey/verify',
        requestOptions
      );
    });
    afterAll(() => {
      mocks.unMockAccountEventsManager();
    });

    it('returned the correct response', () => {
      expect(response).toEqual({});
    });

    it('validated the key id without opting in to disabled rows', () => {
      expect(db.getRecoveryKey).toHaveBeenCalledTimes(1);
      expect(db.getRecoveryKey).toHaveBeenNthCalledWith(1, uid, recoveryKeyId);
    });

    it('called customs.checkAuthenticated correctly', () => {
      expect(customs.checkAuthenticated).toHaveBeenCalledTimes(1);
      expect(customs.checkAuthenticated).toHaveBeenNthCalledWith(
        1,
        request,
        uid,
        email,
        'getRecoveryKey'
      );
    });

    it('did not change the key state', () => {
      expect(db.updateRecoveryKey).not.toHaveBeenCalled();
    });

    it('did not emit a key creation metrics event', () => {
      expect(request.emitMetricsEvent).not.toHaveBeenCalled();
    });

    it('did not send a key creation email', () => {
      expect(fxaMailer.sendPostAddAccountRecoveryEmail).not.toHaveBeenCalled();
    });

    it('records security event', () => {
      expect(mockAccountEventsManager.recordSecurityEvent).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          name: 'account.recovery_key_challenge_success',
          ipAddr: '63.245.221.32',
          uid: uid,
          tokenId: undefined,
        })
      );
    });
  });

  describe('rejects a disabled (legacy) account recovery key', () => {
    let error: any;

    beforeEach(async () => {
      error = undefined;
      mockAccountEventsManager = mocks.mockAccountEventsManager();
      const requestOptions = {
        credentials: { uid, email, tokenVerified: true },
        log,
        payload: { recoveryKeyId },
      };
      try {
        await setup(
          { db: { email, recoveryKeyDisabled: true } },
          {},
          '/recoveryKey/verify',
          requestOptions
        );
      } catch (e) {
        error = e;
      }
    });
    afterAll(() => {
      mocks.unMockAccountEventsManager();
    });

    it('is indistinguishable from a missing key (errno 158)', () => {
      expect(error.errno).toBe(errors.ERRNO.RECOVERY_KEY_NOT_FOUND);
    });

    it('did not enable the key', () => {
      expect(db.updateRecoveryKey).not.toHaveBeenCalled();
    });

    it('records a challenge failure security event', () => {
      expect(mockAccountEventsManager.recordSecurityEvent).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          name: 'account.recovery_key_challenge_failure',
          uid,
        })
      );
    });
  });
});

describe('GET /recoveryKey/{recoveryKeyId}', () => {
  describe('should get account recovery key', () => {
    beforeEach(async () => {
      const requestOptions = {
        credentials: { uid, email },
        params: { recoveryKeyId },
        log,
      };
      response = await setup(
        { db: { recoveryData, recoveryKeyId } },
        {},
        '/recoveryKey/{recoveryKeyId}',
        requestOptions
      );
    });

    it('returned the correct response', () => {
      expect(response.recoveryData).toEqual(recoveryData);
    });

    it('called log.begin correctly', () => {
      expect(log.begin).toHaveBeenCalledTimes(1);
      expect(log.begin).toHaveBeenNthCalledWith(1, 'getRecoveryKey', request);
    });

    it('called customs.checkAuthenticated correctly', () => {
      expect(customs.checkAuthenticated).toHaveBeenCalledTimes(1);
      expect(customs.checkAuthenticated).toHaveBeenNthCalledWith(
        1,
        request,
        uid,
        email,
        'getRecoveryKey'
      );
    });

    it('called db.getRecoveryKey correctly', () => {
      expect(db.getRecoveryKey).toHaveBeenCalledTimes(1);
      expect(db.getRecoveryKey).toHaveBeenNthCalledWith(1, uid, recoveryKeyId);
    });

    it('logged a Glean event', () => {
      expect(glean.resetPassword.recoveryKeySuccess).toHaveBeenCalledTimes(1);
      expect(glean.resetPassword.recoveryKeySuccess).toHaveBeenCalledWith(
        request,
        { uid }
      );
    });
  });

  describe('fails to return recovery data with recoveryKeyId mismatch', () => {
    beforeEach(async () => {
      const requestOptions = {
        credentials: { uid, email },
        params: { recoveryKeyId },
        log,
      };
      try {
        await setup(
          { db: { recoveryData, recoveryKeyIdInvalid: true } },
          {},
          '/recoveryKey/{recoveryKeyId}',
          requestOptions
        );
      } catch (err) {
        response = err;
      }
    });

    it('returned the correct response', () => {
      expect(response.errno).toBe(errors.ERRNO.RECOVERY_KEY_INVALID);
    });
  });

  describe('rejects a disabled (unconfirmed) recovery key', () => {
    beforeEach(async () => {
      const requestOptions = {
        credentials: { uid, email },
        params: { recoveryKeyId },
        log,
      };
      try {
        await setup(
          { db: { recoveryData, recoveryKeyId, recoveryKeyDisabled: true } },
          {},
          '/recoveryKey/{recoveryKeyId}',
          requestOptions
        );
      } catch (err) {
        response = err;
      }
    });

    it('is indistinguishable from a missing key (errno 158)', () => {
      expect(response.errno).toBe(errors.ERRNO.RECOVERY_KEY_NOT_FOUND);
    });

    it('did not opt in to disabled keys', () => {
      expect(db.getRecoveryKey).toHaveBeenNthCalledWith(1, uid, recoveryKeyId);
    });
  });
});

describe('POST /recoveryKey/exists', () => {
  const routeOptions = () =>
    getRoute(makeRoutes({}), '/recoveryKey/exists', 'POST').options;

  it('validates its payload and response with the shared DTOs', () => {
    const { validate, response } = routeOptions();
    expect(validate.payload.zodSchema).toBe(recoveryKeyExistsRequestSchema);
    expect(response.schema.zodSchema).toBe(recoveryKeyExistsResponseSchema);
  });

  describe('payload validation', () => {
    const validate = (payload: any) =>
      routeOptions().validate.payload.validate(payload);

    it.each([undefined, null, {}])('accepts %p as the payload', (payload) => {
      expect(() => validate(payload)).not.toThrow();
    });

    it('strips the email a legacy client still sends', () => {
      expect(validate({ email: 'user@example.com' })).toEqual({});
    });

    it('rejects a payload that is not an object', () => {
      expect(() => validate('user@example.com')).toThrow('"value" is invalid');
    });
  });

  it.each([
    { token: 'sessionToken', credentials: { uid, email } },
    {
      token: 'passwordForgotToken',
      credentials: { uid, email, passCode: 'code', tries: 3 },
    },
  ])(
    'returns a response the DTO accepts with a $token',
    async ({ credentials }) => {
      response = await setup(
        { db: { recoveryData, hint } },
        {},
        '/recoveryKey/exists',
        { credentials, log }
      );
      expect(route.options.response.schema.validate(response)).toEqual({
        exists: true,
        hint,
        estimatedSyncDeviceCount: 0,
      });
      expect(db.getRecoveryKeyRecordWithHint).toHaveBeenCalledWith(uid);
    }
  );

  describe('should check if account recovery key exists using sessionToken', () => {
    beforeEach(async () => {
      const requestOptions = {
        credentials: { uid, email },
        log,
      };
      response = await setup(
        { db: { recoveryData, hint: 'so wow much encryption' } },
        {},
        '/recoveryKey/exists',
        requestOptions
      );
    });

    it('returned the correct response', () => {
      expect(response.exists).toBe(true);
      expect(response.hint).toBe('so wow much encryption');
      expect(response.estimatedSyncDeviceCount).toBe(0);
    });

    it('called log.begin correctly', () => {
      expect(log.begin).toHaveBeenCalledTimes(1);
      expect(log.begin).toHaveBeenNthCalledWith(
        1,
        'recoveryKeyExists',
        request
      );
    });

    it('called db.getRecoveryKeyRecordWithHint correctly', () => {
      expect(db.getRecoveryKeyRecordWithHint).toHaveBeenCalledTimes(1);
      expect(db.getRecoveryKeyRecordWithHint).toHaveBeenNthCalledWith(1, uid);
    });
  });

  describe('should return estimatedSyncDeviceCount=1 with sync devices', () => {
    beforeEach(async () => {
      const requestOptions = {
        credentials: { uid },
        log,
      };
      response = await setup(
        {
          db: {
            recoveryData,
            deviceCount: 1,
          },
        },
        {},
        '/recoveryKey/exists',
        requestOptions
      );
    });

    it('returned the correct response', () => {
      expect(db.deviceCount).toHaveBeenCalledWith(uid);
      expect(response.exists).toBe(true);
      expect(response.estimatedSyncDeviceCount).toBe(1);
    });
  });

  describe('should return estimatedSyncDeviceCount=1 with sync oauth clients', () => {
    beforeEach(async () => {
      const requestOptions = {
        credentials: { uid },
        log,
      };
      response = await setup(
        {
          mockAuthorizedClients: {
            list: jest.fn().mockResolvedValue([
              {
                client_id: 'desktop1',
                client_name: 'Desktop',
                created_time: new Date(),
                last_access_time: new Date(),
                scope: ['profile', OAUTH_SCOPE_OLD_SYNC],
              },
            ]),
          },
          db: {
            recoveryData,
            deviceCount: 0,
          },
        },
        {},
        '/recoveryKey/exists',
        requestOptions
      );
    });

    it('returned the correct response', () => {
      expect(response.exists).toBe(true);
      expect(response.estimatedSyncDeviceCount).toBe(1);
    });
  });
});

describe('DELETE /recoveryKey', () => {
  beforeEach(() => {
    mockAccountEventsManager = mocks.mockAccountEventsManager();
    fxaMailer = installMockFxaMailer();
  });

  afterEach(() => {
    mocks.unMockAccountEventsManager();
  });

  describe('should delete account recovery key', () => {
    beforeEach(async () => {
      const requestOptions = {
        method: 'DELETE',
        credentials: { uid, email },
        log,
      };
      response = await setup(
        { db: { recoveryData, email } },
        {},
        '/recoveryKey',
        requestOptions
      );
    });

    it('returned the correct response', () => {
      expect(response).toBeTruthy();
    });

    it('called log.begin correctly', () => {
      expect(log.begin).toHaveBeenCalledTimes(1);
      expect(log.begin).toHaveBeenNthCalledWith(
        1,
        'recoveryKeyDelete',
        request
      );
    });

    it('called db.deleteRecoveryKey correctly', () => {
      expect(db.deleteRecoveryKey).toHaveBeenCalledTimes(1);
      expect(db.deleteRecoveryKey).toHaveBeenNthCalledWith(1, uid);
    });

    it('called mailer.sendPostRemoveAccountRecoveryEmail correctly', () => {
      expect(
        fxaMailer.sendPostRemoveAccountRecoveryEmail
      ).toHaveBeenCalledTimes(1);
      expect(
        fxaMailer.sendPostRemoveAccountRecoveryEmail
      ).toHaveBeenNthCalledWith(1, expect.objectContaining({ to: email }));
    });

    it('recorded security event', () => {
      expect(mockAccountEventsManager.recordSecurityEvent).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          name: 'account.recovery_key_removed',
          ipAddr: '63.245.221.32',
          uid: uid,
          tokenId: undefined,
        })
      );
    });
  });
});

describe('POST /recoveryKey/hint', () => {
  beforeEach(() => {
    glean = mocks.mockGlean();
    fxaMailer = installMockFxaMailer();
  });

  it('requires a verified session token', () => {
    const hintRoute = getRoute(makeRoutes({}), '/recoveryKey/hint', 'POST');
    expect(hintRoute.options.auth.strategies).toEqual([
      'verifiedSessionTokenBearer',
      'verifiedSessionToken',
    ]);
  });

  describe('should fail for unknown recovery key', () => {
    beforeEach(async () => {
      const requestOptions = {
        method: 'POST',
        credentials: { uid, email, tokenVerified: true },
        payload: { hint },
        log,
      };
      try {
        await setup({ db: {} }, {}, '/recoveryKey/hint', requestOptions);
      } catch (err) {
        response = err;
      }
    });

    it('returned the correct response', () => {
      expect(response.errno).toBe(errors.ERRNO.RECOVERY_KEY_NOT_FOUND);
    });
  });

  describe('should update the recovery key hint', () => {
    beforeEach(async () => {
      const requestOptions = {
        method: 'POST',
        credentials: { uid, email, tokenVerified: true },
        payload: { hint },
        log,
      };
      response = await setup(
        { db: { recoveryData } },
        {},
        '/recoveryKey/hint',
        requestOptions
      );
    });

    it('returned the correct response', () => {
      expect(response).toEqual({});
      expect(db.updateRecoveryKeyHint).toHaveBeenCalledTimes(1);
      expect(db.updateRecoveryKeyHint).toHaveBeenCalledWith(uid, hint);
    });
  });
});

describe('Zod DTOs on the recovery key write routes', () => {
  const options = (path: string, method: string) =>
    getRoute(makeRoutes({}), path, method).options;

  it.each([
    [
      '/recoveryKey',
      'POST',
      'payload',
      recoveryKeyCreateRequestSchema,
      recoveryKeyUpdateResponseSchema,
    ],
    [
      '/mfa/recoveryKey',
      'POST',
      'payload',
      recoveryKeyCreateRequestSchema,
      recoveryKeyUpdateResponseSchema,
    ],
    [
      '/recoveryKey/{recoveryKeyId}',
      'GET',
      'params',
      recoveryKeyParamsSchema,
      recoveryKeyGetResponseSchema,
    ],
    [
      '/recoveryKey/hint',
      'POST',
      'payload',
      recoveryKeyHintRequestSchema,
      recoveryKeyUpdateResponseSchema,
    ],
  ])('%s %s uses the shared DTOs', (path, method, key, request, reply) => {
    const { validate, response } = options(path, method);
    expect(validate[key].zodSchema).toBe(request);
    expect(response.schema.zodSchema).toBe(reply);
  });

  it('DELETE /mfa/recoveryKey has a Zod response schema', () => {
    expect(
      options('/mfa/recoveryKey', 'DELETE').response.schema.zodSchema
    ).toBe(recoveryKeyUpdateResponseSchema);
  });

  // The Joi schemas the routes had, as the reference for field-for-field parity.
  const joiCreate = Joi.object({
    recoveryKeyId: validators.recoveryKeyId,
    recoveryData: Joi.string()
      .regex(/[a-zA-Z0-9.]/)
      .max(1024)
      .required(),
    enabled: Joi.boolean().default(true),
    replaceKey: Joi.boolean().default(false),
  });
  const joiParams = Joi.object({ recoveryKeyId: validators.recoveryKeyId });
  const joiHint = Joi.object({
    hint: Joi.string().max(255).regex(validators.DISPLAY_SAFE_UNICODE),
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

  const id = 'ab'.repeat(16);
  it.each([
    { recoveryKeyId: id, recoveryData },
    { recoveryData },
    { recoveryKeyId: id, recoveryData, enabled: false, replaceKey: true },
    { recoveryData, enabled: 'false', replaceKey: 'TRUE' },
    { recoveryData, replaceKey: 'yes' },
    { recoveryData, replaceKey: 1 },
    { recoveryData, extra: 'x' },
    { recoveryKeyId: id },
    { recoveryData: '' },
    { recoveryData: '---' },
    { recoveryData: 'a'.repeat(1025) },
    { recoveryKeyId: 'zz', recoveryData },
    { recoveryKeyId: '', recoveryData },
    { recoveryKeyId: 'ab'.repeat(17), recoveryData },
    { recoveryKeyId: 12, recoveryData },
    null,
  ])('POST /recoveryKey payload agrees with Joi on %j', (payload) => {
    const zod = options('/recoveryKey', 'POST').validate.payload;
    expect(zodResult(zod, payload)).toEqual(joiResult(joiCreate, payload));
  });

  it.each(['ab', id, 'a', 'zz', 'ab'.repeat(17)])(
    'GET /recoveryKey/{recoveryKeyId} params agree with Joi on %p',
    (recoveryKeyId) => {
      const zod = options('/recoveryKey/{recoveryKeyId}', 'GET').validate
        .params;
      expect(zodResult(zod, { recoveryKeyId })).toEqual(
        joiResult(joiParams, { recoveryKeyId })
      );
    }
  );

  it.each([
    {},
    { hint },
    { hint: 'a'.repeat(255) },
    { hint: 'a'.repeat(256) },
    { hint: '' },
    { hint: 'bad\u0007hint' },
    { hint: 5 },
    { hint, extra: 'x' },
  ])('POST /recoveryKey/hint payload agrees with Joi on %j', (payload) => {
    const zod = options('/recoveryKey/hint', 'POST').validate.payload;
    expect(zodResult(zod, payload)).toEqual(joiResult(joiHint, payload));
  });

  it('reports only the path of a bad recoveryData, never its value', () => {
    const zod = options('/recoveryKey', 'POST').validate.payload;
    const secret = 's'.repeat(2000);
    expect(() => zod.validate({ recoveryData: secret })).toThrow(
      '"recoveryData" is invalid'
    );
    try {
      zod.validate({ recoveryData: secret });
    } catch (err: any) {
      expect(JSON.stringify(err.details)).not.toContain(secret);
    }
  });

  it('GET /recoveryKey/{recoveryKeyId} returns a response its schema accepts', async () => {
    const result = await setup(
      { db: { recoveryData, recoveryKeyId } },
      {},
      '/recoveryKey/{recoveryKeyId}',
      { credentials: { uid, email }, params: { recoveryKeyId }, log }
    );
    expect(route.options.response.schema.validate(result)).toEqual({
      recoveryData,
    });
  });
});

afterAll(() => uninstallMockFxaMailer());
