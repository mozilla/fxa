/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Container } from 'typedi';
import { createMock } from '@golevelup/ts-jest';
import { AppError as error } from '@fxa/accounts/errors';
import { BackupCodeManager } from '@fxa/accounts/two-factor';
import Joi from 'joi';
import { recoveryCodesExistsResponseSchema } from '@fxa/accounts/dto';
import { AuthLogger } from '../types';
import { installMockFxaMailer } from '../../test/fixtures/fxa-mailer';

const mocks = require('../../test/mocks');
const validators = require('./validators');
const getRoute = require('../../test/routes_helpers').getRoute;
const { AccountEventsManager } = require('../account-events');

let log: any,
  db: any,
  customs: any,
  routes: any,
  route: any,
  request: any,
  requestOptions: any,
  mailer: any,
  fxaMailer: any,
  glean: any;
const TEST_EMAIL = 'test@email.com';
const UID = 'uid';

const mockBackupCodeManager = {
  getCountForUserId: jest.fn(),
};
const mockAccountEventsManager = {
  recordSecurityEvent: jest.fn(),
};

function runTest(routePath: string, requestOptions: any, method?: string) {
  const config = {
    recoveryCodes: {
      count: 8,
      length: 10,
      notifyLowCount: 2,
    },
  };
  routes = require('./recovery-codes')(log, db, config, customs, mailer, glean);
  route = getRoute(routes, routePath, method);
  request = mocks.mockRequest(requestOptions);
  request.emitMetricsEvent = jest.fn(() => Promise.resolve({}));

  return route.handler(request);
}

