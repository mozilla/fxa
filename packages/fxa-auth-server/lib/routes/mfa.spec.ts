/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Container } from 'typedi';
import { AppError } from '@fxa/accounts/errors';
import { OtpManager } from '@fxa/shared/otp';
import { createMock } from '@golevelup/ts-jest';
import { StatsD } from 'hot-shots';
import { strategy } from './auth-schemes/mfa';
import { AuthLogger } from '../types';
import { installMockFxaMailer } from '../../test/fixtures/fxa-mailer';
import {
  mfaOtpRequestResponseSchema,
  mfaOtpVerifyResponseSchema,
} from '@fxa/accounts/dto';

const mocks = require('../../test/mocks');
const getRoute = require('../../test/routes_helpers').getRoute;
const { AccountEventsManager } = require('../account-events');

describe('mfa', () => {
  let log: any,
    db: any,
    customs: any,
    routes: any,
    route: any,
    request: any,
    mailer: any,
    redis: any,
    statsd: any,
    mockGetCredentialsFunc: any,
    code = '';

  const TEST_EMAIL = 'test@email.com';
  const UID = 'uid';
  const SESSION_TOKEN_ID = 'session-123';
  const UA_BROWSER = 'Firefox';
  const action = 'test';
  const config = {
    mfa: {
      enabled: true,
      actions: ['test'],
      otp: {
        digits: 6,
        // Code would be valid for 30 seconds
        step: 1,
        window: 30,
      },
      jwt: {
        secretKey: 'foxes',
        expiresInSec: 10,
        audience: 'fxa',
        issuer: 'accounts.firefox.com',
      },
    },
    otp: {
      hashKey: 'test-hash-key',
    },
  };

  function mockRedis() {
    const store = new Map<string, { value: string; expiresAt: number }>();
    return {
      set: jest.fn(
        async (key: string, value: string, _ex: string, ttl: number) => {
          store.set(key, { value, expiresAt: Date.now() + ttl * 1000 });
        }
      ),
      get: jest.fn(async (key: string) => {
        const entry = store.get(key);
        return entry && entry.expiresAt > Date.now() ? entry.value : null;
      }),
      del: jest.fn(async (key: string) => (store.delete(key) ? 1 : 0)),
      // Stands in for the compare-and-delete script.
      eval: jest.fn(
        async (
          _script: string,
          _numKeys: number,
          key: string,
          value: string
        ) => (store.get(key)?.value === value && store.delete(key) ? 1 : 0)
      ),
    };
  }

  async function runTest(
    routePath: string,
    requestOptions: any,
    method: string
  ) {
    routes = require('./mfa').default(
      customs,
      db,
      log,
      mailer,
      statsd,
      config as any,
      redis
    );
    route = getRoute(routes, routePath, method);
    request = mocks.mockRequest(requestOptions);
    request.emitMetricsEvent = jest.fn(() => Promise.resolve({}));
    return await route.handler(request);
  }

  async function runAuthStrategyTest(token: string) {
    const { authenticate } = strategy(
      config as any,
      mockGetCredentialsFunc,
      db,
      statsd
    )();
    const req: any = {
      headers: {
        authorization: 'Bearer ' + token,
      },
      route: {
        path: '/v1/test',
      },
    };
    const h: any = {
      authenticated(opts: any) {
        return opts;
      },
    };
    return authenticate(req, h);
  }

  beforeEach(() => {
    const mockAccountEventsManager = {
      recordSecurityEvent: jest.fn(),
    };
    log = createMock<AuthLogger>();
    customs = mocks.mockCustoms();
    mailer = mocks.mockMailer();
    const fxaMailer = installMockFxaMailer();
    statsd = createMock<StatsD>();
    db = mocks.mockDB({
      uid: UID,
      email: TEST_EMAIL,
      emailVerified: true,
    });
    redis = mockRedis();
    mockGetCredentialsFunc = jest.fn().mockReturnValue({
      id: SESSION_TOKEN_ID,
      uid: UID,
      uaBrowser: UA_BROWSER,
      emailVerified: true,
      authenticatorAssuranceLevel: 2,
      tokenVerified: true,
    });

    Container.set(AccountEventsManager, mockAccountEventsManager);

    code = '';
    mailer.sendVerifyAccountChangeEmail = jest.fn(
      (_emails: any, _account: any, data: any) => {
        code = data.code;
      }
    );
    fxaMailer.sendVerifyAccountChangeEmail = jest.fn((data: any): any => {
      code = data.code;
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  afterAll(() => {
    Container.reset();
  });

  it('sends otp, verifies otp, and gets a valid jwt in return', async () => {
    const requestResult = await runTest(
      '/mfa/otp/request',
      {
        credentials: {
          uid: UID,
          id: SESSION_TOKEN_ID,
          email: TEST_EMAIL,
        },
        payload: {
          action,
        },
      },
      'POST'
    );

    const verifyResult = await runTest(
      '/mfa/otp/verify',
      {
        credentials: {
          uid: UID,
          id: SESSION_TOKEN_ID,
          email: TEST_EMAIL,
        },
        payload: {
          action,
          code,
        },
      },
      'POST'
    );

    // Due to how we mock this stuff, the auth strategy doesn't kick in, so test it directly.
    const authResult: any = await runAuthStrategyTest(verifyResult.accessToken);

    expect(mfaOtpRequestResponseSchema.parse(requestResult)).toEqual({
      status: 'success',
    });
    expect(mfaOtpVerifyResponseSchema.safeParse(verifyResult).success).toBe(
      true
    );
    expect(code).toMatch(new RegExp(`^\\d{${config.mfa.otp.digits}}$`));

    expect(verifyResult).toBeDefined();
    expect(verifyResult.accessToken).toBeDefined();

    expect(authResult).toBeDefined();
    expect(authResult.credentials.uid).toBe(UID);
    expect(authResult.credentials.scope[0]).toBe('mfa:test');

    // The session token id should be extracted from the jwt
    // and queried so we can get all the meta data about the
    // session that this token was issued from.
    expect(authResult.credentials.id).toBe(SESSION_TOKEN_ID);
    expect(authResult.credentials.uaBrowser).toBe(UA_BROWSER);

    // Make sure customs was invoked
    expect(customs.checkAuthenticated).toHaveBeenCalledWith(
      expect.anything(),
      UID,
      TEST_EMAIL,
      'mfaOtpCodeRequestForTest'
    );
    expect(customs.checkAuthenticated).toHaveBeenCalledWith(
      expect.anything(),
      UID,
      TEST_EMAIL,
      'mfaOtpCodeVerifyForTest'
    );
  });

  const credentials = { uid: UID, id: SESSION_TOKEN_ID, email: TEST_EMAIL };

  function requestCode(opts: { action?: string } = {}) {
    return runTest(
      '/mfa/otp/request',
      { credentials, payload: { action: opts.action ?? action } },
      'POST'
    );
  }

  function verifyCode(
    otpCode: string,
    opts: { sessionTokenId?: string; action?: string } = {}
  ) {
    return runTest(
      '/mfa/otp/verify',
      {
        credentials: {
          ...credentials,
          id: opts.sessionTokenId ?? SESSION_TOKEN_ID,
        },
        payload: { action: opts.action ?? action, code: otpCode },
      },
      'POST'
    );
  }

  async function expectInvalidOtp(promise: Promise<unknown>) {
    await expect(promise).rejects.toMatchObject({
      errno: AppError.ERRNO.INVALID_EXPIRED_OTP_CODE,
    });
  }

  it('stores the code with a TTL of step * window seconds', async () => {
    await requestCode();
    expect(redis.set).toHaveBeenCalledWith(
      `otp:mfa:${UID}:${SESSION_TOKEN_ID}:${action}`,
      expect.any(String),
      'EX',
      config.mfa.otp.step * config.mfa.otp.window
    );
    expect(redis.set.mock.calls[0][1]).not.toContain(code);
  });

  it('accepts a code only once', async () => {
    await requestCode();
    const otpCode = code;
    await expect(verifyCode(otpCode)).resolves.toHaveProperty('accessToken');
    await expectInvalidOtp(verifyCode(otpCode));
  });

  it('rejects a code for another session', async () => {
    await requestCode();
    await expectInvalidOtp(verifyCode(code, { sessionTokenId: 'session-456' }));
  });

  it('rejects a code for another action', async () => {
    await requestCode();
    await expectInvalidOtp(verifyCode(code, { action: 'other' }));
  });

  it('rejects a code after the TTL', async () => {
    jest.useFakeTimers({ now: Date.now() });
    await requestCode();
    jest.setSystemTime(Date.now() + 31 * 1000);
    await expectInvalidOtp(verifyCode(code));
  });

  it('keeps the stored code after a wrong code', async () => {
    await requestCode();
    const wrongCode = code === '000000' ? '000001' : '000000';
    await expectInvalidOtp(verifyCode(wrongCode));
    await expect(verifyCode(code)).resolves.toHaveProperty('accessToken');
  });

  it('invalidates the earlier code on a new request', async () => {
    jest
      .spyOn(OtpManager.prototype, 'generateCode')
      .mockResolvedValueOnce('111111')
      .mockResolvedValueOnce('222222');
    await requestCode();
    await requestCode();
    await expectInvalidOtp(verifyCode('111111'));
    await expect(verifyCode('222222')).resolves.toHaveProperty('accessToken');
  });

  it('will not allow an invalid token', async () => {
    let error: any;
    try {
      await runAuthStrategyTest('boo');
    } catch (err) {
      error = err;
    }
    expect(error).toBeDefined();
    expect(error.errno).toBe(AppError.ERRNO.INVALID_MFA_TOKEN);
    expect(error.message).toBe('Invalid or expired MFA token');
  });

  it('will not allow an expired token', async () => {
    let error: any;
    try {
      // Old, but previously valid token
      await runAuthStrategyTest(
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1aWQiLCJzY29wZSI6WyJwcm90ZWN0ZWQtYWN0aW9uczp0ZXN0Il0sImlhdCI6MTc1NTg4MTQ4NiwianRpIjoiY2QyNTJjZjYtM2MwNi00OWYyLWE4OTItNjU5NTc2MjhjZWU5IiwiZXhwIjoxNzU1ODgxNDk2LCJhdWQiOiJmeGEiLCJpc3MiOiJhY2NvdW50cy5maXJlZm94LmNvbSJ9.GB_vrTsRXmpVF5WYKCaUPqCcP5WOBS2wOvuzvkjafiw'
      );
    } catch (err) {
      error = err;
    }
    expect(error).toBeDefined();
    expect(error.errno).toBe(AppError.ERRNO.INVALID_MFA_TOKEN);
    expect(error.message).toBe('Invalid or expired MFA token');
  });
  describe('route validation', () => {
    const options = (path: string) =>
      getRoute(
        require('./mfa').default(
          customs,
          db,
          log,
          mailer,
          statsd,
          config as any
        ),
        path,
        'POST'
      ).options;

    it('uses the shared response DTOs', () => {
      expect(options('/mfa/otp/request').response.schema.zodSchema).toBe(
        mfaOtpRequestResponseSchema
      );
      expect(options('/mfa/otp/verify').response.schema.zodSchema).toBe(
        mfaOtpVerifyResponseSchema
      );
    });

    it.each(['/mfa/otp/request', '/mfa/otp/verify'])(
      '%s accepts only a configured action',
      (path) => {
        const { payload } = options(path).validate;
        expect(payload.validate({ action: 'test' })).toEqual({
          action: 'test',
        });
        expect(() => payload.validate({ action: 'other' })).toThrow(
          '"action" is invalid'
        );
        expect(() => payload.validate({})).toThrow('"action" is required');
      }
    );

    it('/mfa/otp/verify accepts only a code of the configured length', () => {
      const { payload } = options('/mfa/otp/verify').validate;
      expect(() => payload.validate({ action, code: '123456' })).not.toThrow();
      expect(() => payload.validate({ action })).not.toThrow();
      expect(() => payload.validate({ action, code: '12345' })).toThrow(
        '"code" is invalid'
      );
      expect(() => payload.validate({ action, code: '12345a' })).toThrow(
        '"code" is invalid'
      );
    });
  });
});
