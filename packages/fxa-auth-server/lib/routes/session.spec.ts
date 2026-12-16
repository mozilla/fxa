/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  sessionDestroyRequestSchema,
  sessionDuplicateRequestSchema,
  sessionDuplicateResponseSchema,
  sessionReauthQuerySchema,
  sessionReauthResponseSchema,
  sessionStatusResponseSchema,
  sessionVerifyCodeRequestSchema,
  sessionVerifyCodeResponseSchema,
} from '@fxa/accounts/dto';
import { createMock } from '@golevelup/ts-jest';
import { StatsD } from 'hot-shots';
import Joi from 'joi';
import { AuthLogger } from '../types';
import {
  installMockFxaMailer,
  uninstallMockFxaMailer,
} from '../../test/fixtures/fxa-mailer';

const crypto = require('crypto');
const { getRoute } = require('../../test/routes_helpers');
const knownIpLocation = require('../../test/known-ip-location');
const mocks = require('../../test/mocks');
const { computeSessionTokenHandle } = require('./utils/session-token-handle');
const { AppError: error } = require('@fxa/accounts/errors');
const otplib = require('otplib');
const validators = require('./validators');
const METRICS_CONTEXT_SCHEMA = require('../metrics/context').schema;
const gleanMock = mocks.mockGlean();
const { Container } = require('typedi');
const { AccountEventsManager } = require('../account-events');

const signupCodeAccount = {
  uid: 'foo',
  email: 'foo@example.org',
  emailCode: 'abcdef',
  emailVerified: false,
  tokenVerificationId: 'sometoken',
};

function makeRoutes(options: any = {}) {
  const config = options.config || {};
  config.oauth = config.oauth || {};
  config.smtp = config.smtp || {};
  config.sessionTokenHandle = config.sessionTokenHandle || {
    key: 'test-session-token-handle-key',
  };
  const db = options.db || mocks.mockDB();
  const log = options.log || createMock<AuthLogger>();
  const mailer = options.mailer || mocks.mockMailer();
  const cadReminders = options.cadReminders || mocks.mockCadReminders();
  const glean = options.glean || gleanMock;
  const statsd = options.statsd || createMock<StatsD>();

  Container.set(
    AccountEventsManager,
    options.accountEventsManager || { recordSecurityEvent: jest.fn() }
  );

  const Password =
    options.Password || require('../crypto/password')(log, config);
  const customs = options.customs || {
    v2Enabled: () => true,
    check: () => {
      return Promise.resolve(true);
    },
  };
  const signinUtils =
    options.signinUtils ||
    require('./utils/signin')(
      log,
      config,
      customs,
      db,
      mailer,
      cadReminders,
      statsd
    );

  const verificationReminders =
    options.verificationReminders || mocks.mockVerificationReminders();
  const push = options.push || mocks.mockPush();
  const signupUtils =
    options.signupUtils ||
    require('./utils/signup')(
      log,
      db,
      mailer,
      push,
      verificationReminders,
      glean
    );
  if (options.checkPassword) {
    signinUtils.checkPassword = options.checkPassword;
  }
  return require('./session')(
    log,
    db,
    Password,
    config,
    signinUtils,
    signupUtils,
    mailer,
    push,
    customs,
    glean,
    statsd,
    options.authServerCacheRedis
  );
}

function runTest(route: any, request: any) {
  return route.handler(request);
}

function hexString(bytes: number) {
  return crypto.randomBytes(bytes).toString('hex');
}

function getExpectedOtpCode(options: any = {}, secret = 'abcdef') {
  const authenticator = new otplib.authenticator.Authenticator();
  authenticator.options = Object.assign(
    {},
    otplib.authenticator.options,
    options,
    {
      secret,
    }
  );
  return authenticator.generate();
}

afterAll(() => uninstallMockFxaMailer());

describe('/session/status', () => {
  let log: any, db: any, config: any, routes: any, route: any;

  beforeEach(() => {
    jest.clearAllMocks();
    log = createMock<AuthLogger>();
    installMockFxaMailer();
    mocks.mockOAuthClientInfo();
    db = {
      account: () => {},
      totpToken: () => {},
    };
    config = {};
    routes = makeRoutes({ log, db, config });
    route = getRoute(routes, '/session/status');
  });

  afterAll(() => {
    jest.clearAllMocks();
  });

  it('returns unknown account error', async () => {
    db.account = jest.fn().mockReturnValue(null);
    let error: any;
    try {
      const request = mocks.mockRequest({
        credentials: {
          uid: 'foo',
        },
      });
      await runTest(route, request);
    } catch (err) {
      error = err;
    }
    expect(error.message).toBe('Unknown account');
  });

  it('returns status correctly', () => {
    db.account = jest.fn().mockResolvedValue({
      uid: 'account-123',
      primaryEmail: {
        isVerified: false,
      },
    });
    db.totpToken = jest.fn().mockResolvedValue({
      verified: false,
      enabled: false,
    });
    const request = mocks.mockRequest({
      credentials: {
        email: 'foo@example.org',
        state: 'unverified',
        verificationMethodValue: 'totp-2fa',
        verified: false,
        tokenVerified: false,
        tokenVerificationId: 'token-123',
        authenticatorAssuranceLevel: 1,
        uid: 'foo',
      },
    });
    return runTest(route, request).then((res: any) => {
      expect(res).toEqual({
        uid: 'foo',
        state: 'unverified',
        details: {
          accountEmailVerified: false,
          sessionVerificationMeetsMinimumAAL: true,
          sessionVerificationMethod: 'totp-2fa',
          sessionVerified: false,
          verified: false,
        },
      });
    });
  });

  it('has unverified primary email', async () => {
    db.account = jest.fn().mockResolvedValue({
      uid: 'account-123',
      primaryEmail: {
        isVerified: false,
      },
    });
    db.totpToken = jest.fn().mockResolvedValue({
      verified: false,
      enabled: false,
    });

    const request = mocks.mockRequest({
      credentials: {
        uid: 'account-123',
        state: 'unverified',
        verified: false,
        tokenVerified: false,
        verificationMethodValue: 'email',
        authenticatorAssuranceLevel: 1,
      },
    });
    const resp = await runTest(route, request);

    expect(resp).toEqual({
      uid: 'account-123',
      state: 'unverified',
      details: {
        accountEmailVerified: false,
        sessionVerificationMethod: 'email',
        sessionVerified: false,
        verified: false,
        sessionVerificationMeetsMinimumAAL: true,
      },
    });
  });

  it('has unverified session because of defined tokenVerificationId (tokenVerified: false)', async () => {
    db.account = jest.fn().mockResolvedValue({
      uid: 'account-123',
      primaryEmail: {
        isVerified: false,
      },
    });
    db.totpToken = jest.fn().mockResolvedValue({
      verified: false,
      enabled: false,
    });

    const request = mocks.mockRequest({
      credentials: {
        uid: 'account-123',
        state: 'unverified',
        tokenVerified: false,
        verificationMethodValue: 'email',
        authenticatorAssuranceLevel: 1,
      },
    });
    const resp = await runTest(route, request);

    expect(resp).toEqual({
      uid: 'account-123',
      state: 'unverified',
      details: {
        accountEmailVerified: false,
        sessionVerificationMethod: 'email',
        sessionVerified: false,
        verified: false,
        sessionVerificationMeetsMinimumAAL: true,
      },
    });
  });

  it('has unverified AAL 1', async () => {
    db.account = jest.fn().mockResolvedValue({
      uid: 'account-123',
      primaryEmail: {
        isVerified: true,
      },
    });
    db.totpToken = jest.fn().mockResolvedValue({
      verified: true,
      enabled: true,
    });

    const request = mocks.mockRequest({
      credentials: {
        uid: 'account-123',
        state: 'unverified',
        tokenVerified: false,
        verificationMethodValue: 'email',
        authenticatorAssuranceLevel: 1,
      },
    });
    const resp = await runTest(route, request);

    expect(resp).toEqual({
      uid: 'account-123',
      state: 'unverified',
      details: {
        accountEmailVerified: true,
        sessionVerificationMethod: 'email',
        sessionVerified: false,
        verified: false,
        sessionVerificationMeetsMinimumAAL: false,
      },
    });
  });

  it('session is AAL1 but account requires AAL2 (TOTP enabled)', async () => {
    db.account = jest.fn().mockResolvedValue({
      uid: 'account-123',
      primaryEmail: {
        isVerified: true,
      },
    });
    db.totpToken = jest.fn().mockResolvedValue({
      verified: true,
      enabled: true,
    });

    const request = mocks.mockRequest({
      credentials: {
        uid: 'account-123',
        state: 'verified',
        tokenVerified: true,
        verificationMethodValue: 'email',
        authenticatorAssuranceLevel: 1,
      },
    });
    const resp = await runTest(route, request);

    expect(resp).toEqual({
      uid: 'account-123',
      state: 'verified',
      details: {
        accountEmailVerified: true,
        sessionVerificationMethod: 'email',
        sessionVerified: true,
        verified: true,
        sessionVerificationMeetsMinimumAAL: false,
      },
    });
  });

  it('has verified AAL 1 state', async () => {
    db.account = jest.fn().mockResolvedValue({
      uid: 'account-123',
      primaryEmail: {
        isVerified: true,
      },
    });
    db.totpToken = jest.fn().mockResolvedValue({
      enabled: false,
    });

    const request = mocks.mockRequest({
      credentials: {
        uid: 'account-123',
        state: 'verified',
        tokenVerified: true,
        verificationMethodValue: 'email',
        authenticatorAssuranceLevel: 1,
      },
    });
    const resp = await runTest(route, request);

    expect(resp).toEqual({
      uid: 'account-123',
      state: 'verified',
      details: {
        accountEmailVerified: true,
        sessionVerificationMethod: 'email',
        sessionVerified: true,
        verified: true,
        sessionVerificationMeetsMinimumAAL: true,
      },
    });
  });

  it('has verified AAL 2', async () => {
    db.account = jest.fn().mockResolvedValue({
      uid: 'account-123',
      primaryEmail: {
        isVerified: true,
      },
    });
    db.totpToken = jest.fn().mockResolvedValue({
      verified: true,
      enabled: true,
    });

    const request = mocks.mockRequest({
      credentials: {
        uid: 'account-123',
        state: 'verified',
        tokenVerified: true,
        verificationMethodValue: 'totp-2fa',
        authenticatorAssuranceLevel: 2,
      },
    });
    const resp = await runTest(route, request);

    expect(resp).toEqual({
      uid: 'account-123',
      state: 'verified',
      details: {
        accountEmailVerified: true,
        sessionVerificationMethod: 'totp-2fa',
        sessionVerified: true,
        verified: true,
        sessionVerificationMeetsMinimumAAL: true,
      },
    });
  });
});

