/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto from 'crypto';
import { Container } from 'typedi';
import { createMock, DeepMocked } from '@golevelup/ts-jest';
import { StatsD } from 'hot-shots';
import { AuthLogger } from '../types';
import { PasskeyService } from '@fxa/accounts/passkey';
import { installMockFxaMailer } from '../../test/fixtures/fxa-mailer';
import Joi from 'joi';
import {
  passwordForgotVerifyCodeResponseSchema,
  passwordForgotVerifyOtpResponseSchema,
} from '@fxa/accounts/dto';
import { schema as METRICS_CONTEXT_SCHEMA } from '../metrics/context';
import { hashOtpCode } from '@fxa/shared/otp';

const mocks = require('../../test/mocks');
const { getRoute } = require('../../test/routes_helpers');
const validators = require('./validators');

const { AppError: error } = require('@fxa/accounts/errors');
const log = require('../../lib/log');
const random = require('../../lib/crypto/random');
const glean = mocks.mockGlean();

const TEST_EMAIL = 'foo@gmail.com';
const OTP_HASH_KEY = 'test-otp-hash-key';

function makeRoutes(options: any = {}) {
  const config = options.config || {
    verifierVersion: 0,
    smtp: {},
    passwordForgotOtp: {
      digits: 8,
    },
  };
  const log = options.log || createMock<AuthLogger>();
  const db = options.db || {};
  const mailer = options.mailer || {};
  const Password = require('../../lib/crypto/password')(log, config);
  const customs = options.customs || {};
  const signinUtils = require('./utils/signin')(
    log,
    config,
    customs,
    db,
    mailer
  );
  config.secondaryEmail = config.secondaryEmail || {};
  config.otp = config.otp || { hashKey: OTP_HASH_KEY };
  return require('./password')(
    log,
    db,
    Password,
    config.smtp?.redirectDomain || '',
    mailer,
    config.verifierVersion,
    options.customs || {},
    signinUtils,
    options.push || {},
    config,
    {
      removePublicAndCanGrantTokens: () => {},
    },
    glean,
    options.authServerCacheRedis || {},
    options.statsd || {}
  );
}

function runRoute(routes: any, name: string, request: any) {
  return getRoute(routes, name).handler(request);
}