describe('backup authentication codes', () => {
  beforeEach(() => {
    log = createMock<AuthLogger>();
    customs = mocks.mockCustoms();
    mailer = mocks.mockMailer();
    fxaMailer = installMockFxaMailer();
    db = mocks.mockDB({
      uid: UID,
      email: TEST_EMAIL,
    });
    glean = mocks.mockGlean();
    requestOptions = {
      metricsContext: mocks.mockMetricsContext(),
      credentials: {
        uid: 'uid',
        email: TEST_EMAIL,
      },
      log: log,
      payload: {
        metricsContext: {
          flowBeginTime: Date.now(),
          flowId:
            '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef',
        },
      },
    };
    Container.set(BackupCodeManager, mockBackupCodeManager);
    Container.set(AccountEventsManager, mockAccountEventsManager);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  afterAll(() => {
    Container.reset();
  });

  describe('GET /recoveryCodes', () => {
    it('should replace backup authentication codes in TOTP session', () => {
      requestOptions.credentials.authenticatorAssuranceLevel = 2;
      db.totpToken = jest.fn(() =>
        Promise.resolve({ verified: true, enabled: true })
      );
      return runTest('/recoveryCodes', requestOptions, 'GET').then(
        (res: any) => {
          expect(res.recoveryCodes).toHaveLength(2);

          expect(db.replaceRecoveryCodes).toHaveBeenCalledTimes(1);
          expect(db.replaceRecoveryCodes).toHaveBeenNthCalledWith(1, UID, 8);
          expect(
            mockAccountEventsManager.recordSecurityEvent
          ).toHaveBeenCalledTimes(1);
          expect(
            mockAccountEventsManager.recordSecurityEvent
          ).toHaveBeenCalledWith(db, {
            name: 'account.recovery_codes_replaced',
            uid: 'uid',
            ipAddr: '63.245.221.32',
            tokenId: undefined,
            additionalInfo: expect.objectContaining({
              userAgent: 'test user-agent',
              location: {
                city: 'Mountain View',
                country: 'United States',
                countryCode: 'US',
                state: 'California',
                stateCode: 'CA',
              },
            }),
          });
        }
      );
    });

    it('rejects with totpTokenNotFound when TOTP is not enabled', async () => {
      db.totpToken = jest.fn(() => Promise.resolve({ enabled: false }));
      await expect(
        runTest('/recoveryCodes', requestOptions, 'GET')
      ).rejects.toMatchObject({
        errno: error.totpTokenNotFound().errno,
      });
      expect(db.replaceRecoveryCodes).not.toHaveBeenCalled();
    });
  });

  describe('PUT /recoveryCodes', () => {
    it('should overwrite backup authentication codes in TOTP session', () => {
      requestOptions.credentials.authenticatorAssuranceLevel = 2;
      requestOptions.payload.recoveryCodes = ['123'];
      db.totpToken = jest.fn(() =>
        Promise.resolve({ verified: true, enabled: true })
      );

      return runTest('/recoveryCodes', requestOptions, 'PUT').then(
        (res: any) => {
          expect(res.success).toBe(true);

          expect(db.updateRecoveryCodes).toHaveBeenCalledTimes(1);
          expect(db.updateRecoveryCodes).toHaveBeenNthCalledWith(1, UID, [
            '123',
          ]);
          expect(
            mockAccountEventsManager.recordSecurityEvent
          ).toHaveBeenCalledTimes(1);
          expect(
            mockAccountEventsManager.recordSecurityEvent
          ).toHaveBeenCalledWith(db, {
            name: 'account.recovery_codes_created',
            uid: 'uid',
            ipAddr: '63.245.221.32',
            tokenId: undefined,
            additionalInfo: expect.objectContaining({
              userAgent: 'test user-agent',
              location: {
                city: 'Mountain View',
                country: 'United States',
                countryCode: 'US',
                state: 'California',
                stateCode: 'CA',
              },
            }),
          });
        }
      );
    });

    it('rejects with totpTokenNotFound when TOTP is not enabled', async () => {
      requestOptions.payload.recoveryCodes = ['123'];
      db.totpToken = jest.fn(() => Promise.resolve({ enabled: false }));
      await expect(
        runTest('/recoveryCodes', requestOptions, 'PUT')
      ).rejects.toMatchObject({
        errno: error.totpTokenNotFound().errno,
      });
      expect(db.updateRecoveryCodes).not.toHaveBeenCalled();
    });
  });

  describe('GET /recoveryCodes/exists', () => {
    it('should return hasBackupCodes and count', async () => {
      mockBackupCodeManager.getCountForUserId = jest.fn().mockReturnValue({
        hasBackupCodes: true,
        count: 8,
      });

      const res = await runTest('/recoveryCodes/exists', requestOptions, 'GET');
      expect(route.options.response.schema.zodSchema).toBe(
        recoveryCodesExistsResponseSchema
      );
      expect(route.options.response.schema.validate(res)).toEqual({
        hasBackupCodes: true,
        count: 8,
      });
      expect(mockBackupCodeManager.getCountForUserId).toHaveBeenCalledTimes(1);
      expect(mockBackupCodeManager.getCountForUserId).toHaveBeenCalledWith(UID);
    });

    it('should handle empty response from backupCodeManager', async () => {
      mockBackupCodeManager.getCountForUserId = jest.fn().mockReturnValue({});

      const res = await runTest('/recoveryCodes/exists', requestOptions, 'GET');
      expect(res.hasBackupCodes).toBeUndefined();
      expect(res.count).toBeUndefined();
    });
  });

  describe('POST /session/verify/recoveryCode', () => {
    it('sends email if backup authentication codes are low', async () => {
      db.consumeRecoveryCode = jest.fn((_code: any) => {
        return Promise.resolve({ remaining: 1 });
      });
      await runTest('/session/verify/recoveryCode', requestOptions);
      expect(fxaMailer.sendLowRecoveryCodesEmail).toHaveBeenCalledTimes(1);
      expect(fxaMailer.sendLowRecoveryCodesEmail).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ numberRemaining: 1 })
      );

      expect(
        mockAccountEventsManager.recordSecurityEvent
      ).toHaveBeenCalledTimes(1);
      expect(mockAccountEventsManager.recordSecurityEvent).toHaveBeenCalledWith(
        db,
        {
          name: 'account.recovery_codes_signin_complete',
          uid: 'uid',
          ipAddr: '63.245.221.32',
          tokenId: undefined,
          additionalInfo: expect.objectContaining({
            userAgent: 'test user-agent',
            location: {
              city: 'Mountain View',
              country: 'United States',
              countryCode: 'US',
              state: 'California',
              stateCode: 'CA',
            },
          }),
        }
      );
    });

    it('should rate-limit attempts to use a backup authentication code via customs', async () => {
      requestOptions.payload.code = '1234567890';
      db.consumeRecoveryCode = jest.fn((_code: any) => {
        throw error.recoveryCodeNotFound();
      });
      try {
        await runTest('/session/verify/recoveryCode', requestOptions);
        throw new Error('should have thrown');
      } catch (err: any) {
        expect(err.errno).toBe(error.ERRNO.RECOVERY_CODE_NOT_FOUND);
        expect(customs.checkAuthenticated).toHaveBeenCalledWith(
          request,
          UID,
          TEST_EMAIL,
          'verifyRecoveryCode'
        );
      }
    });

    it('should emit a glean event on successful verification', async () => {
      db.consumeRecoveryCode = jest.fn((_code: any) => {
        return Promise.resolve({ remaining: 4 });
      });
      await runTest('/session/verify/recoveryCode', requestOptions);
      expect(glean.login.recoveryCodeSuccess).toHaveBeenCalledTimes(1);
      expect(glean.login.recoveryCodeSuccess).toHaveBeenCalledWith(request, {
        uid: UID,
      });
    });

    it('should emit the flow complete event', async () => {
      db.consumeRecoveryCode = jest.fn((_code: any) => {
        return Promise.resolve({ remaining: 4 });
      });
      await runTest('/session/verify/recoveryCode', requestOptions);
      expect(request.emitMetricsEvent).toHaveBeenCalledTimes(2);
      expect(request.emitMetricsEvent).toHaveBeenCalledWith(
        'account.confirmed',
        {
          uid: UID,
        }
      );
    });

    it('refreshes the authentication event on an already-AAL2 session (step-up)', async () => {
      // A step-up re-challenge on a session that already reached AAL2 must still
      // refresh the authentication event. `recovery-code` maps to AAL2, so this
      // never lowers the session's assurance level.
      requestOptions.credentials.id = 'sessionTokenId';
      requestOptions.credentials.tokenVerified = true;
      requestOptions.credentials.authenticatorAssuranceLevel = 2;
      db.consumeRecoveryCode = jest.fn((_code: any) => {
        return Promise.resolve({ remaining: 4 });
      });
      await runTest('/session/verify/recoveryCode', requestOptions);
      expect(db.verifyTokensWithMethod).toHaveBeenCalledTimes(1);
      expect(db.verifyTokensWithMethod).toHaveBeenCalledWith(
        'sessionTokenId',
        'recovery-code'
      );
    });
  });

  describe('Zod schemas match the Joi schemas they replace', () => {
    // Copies of the Joi schemas before the port, with a count of 8.
    const joiCode = validators.recoveryCode(20, validators.BASE_36);
    const joiCodes = Joi.object({
      recoveryCodes: Joi.array()
        .min(1)
        .max(8)
        .unique()
        .items(joiCode)
        .required(),
    });
    const joiSuccess = Joi.object({ success: Joi.boolean() });
    const joiVerify = Joi.object({ code: joiCode });
    const joiRemaining = Joi.object({ remaining: Joi.number() });

    const routeOptions = (path: string, method: string) => {
      const config = { recoveryCodes: { count: 8 } };
      const all = require('./recovery-codes')(
        log,
        db,
        config,
        customs,
        mailer,
        glean
      );
      return getRoute(all, path, method).options;
    };

    // Request validation runs with the server's stripUnknown: true.
    const joiResult = (schema: Joi.Schema, value: unknown, strip: boolean) => {
      const { error, value: out } = schema.validate(value, {
        stripUnknown: strip,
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

    const codesInputs = [
      { recoveryCodes: ['123456789A', 'abcdefgh'] },
      { recoveryCodes: ['123456789A'], metricsContext: { flowId: 'x' } },
      { recoveryCodes: ['a'.repeat(20)] },
      { recoveryCodes: Array.from({ length: 8 }, (_, i) => `code000${i}`) },
      { recoveryCodes: Array.from({ length: 9 }, (_, i) => `code000${i}`) },
      { recoveryCodes: ['aaaaaaaa', 'aaaaaaaa'] },
      { recoveryCodes: [] },
      { recoveryCodes: ['1234567'] },
      { recoveryCodes: ['a'.repeat(21)] },
      { recoveryCodes: ['12345678-'] },
      { recoveryCodes: [12345678] },
      { recoveryCodes: '123456789A' },
      {},
    ];

    it.each([
      ['/recoveryCodes', 'POST'],
      ['/mfa/recoveryCodes', 'POST'],
      ['/recoveryCodes', 'PUT'],
      ['/mfa/recoveryCodes', 'PUT'],
    ])('%s %s accepts and rejects the same payloads', (path, method) => {
      const { validate, response } = routeOptions(path, method);
      for (const input of codesInputs) {
        expect([input, zodResult(validate.payload, input)]).toEqual([
          input,
          joiResult(joiCodes, input, true),
        ]);
      }
      for (const output of [{ success: true }, {}, { success: 1 }, { x: 1 }]) {
        expect([output, zodResult(response.schema, output)]).toEqual([
          output,
          joiResult(joiSuccess, output, false),
        ]);
      }
    });

    it('GET /recoveryCodes validates the same responses', () => {
      const { response } = routeOptions('/recoveryCodes', 'GET');
      for (const output of [
        ...codesInputs,
        { recoveryCodes: ['abcdefgh'], uid: 'x' },
      ]) {
        expect([output, zodResult(response.schema, output)]).toEqual([
          output,
          joiResult(joiCodes, output, false),
        ]);
      }
    });

    it('POST /session/verify/recoveryCode is as permissive as Joi', () => {
      const { validate, response } = routeOptions(
        '/session/verify/recoveryCode',
        'POST'
      );
      for (const input of [
        { code: '123456789A' },
        { code: 'abcdefghijklmnopqrst' },
        { code: '123456789A', metricsContext: { flowId: 'x' } },
        {},
        { code: '1234567' },
        { code: 'a'.repeat(21) },
        { code: '12345678-' },
        { code: '' },
        { code: 12345678 },
        { code: null },
      ]) {
        expect([input, zodResult(validate.payload, input)]).toEqual([
          input,
          joiResult(joiVerify, input, true),
        ]);
      }
      for (const output of [
        { remaining: 3 },
        {},
        { remaining: true },
        { x: 1 },
      ]) {
        expect([output, zodResult(response.schema, output)]).toEqual([
          output,
          joiResult(joiRemaining, output, false),
        ]);
      }
    });
  });
});