describe('/session/reauth', () => {
  const TEST_EMAIL = 'foo@example.com';
  const TEST_UID = 'abcdef123456';
  const TEST_AUTHPW = hexString(32);

  let log: any,
    config: any,
    customs: any,
    db: any,
    mailer: any,
    signinUtils: any,
    statsd: any,
    routes: any,
    route: any,
    request: any,
    SessionToken: any;

  beforeEach(() => {
    log = createMock<AuthLogger>();
    statsd = createMock<StatsD>();
    config = {};
    customs = {
      checkAuthenticated: () => {
        return Promise.resolve(true);
      },
    };
    db = mocks.mockDB({
      email: TEST_EMAIL,
      uid: TEST_UID,
    });
    mailer = mocks.mockMailer();
    installMockFxaMailer();
    mocks.mockOAuthClientInfo();
    signinUtils = require('./utils/signin')(log, config, customs, db, mailer);
    SessionToken = require('../tokens/index')(log, config).SessionToken;
    routes = makeRoutes({
      log,
      config,
      customs,
      db,
      mailer,
      signinUtils,
      statsd,
    });
    route = getRoute(routes, '/session/reauth');
    request = mocks.mockRequest({
      log: log,
      payload: {
        authPW: TEST_AUTHPW,
        email: TEST_EMAIL,
        service: 'sync',
        reason: 'signin',
        metricsContext: {
          flowBeginTime: Date.now(),
          flowId:
            'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
          utmCampaign: 'utm campaign',
          utmContent: 'utm content',
          utmMedium: 'utm medium',
          utmSource: 'utm source',
          utmTerm: 'utm term',
        },
      },
      query: {
        keys: true,
      },
      uaBrowser: 'Firefox',
      uaBrowserVersion: '50',
      uaOS: 'Android',
      uaOSVersion: '6',
      uaDeviceType: 'mobile',
      uaFormFactor: 'trapezoid',
    });
    return SessionToken.fromHex(hexString(16), {
      email: TEST_EMAIL,
      uid: TEST_UID,
      createdAt: 12345678,
      emailVerified: true,
    }).then((sessionToken: any) => {
      request.auth.credentials = sessionToken;
    });
  });

  it('emits the correct series of calls', () => {
    signinUtils.checkEmailAddress = jest.fn(() => Promise.resolve(true));
    signinUtils.checkPassword = jest.fn(() => Promise.resolve(true));
    signinUtils.checkCustomsAndLoadAccount = jest.fn(async () => {
      const accountRecord = await db.account(TEST_UID);
      return { accountRecord };
    });
    signinUtils.sendSigninNotifications = jest.fn(() => Promise.resolve());
    signinUtils.createKeyFetchToken = jest.fn(() =>
      Promise.resolve({ data: 'KEYFETCHTOKEN' })
    );
    signinUtils.getSessionVerificationStatus = jest.fn(() => ({
      sessionVerified: true,
      verified: true,
    }));
    const testNow = Math.floor(Date.now() / 1000);
    return runTest(route, request).then((res: any) => {
      expect(signinUtils.checkCustomsAndLoadAccount).toHaveBeenCalledTimes(1);
      const checkCustomsArgs =
        signinUtils.checkCustomsAndLoadAccount.mock.calls[0];
      expect(checkCustomsArgs.length).toBe(3);
      expect(checkCustomsArgs[0]).toBe(request);
      expect(checkCustomsArgs[1]).toBe(TEST_EMAIL);
      expect(checkCustomsArgs[2]).toBe(TEST_UID);

      expect(db.accountRecord).not.toHaveBeenCalled();

      expect(signinUtils.checkEmailAddress).toHaveBeenCalledTimes(1);
      const checkEmailArgs = signinUtils.checkEmailAddress.mock.calls[0];
      expect(checkEmailArgs.length).toBe(3);
      expect(checkEmailArgs[0].uid).toBe(TEST_UID);
      expect(checkEmailArgs[1]).toBe(TEST_EMAIL);
      expect(checkEmailArgs[2]).toBeUndefined();

      expect(signinUtils.checkPassword).toHaveBeenCalledTimes(1);
      const checkPwArgs = signinUtils.checkPassword.mock.calls[0];
      expect(checkPwArgs.length).toBe(3);
      expect(checkPwArgs[0].uid).toBe(TEST_UID);
      expect(checkPwArgs[1].authPW.toString('hex')).toBe(TEST_AUTHPW);
      expect(checkPwArgs[2].app.clientAddress).toBe(knownIpLocation.ip);

      expect(db.updateSessionToken).toHaveBeenCalledTimes(1);
      expect(db.updateSessionToken).toHaveBeenNthCalledWith(
        1,
        request.auth.credentials
      );

      expect(signinUtils.sendSigninNotifications).toHaveBeenCalledTimes(1);
      const sendNotifArgs = signinUtils.sendSigninNotifications.mock.calls[0];
      expect(sendNotifArgs.length).toBe(4);
      expect(sendNotifArgs[0]).toBe(request);
      expect(sendNotifArgs[1].uid).toBe(TEST_UID);
      expect(sendNotifArgs[2]).toBe(request.auth.credentials);
      expect(sendNotifArgs[3]).toBeUndefined();

      expect(signinUtils.createKeyFetchToken).toHaveBeenCalledTimes(1);
      const createKFTArgs = signinUtils.createKeyFetchToken.mock.calls[0];
      expect(createKFTArgs.length).toBe(4);
      expect(createKFTArgs[0]).toBe(request);
      expect(createKFTArgs[1].uid).toBe(TEST_UID);
      expect(createKFTArgs[2].authPW.toString('hex')).toBe(TEST_AUTHPW);
      expect(createKFTArgs[3]).toBe(request.auth.credentials);

      expect(signinUtils.getSessionVerificationStatus).toHaveBeenCalledTimes(1);
      expect(signinUtils.getSessionVerificationStatus).toHaveBeenNthCalledWith(
        1,
        request.auth.credentials,
        undefined
      );

      expect(Object.keys(res).length).toBe(7);
      expect(res.uid).toBe(TEST_UID);
      expect(res.authAt).toBeGreaterThanOrEqual(testNow);
      expect(res.keyFetchToken).toBe('KEYFETCHTOKEN');
      expect(res.emailVerified).toBe(true);
      expect(res.sessionVerified).toBe(true);
      expect(res.verified).toBe(true);
    });
  });

  it('reauths the session account when the payload email now belongs to another account', () => {
    // The signup email was removed from this account and re-registered
    // elsewhere; it is still the v1 password salt the client sends.
    const movedEmail = 'moved@example.com';
    db.accountRecord = jest.fn(() =>
      Promise.resolve({ uid: 'someone-else', email: movedEmail })
    );
    customs.checkAuthenticated = jest.fn(() => Promise.resolve(true));
    signinUtils.checkEmailAddress = jest.fn(() => Promise.resolve(true));
    signinUtils.checkPassword = jest.fn(() => Promise.resolve(true));
    const req = {
      ...request,
      payload: { ...request.payload, email: movedEmail },
    };
    return runTest(route, req).then((res: any) => {
      expect(res.uid).toBe(TEST_UID);
      expect(db.accountRecord).not.toHaveBeenCalled();
      expect(db.account).toHaveBeenCalledWith(TEST_UID);
      expect(signinUtils.checkPassword.mock.calls[0][0].uid).toBe(TEST_UID);
      // Customs must key on the session's email, not the payload one.
      expect(customs.checkAuthenticated).toHaveBeenCalledWith(
        expect.anything(),
        TEST_UID,
        TEST_EMAIL,
        expect.any(String)
      );
    });
  });

  it('correctly updates sessionToken details', () => {
    signinUtils.checkPassword = jest.fn(() => {
      return Promise.resolve(true);
    });
    const testNow = Date.now();
    const testNowSeconds = Math.floor(Date.now() / 1000);

    expect(!request.auth.credentials.authAt).toBeTruthy();
    expect(request.auth.credentials.lastAuthAt() < testNowSeconds).toBeTruthy();
    expect(!request.auth.credentials.uaBrowser).toBeTruthy();
    expect(!request.auth.credentials.uaBrowserVersion).toBeTruthy();
    expect(!request.auth.credentials.uaOS).toBeTruthy();
    expect(!request.auth.credentials.uaOSVersion).toBeTruthy();
    expect(!request.auth.credentials.uaDeviceType).toBeTruthy();
    expect(!request.auth.credentials.uaFormFactor).toBeTruthy();

    return runTest(route, request).then((res: any) => {
      expect(db.updateSessionToken).toHaveBeenCalledTimes(1);
      const sessionToken = db.updateSessionToken.mock.calls[0][0];
      expect(sessionToken.authAt).toBeGreaterThanOrEqual(testNow);
      expect(sessionToken.lastAuthAt()).toBeGreaterThanOrEqual(testNowSeconds);
      expect(sessionToken.uaBrowser).toBe('Firefox');
      expect(sessionToken.uaBrowserVersion).toBe('50');
      expect(sessionToken.uaOS).toBe('Android');
      expect(sessionToken.uaOSVersion).toBe('6');
      expect(sessionToken.uaDeviceType).toBe('mobile');
      expect(sessionToken.uaFormFactor).toBe('trapezoid');
    });
  });

  it('correctly updates to mustVerify=true when requesting keys', () => {
    signinUtils.checkPassword = jest.fn(() => {
      return Promise.resolve(true);
    });

    expect(!request.auth.credentials.mustVerify).toBeTruthy();

    return runTest(route, request).then((res: any) => {
      expect(db.updateSessionToken).toHaveBeenCalledTimes(1);
      const sessionToken = db.updateSessionToken.mock.calls[0][0];
      expect(sessionToken.mustVerify).toBeTruthy();
    });
  });

  it('correctly updates to mustVerify=true when explicit verificationMethod is requested in payload', () => {
    signinUtils.checkPassword = jest.fn(() => {
      return Promise.resolve(true);
    });

    expect(!request.auth.credentials.mustVerify).toBeTruthy();

    request.payload.verificationMethod = 'email-2fa';
    return runTest(route, request).then((res: any) => {
      expect(db.updateSessionToken).toHaveBeenCalledTimes(1);
      const sessionToken = db.updateSessionToken.mock.calls[0][0];
      expect(sessionToken.mustVerify).toBeTruthy();
    });
  });

  it('leaves mustVerify=false when not requesting keys', () => {
    signinUtils.checkPassword = jest.fn(() => {
      return Promise.resolve(true);
    });
    request.query.keys = false;

    expect(!request.auth.credentials.mustVerify).toBeTruthy();

    return runTest(route, request).then((res: any) => {
      expect(db.updateSessionToken).toHaveBeenCalledTimes(1);
      const sessionToken = db.updateSessionToken.mock.calls[0][0];
      expect(!sessionToken.mustVerify).toBeTruthy();
    });
  });

  it('does not return a keyFetchToken when not requesting keys', () => {
    signinUtils.checkPassword = jest.fn(() => {
      return Promise.resolve(true);
    });
    signinUtils.createKeyFetchToken = jest.fn(() => {
      throw new Error('should not be called');
    });
    request.query.keys = false;

    return runTest(route, request).then((res: any) => {
      expect(signinUtils.createKeyFetchToken).toHaveBeenCalledTimes(0);
      expect(!res.keyFetchToken).toBeTruthy();
    });
  });

  it('correctly rejects incorrect passwords', () => {
    signinUtils.checkPassword = jest.fn(() => {
      return Promise.resolve(false);
    });

    return runTest(route, request).then(
      (res: any) => {
        throw new Error('request should have been rejected');
      },
      (err: any) => {
        expect(signinUtils.checkPassword).toHaveBeenCalledTimes(1);
        expect(err.errno).toBe(error.ERRNO.INCORRECT_PASSWORD);
      }
    );
  });

  it('returns INCORRECT_EMAIL_CASE when the email differs and originalLoginEmail is unset', async () => {
    signinUtils.checkPassword = jest.fn().mockResolvedValue(false);
    signinUtils.checkEmailAddress = jest.fn().mockResolvedValue(true);
    request.payload.email = 'primary@example.com';

    await expect(runTest(route, request)).rejects.toMatchObject({
      errno: error.ERRNO.INCORRECT_EMAIL_CASE,
    });
  });

  it('returns INCORRECT_PASSWORD for a wrong password when originalLoginEmail is set', async () => {
    signinUtils.checkPassword = jest.fn().mockResolvedValue(false);
    signinUtils.checkEmailAddress = jest.fn().mockResolvedValue(true);
    request.payload.email = 'primary@example.com';
    request.payload.originalLoginEmail = 'primary@example.com';

    await expect(runTest(route, request)).rejects.toMatchObject({
      errno: error.ERRNO.INCORRECT_PASSWORD,
    });
    expect(statsd.increment).toHaveBeenCalledWith(
      'account.password.signupSaltRetry.failed',
      { route: 'reauth' }
    );
  });

  it('can refuse reauth for selected OAuth clients', async () => {
    const route = getRoute(
      makeRoutes({
        config: {
          ...config,
          oauth: {
            ...config.oauth,
            disableNewConnectionsForClients: ['d15ab1edd15ab1ed'],
          },
        },
      }),
      '/session/reauth'
    );

    const mockRequest = mocks.mockRequest({
      payload: {
        service: 'd15ab1edd15ab1ed',
      },
    });

    await expect(runTest(route, mockRequest)).rejects.toMatchObject({
      output: { statusCode: 503 },
      errno: error.ERRNO.DISABLED_CLIENT_ID,
    });
  });

  it('rejects a verified AAL1 session when the account requires TOTP', async () => {
    db.totpToken = jest.fn().mockResolvedValue({
      verified: true,
      enabled: true,
    });
    signinUtils.checkPassword = jest.fn(() => Promise.resolve(true));
    signinUtils.createKeyFetchToken = jest.fn(() => {
      throw new Error('should not be called');
    });

    await expect(runTest(route, request)).rejects.toMatchObject({
      errno: error.ERRNO.INSUFFICIENT_AAL,
    });
    expect(signinUtils.checkPassword).toHaveBeenCalledTimes(0);
    expect(signinUtils.createKeyFetchToken).toHaveBeenCalledTimes(0);
  });

  it('rejects an unverified AAL1 session when the account requires TOTP', async () => {
    db.totpToken = jest.fn().mockResolvedValue({
      verified: true,
      enabled: true,
    });
    signinUtils.checkPassword = jest.fn(() => Promise.resolve(true));
    request.auth.credentials = await SessionToken.fromHex(hexString(16), {
      email: TEST_EMAIL,
      uid: TEST_UID,
      createdAt: 12345678,
      emailVerified: true,
      tokenVerificationId: hexString(16),
    });

    await expect(runTest(route, request)).rejects.toMatchObject({
      errno: error.ERRNO.INSUFFICIENT_AAL,
    });
    expect(signinUtils.checkPassword).toHaveBeenCalledTimes(0);
  });
});