describe('/password', () => {
  let mockAccountEventsManager: any;
  let mockFxaMailer: any;

  beforeEach(() => {
    // mailer mock must be done before route creation/require
    // otherwise it won't pickup the mock we define because
    // of module caching
    mocks.mockOAuthClientInfo();
    mockFxaMailer = installMockFxaMailer();
    mockAccountEventsManager = mocks.mockAccountEventsManager();
    glean.resetPassword.emailSent.mockClear();
  });

  afterEach(() => {
    Container.reset();
    mocks.unMockAccountEventsManager();
  });

  describe('/forgot/send_otp', () => {
    const mockConfig = {
      passwordForgotOtp: {
        digits: 8,
        ttl: 300,
      },
    };
    const mockCustoms = mocks.mockCustoms();
    const uid = crypto.randomBytes(16).toString('hex');
    const mockDB = mocks.mockDB({
      email: TEST_EMAIL,
      uid,
      emailVerified: true,
    });
    const mockMailer = mocks.mockMailer();
    const mockMetricsContext = mocks.mockMetricsContext();
    const mockLog = createMock<AuthLogger>();
    mockLog.flowEvent = jest.fn(() => {
      return Promise.resolve();
    });
    const mockRedis = {
      set: jest.fn(),
      get: jest.fn(),
      del: jest.fn(),
    };
    const mockStatsd: DeepMocked<StatsD> = createMock<StatsD>();

    it('sends an OTP when enabled', () => {
      const passwordRoutes = makeRoutes({
        config: mockConfig,
        customs: mockCustoms,
        db: mockDB,
        mailer: mockMailer,
        metricsContext: mockMetricsContext,
        log: mockLog,
        authServerCacheRedis: mockRedis,
        statsd: mockStatsd,
      });

      const mockRequest = mocks.mockRequest({
        log: mockLog,
        payload: {
          email: TEST_EMAIL,
          metricsContext: {
            deviceId: 'wibble',
            flowId:
              'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
            flowBeginTime: Date.now() - 1,
          },
        },
        query: {},
        metricsContext: mockMetricsContext,
      });
      return runRoute(
        passwordRoutes,
        '/password/forgot/send_otp',
        mockRequest
      ).then((response: any) => {
        expect(mockFxaMailer.sendPasswordForgotOtpEmail).toHaveBeenCalledTimes(
          1
        );
        expect(mockDB.accountRecord).toHaveBeenCalledTimes(1);
        expect(mockRedis.set).toHaveBeenCalledTimes(1);

        // The HMAC of the emailed code is stored, not the code.
        const sentCode =
          mockFxaMailer.sendPasswordForgotOtpEmail.mock.calls[0][0].code;
        expect(sentCode).toMatch(/^\d{8}$/);
        expect(mockRedis.set.mock.calls[0][1]).toBe(
          hashOtpCode(OTP_HASH_KEY, `otp:passwordForgot:${uid}`, sentCode)
        );

        expect(mockRequest.validateMetricsContext).toHaveBeenCalledTimes(1);
        expect(mockCustoms.check).toHaveBeenCalledTimes(1);
        expect(mockCustoms.check).toHaveBeenCalledWith(
          mockRequest,
          TEST_EMAIL,
          'passwordForgotSendOtp'
        );

        expect(mockFxaMailer.sendPasswordForgotOtpEmail).toHaveBeenCalledTimes(
          1
        );

        expect(mockMetricsContext.setFlowCompleteSignal).toHaveBeenCalledTimes(
          1
        );
        expect(
          mockMetricsContext.setFlowCompleteSignal
        ).toHaveBeenNthCalledWith(1, 'account.reset');

        expect(mockLog.flowEvent).toHaveBeenCalledTimes(2);
        expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
          1,
          expect.objectContaining({ event: 'password.forgot.send_otp.start' })
        );
        expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
          2,
          expect.objectContaining({
            event: 'password.forgot.send_otp.completed',
          })
        );

        expect(glean.resetPassword.otpEmailSent).toHaveBeenCalledTimes(1);
        expect(glean.resetPassword.otpEmailSent).toHaveBeenCalledWith(
          mockRequest
        );

        expect(
          mockAccountEventsManager.recordSecurityEvent
        ).toHaveBeenCalledWith(
          expect.anything(),
          expect.objectContaining({
            name: 'account.password_reset_otp_sent',
            ipAddr: '63.245.221.32',
            uid,
            tokenId: undefined,
          })
        );
      });
    });

    it('throws unknownAccount error when email is not verified', async () => {
      const unverifiedMockDB = mocks.mockDB({
        email: TEST_EMAIL,
        uid,
        emailVerified: false,
      });
      const passwordRoutes = makeRoutes({
        config: mockConfig,
        customs: mockCustoms,
        db: unverifiedMockDB,
        mailer: mockMailer,
        metricsContext: mockMetricsContext,
        log: mockLog,
        authServerCacheRedis: mockRedis,
        statsd: mockStatsd,
      });

      const mockRequest = mocks.mockRequest({
        log: mockLog,
        payload: {
          email: TEST_EMAIL,
          metricsContext: {
            deviceId: 'wibble',
            flowId:
              'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
            flowBeginTime: Date.now() - 1,
          },
        },
        query: {},
        metricsContext: mockMetricsContext,
      });

      try {
        await runRoute(
          passwordRoutes,
          '/password/forgot/send_otp',
          mockRequest
        );
        throw new Error('should have thrown unknownAccount error');
      } catch (err: any) {
        expect(err.errno).toBe(102);
      }
    });
  });

  describe('/forgot/verify_otp', () => {
    const mockConfig = {
      passwordForgotOtp: {
        digits: 8,
        ttl: 300,
      },
    };
    const mockCustoms = mocks.mockCustoms();
    const uid = crypto.randomBytes(16).toString('hex');
    const mockDB = mocks.mockDB({
      email: TEST_EMAIL,
      uid,
      passCode: '486008',
    });
    const mockMailer = mocks.mockMailer();
    const mockMetricsContext = mocks.mockMetricsContext();
    const mockLog = createMock<AuthLogger>();
    mockLog.flowEvent = jest.fn(() => {
      return Promise.resolve();
    });
    const code = '97236000';
    const mockRedis = {
      set: jest.fn(),
      get: jest
        .fn()
        .mockReturnValue(
          hashOtpCode(OTP_HASH_KEY, `otp:passwordForgot:${uid}`, code)
        ),
      eval: jest.fn().mockResolvedValue(1),
    };
    const mockStatsd: DeepMocked<StatsD> = createMock<StatsD>();

    const mockRequest = mocks.mockRequest({
      log: mockLog,
      payload: {
        email: TEST_EMAIL,
        code,
        metricsContext: {
          deviceId: 'wibble',
          flowId:
            'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
          flowBeginTime: Date.now() - 1,
        },
      },
      query: {},
      metricsContext: mockMetricsContext,
    });

    it('verifies an OTP when enabled', () => {
      const passwordRoutes = makeRoutes({
        config: mockConfig,
        customs: mockCustoms,
        db: mockDB,
        mailer: mockMailer,
        metricsContext: mockMetricsContext,
        log: mockLog,
        authServerCacheRedis: mockRedis,
        statsd: mockStatsd,
      });

      return runRoute(
        passwordRoutes,
        '/password/forgot/verify_otp',
        mockRequest
      ).then((response: any) => {
        expect(mockDB.accountRecord).toHaveBeenCalledTimes(1);

        expect(mockRedis.get).toHaveBeenCalledTimes(1);
        expect(mockRedis.eval).toHaveBeenCalledTimes(1);
        expect(mockRedis.get).toHaveBeenNthCalledWith(
          1,
          expect.stringMatching(new RegExp(uid))
        );

        expect(mockRequest.validateMetricsContext).toHaveBeenCalledTimes(1);

        expect(mockCustoms.check).toHaveBeenCalledWith(
          mockRequest,
          TEST_EMAIL,
          'passwordForgotVerifyOtp'
        );

        expect(mockCustoms.check).toHaveBeenCalledWith(
          mockRequest,
          TEST_EMAIL,
          'passwordForgotVerifyOtpPerDay'
        );

        expect(mockStatsd.increment).toHaveBeenCalledTimes(2);
        expect(mockStatsd.increment).toHaveBeenCalledWith(
          'otp.passwordForgot.attempt',
          {}
        );
        expect(mockStatsd.increment).toHaveBeenCalledWith(
          'otp.passwordForgot.verified',
          {}
        );

        expect(mockLog.flowEvent).toHaveBeenCalledTimes(2);
        expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
          1,
          expect.objectContaining({ event: 'password.forgot.verify_otp.start' })
        );
        expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
          2,
          expect.objectContaining({
            event: 'password.forgot.verify_otp.completed',
          })
        );

        expect(mockDB.createPasswordForgotToken).toHaveBeenCalledTimes(1);
        const args = mockDB.createPasswordForgotToken.mock.calls[0];
        expect(args.length).toBe(1);
        expect(args[0].uid).toEqual(uid);

        expect(response.token).toMatch(/^(?:[a-fA-F0-9]{2}){32}$/);
        expect(response.code).toBe('486008');

        expect(glean.resetPassword.otpVerified).toHaveBeenCalledTimes(1);
        expect(glean.resetPassword.otpVerified).toHaveBeenCalledWith(
          mockRequest
        );

        expect(
          mockAccountEventsManager.recordSecurityEvent
        ).toHaveBeenCalledWith(
          expect.anything(),
          expect.objectContaining({
            name: 'account.password_reset_otp_verified',
            ipAddr: '63.245.221.32',
            uid,
            tokenId: undefined,
          })
        );
      });
    });

    function runVerifyOtpWith(redis: any, submittedCode: string) {
      const passwordRoutes = makeRoutes({
        config: mockConfig,
        customs: mockCustoms,
        db: mockDB,
        mailer: mockMailer,
        metricsContext: mockMetricsContext,
        log: mockLog,
        authServerCacheRedis: redis,
        statsd: mockStatsd,
      });
      const request = mocks.mockRequest({
        log: mockLog,
        payload: { ...mockRequest.payload, code: submittedCode },
        query: {},
        metricsContext: mockMetricsContext,
      });
      return runRoute(passwordRoutes, '/password/forgot/verify_otp', request);
    }

    it('rejects a wrong code and keeps the stored code', async () => {
      const redis = { ...mockRedis, eval: jest.fn().mockResolvedValue(1) };
      await expect(runVerifyOtpWith(redis, '11111111')).rejects.toMatchObject({
        errno: error.ERRNO.INVALID_VERIFICATION_CODE,
      });
      expect(redis.eval).not.toHaveBeenCalled();
    });

    it('rejects a valid code that another request consumed first', async () => {
      const redis = { ...mockRedis, eval: jest.fn().mockResolvedValue(0) };
      await expect(runVerifyOtpWith(redis, code)).rejects.toMatchObject({
        errno: error.ERRNO.INVALID_VERIFICATION_CODE,
      });
    });

    describe('passkey signals', () => {
      const mockPasskeyConfig = {
        passwordForgotOtp: { digits: 8, ttl: 300 },
        passkeys: { enabled: true, authenticationEnabled: true },
      };

      // The top-level afterEach already calls Container.reset(), which clears
      // any PasskeyService set here.

      function runVerifyOtp(config: {
        passwordForgotOtp: { digits: number; ttl?: number };
        passkeys?: { enabled: boolean; authenticationEnabled: boolean };
      }) {
        const passwordRoutes = makeRoutes({
          config,
          customs: mockCustoms,
          db: mockDB,
          mailer: mockMailer,
          metricsContext: mockMetricsContext,
          log: mockLog,
          authServerCacheRedis: mockRedis,
          statsd: mockStatsd,
        });
        return runRoute(
          passwordRoutes,
          '/password/forgot/verify_otp',
          mockRequest
        );
      }

      const withPasskeys = (passkeys: { hasPasswordlessSync: boolean }[]) =>
        createMock<PasskeyService>({
          listPasskeysForUser: jest.fn().mockResolvedValue(passkeys),
        });

      it('reports both signals when the passkey feature is enabled', async () => {
        const mockPasskeyService = withPasskeys([
          { hasPasswordlessSync: true },
        ]);
        Container.set(PasskeyService, mockPasskeyService);

        const response = await runVerifyOtp(mockPasskeyConfig);

        expect(mockPasskeyService.listPasskeysForUser).toHaveBeenCalledWith(
          uid
        );
        expect(response.hasPasskey).toBe(true);
        expect(response.hasPasskeyWraps).toBe(true);
      });

      it('reports hasPasskeyWraps false for a passkey without a wrap', async () => {
        Container.set(
          PasskeyService,
          withPasskeys([{ hasPasswordlessSync: false }])
        );

        const response = await runVerifyOtp(mockPasskeyConfig);

        expect(response.hasPasskey).toBe(true);
        expect(response.hasPasskeyWraps).toBe(false);
      });

      it('reports a wrap when any of several passkeys holds one', async () => {
        Container.set(
          PasskeyService,
          withPasskeys([
            { hasPasswordlessSync: false },
            { hasPasswordlessSync: true },
          ])
        );

        const response = await runVerifyOtp(mockPasskeyConfig);

        expect(response.hasPasskeyWraps).toBe(true);
      });

      it('reports both false for an account with no passkey', async () => {
        Container.set(PasskeyService, withPasskeys([]));

        const response = await runVerifyOtp(mockPasskeyConfig);

        expect(response.hasPasskey).toBe(false);
        expect(response.hasPasskeyWraps).toBe(false);
      });

      it('omits both signals when the passkey feature is disabled', async () => {
        const mockPasskeyService = withPasskeys([
          { hasPasswordlessSync: true },
        ]);
        Container.set(PasskeyService, mockPasskeyService);

        const response = await runVerifyOtp(mockConfig);

        expect(mockPasskeyService.listPasskeysForUser).not.toHaveBeenCalled();
        expect(response.hasPasskey).toBeUndefined();
        expect(response.hasPasskeyWraps).toBeUndefined();
      });

      it('leaves both signals undefined when the lookup throws', async () => {
        Container.set(
          PasskeyService,
          createMock<PasskeyService>({
            listPasskeysForUser: jest.fn().mockRejectedValue(new Error('boom')),
          })
        );

        const response = await runVerifyOtp(mockPasskeyConfig);

        expect(response.hasPasskey).toBeUndefined();
        expect(response.hasPasskeyWraps).toBeUndefined();
        expect(mockLog.error).toHaveBeenCalledWith(
          'passwordForgotVerifyOtp.passkeySignals',
          expect.objectContaining({ err: expect.any(Error) })
        );
        expect(mockStatsd.increment).toHaveBeenCalledWith(
          'password.forgotVerifyOtp.passkeySignals.error'
        );
      });

      it('logs an error and leaves both signals undefined when enabled but the passkey service is unregistered', async () => {
        const response = await runVerifyOtp(mockPasskeyConfig);

        expect(response.hasPasskey).toBeUndefined();
        expect(response.hasPasskeyWraps).toBeUndefined();
        expect(mockStatsd.increment).toHaveBeenCalledWith(
          'password.forgotVerifyOtp.passkeySignals.error'
        );
      });

      it('returns only the allowlisted response keys, never an internal field', async () => {
        const mockPasskeyService = withPasskeys([
          { hasPasswordlessSync: true },
        ]);
        Container.set(PasskeyService, mockPasskeyService);

        const response = await runVerifyOtp(mockPasskeyConfig);

        // Guards the token-returning route against an accidental internal-field
        // spread slipping past the .unknown(true) response schema.
        expect(Object.keys(response).sort()).toEqual(
          [
            'code',
            'emailToHashWith',
            'hasPasskey',
            'hasPasskeyWraps',
            'token',
            'uid',
          ].sort()
        );
      });
    });
  });

  describe('/forgot/verify_code', () => {
    function setupVerifyCode(payload: Record<string, unknown> = {}) {
      const mockCustoms = mocks.mockCustoms();
      const uid = crypto.randomBytes(16).toString('hex');
      const accountResetToken = {
        data: crypto.randomBytes(16).toString('hex'),
        id: crypto.randomBytes(16).toString('hex'),
        uid,
      };
      const passwordForgotTokenId = crypto.randomBytes(16).toString('hex');
      const mockDB = mocks.mockDB({
        accountResetToken: accountResetToken,
        email: TEST_EMAIL,
        passCode: 'abcdef',
        passwordForgotTokenId,
        uid,
      });
      const mockMailer = mocks.mockMailer();
      const mockMetricsContext = mocks.mockMetricsContext();
      const mockLog = log('ERROR', 'test', {
        stdout: {
          on: jest.fn(),
          write: jest.fn(),
        },
        stderr: {
          on: jest.fn(),
          write: jest.fn(),
        },
      });
      mockLog.flowEvent = jest.fn(() => {
        return Promise.resolve();
      });
      const passwordRoutes = makeRoutes({
        customs: mockCustoms,
        db: mockDB,
        mailer: mockMailer,
        metricsContext: mockMetricsContext,
      });

      const mockRequest = mocks.mockRequest({
        log: mockLog,
        credentials: {
          email: TEST_EMAIL,
          id: passwordForgotTokenId,
          passCode: Buffer.from('abcdef', 'hex'),
          ttl: function () {
            return 17;
          },
          uid,
        },
        metricsContext: mockMetricsContext,
        payload: {
          ...payload,
          code: 'abcdef',
          metricsContext: {
            deviceId: 'wibble',
            flowId:
              'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
            flowBeginTime: Date.now() - 1,
          },
        },
        query: {},
      });
      return {
        uid,
        accountResetToken,
        passwordForgotTokenId,
        mockCustoms,
        mockDB,
        mockLog,
        mockMailer,
        mockMetricsContext,
        mockRequest,
        run: () =>
          runRoute(passwordRoutes, '/password/forgot/verify_code', mockRequest),
      };
    }

    it('verifies the code and returns an accountResetToken', () => {
      const {
        uid,
        accountResetToken,
        passwordForgotTokenId,
        mockCustoms,
        mockDB,
        mockLog,
        mockMetricsContext,
        mockRequest,
        run,
      } = setupVerifyCode();
      return run().then((response: any) => {
        expect(Object.keys(response)).toEqual(['accountResetToken']);
        expect(response.accountResetToken).toBe(accountResetToken.data);

        expect(mockCustoms.check).toHaveBeenCalledTimes(1);

        expect(mockDB.forgotPasswordVerified).toHaveBeenCalledTimes(1);
        let args = mockDB.forgotPasswordVerified.mock.calls[0];
        expect(args.length).toBe(1);
        expect(args[0].uid).toEqual(uid);

        expect(mockRequest.validateMetricsContext).toHaveBeenCalledTimes(0);
        expect(mockLog.flowEvent).toHaveBeenCalledTimes(2);
        expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
          1,
          expect.objectContaining({
            event: 'password.forgot.verify_code.start',
          })
        );
        expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
          2,
          expect.objectContaining({
            event: 'password.forgot.verify_code.completed',
          })
        );

        expect(mockMetricsContext.propagate).toHaveBeenCalledTimes(1);
        args = mockMetricsContext.propagate.mock.calls[0];
        expect(args).toHaveLength(2);
        expect(args[0].id).toBe(passwordForgotTokenId);
        expect(args[0].uid).toBe(uid);
        expect(args[1].id).toBe(accountResetToken.id);
        expect(args[1].uid).toBe(uid);
      });
    });

    it.each([
      {},
      { includeRecoveryKeyPrompt: true },
      { accountResetWithRecoveryKey: true },
      { accountResetWithRecoveryKey: false, includeRecoveryKeyPrompt: false },
    ])('sends no password reset email for payload %j', async (payload) => {
      await setupVerifyCode(payload).run();

      expect(mockFxaMailer.sendPasswordResetEmail).not.toHaveBeenCalled();
      expect(
        mockFxaMailer.sendPasswordResetWithRecoveryKeyPromptEmail
      ).not.toHaveBeenCalled();
    });
  });

  describe('/password/change/start', () => {
    it('should start password change', async () => {
      const uid = crypto.randomBytes(16).toString('hex');
      const mockDB = mocks.mockDB({
        email: TEST_EMAIL,
        uid,
        emailVerified: true,
      });
      const mockPush = mocks.mockPush();
      const mockMailer = mocks.mockMailer();
      const mockLog = createMock<AuthLogger>();
      const mockSessionToken = await mockDB.createSessionToken({});
      const mockRequest = mocks.mockRequest({
        payload: {
          email: TEST_EMAIL,
          oldAuthPW: crypto.randomBytes(32).toString('hex'),
        },
        query: {
          keys: 'true',
        },
        auth: {
          credentials: mockSessionToken,
        },
        log: mockLog,
        uaBrowser: 'Firefox',
        uaBrowserVersion: '57',
        uaOS: 'Mac OS X',
        uaOSVersion: '10.11',
      });
      const mockCustoms = mocks.mockCustoms();
      const mockStatsd = createMock<StatsD>();
      const passwordRoutes = makeRoutes({
        db: mockDB,
        push: mockPush,
        mailer: mockMailer,
        log: mockLog,
        customs: mockCustoms,
        statsd: mockStatsd,
      });

      mockDB.checkPassword = jest.fn(() =>
        Promise.resolve({
          v1: true,
          v2: false,
        })
      );

      const response = await runRoute(
        passwordRoutes,
        '/password/change/start',
        mockRequest
      );

      expect(mockCustoms.checkAuthenticated).toHaveBeenCalledWith(
        mockRequest,
        uid,
        TEST_EMAIL,
        'authenticatedPasswordChange'
      );
      expect(mockDB.account).toHaveBeenCalledWith(uid);
      expect(mockDB.createKeyFetchToken).toHaveBeenCalledTimes(1);
      expect(mockDB.createPasswordChangeToken).toHaveBeenCalledWith({ uid });

      expect(response.keyFetchToken).toBeTruthy();
      expect(response.passwordChangeToken).toBeTruthy();
    });

    it('should start password change with session token', async () => {
      const uid = crypto.randomBytes(16).toString('hex');
      const mockDB = mocks.mockDB({
        email: TEST_EMAIL,
        uid,
        emailVerified: true,
      });
      const mockSession = await mockDB.createSessionToken({});
      const mockPush = mocks.mockPush();
      const mockMailer = mocks.mockMailer();
      const mockLog = createMock<AuthLogger>();
      const mockStatsd = createMock<StatsD>();
      const mockRequest = mocks.mockRequest({
        credentials: mockSession,
        payload: {
          email: TEST_EMAIL,
          oldAuthPW: crypto.randomBytes(32).toString('hex'),
        },
        query: {
          keys: 'true',
        },
        log: mockLog,
        uaBrowser: 'Firefox',
        uaBrowserVersion: '57',
        uaOS: 'Mac OS X',
        uaOSVersion: '10.11',
      });
      const mockCustoms = mocks.mockCustoms();
      const passwordRoutes = makeRoutes({
        db: mockDB,
        push: mockPush,
        mailer: mockMailer,
        log: mockLog,
        customs: mockCustoms,
        statsd: mockStatsd,
      });

      mockDB.checkPassword = jest.fn(() =>
        Promise.resolve({
          v1: true,
          v2: false,
        })
      );

      const response = await runRoute(
        passwordRoutes,
        '/password/change/start',
        mockRequest
      );

      expect(mockCustoms.checkAuthenticated).toHaveBeenCalledWith(
        mockRequest,
        uid,
        TEST_EMAIL,
        'authenticatedPasswordChange'
      );
      expect(mockDB.account).toHaveBeenCalledWith(uid);
      expect(mockDB.createKeyFetchToken).toHaveBeenCalledTimes(1);
      expect(mockDB.createPasswordChangeToken).toHaveBeenCalledWith({ uid });

      expect(response.keyFetchToken).toBeTruthy();
      expect(response.passwordChangeToken).toBeTruthy();
    });

    it('fails fast with INCORRECT_EMAIL_CASE when payload email does not match account.email', async () => {
      const uid = crypto.randomBytes(16).toString('hex');
      // Account's signup email is the canonical v1 PBKDF2 salt.
      const mockDB = mocks.mockDB({
        email: 'signup@example.com',
        uid,
        emailVerified: true,
      });
      const mockSession = await mockDB.createSessionToken({});
      const mockRequest = mocks.mockRequest({
        credentials: mockSession,
        payload: {
          // Client deriving with the current primary instead of the
          // signup email — the FXA-13627 case. Server must surface the
          // canonical email back via errno 120.
          email: 'primary-now@example.com',
          oldAuthPW: crypto.randomBytes(32).toString('hex'),
        },
        log: mocks.mockLog(),
      });
      const passwordRoutes = makeRoutes({
        db: mockDB,
        push: mocks.mockPush(),
        mailer: mocks.mockMailer(),
        log: mocks.mockLog(),
        customs: mocks.mockCustoms(),
        statsd: createMock<StatsD>(),
      });

      let err: any;
      try {
        await runRoute(passwordRoutes, '/password/change/start', mockRequest);
      } catch (e) {
        err = e;
      }
      expect(err).toBeDefined();
      expect(err.errno).toBe(error.ERRNO.INCORRECT_EMAIL_CASE);
      expect(err.output.payload.email).toBe('signup@example.com');
      expect(mockDB.account).toHaveBeenCalledWith(uid);
    });
  });

  describe('/change/finish', () => {
    it('smoke', () => {
      const uid = crypto.randomBytes(16).toString('hex');
      const devices = [
        { uid: uid, id: crypto.randomBytes(16) },
        { uid: uid, id: crypto.randomBytes(16) },
      ];
      const mockDB = mocks.mockDB({
        email: TEST_EMAIL,
        uid,
        devices,
      });
      const mockPush = mocks.mockPush();
      const mockMailer = mocks.mockMailer();
      const mockLog = createMock<AuthLogger>();
      const mockRequest = mocks.mockRequest({
        credentials: {
          uid: uid,
        },
        devices,
        payload: {
          authPW: crypto.randomBytes(32).toString('hex'),
          wrapKb: crypto.randomBytes(32).toString('hex'),
          sessionToken: crypto.randomBytes(32).toString('hex'),
        },
        query: {
          keys: 'true',
        },
        log: mockLog,
        uaBrowser: 'Firefox',
        uaBrowserVersion: '57',
        uaOS: 'Mac OS X',
        uaOSVersion: '10.11',
      });
      const passwordRoutes = makeRoutes({
        db: mockDB,
        push: mockPush,
        mailer: mockMailer,
        log: mockLog,
      });

      return runRoute(
        passwordRoutes,
        '/password/change/finish',
        mockRequest
      ).then((response: any) => {
        expect(mockDB.deletePasswordChangeToken).toHaveBeenCalledTimes(1);
        expect(mockDB.resetAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.resetAccount.mock.calls[0][2]).toBe(undefined);

        expect(mockPush.notifyPasswordChanged).toHaveBeenCalledTimes(1);
        expect(mockPush.notifyPasswordChanged).toHaveBeenNthCalledWith(1, uid, [
          devices[1],
        ]);

        expect(mockDB.account).toHaveBeenCalledTimes(1);
        expect(mockFxaMailer.sendPasswordChangedEmail).toHaveBeenCalledTimes(1);
        const passwordChangedArgs =
          mockFxaMailer.sendPasswordChangedEmail.mock.calls[0];
        expect(passwordChangedArgs[0].to).toBe(TEST_EMAIL);
        expect(passwordChangedArgs[0].location.city).toBe('Mountain View');
        expect(passwordChangedArgs[0].location.country).toBe('United States');
        expect(passwordChangedArgs[0].timeZone).toBe('America/Los_Angeles');
        expect(passwordChangedArgs[0].uid).toBe(uid);

        expect(mockLog.activityEvent).toHaveBeenCalledTimes(1);
        expect(mockLog.activityEvent).toHaveBeenNthCalledWith(1, {
          country: 'United States',
          event: 'account.changedPassword',
          region: 'California',
          service: undefined,
          uid: uid.toString('hex'),
          userAgent: 'test user-agent',
          sigsciRequestId: 'test-sigsci-id',
          clientJa4: 'test-ja4',
        });

        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        const sessionTokenArgs = mockDB.createSessionToken.mock.calls[0];
        expect(sessionTokenArgs.length).toBe(1);
        expect(sessionTokenArgs[0].uaBrowser).toBe('Firefox');
        expect(sessionTokenArgs[0].uaBrowserVersion).toBe('57');
        expect(sessionTokenArgs[0].uaOS).toBe('Mac OS X');
        expect(sessionTokenArgs[0].uaOSVersion).toBe('10.11');
        expect(sessionTokenArgs[0].uaDeviceType).toBe(null);
        expect(sessionTokenArgs[0].uaFormFactor).toBe(null);

        expect(
          mockAccountEventsManager.recordSecurityEvent
        ).toHaveBeenCalledWith(
          expect.anything(),
          expect.objectContaining({
            name: 'account.password_changed',
            ipAddr: '63.245.221.32',
            uid: mockRequest.auth.credentials.uid,
            tokenId: mockRequest.auth.credentials.id,
          })
        );

        expect(
          mockAccountEventsManager.recordSecurityEvent
        ).toHaveBeenCalledWith(
          expect.anything(),
          expect.objectContaining({
            name: 'account.password_reset_success',
            ipAddr: '63.245.221.32',
            uid: mockRequest.auth.credentials.uid,
            tokenId: mockRequest.auth.credentials.id,
          })
        );
      });
    });

    it('succeeds even if notification blocked', () => {
      const uid = crypto.randomBytes(16).toString('hex');
      const mockDB = mocks.mockDB({
        email: TEST_EMAIL,
        uid: uid,
      });
      const mockPush = mocks.mockPush();
      const mockMailer = {
        sendPasswordChangedEmail: jest.fn(() => {
          return Promise.reject(error.emailBouncedHard());
        }),
      };
      const mockLog = createMock<AuthLogger>();

      // Configure mockFxaMailer to reject for this test
      mockFxaMailer.sendPasswordChangedEmail.mockRejectedValue(
        error.emailBouncedHard()
      );

      const mockRequest = mocks.mockRequest({
        credentials: {
          uid: uid,
        },
        payload: {
          authPW: crypto.randomBytes(32).toString('hex'),
          wrapKb: crypto.randomBytes(32).toString('hex'),
          sessionToken: crypto.randomBytes(32).toString('hex'),
        },
        query: {
          keys: 'true',
        },
        log: mockLog,
      });
      const passwordRoutes = makeRoutes({
        config: {
          domain: 'wibble',
          smtp: {},
          passwordForgotOtp: { digits: 8 },
        },
        db: mockDB,
        push: mockPush,
        mailer: mockMailer,
        log: mockLog,
      });

      return runRoute(
        passwordRoutes,
        '/password/change/finish',
        mockRequest
      ).then((response: any) => {
        expect(mockDB.deletePasswordChangeToken).toHaveBeenCalledTimes(1);
        expect(mockDB.resetAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.resetAccount.mock.calls[0][2]).toBe(undefined);

        expect(mockPush.notifyPasswordChanged).toHaveBeenCalledTimes(1);
        expect(mockPush.notifyPasswordChanged).toHaveBeenNthCalledWith(
          1,
          uid,
          expect.anything()
        );

        const notifyArgs = mockLog.notifyAttachedServices.mock.calls[0];
        expect(notifyArgs.length).toBe(3);
        expect(notifyArgs[0]).toBe('passwordChange');
        expect(notifyArgs[1]).toBe(mockRequest);
        expect(notifyArgs[2].uid).toBe(uid);

        expect(mockDB.account).toHaveBeenCalledTimes(1);
        expect(mockFxaMailer.sendPasswordChangedEmail).toHaveBeenCalledTimes(1);

        expect(mockLog.activityEvent).toHaveBeenCalledTimes(1);
        expect(mockLog.activityEvent).toHaveBeenNthCalledWith(1, {
          country: 'United States',
          event: 'account.changedPassword',
          region: 'California',
          service: undefined,
          uid: uid.toString('hex'),
          userAgent: 'test user-agent',
          sigsciRequestId: 'test-sigsci-id',
          clientJa4: 'test-ja4',
        });
      });
    });

    it('upgrades to v2', async () => {
      const uid = crypto.randomBytes(16).toString('hex');
      const mockDB = mocks.mockDB({
        email: TEST_EMAIL,
        uid,
        // Signals that v1 password has not changed, and we have
        // a password upgrade scenario
        isPasswordMatchV1: true,
      });
      const mockPush = mocks.mockPush();
      const mockMailer = {
        sendPasswordChangedEmail: jest.fn(() => {
          return Promise.resolve();
        }),
      };
      const mockLog = createMock<AuthLogger>();
      const mockRequest = mocks.mockRequest({
        credentials: {
          uid: uid,
        },
        payload: {
          authPW: crypto.randomBytes(32).toString('hex'),
          wrapKb: crypto.randomBytes(32).toString('hex'),
          authPWVersion2: crypto.randomBytes(32).toString('hex'),
          wrapKbVersion2: crypto.randomBytes(32).toString('hex'),
          clientSalt:
            'identity.mozilla.com/picl/v1/quickStretchV2:0123456789abcdef0123456789abcdef',
          sessionToken: crypto.randomBytes(32).toString('hex'),
        },
        query: {
          keys: 'true',
        },
        log: mockLog,
      });

      const passwordRoutes = makeRoutes({
        config: {
          domain: 'wibble',
          smtp: {},
          passwordForgotOtp: { digits: 8 },
        },
        db: mockDB,
        push: mockPush,
        mailer: mockMailer,
        log: mockLog,
      });

      return runRoute(
        passwordRoutes,
        '/password/change/finish',
        mockRequest
      ).then((response: any) => {
        expect(mockDB.deletePasswordChangeToken).toHaveBeenCalledTimes(1);
        expect(mockDB.resetAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.resetAccount.mock.calls[0][2]).toBe(true);

        // Notifications should not go out since we are just upgrading the account.
        // In this case, the raw password value would still be the same.
        expect(mockPush.notifyPasswordChanged).toHaveBeenCalledTimes(0);
        expect(mockLog.notifyAttachedServices).toHaveBeenCalledTimes(0);
        expect(mockMailer.sendPasswordChangedEmail).toHaveBeenCalledTimes(0);
        expect(mockLog.activityEvent).toHaveBeenCalledTimes(0);
      });
    });
  });

  describe('/password/create', () => {
    let mockRequest: any,
      passwordRoutes: any,
      mockDB: any,
      uid: any,
      mockMailer: any;

    beforeEach(async () => {
      uid = crypto.randomBytes(16).toString('hex');
      mockDB = mocks.mockDB({
        uid,
        email: TEST_EMAIL,
        verifierSetAt: 0,
      });
      mockMailer = mocks.mockMailer();
      const mockLog = createMock<AuthLogger>();
      const authPW = await random.hex(32);
      passwordRoutes = makeRoutes({
        db: mockDB,
        mailer: mockMailer,
      });

      mockRequest = mocks.mockRequest({
        log: mockLog,
        credentials: {
          email: TEST_EMAIL,
          uid,
        },
        payload: {
          authPW,
        },
      });
    });

    it('should create password', async () => {
      const res = await runRoute(
        passwordRoutes,
        '/password/create',
        mockRequest
      );
      expect(mockDB.account).toHaveBeenCalledTimes(1);
      expect(mockDB.createPassword).toHaveBeenCalledTimes(1);
      expect(res).toEqual(1584397692000);

      expect(mockAccountEventsManager.recordSecurityEvent).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          name: 'account.password_added',
          ipAddr: '63.245.221.32',
          uid: mockRequest.auth.credentials.uid,
          tokenId: mockRequest.auth.credentials.id,
        })
      );
      expect(mockFxaMailer.sendPostAddPasswordEmail).toHaveBeenCalledTimes(1);
      expect(mockFxaMailer.sendPostAddPasswordEmail).toHaveBeenCalledWith(
        expect.objectContaining({ to: TEST_EMAIL, uid })
      );
    });

    it('should create password when the email fails to send', async () => {
      const sendError = error.emailBouncedHard();
      mockFxaMailer.sendPostAddPasswordEmail.mockRejectedValue(sendError);
      const mockLog = createMock<AuthLogger>();
      passwordRoutes = makeRoutes({
        db: mockDB,
        mailer: mockMailer,
        log: mockLog,
      });
      const res = await runRoute(
        passwordRoutes,
        '/password/create',
        mockRequest
      );
      expect(res).toEqual(1584397692000);
      expect(mockFxaMailer.sendPostAddPasswordEmail).toHaveBeenCalledTimes(1);
      expect(mockLog.error).toHaveBeenCalledWith(
        'Password.create.sendPostAddPasswordEmail.error',
        { err: sendError }
      );
    });

    it('should send one email from /mfa/password/create', async () => {
      // The MFA handler looks up the create route by its prefixed path.
      passwordRoutes.forEach((r: any) => (r.path = `/v1${r.path}`));
      const res = await runRoute(
        passwordRoutes,
        '/v1/mfa/password/create',
        mockRequest
      );
      expect(res).toEqual(1584397692000);
      expect(mockFxaMailer.sendPostAddPasswordEmail).toHaveBeenCalledTimes(1);
    });

    it('should fail if password already created', async () => {
      mockDB = mocks.mockDB({
        uid,
        email: TEST_EMAIL,
        verifierSetAt: Date.now(),
      });
      passwordRoutes = makeRoutes({
        db: mockDB,
        mailer: mockMailer,
      });

      try {
        await runRoute(passwordRoutes, '/password/create', mockRequest);
        throw new Error('should not set password');
      } catch (err: any) {
        expect(err.errno).toBe(206);
      }
      expect(mockFxaMailer.sendPostAddPasswordEmail).not.toHaveBeenCalled();
    });

    it('should succeed if in totp verified session', async () => {
      mockDB.totpToken = jest.fn(() => {
        return {
          verified: true,
          enabled: true,
        };
      });
      mockDB.getLinkedAccounts = jest.fn(() => {
        return Promise.resolve([{ enabled: true }]);
      });
      passwordRoutes = makeRoutes({
        db: mockDB,
        mailer: mockMailer,
      });
      mockRequest.auth.credentials.authenticatorAssuranceLevel = 2;
      const res = await runRoute(
        passwordRoutes,
        '/password/create',
        mockRequest
      );
      expect(mockDB.account).toHaveBeenCalledTimes(1);
      expect(mockDB.createPassword).toHaveBeenCalledTimes(1);
      expect(mockDB.getLinkedAccounts).toHaveBeenCalledTimes(1);
      expect(glean.thirdPartyAuth.setPasswordComplete).toHaveBeenCalledTimes(1);
      expect(res).toEqual(1584397692000);
    });
  });

  describe('/mfa/password/change', () => {
    let mockDB: any,
      mockMailer: any,
      mockPush: any,
      mockLog: any,
      mockStatsd: any,
      mockCustoms: any,
      uid: any;

    beforeEach(() => {
      uid = crypto.randomBytes(16).toString('hex');
      mockDB = mocks.mockDB({
        email: TEST_EMAIL,
        uid,
        emailVerified: true,
        isPasswordMatchV1: true, // Enable password verification for tests
        devices: [
          { uid, id: crypto.randomBytes(16) },
          { uid, id: crypto.randomBytes(16) },
        ],
      });
      mockMailer = mocks.mockMailer();
      mockPush = mocks.mockPush();
      mockLog = createMock<AuthLogger>();
      mockStatsd = createMock<StatsD>();
      mockCustoms = mocks.mockCustoms();
    });

    it('should successfully change password with JWT authentication and V1 creds', async () => {
      const oldAuthPW = crypto.randomBytes(32).toString('hex');
      const authPW = crypto.randomBytes(32).toString('hex');
      const wrapKb = crypto.randomBytes(32).toString('hex');

      const mockRequest = mocks.mockRequest({
        log: mockLog,
        auth: {
          credentials: {
            uid,
            email: TEST_EMAIL,
            emailVerified: true,
            tokenVerified: true,
            deviceId: crypto.randomBytes(16).toString('hex'),
            authenticatorAssuranceLevel: 2,
            lastAuthAt: () => Date.now(),
            data: crypto.randomBytes(32).toString('hex'),
          },
        },
        payload: {
          email: TEST_EMAIL,
          oldAuthPW,
          authPW,
          wrapKb,
        },
        query: { keys: 'true' },
        uaBrowser: 'Firefox',
        uaBrowserVersion: '57',
        uaOS: 'Mac OS X',
        uaOSVersion: '10.11',
      });

      const passwordRoutes = makeRoutes({
        db: mockDB,
        mailer: mockMailer,
        push: mockPush,
        log: mockLog,
        statsd: mockStatsd,
        customs: mockCustoms,
      });

      const response = await runRoute(
        passwordRoutes,
        '/mfa/password/change',
        mockRequest
      );

      expect(response.uid).toBeTruthy();
      expect(response.sessionToken).toBeTruthy();
      expect(response.verified).toBeTruthy();
      expect(response.authAt).toBeTruthy();
      expect(response.keyFetchToken).toBeTruthy();

      // Verify database calls. db.account is called twice now: once at
      // the top of the handler to identify the account by sessionToken.uid
      // (replaces the old `accountRecord(email)` lookup), and once inside
      // changePassword to load the row for the reset.
      expect(mockDB.account).toHaveBeenCalledTimes(2);
      expect(mockDB.account).toHaveBeenNthCalledWith(1, uid);
      expect(mockDB.resetAccount).toHaveBeenCalledTimes(1);
      expect(mockDB.resetAccount).toHaveBeenCalledWith(
        expect.objectContaining({ uid }),
        expect.anything()
      );

      // Verify key fetch tokens are created and returned
      expect(mockDB.createKeyFetchToken).toHaveBeenCalledTimes(1);

      // Verify session token creation
      expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);

      // Verify notifications
      expect(mockPush.notifyPasswordChanged).toHaveBeenCalledTimes(1);
      expect(mockFxaMailer.sendPasswordChangedEmail).toHaveBeenCalledTimes(1);

      // Verify security events
      expect(mockAccountEventsManager.recordSecurityEvent).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          name: 'account.password_changed',
          ipAddr: '63.245.221.32',
          uid,
        })
      );

      expect(mockAccountEventsManager.recordSecurityEvent).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          name: 'account.password_reset_success',
          ipAddr: '63.245.221.32',
          uid,
        })
      );
    });

    it('should successfully change password with JWT authentication and V2 creds', async () => {
      const oldAuthPW = crypto.randomBytes(32).toString('hex');
      const authPW = crypto.randomBytes(32).toString('hex');
      const authPWVersion2 = crypto.randomBytes(32).toString('hex');
      const wrapKb = crypto.randomBytes(32).toString('hex');
      const wrapKbVersion2 = crypto.randomBytes(32).toString('hex');
      const clientSalt =
        'identity.mozilla.com/picl/v1/quickStretchV2:0123456789abcdef0123456789abcdef';

      const mockRequest = mocks.mockRequest({
        log: mockLog,
        auth: {
          strategy: 'mfa',
          credentials: {
            uid,
            email: TEST_EMAIL,
            emailVerified: true,
            tokenVerified: true,
            authenticatorAssuranceLevel: 2,
            lastAuthAt: () => Date.now(),
            data: crypto.randomBytes(32).toString('hex'),
          },
        },
        payload: {
          email: TEST_EMAIL,
          oldAuthPW,
          authPW,
          authPWVersion2,
          wrapKb,
          wrapKbVersion2,
          clientSalt,
        },
        query: { keys: 'true' },
      });

      const passwordRoutes = makeRoutes({
        db: mockDB,
        mailer: mockMailer,
        push: mockPush,
        log: mockLog,
        customs: mockCustoms,
      });

      const response = await runRoute(
        passwordRoutes,
        '/mfa/password/change',
        mockRequest
      );

      // Verify V2 credentials are handled
      const resetAccountCall = mockDB.resetAccount.mock.calls[0][1];
      expect(resetAccountCall.verifyHashVersion2).toBeTruthy();
      expect(resetAccountCall.wrapWrapKbVersion2).toBeTruthy();
      expect(resetAccountCall.clientSalt).toBe(clientSalt);

      expect(response.sessionToken).toBeTruthy();
      expect(response.keyFetchToken).toBeTruthy();
    });

    it('should handle password upgrade scenario', async () => {
      const oldAuthPW = crypto.randomBytes(32).toString('hex');
      const authPW = crypto.randomBytes(32).toString('hex');
      const authPWVersion2 = crypto.randomBytes(32).toString('hex');
      const wrapKb = crypto.randomBytes(32).toString('hex');
      const wrapKbVersion2 = crypto.randomBytes(32).toString('hex');
      const clientSalt =
        'identity.mozilla.com/picl/v1/quickStretchV2:0123456789abcdef0123456789abcdef';

      mockDB.account = jest.fn(() => ({
        uid,
        email: TEST_EMAIL,
        authSalt: crypto.randomBytes(32).toString('hex'),
        verifierVersion: 0,
        verifyHash: crypto.randomBytes(32).toString('hex'),
        wrapWrapKb: crypto.randomBytes(32).toString('hex'),
      }));

      // Mock signinUtils.checkPassword to return true for upgrade scenario
      mockDB.checkPassword = jest.fn(() =>
        Promise.resolve({ v1: true, v2: false })
      );

      const passwordRoutes = makeRoutes({
        db: mockDB,
        mailer: mockMailer,
        push: mockPush,
        log: mockLog,
        customs: mockCustoms,
      });

      const mockRequest = mocks.mockRequest({
        log: mockLog,
        auth: {
          strategy: 'mfa',
          credentials: {
            uid,
            email: TEST_EMAIL,
            emailVerified: true,
            tokenVerified: true,
            authenticatorAssuranceLevel: 2,
            lastAuthAt: () => Date.now(),
            data: crypto.randomBytes(32).toString('hex'),
          },
        },
        payload: {
          email: TEST_EMAIL,
          oldAuthPW,
          authPW,
          authPWVersion2,
          wrapKb,
          wrapKbVersion2,
          clientSalt,
        },
        query: {},
      });

      const response = await runRoute(
        passwordRoutes,
        '/mfa/password/change',
        mockRequest
      );

      // Verify upgrade scenario is handled
      expect(mockDB.resetAccount.mock.calls[0][2]).toBe(true); // isPasswordUpgrade flag

      // Notifications should be skipped during password upgrade
      expect(mockPush.notifyPasswordChanged).not.toHaveBeenCalled();
      expect(mockMailer.sendPasswordChangedEmail).not.toHaveBeenCalled();

      expect(response.sessionToken).toBeTruthy();
      expect(response.keyFetchToken).toBeFalsy();
    });

    it('should include sessionVerified in the response reflecting token verification status', async () => {
      const oldAuthPW = crypto.randomBytes(32).toString('hex');
      const authPW = crypto.randomBytes(32).toString('hex');
      const wrapKb = crypto.randomBytes(32).toString('hex');

      const mockRequest = mocks.mockRequest({
        log: mockLog,
        auth: {
          credentials: {
            uid,
            email: TEST_EMAIL,
            emailVerified: true,
            tokenVerified: true,
            deviceId: crypto.randomBytes(16).toString('hex'),
            authenticatorAssuranceLevel: 2,
            lastAuthAt: () => Date.now(),
            data: crypto.randomBytes(32).toString('hex'),
          },
        },
        payload: {
          email: TEST_EMAIL,
          oldAuthPW,
          authPW,
          wrapKb,
        },
        query: {},
      });

      const passwordRoutes = makeRoutes({
        db: mockDB,
        mailer: mockMailer,
        push: mockPush,
        log: mockLog,
        statsd: mockStatsd,
        customs: mockCustoms,
      });

      const response = await runRoute(
        passwordRoutes,
        '/mfa/password/change',
        mockRequest
      );

      // sessionVerified must be present so that client-side storage correctly
      // reflects the verified session after a password change.
      expect(response.sessionVerified).toBe(true);

      // verified (deprecated compat field) should remain present and consistent
      expect(response.verified).toBe(true);
    });

    it('fails fast with INCORRECT_EMAIL_CASE when payload email does not match account.email', async () => {
      const oldAuthPW = crypto.randomBytes(32).toString('hex');
      const authPW = crypto.randomBytes(32).toString('hex');
      const wrapKb = crypto.randomBytes(32).toString('hex');

      // Account's signup email is the canonical v1 PBKDF2 salt.
      mockDB = mocks.mockDB({
        email: 'signup@example.com',
        uid,
        emailVerified: true,
        isPasswordMatchV1: true,
      });

      const mockRequest = mocks.mockRequest({
        log: mockLog,
        auth: {
          credentials: {
            uid,
            email: 'signup@example.com',
            emailVerified: true,
            tokenVerified: true,
            authenticatorAssuranceLevel: 2,
            lastAuthAt: () => Date.now(),
            data: crypto.randomBytes(32).toString('hex'),
          },
        },
        payload: {
          // Client deriving with the current primary instead of the
          // signup email — the FXA-13627 case. Server must surface the
          // canonical email back via errno 120 instead of silently
          // failing the password verification.
          email: 'primary-now@example.com',
          oldAuthPW,
          authPW,
          wrapKb,
        },
        query: { keys: 'true' },
      });

      const passwordRoutes = makeRoutes({
        db: mockDB,
        mailer: mockMailer,
        push: mockPush,
        log: mockLog,
        statsd: mockStatsd,
        customs: mockCustoms,
      });

      let err: any;
      try {
        await runRoute(passwordRoutes, '/mfa/password/change', mockRequest);
      } catch (e) {
        err = e;
      }
      expect(err).toBeDefined();
      expect(err.errno).toBe(error.ERRNO.INCORRECT_EMAIL_CASE);
      expect(err.output.payload.email).toBe('signup@example.com');
      // Reset must not be invoked when the email mismatch is rejected.
      expect(mockDB.resetAccount).not.toHaveBeenCalled();
    });
  });
});

describe('Zod DTOs on the password routes', () => {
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
  let routes: any;
  beforeAll(() => {
    mocks.mockOAuthClientInfo();
    installMockFxaMailer();
    routes = makeRoutes();
  });
  afterAll(() => Container.reset());
  const validate = (path: string) =>
    getRoute(routes, path, 'POST').options.validate;

  it.each([
    ['/password/forgot/verify_otp', passwordForgotVerifyOtpResponseSchema],
    ['/password/forgot/verify_code', passwordForgotVerifyCodeResponseSchema],
  ])('%s uses the shared response DTO', (path, schema) => {
    expect(
      getRoute(routes, path, 'POST').options.response.schema.zodSchema
    ).toBe(schema);
  });

  const hex64 = 'a'.repeat(64);
  const clientSalt =
    'identity.mozilla.com/picl/v1/quickStretchV2:' + 'b'.repeat(32);
  const v2 = { authPWVersion2: hex64, wrapKbVersion2: hex64, clientSalt };

  // The Joi schemas the routes had, as the reference for parity.
  const joiNewPassword = {
    authPW: validators.authPW,
    authPWVersion2: validators.authPW.optional(),
    wrapKb: validators.wrapKb.optional(),
    wrapKbVersion2: validators.wrapKb.optional(),
    clientSalt: validators.clientSalt.optional(),
  };
  const joiChangeStart = Joi.object({
    email: validators.email().required(),
    oldAuthPW: validators.authPW,
  });
  const joiChangeFinish = Joi.object({
    ...joiNewPassword,
    sessionToken: Joi.string()
      .length(64)
      .regex(validators.HEX_STRING)
      .required(),
  }).and('authPWVersion2', 'wrapKbVersion2', 'clientSalt');
  const joiMfaChange = Joi.object({
    ...joiNewPassword,
    email: validators.email(),
    oldAuthPW: validators.authPW,
  }).and('authPWVersion2', 'wrapKbVersion2', 'clientSalt');
  const joiKeysQuery = Joi.object({ keys: Joi.boolean().optional() });
  const joiSendOtpQuery = Joi.object({
    service: validators.service,
    keys: Joi.boolean().optional(),
  });
  const joiSendOtp = Joi.object({
    email: validators.email().required(),
    service: validators.service,
    metricsContext: METRICS_CONTEXT_SCHEMA,
  });
  const joiVerifyOtp = Joi.object({
    email: validators.email().required(),
    code: Joi.string().length(8).regex(validators.DIGITS),
    metricsContext: METRICS_CONTEXT_SCHEMA,
  });
  const joiVerifyCode = Joi.object({
    code: Joi.string().length(32).regex(validators.HEX_STRING).required(),
    accountResetWithRecoveryKey: Joi.boolean().optional(),
    includeRecoveryKeyPrompt: Joi.boolean().optional(),
  });
  const joiCreate = Joi.object(joiNewPassword).and(
    'authPWVersion2',
    'wrapKb',
    'wrapKbVersion2',
    'clientSalt'
  );

  it.each([
    { email: TEST_EMAIL, oldAuthPW: hex64 },
    { email: TEST_EMAIL, oldAuthPW: hex64, unknownKey: 1 },
    { email: 'not-an-email', oldAuthPW: hex64 },
    { email: TEST_EMAIL },
    null,
  ])('/password/change/start payload agrees with Joi on %j', (payload) => {
    expect(
      zodResult(validate('/password/change/start').payload, payload)
    ).toEqual(joiResult(joiChangeStart, payload));
  });

  it.each([
    { authPW: hex64, sessionToken: hex64 },
    { authPW: hex64, sessionToken: hex64, unknownKey: 1 },
    { authPW: hex64, sessionToken: hex64, wrapKb: hex64, ...v2 },
    { authPW: hex64, sessionToken: hex64, authPWVersion2: hex64 },
    { authPW: hex64, sessionToken: hex64, ...v2, clientSalt: 'salt' },
    { authPW: hex64 },
  ])('/password/change/finish payload agrees with Joi on %j', (payload) => {
    expect(
      zodResult(validate('/password/change/finish').payload, payload)
    ).toEqual(joiResult(joiChangeFinish, payload));
  });

  it.each([
    { oldAuthPW: hex64, authPW: hex64 },
    { oldAuthPW: hex64, authPW: hex64, email: TEST_EMAIL, unknownKey: 1 },
    { oldAuthPW: hex64, authPW: hex64, ...v2 },
    { oldAuthPW: hex64, authPW: hex64, clientSalt },
    { oldAuthPW: hex64, authPW: hex64, email: 'bad' },
  ])('/mfa/password/change payload agrees with Joi on %j', (payload) => {
    expect(
      zodResult(validate('/mfa/password/change').payload, payload)
    ).toEqual(joiResult(joiMfaChange, payload));
  });

  it.each(
    ['/password/change/finish', '/mfa/password/change'].flatMap((path) =>
      ['true', 'FALSE', true, 'yes', ''].map((keys) => [path, keys])
    )
  )('%s query agrees with Joi on keys=%p', (path, keys) => {
    expect(zodResult(validate(path as string).query, { keys })).toEqual(
      joiResult(joiKeysQuery, { keys })
    );
  });

  it.each([
    {},
    { service: 'sync', keys: 'true', unknownKey: 1 },
    { service: '' },
    { service: 'a'.repeat(17) },
  ])('/password/forgot/send_otp query agrees with Joi on %j', (query) => {
    expect(
      zodResult(validate('/password/forgot/send_otp').query, query)
    ).toEqual(joiResult(joiSendOtpQuery, query));
  });

  it.each([
    { email: TEST_EMAIL },
    { email: TEST_EMAIL, service: 'sync', unknownKey: 1 },
    { email: TEST_EMAIL, metricsContext: { flowId: 'a'.repeat(64) } },
    { email: 'not-an-email' },
    {},
  ])('/password/forgot/send_otp payload agrees with Joi on %j', (payload) => {
    expect(
      zodResult(validate('/password/forgot/send_otp').payload, payload)
    ).toEqual(joiResult(joiSendOtp, payload));
  });

  it.each([
    { email: TEST_EMAIL, code: '12345678' },
    { email: TEST_EMAIL, code: '12345678', unknownKey: 1 },
    { email: TEST_EMAIL },
    { email: TEST_EMAIL, code: '1234567' },
    { email: TEST_EMAIL, code: '1234567a' },
  ])('/password/forgot/verify_otp payload agrees with Joi on %j', (payload) => {
    expect(
      zodResult(validate('/password/forgot/verify_otp').payload, payload)
    ).toEqual(joiResult(joiVerifyOtp, payload));
  });

  it.each([
    { code: 'd'.repeat(32) },
    { code: 'd'.repeat(32), includeRecoveryKeyPrompt: 'true', unknownKey: 1 },
    { code: 'd'.repeat(32), accountResetWithRecoveryKey: 'no' },
    { code: 'd'.repeat(33) },
    {},
  ])(
    '/password/forgot/verify_code payload agrees with Joi on %j',
    (payload) => {
      expect(
        zodResult(validate('/password/forgot/verify_code').payload, payload)
      ).toEqual(joiResult(joiVerifyCode, payload));
    }
  );

  it.each(
    ['/password/create', '/mfa/password/create'].flatMap((path) =>
      [
        { authPW: hex64 },
        { authPW: hex64, unknownKey: 1 },
        { authPW: hex64, wrapKb: hex64, ...v2 },
        { authPW: hex64, ...v2 },
        {},
      ].map((payload) => [path, payload])
    )
  )('%s payload agrees with Joi on %j', (path, payload) => {
    expect(zodResult(validate(path as string).payload, payload)).toEqual(
      joiResult(joiCreate, payload)
    );
  });
});