describe('/session/destroy', () => {
  let route: any;
  let request: any;
  let log: any;
  let db: any;
  let securityEventStub: any;

  beforeEach(() => {
    db = mocks.mockDB();
    log = createMock<AuthLogger>();
    const config = {};
    securityEventStub = jest.fn();
    const routes = makeRoutes({
      log,
      config,
      db,
      accountEventsManager: { recordSecurityEvent: securityEventStub },
    });
    route = getRoute(routes, '/session/destroy');
    request = mocks.mockRequest({
      credentials: {
        email: 'foo@example.org',
        uid: 'foo',
        tokenVerified: false,
      },
      log: log,
    });
  });

  it('responds correctly when session is destroyed', () => {
    return runTest(route, request).then((res: any) => {
      expect(Object.keys(res).length).toBe(0);
      expect(securityEventStub).toHaveBeenCalledTimes(1);
      expect(securityEventStub).toHaveBeenCalledWith(db, {
        name: 'session.destroy',
        uid: 'foo',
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
    });
  });

  it('emits the account.sessionDestroyed glean event', () => {
    return runTest(route, request).then(() => {
      expect(gleanMock.account.sessionDestroyed).toHaveBeenCalledTimes(1);
      expect(gleanMock.account.sessionDestroyed).toHaveBeenCalledWith(request, {
        uid: 'foo',
        platform: 'desktop',
      });
    });
  });

  describe('with a custom session token handle', () => {
    const callerTokenId = 'c'.repeat(64);
    const otherTokenId = 'a'.repeat(64);

    function requestFor(targetTokenId: string, credentials: any) {
      db = mocks.mockDB({ email: 'foo@example.org', emailVerified: true });
      db.sessions = jest.fn(() =>
        Promise.resolve([{ id: callerTokenId }, { id: otherTokenId }])
      );
      route = getRoute(
        makeRoutes({
          log,
          db,
          accountEventsManager: { recordSecurityEvent: securityEventStub },
        }),
        '/session/destroy'
      );
      const req = mocks.mockRequest({
        credentials: {
          email: 'foo@example.org',
          uid: 'foo',
          id: callerTokenId,
          emailVerified: true,
          ...credentials,
        },
        log,
        payload: {
          customSessionTokenHandle: computeSessionTokenHandle(
            'test-session-token-handle-key',
            'foo',
            targetTokenId
          ),
        },
      });
      req.route = { path: '/session/destroy' };
      return req;
    }

    it('lets an unverified session destroy itself by its own handle', async () => {
      request = requestFor(callerTokenId, { tokenVerified: false });

      expect(await runTest(route, request)).toEqual({});
      expect(db.deleteSessionToken).toHaveBeenCalledWith({
        id: callerTokenId,
        uid: 'foo',
      });
    });

    it('lets a verified AAL2 session destroy another session', async () => {
      request = requestFor(otherTokenId, {
        tokenVerified: true,
        authenticatorAssuranceLevel: 2,
      });
      db.totpToken = jest.fn(() =>
        Promise.resolve({ verified: true, enabled: true })
      );

      expect(await runTest(route, request)).toEqual({});
      expect(db.deleteSessionToken).toHaveBeenCalledWith({
        id: otherTokenId,
        uid: 'foo',
      });
    });

    it('rejects an unverified session that targets another session', async () => {
      request = requestFor(otherTokenId, { tokenVerified: false });

      await expect(runTest(route, request)).rejects.toMatchObject({
        errno: error.ERRNO.SESSION_UNVERIFIED,
      });
      expect(db.deleteSessionToken).not.toHaveBeenCalled();
    });

    it('rejects an AAL1 session that targets another session when TOTP is on', async () => {
      request = requestFor(otherTokenId, {
        tokenVerified: true,
        authenticatorAssuranceLevel: 1,
      });
      db.totpToken = jest.fn(() =>
        Promise.resolve({ verified: true, enabled: true })
      );

      await expect(runTest(route, request)).rejects.toMatchObject({
        errno: error.ERRNO.INSUFFICIENT_AAL,
      });
      expect(db.deleteSessionToken).not.toHaveBeenCalled();
    });
  });

  it('throws when the handle matches none of the caller sessions', () => {
    db.sessions = jest.fn(() => Promise.resolve([{ id: 'b'.repeat(64) }]));
    request = mocks.mockRequest({
      credentials: {
        email: 'foo@example.org',
        uid: 'foo',
      },
      log: log,
      payload: {
        customSessionTokenHandle: 'c'.repeat(64),
      },
    });

    return runTest(route, request).then(
      () => {
        throw new Error('should not succeed');
      },
      (err: any) => {
        expect(err.message).toBe('Invalid session token');
      }
    );
  });
});

describe('/session/duplicate', () => {
  let route: any;
  let request: any;
  let log: any;
  let db: any;

  beforeEach(async () => {
    db = mocks.mockDB({});
    log = createMock<AuthLogger>();
    installMockFxaMailer();
    mocks.mockOAuthClientInfo();
    const config = {};
    const routes = makeRoutes({ log, config, db });
    route = getRoute(routes, '/session/duplicate');

    const Token = require(`../tokens/token`)(log);
    const SessionToken = require(`../tokens/session_token`)(log, Token, {
      tokenLifetimes: {
        sessionTokenWithoutDevice: 2419200000,
      },
    });

    const sessionToken = await SessionToken.create({
      uid: 'foo',
      createdAt: 234567,
      email: 'foo@example.org',
      emailCode: 'abcdef',
      emailVerified: true,
      tokenVerified: true,
      verifierSetAt: 123456,
      locale: 'en-AU',
      uaBrowser: 'Firefox',
      uaBrowserVersion: '49',
      uaOS: 'Windows',
      uaOSVersion: '10',
      uaDeviceType: 'mobile',
      uaFormFactor: 'frobble',
    });

    request = mocks.mockRequest({
      credentials: sessionToken,
      log: log,
      uaBrowser: 'Chrome',
      uaBrowserVersion: '12',
      uaOS: 'iOS',
      uaOSVersion: '7',
      uaDeviceType: 'desktop',
      uaFormFactor: 'womble',
    });
  });

  it('correctly duplicates a session token', () => {
    return runTest(route, request).then((res: any) => {
      expect(Object.keys(res).length).toBe(6);
      expect(res.uid).toBe(request.auth.credentials.uid);
      expect(res.sessionToken).toBeTruthy();
      expect(res.authAt).toBe(request.auth.credentials.createdAt);
      expect(res.emailVerified).toBe(true);
      expect(res.sessionVerified).toBe(true);
      expect(res.verified).toBe(true);

      expect(db.createSessionToken).toHaveBeenCalledTimes(1);
      const sessionTokenOptions = db.createSessionToken.mock.calls[0][0];
      expect(Object.keys(sessionTokenOptions).length).toBe(38);
      expect(sessionTokenOptions.uid).toBe('foo');
      expect(sessionTokenOptions.createdAt).toBeTruthy();
      expect(sessionTokenOptions.email).toBe('foo@example.org');
      expect(sessionTokenOptions.emailCode).toBe('abcdef');
      expect(sessionTokenOptions.emailVerified).toBe(true);
      expect(sessionTokenOptions.verifierSetAt).toBe(123456);
      expect(sessionTokenOptions.locale).toBe('en-AU');
      expect(!sessionTokenOptions.mustVerify).toBeTruthy();
      expect(sessionTokenOptions.tokenVerificationId).toBeNull();
      expect(sessionTokenOptions.uaBrowser).toBe('Chrome');
      expect(sessionTokenOptions.uaBrowserVersion).toBe('12');
      expect(sessionTokenOptions.uaOS).toBe('iOS');
      expect(sessionTokenOptions.uaOSVersion).toBe('7');
      expect(sessionTokenOptions.uaDeviceType).toBe('desktop');
      expect(sessionTokenOptions.uaFormFactor).toBe('womble');
    });
  });

  it('accepts the mobile payload and returns uid, sessionToken, verified and authAt', async () => {
    const { validate, response } = route.options;
    // The fixture's uid is not hex, so the response schema would reject it.
    request.auth.credentials.uid = 'ab'.repeat(16);
    expect(
      validate.payload.validate({ reason: 'migration', extra: 1 })
    ).toEqual({ reason: 'migration' });
    const res = response.schema.validate(await runTest(route, request));
    expect(res).toEqual(
      expect.objectContaining({
        uid: request.auth.credentials.uid,
        sessionToken: expect.stringMatching(/^[0-9a-f]{64}$/),
        verified: true,
        authAt: request.auth.credentials.createdAt,
      })
    );
  });

  it('correctly generates new codes for unverified sessions', () => {
    request.auth.credentials.tokenVerified = false;
    request.auth.credentials.tokenVerificationId = 'myCoolId';
    return runTest(route, request).then((res: any) => {
      expect(Object.keys(res).length).toBe(8);
      expect(res.uid).toBe(request.auth.credentials.uid);
      expect(res.sessionToken).toBeTruthy();
      expect(res.authAt).toBe(request.auth.credentials.createdAt);
      expect(res.emailVerified).toBe(true);
      expect(res.sessionVerified).toBe(false);
      expect(res.verified).toBe(false);
      expect(res.verificationMethod).toBe('email');
      expect(res.verificationReason).toBe('login');

      expect(db.createSessionToken).toHaveBeenCalledTimes(1);
      const sessionTokenOptions = db.createSessionToken.mock.calls[0][0];
      expect(Object.keys(sessionTokenOptions).length).toBe(38);
      expect(sessionTokenOptions.uid).toBe('foo');
      expect(sessionTokenOptions.createdAt).toBeTruthy();
      expect(sessionTokenOptions.email).toBe('foo@example.org');
      expect(sessionTokenOptions.emailCode).toBe('abcdef');
      expect(sessionTokenOptions.emailVerified).toBe(true);
      expect(sessionTokenOptions.verifierSetAt).toBe(123456);
      expect(sessionTokenOptions.locale).toBe('en-AU');
      expect(!sessionTokenOptions.mustVerify).toBeTruthy();
      expect(sessionTokenOptions.tokenVerificationId).toBeTruthy();
      expect(sessionTokenOptions.tokenVerificationId).not.toBe('myCoolId');
      expect(sessionTokenOptions.uaBrowser).toBe('Chrome');
      expect(sessionTokenOptions.uaBrowserVersion).toBe('12');
      expect(sessionTokenOptions.uaOS).toBe('iOS');
      expect(sessionTokenOptions.uaOSVersion).toBe('7');
      expect(sessionTokenOptions.uaDeviceType).toBe('desktop');
      expect(sessionTokenOptions.uaFormFactor).toBe('womble');
    });
  });

  it('correctly reports verification reason for unverified emails', () => {
    request.auth.credentials.emailVerified = false;
    return runTest(route, request).then((res: any) => {
      expect(Object.keys(res).length).toBe(8);
      expect(res.uid).toBe(request.auth.credentials.uid);
      expect(res.sessionToken).toBeTruthy();
      expect(res.authAt).toBe(request.auth.credentials.createdAt);
      expect(res.emailVerified).toBe(false);
      expect(res.sessionVerified).toBe(true);
      expect(res.verified).toBe(false);
      expect(res.verificationMethod).toBe('email');
      expect(res.verificationReason).toBe('signup');
    });
  });
});

describe('/session/verify_code', () => {
  let route: any,
    request: any,
    log: any,
    db: any,
    mailer: any,
    fxaMailer: any,
    push: any,
    customs: any,
    cadReminders: any,
    expectedCode: any,
    authServerCacheRedis: any;

  function setup(options: any = {}) {
    db = mocks.mockDB({ ...signupCodeAccount, ...options });
    authServerCacheRedis = { set: jest.fn().mockResolvedValue('OK') };
    log = createMock<AuthLogger>();
    mailer = mocks.mockMailer();
    fxaMailer = installMockFxaMailer();
    mocks.mockOAuthClientInfo();
    push = mocks.mockPush();
    customs = mocks.mockCustoms();
    customs.check = jest.fn(() => Promise.resolve(true));
    cadReminders = mocks.mockCadReminders();
    const statsd = createMock<StatsD>();
    const config = {};

    const routes = makeRoutes({
      log,
      config,
      db,
      mailer,
      push,
      customs,
      cadReminders,
      gleanMock,
      statsd,
      authServerCacheRedis,
    });
    route = getRoute(routes, '/session/verify_code');

    expectedCode = getExpectedOtpCode(
      {},
      options.emailVerified
        ? signupCodeAccount.tokenVerificationId
        : signupCodeAccount.emailCode
    );

    request = mocks.mockRequest({
      credentials: {
        ...signupCodeAccount,
        uaBrowser: 'Firefox',
        id: 'sessionTokenId',
        // A session first reaching /session/verify_code is AAL1 (pwd only).
        authenticatorAssuranceLevel: 1,
      },
      payload: {
        code: expectedCode,
        service: 'sync',
        newsletters: [],
      },
      log,
      uaBrowser: 'Firefox',
    });
    request.emitMetricsEvent = jest.fn(() => Promise.resolve({}));
  }

  beforeEach(() => {
    setup();
  });

  it('should verify the account and session with a valid code', async () => {
    gleanMock.registration.accountVerified.mockClear();
    gleanMock.registration.complete.mockClear();
    const response = await runTest(route, request);
    expect(response).toEqual({});
    expect(customs.checkAuthenticated).toHaveBeenCalledTimes(1);
    expect(customs.checkAuthenticated).toHaveBeenCalledWith(
      request,
      signupCodeAccount.uid,
      signupCodeAccount.email,
      'verifySessionCode'
    );
    expect(db.account).toHaveBeenCalledTimes(1);
    expect(db.account).toHaveBeenCalledWith(signupCodeAccount.uid);
    expect(db.verifyEmail).toHaveBeenCalledTimes(1);
    expect(db.verifyTokensWithMethod).toHaveBeenCalledTimes(1);
    expect(db.verifyTokensWithMethod).toHaveBeenCalledWith(
      'sessionTokenId',
      'email-2fa'
    );
    expect(fxaMailer.sendPostVerifyEmail).toHaveBeenCalledTimes(1);
    expect(gleanMock.registration.accountVerified).toHaveBeenCalledTimes(1);
    expect(gleanMock.registration.complete).toHaveBeenCalledTimes(1);
  });

  it('does not refresh the authentication event on an already-AAL2 session (no downgrade)', async () => {
    // `email-2fa` maps to AAL1. If an already-AAL2 session reaches verify_code,
    // refreshing the auth event here would lower its assurance level (now
    // load-bearing for auth_time), so the refresh must be skipped.
    setup({ emailVerified: true });
    request.auth.credentials.authenticatorAssuranceLevel = 2;
    const response = await runTest(route, request);
    expect(response).toEqual({});
    // The rest of the handler still runs; only the session-verify is skipped.
    expect(db.account).toHaveBeenCalledTimes(1);
    expect(db.verifyTokensWithMethod).not.toHaveBeenCalled();
  });

  it('should skip verify account and but still verify session with a valid code', async () => {
    setup({ emailVerified: true });
    const response = await runTest(route, request);
    expect(response).toEqual({});
    expect(db.account).toHaveBeenCalledTimes(1);
    expect(db.account).toHaveBeenCalledWith(signupCodeAccount.uid);
    expect(db.verifyEmail).not.toHaveBeenCalled();
    expect(db.verifyTokensWithMethod).toHaveBeenCalledTimes(1);
    expect(db.verifyTokensWithMethod).toHaveBeenCalledWith(
      'sessionTokenId',
      'email-2fa'
    );
    expect(push.notifyAccountUpdated).toHaveBeenCalledTimes(1);

    const args = request.emitMetricsEvent.mock.calls[1];
    expect(args[0]).toBe('account.confirmed');
    expect(args[1].uid).toBe(signupCodeAccount.uid);
    expect(gleanMock.login.verifyCodeConfirmed).toHaveBeenCalledTimes(1);
    expect(fxaMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(1);
    expect(authServerCacheRedis.set).toHaveBeenCalledWith(
      'newDeviceEmailSent:sessionTokenId',
      '1',
      'EX',
      300
    );
  });

  it('should succeed even if push notification fails', async () => {
    setup({ emailVerified: true });
    push.notifyAccountUpdated = jest.fn(() =>
      Promise.reject(new Error('push timeout'))
    );
    const routes = makeRoutes({
      log,
      config: {},
      db,
      mailer,
      push,
      customs,
      cadReminders,
      gleanMock,
    });
    route = getRoute(routes, '/session/verify_code');

    const response = await runTest(route, request);
    expect(response).toEqual({});
    expect(push.notifyAccountUpdated).toHaveBeenCalledTimes(1);
  });

  it('should fail for invalid code', async () => {
    request.payload.code =
      request.payload.code === '123123' ? '123122' : '123123';
    await expect(runTest(route, request)).rejects.toMatchObject({
      errno: 183,
      output: { statusCode: 400 },
    });
  });

  it('rejects a code built from the account emailCode for a verified account', async () => {
    setup({ emailVerified: true });
    request.payload.code = getExpectedOtpCode({}, signupCodeAccount.emailCode);
    await expect(runTest(route, request)).rejects.toMatchObject({
      errno: 183,
      output: { statusCode: 400 },
    });
    expect(db.verifyTokensWithMethod).not.toHaveBeenCalled();
  });

  it('rejects any code for a verified account when the session is already verified', async () => {
    setup({ emailVerified: true });
    request.auth.credentials.tokenVerificationId = null;
    request.payload.code = getExpectedOtpCode({}, signupCodeAccount.emailCode);
    await expect(runTest(route, request)).rejects.toMatchObject({
      errno: 183,
      output: { statusCode: 400 },
    });
    expect(db.verifyTokensWithMethod).not.toHaveBeenCalled();
  });

  it('should verify the account and send post verify email with old sync scope', async () => {
    request.payload = {
      code: expectedCode,
      scopes: ['https://identity.mozilla.com/apps/oldsync'],
    };
    await runTest(route, request);
    expect(db.verifyEmail).toHaveBeenCalledTimes(1);
    expect(db.verifyTokensWithMethod).toHaveBeenCalledTimes(1);
    expect(fxaMailer.sendPostVerifyEmail).toHaveBeenCalledTimes(1);
  });

  it('should verify the account and not send post verify email', async () => {
    request.payload = {
      code: expectedCode,
      scopes: [],
    };
    await runTest(route, request);
    expect(db.verifyEmail).toHaveBeenCalledTimes(1);
    expect(db.verifyTokensWithMethod).toHaveBeenCalledTimes(1);
    expect(fxaMailer.sendPostVerifyEmail).not.toHaveBeenCalled();
    expect(mailer.sendPostVerifyEmail).not.toHaveBeenCalled();
  });

  it('rejects with insufficientAal when a verified TOTP token exists', async () => {
    setup({ emailVerified: true });
    db.totpToken = jest.fn().mockResolvedValue({
      verified: true,
      enabled: true,
    });
    await expect(runTest(route, request)).rejects.toMatchObject({
      errno: error.ERRNO.INSUFFICIENT_AAL,
      output: { statusCode: 400 },
    });
    expect(db.verifyTokensWithMethod).not.toHaveBeenCalled();
  });

  it('still verifies when the TOTP token is unverified', async () => {
    setup({ emailVerified: true });
    db.totpToken = jest.fn().mockResolvedValue({
      verified: false,
      enabled: false,
    });
    const response = await runTest(route, request);
    expect(response).toEqual({});
    expect(db.verifyTokensWithMethod).toHaveBeenCalledWith(
      'sessionTokenId',
      'email-2fa'
    );
  });

  it('still verifies when the TOTP token is verified but disabled', async () => {
    setup({ emailVerified: true });
    db.totpToken = jest.fn().mockResolvedValue({
      verified: true,
      enabled: false,
    });
    const response = await runTest(route, request);
    expect(response).toEqual({});
    expect(db.verifyTokensWithMethod).toHaveBeenCalledWith(
      'sessionTokenId',
      'email-2fa'
    );
  });

  it('still verifies when there is no TOTP token', async () => {
    setup({ emailVerified: true });
    db.totpToken = jest.fn().mockRejectedValue(error.totpTokenNotFound());
    const response = await runTest(route, request);
    expect(response).toEqual({});
    expect(db.verifyTokensWithMethod).toHaveBeenCalledWith(
      'sessionTokenId',
      'email-2fa'
    );
  });

  it('still verifies signup confirmation when the primary email is unverified even with TOTP', async () => {
    // Default setup leaves the primary email unverified, exercising the
    // signup/confirmation branch that the isVerified conjunct must never gate.
    db.totpToken = jest.fn().mockResolvedValue({
      verified: true,
      enabled: true,
    });
    const response = await runTest(route, request);
    expect(response).toEqual({});
    expect(db.verifyTokensWithMethod).toHaveBeenCalledWith(
      'sessionTokenId',
      'email-2fa'
    );
  });
});

describe('/session/resend_code', () => {
  let route: any,
    request: any,
    log: any,
    db: any,
    mailer: any,
    fxaMailer: any,
    oauthClientInfo: any,
    push: any,
    customs: any;

  beforeEach(() => {
    db = mocks.mockDB({ ...signupCodeAccount });
    log = createMock<AuthLogger>();
    mailer = mocks.mockMailer();
    fxaMailer = installMockFxaMailer();
    oauthClientInfo = mocks.mockOAuthClientInfo();
    push = mocks.mockPush();
    customs = {
      check: jest.fn(),
      checkAuthenticated: jest.fn(),
    };
    const config = {};
    const routes = makeRoutes({ log, config, db, mailer, push, customs });
    route = getRoute(routes, '/session/resend_code');

    request = mocks.mockRequest({
      acceptLanguage: 'en-US',
      credentials: {
        ...signupCodeAccount,
        uaBrowser: 'Firefox',
        id: 'sessionTokenId',
      },
      log,
      location: {
        city: 'Mountain View',
        country: 'United States',
        countryCode: 'US',
        state: 'California',
        stateCode: 'CA',
      },
      timeZone: 'America/Los_Angeles',
      uaBrowser: 'Firefox',
    });
  });

  it('should resend the verification code email with unverified account', async () => {
    const response = await runTest(route, request);
    expect(response).toEqual({});
    expect(db.account).toHaveBeenCalledTimes(1);
    expect(fxaMailer.sendVerifyShortCodeEmail).toHaveBeenCalledTimes(1);

    const expectedCode = getExpectedOtpCode({}, signupCodeAccount.emailCode);
    const args = fxaMailer.sendVerifyShortCodeEmail.mock.calls[0][0];
    expect(args.acceptLanguage).toBe('en');
    expect(args.code).toBe(expectedCode);
    expect(args.location.city).toBe('Mountain View');
    expect(args.location.country).toBe('United States');
    expect(args.location.stateCode).toBe('CA');
    expect(args.timeZone).toBe('America/Los_Angeles');

    expect(customs.checkAuthenticated).toHaveBeenCalledWith(
      request,
      signupCodeAccount.uid,
      signupCodeAccount.email,
      'sendVerifyCode'
    );
  });

  it('should resend the verification code email with verified account', async () => {
    const verifiedAccount = {
      uid: 'foo',
      email: 'foo@example.org',
      primaryEmail: {
        isVerified: true,
        isPrimary: true,
        emailCode: 'abcdef',
      },
    };

    db.account = jest.fn(() => verifiedAccount);
    const response = await runTest(route, request);
    expect(response).toEqual({});
    expect(db.account).toHaveBeenCalledTimes(1);
    expect(oauthClientInfo.fetch).toHaveBeenCalledTimes(1);
    expect(fxaMailer.sendVerifyLoginCodeEmail).toHaveBeenCalledTimes(1);

    const expectedCode = getExpectedOtpCode(
      {},
      signupCodeAccount.tokenVerificationId
    );
    const args = fxaMailer.sendVerifyLoginCodeEmail.mock.calls[0];
    expect(args[0].code).toBe(expectedCode);
  });

  it('sends no code for a verified account when the session is already verified', async () => {
    db.account = jest.fn(() => ({
      uid: 'foo',
      email: 'foo@example.org',
      primaryEmail: { isVerified: true, isPrimary: true, emailCode: 'abcdef' },
    }));
    request.auth.credentials.tokenVerificationId = null;
    const response = await runTest(route, request);
    expect(response).toEqual({});
    expect(fxaMailer.sendVerifyLoginCodeEmail).not.toHaveBeenCalled();
    expect(fxaMailer.sendVerifyShortCodeEmail).not.toHaveBeenCalled();
  });
});

describe('session route validation', () => {
  let routes: any;
  beforeAll(() => {
    installMockFxaMailer();
    mocks.mockOAuthClientInfo();
    routes = makeRoutes({
      config: {
        smtp: { redirectDomain: 'example.com' },
        signinUnblock: { codeLength: 8 },
      },
    });
  });
  const options = (path: string) => getRoute(routes, path, 'POST').options;
  const statusResponse = () =>
    getRoute(routes, '/session/status', 'GET').options.response.schema;

  // Joi reference schemas for the parity checks.
  const unblockCode = Joi.string().regex(validators.BASE_36).length(8);
  const joiReauthQuery = Joi.object({
    keys: Joi.boolean().optional(),
    service: validators.service,
    verificationMethod: validators.verificationMethod.optional(),
  });
  const joiReauthPayload = Joi.object({
    email: validators.email().required(),
    authPW: validators.authPW,
    service: validators.service,
    redirectTo: validators.redirectTo('example.com').optional(),
    resume: Joi.string().optional(),
    reason: Joi.string().max(16).optional(),
    unblockCode: unblockCode.optional(),
    metricsContext: METRICS_CONTEXT_SCHEMA,
    originalLoginEmail: validators.email().optional(),
    verificationMethod: validators.verificationMethod.optional(),
    sendSigninVerificationEmail: Joi.boolean().optional(),
  });
  const joiDestroyPayload = Joi.object({
    customSessionTokenHandle: Joi.string()
      .min(64)
      .max(64)
      .regex(validators.HEX_STRING)
      .optional(),
  }).allow(null);
  const joiStatusResponse = Joi.object({
    state: Joi.string().required(),
    uid: Joi.string().regex(validators.HEX_STRING).required(),
    details: Joi.object({
      accountEmailVerified: Joi.boolean(),
      sessionVerificationMethod: Joi.string().allow(null),
      sessionVerified: Joi.boolean(),
      sessionVerificationMeetsMinimumAAL: Joi.boolean(),
      verified: Joi.boolean(),
    }),
  });
  const joiDuplicatePayload = Joi.object({
    reason: Joi.string().max(16).optional(),
  });
  const joiDuplicateResponse = Joi.object({
    uid: Joi.string().regex(validators.HEX_STRING).required(),
    sessionToken: Joi.string().regex(validators.HEX_STRING).required(),
    authAt: Joi.number().integer(),
    emailVerified: Joi.boolean(),
    sessionVerified: Joi.boolean(),
    verificationMethod: Joi.string().allow(null),
    verificationReason: Joi.string().allow(null),
    verified: Joi.boolean(),
  });
  const joiVerifyCodePayload = Joi.object({
    code: validators.DIGITS,
    service: validators.service,
    scopes: validators.scopes,
    marketingOptIn: Joi.boolean().optional(),
    newsletters: validators.newsletters,
    metricsContext: METRICS_CONTEXT_SCHEMA,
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

  it('uses the shared DTOs', () => {
    const reauth = options('/session/reauth');
    expect(reauth.validate.query.zodSchema).toBe(sessionReauthQuerySchema);
    expect(reauth.response.schema.zodSchema).toBe(sessionReauthResponseSchema);
    const verify = options('/session/verify_code');
    expect(verify.validate.payload.zodSchema).toBe(
      sessionVerifyCodeRequestSchema
    );
    expect(options('/session/destroy').validate.payload.zodSchema).toBe(
      sessionDestroyRequestSchema
    );
    expect(statusResponse().zodSchema).toBe(sessionStatusResponseSchema);
    const duplicate = options('/session/duplicate');
    expect(duplicate.validate.payload.zodSchema).toBe(
      sessionDuplicateRequestSchema
    );
    expect(duplicate.response.schema.zodSchema).toBe(
      sessionDuplicateResponseSchema
    );
    for (const path of ['/session/verify_code', '/session/resend_code']) {
      expect(options(path).response.schema.zodSchema).toBe(
        sessionVerifyCodeResponseSchema
      );
    }
  });

  it.each([
    {},
    { keys: 'true' },
    { keys: 'False' },
    { keys: '1' },
    { service: 'sync' },
    { service: '' },
    { verificationMethod: 'email-otp' },
    { verificationMethod: 'sms' },
    { other: 'x' },
  ])('/session/reauth query %p matches Joi', (query) => {
    const { validate } = options('/session/reauth');
    expect(zodResult(validate.query, query)).toEqual(
      joiResult(joiReauthQuery, query)
    );
  });

  const reauthBase = { email: 'user@example.com', authPW: 'a'.repeat(64) };
  it.each([
    {},
    { other: 'x' },
    { email: 'user@é' },
    { email: 'andrée@example.com' },
    { email: undefined },
    { authPW: 'a'.repeat(63) },
    { redirectTo: 'https://accounts.example.com/settings' },
    { redirectTo: 'https://evil.test/' },
    { redirectTo: 'not a url' },
    { redirectTo: '' },
    { resume: '' },
    { resume: 'abc' },
    { reason: 'r'.repeat(16) },
    { reason: 'r'.repeat(17) },
    { unblockCode: 'ABCD1234' },
    { unblockCode: 'abc' },
    { unblockCode: 'ABCD-123' },
    { metricsContext: { flowId: 'x' } },
    { originalLoginEmail: 'other@example.com' },
    { originalLoginEmail: 'bad' },
    { verificationMethod: 'totp-2fa' },
    { sendSigninVerificationEmail: false },
    {
      metricsContext: {
        flowId: 'a'.repeat(64),
        flowBeginTime: '1700000000000',
      },
      sendSigninVerificationEmail: 'false',
    },
    { metricsContext: { flowId: 'a'.repeat(64), flowBeginTime: 'abc' } },
    { metricsContext: { flowId: 'a'.repeat(64), flowBeginTime: '-5' } },
    { sendSigninVerificationEmail: 'False' },
    { sendSigninVerificationEmail: 'yes' },
  ])('/session/reauth payload %p matches Joi', (override) => {
    const { validate } = options('/session/reauth');
    const input = { ...reauthBase, ...override };
    expect(zodResult(validate.payload, input)).toEqual(
      joiResult(joiReauthPayload, input)
    );
  });

  it.each([
    {},
    { code: '123456' },
    { code: '12a' },
    { code: '' },
    { code: 123456 },
    { scopes: ['profile', 'https://identity.mozilla.com/apps/oldsync'] },
    { scopes: [''] },
    { scopes: ['bad!'] },
    { newsletters: ['mozilla-accounts'] },
    { newsletters: ['spam'] },
    { marketingOptIn: true },
    { marketingOptIn: 'true' },
    { marketingOptIn: 'TRUE' },
    { marketingOptIn: 'yes' },
    { service: 'sync', metricsContext: {} },
    { other: 'x' },
  ])('/session/verify_code payload %p matches Joi', (payload) => {
    const { validate } = options('/session/verify_code');
    expect(zodResult(validate.payload, payload)).toEqual(
      joiResult(joiVerifyCodePayload, payload)
    );
  });

  it.each([
    null,
    undefined,
    {},
    { customSessionTokenHandle: 'a'.repeat(64) },
    { customSessionTokenHandle: 'a'.repeat(63) },
    { customSessionTokenHandle: 'g'.repeat(64) },
    { customSessionTokenHandle: '' },
    { unknownKey: true },
  ])('/session/destroy payload %p matches Joi', (payload) => {
    const { validate } = options('/session/destroy');
    expect(zodResult(validate.payload, payload)).toEqual(
      joiResult(joiDestroyPayload, payload)
    );
  });

  const statusBase = {
    state: 'verified',
    uid: 'ab'.repeat(16),
    details: {
      accountEmailVerified: true,
      sessionVerificationMethod: null,
      sessionVerified: true,
      sessionVerificationMeetsMinimumAAL: true,
      verified: true,
    },
  };
  it.each([
    {},
    { state: '' },
    { state: undefined },
    { uid: 'xyz' },
    { details: undefined },
    { details: {} },
    { details: { ...statusBase.details, sessionVerificationMethod: 'email' } },
    { details: { ...statusBase.details, sessionVerificationMethod: '' } },
    { details: { ...statusBase.details, extra: 1 } },
    { extra: 1 },
  ])('/session/status response %p matches Joi', (override) => {
    const response = { ...statusBase, ...override };
    // Hapi validates responses without stripUnknown.
    const joi = joiStatusResponse.validate(response).error
      ? 'invalid'
      : response;
    expect(zodResult(statusResponse(), response)).toEqual(joi);
  });

  it.each([
    {},
    { reason: 'migration' },
    { reason: 'r'.repeat(16) },
    { reason: 'r'.repeat(17) },
    { reason: '' },
    { reason: 1 },
  ])('/session/duplicate payload %p matches Joi', (payload) => {
    const { validate } = options('/session/duplicate');
    expect(zodResult(validate.payload, payload)).toEqual(
      joiResult(joiDuplicatePayload, payload)
    );
  });

  const duplicateBase = {
    uid: 'ab'.repeat(16),
    sessionToken: 'cd'.repeat(32),
    authAt: 1700000000,
    emailVerified: true,
    sessionVerified: true,
    verified: true,
  };
  it.each([
    {},
    { verificationMethod: 'email', verificationReason: 'signup' },
    { verificationMethod: null, verificationReason: null },
    { verificationMethod: '' },
    { authAt: undefined, verified: undefined },
    { authAt: 1.5 },
    { uid: undefined },
    { sessionToken: 'xyz' },
    { extra: 1 },
  ])('/session/duplicate response %p matches Joi', (override) => {
    const response = { ...duplicateBase, ...override };
    const joi = joiDuplicateResponse.validate(response).error
      ? 'invalid'
      : response;
    expect(
      zodResult(options('/session/duplicate').response.schema, response)
    ).toEqual(joi);
  });
});
