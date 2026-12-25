/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { createMock, DeepMocked } from '@golevelup/ts-jest';
import { PasskeyService } from '@fxa/accounts/passkey';
import {
  accountCreateResponseSchema,
  accountEmailBounceStatusResponseSchema,
  accountEmailsResponseSchema,
  accountKeysResponseSchema,
  accountLoginResponseSchema,
  accountProfileResponseSchema,
  accountResponseSchema,
  accountStatusQuerySchema,
  accountStatusRequestSchema,
  accountStatusResponseSchema,
} from '@fxa/accounts/dto';
import { zodValidator } from './utils/zod';
import Joi from 'joi';
import { StatsD } from 'hot-shots';
import { AuthLogger as AuthLoggerType } from '../types';
import {
  installMockFxaMailer,
  uninstallMockFxaMailer,
} from '../../test/fixtures/fxa-mailer';

const mocks = require('../../test/mocks');
const { getRoute } = require('../../test/routes_helpers');
const validators = require('./validators');
const {
  DeleteAccountTasks,
  ReasonForDeletion,
} = require('@fxa/shared/cloud-tasks');

const crypto = require('crypto');
const dns = require('dns');
const { AppError: error } = require('@fxa/accounts/errors');
const log = require('../log');
const otplib = require('otplib');
const { Container } = require('typedi');
const { CapabilityService } = require('../payments/capability');
const { AccountEventsManager } = require('../account-events');
const { AccountDeleteManager } = require('../account-delete');
const { normalizeEmail } = require('@fxa/shared/email');
const {
  PlaySubscriptions,
} = require('../payments/iap/google-play/subscriptions');
const {
  AppStoreSubscriptions,
} = require('../payments/iap/apple-app-store/subscriptions');
const { deleteAccountIfUnverified } = require('./utils/account');
const { AppConfig, AuthLogger } = require('../types');
const defaultConfig = require('../../config').default.getProperties();
const { ProfileClient } = require('@fxa/profile/client');
const { RelyingPartyConfigurationManager } = require('@fxa/shared/cms');
const { OAuthClientInfoServiceName } = require('../senders/oauth_client_info');

const { FxaMailer } = require('../senders/fxa-mailer');
const { RecoveryPhoneService } = require('@fxa/accounts/recovery-phone');
const { BackupCodeManager } = require('@fxa/accounts/two-factor');

// Dynamic mock for @fxa/shared/db/mysql/legacy/models/auth — changed per-test via makeRoutes
// eslint-disable-next-line no-var
var fxaSharedDbModelsOverride: any = {};
jest.mock('@fxa/shared/db/mysql/legacy/models/auth', () => {
  const actual = jest.requireActual('@fxa/shared/db/mysql/legacy/models/auth');
  return new Proxy(actual, {
    get: (target: any, prop: string) =>
      fxaSharedDbModelsOverride && prop in fxaSharedDbModelsOverride
        ? fxaSharedDbModelsOverride[prop]
        : target[prop],
  });
});

// Don't mock utils/otp — let it use the real implementation so hasTotpToken
// delegates to db.totpToken and generateOtpCode uses real otplib

const glean = mocks.mockGlean();
const profile = mocks.mockProfile();
const statsd = createMock<StatsD>();

afterAll(() => uninstallMockFxaMailer());

const rpCmsConfig = {
  clientId: '00f00f',
  shared: {
    emailFromName: 'Testo Inc.',
    emailLogoUrl: 'http://img.exmpl.gg/logo.svg',
  },
  NewDeviceLoginEmail: {
    subject: 'You Logged In',
    headline: 'You Logged Into Product',
    description: 'It appears you logged in.',
  },
  VerifyShortCodeEmail: {
    subject: 'Verify Your Account',
    headline: 'Enter code to verify',
    description: 'Use code below and gogogo',
  },
};
const rpConfigManager = {
  fetchCMSData: jest
    .fn()
    .mockImplementation((clientId: string, entrypoint: string) => {
      if (clientId === '00f00f' && entrypoint === 'testo') {
        return Promise.resolve({
          relyingParties: [rpCmsConfig],
        });
      }
      return Promise.resolve({ relyingParties: [] });
    }),
};

const TEST_EMAIL = 'foo@gmail.com';
const MOCK_DISABLED_AT = 1_700_000_000_000;

function hexString(bytes: number) {
  return crypto.randomBytes(bytes).toString('hex');
}

let mockAccountQuickDelete = jest.fn().mockResolvedValue(undefined);
let mockAccountTasksDeleteAccount = jest.fn(async () => {});
const mockGetAccountCustomerByUid = jest.fn().mockResolvedValue({
  stripeCustomerId: 'customer123',
});

const mockAuthServerCacheRedis = {
  get: async () => null,
  del: async () => 0,
  set: jest.fn().mockResolvedValue('OK'),
};

const makeRoutes = function (options: any = {}, requireMocks: any = {}) {
  Container.set(CapabilityService, options.capabilityService || {});
  const config = options.config || {};
  config.oauth = config.oauth || {};
  config.verifierVersion = config.verifierVersion || 0;
  config.smtp = config.smtp || {};
  config.lastAccessTimeUpdates = {};
  config.signinConfirmation = config.signinConfirmation || {};
  config.signinUnblock = config.signinUnblock || {};
  config.secondaryEmail = config.secondaryEmail || {};
  config.authFirestore = config.authFirestore || {};
  config.securityHistory = config.securityHistory || {};
  config.gleanMetrics = config.gleanMetrics || defaultConfig.gleanMetrics;
  config.cloudTasks = mocks.mockCloudTasksConfig;
  config.accountDestroy = defaultConfig.accountDestroy;

  const log = options.log || createMock<AuthLoggerType>();
  Container.set(AuthLogger, log);

  Container.set(AppConfig, config);
  Container.set(
    AccountEventsManager,
    options.mockAccountEventsManager || new AccountEventsManager()
  );
  Container.set(RelyingPartyConfigurationManager, rpConfigManager);

  const mailer = options.mailer || {};
  const cadReminders = options.cadReminders || mocks.mockCadReminders();
  const Password =
    options.Password || require('../crypto/password')(log, config);
  const db = options.db || mocks.mockDB();
  const customs = options.customs || {
    check: () => Promise.resolve(true),
    checkAuthenticated: () => Promise.resolve(true),
  };
  // Set up @fxa/shared/db/mysql/legacy/models/auth mock with per-call overrides
  fxaSharedDbModelsOverride = {
    getAccountCustomerByUid: mockGetAccountCustomerByUid,
    EmailBlocklist: { findMatchingRegex: jest.fn().mockResolvedValue(null) },
    DomainBlocklist: { findMatchingDomain: jest.fn().mockResolvedValue(null) },
    ...((requireMocks || {})['@fxa/shared/db/mysql/legacy/models/auth'] || {}),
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
      glean,
      statsd
    );
  if (options.checkPassword) {
    signinUtils.checkPassword = options.checkPassword;
  }
  const push = options.push || require('../push')(log, db, {});
  const verificationReminders =
    options.verificationReminders || mocks.mockVerificationReminders();
  const subscriptionAccountReminders =
    options.subscriptionAccountReminders || mocks.mockVerificationReminders();
  const { accountRoutes } = require('./account');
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
  const pushbox = options.pushbox || {
    deleteAccount: jest.fn().mockResolvedValue(undefined),
  };
  const oauthDb = {
    removeTokensAndCodes: () => {},
    removePublicAndCanGrantTokens: () => {},
    ...(options.oauth || {}),
  };

  mockAccountTasksDeleteAccount = jest.fn().mockResolvedValue(undefined);
  const accountTasks = {
    deleteAccount: mockAccountTasksDeleteAccount,
  };
  Container.set(DeleteAccountTasks, accountTasks);

  const accountManagerMock = new AccountDeleteManager({
    fxaDb: db,
    oauthDb,
    config,
    push,
    pushbox,
  });
  mockAccountQuickDelete = jest.fn(async () => {
    return {};
  });
  accountManagerMock.quickDelete = mockAccountQuickDelete;
  Container.set(AccountDeleteManager, accountManagerMock);

  Container.set(ProfileClient, profile);
  Container.set(BackupCodeManager, {
    getCountForUserId: jest.fn().mockResolvedValue(0),
  });
  Container.set(RecoveryPhoneService, {
    hasConfirmedMasked: jest.fn().mockResolvedValue({ exists: false }),
    available: jest.fn().mockResolvedValue(false),
  });

  const authServerCacheRedis =
    options.authServerCacheRedis || mockAuthServerCacheRedis;

  return accountRoutes(
    log,
    db,
    mailer,
    Password,
    config,
    customs,
    signinUtils,
    signupUtils,
    push,
    verificationReminders,
    subscriptionAccountReminders,
    oauthDb,
    options.stripeHelper,
    pushbox,
    glean,
    authServerCacheRedis,
    statsd
  );
};

function runTest(route: any, request: any, assertions?: any) {
  return new Promise((resolve, reject) => {
    try {
      return route.handler(request).then(resolve, reject);
    } catch (err) {
      reject(err);
    }
  }).then(assertions);
}

describe('/account/reset', () => {
  let uid: any,
    mockLog: any,
    mockMetricsContext: any,
    mockRequest: any,
    keyFetchTokenId: any,
    sessionTokenId: any,
    mockDB: any,
    mockCustoms: any,
    mockPush: any,
    accountRoutes: any,
    route: any,
    clientAddress: any,
    mailer: any,
    fxaMailer: any,
    oauth: any,
    mockPasskeyService: DeepMocked<PasskeyService>;

  beforeEach(() => {
    uid = crypto.randomBytes(16).toString('hex');
    mockPasskeyService = createMock<PasskeyService>();
    mockPasskeyService.hasPasskeyWraps.mockResolvedValue(false);
    Container.set(PasskeyService, mockPasskeyService);
    mockLog = createMock<AuthLoggerType>();
    mockMetricsContext = mocks.mockMetricsContext();
    mockRequest = mocks.mockRequest({
      credentials: {
        uid: uid,
      },
      log: mockLog,
      metricsContext: mockMetricsContext,
      payload: {
        authPW: hexString(32),
        sessionToken: true,
        metricsContext: {
          flowBeginTime: Date.now(),
          flowId:
            '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef',
        },
      },
      query: {
        keys: 'true',
      },
      uaBrowser: 'Firefox',
      uaBrowserVersion: '57',
      uaOS: 'Mac OS X',
      uaOSVersion: '10.11',
    });
    keyFetchTokenId = hexString(16);
    sessionTokenId = hexString(16);
    mockDB = mocks.mockDB({
      uid: uid,
      email: TEST_EMAIL,
      emailVerified: true,
      keyFetchTokenId: keyFetchTokenId,
      sessionTokenId: sessionTokenId,
      wrapWrapKb: hexString(32),
    });
    mockCustoms = mocks.mockCustoms();
    mockPush = mocks.mockPush();
    mailer = mocks.mockMailer();
    fxaMailer = installMockFxaMailer();
    mocks.mockOAuthClientInfo();
    oauth = { removeTokensAndCodes: jest.fn() };
    accountRoutes = makeRoutes({
      config: {
        securityHistory: {
          enabled: true,
        },
      },
      customs: mockCustoms,
      db: mockDB,
      log: mockLog,
      push: mockPush,
      mailer,
      oauth,
    });
    route = getRoute(accountRoutes, '/account/reset');

    clientAddress = mockRequest.app.clientAddress;
    glean.resetPassword.accountReset.mockReset();
    glean.resetPassword.createNewSuccess.mockReset();
    glean.resetPassword.recoveryKeyCreatePasswordSuccess.mockReset();
  });

  afterEach(() => {
    Container.remove(PasskeyService);
  });

  describe('reset account with account recovery key', () => {
    let res: any;
    beforeEach(() => {
      mockRequest.payload.wrapKb = hexString(32);
      mockRequest.payload.recoveryKeyId = hexString(16);
      return runTest(route, mockRequest, (result: any) => (res = result));
    });

    it('should return response', () => {
      expect(res.sessionToken).toBeTruthy();
      expect(res.keyFetchToken).toBeTruthy();
    });

    it('should have checked for account recovery key', () => {
      expect(mockDB.getRecoveryKey).toHaveBeenCalledTimes(1);
      expect(mockDB.getRecoveryKey).toHaveBeenNthCalledWith(
        1,
        uid,
        mockRequest.payload.recoveryKeyId
      );
    });

    it('should have reset account with account recovery key', () => {
      expect(mockDB.resetAccount).toHaveBeenCalledTimes(1);
      expect(mockDB.createKeyFetchToken).toHaveBeenCalledTimes(1);
      const args = mockDB.createKeyFetchToken.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0].uid).toBe(uid);
      expect(args[0].wrapKb).toBe(mockRequest.payload.wrapKb);
    });

    it('should have deleted account recovery key', () => {
      expect(mockDB.deleteRecoveryKey).toHaveBeenCalledTimes(1);
      expect(mockDB.deleteRecoveryKey).toHaveBeenNthCalledWith(1, uid);
    });

    it('called mailer.sendPasswordResetAccountRecoveryEmail correctly', () => {
      expect(
        fxaMailer.sendPasswordResetAccountRecoveryEmail
      ).toHaveBeenCalledTimes(1);
      expect(
        fxaMailer.sendPasswordResetAccountRecoveryEmail
      ).toHaveBeenNthCalledWith(1, expect.objectContaining({ to: TEST_EMAIL }));
    });

    it('should have removed oauth tokens', () => {
      expect(oauth.removeTokensAndCodes).toHaveBeenCalledTimes(1);
      expect(oauth.removeTokensAndCodes).toHaveBeenCalledWith(uid);
    });

    it('should have reset custom server', () => {
      expect(mockCustoms.reset).toHaveBeenCalledTimes(1);
    });

    it('should have recorded security event', () => {
      expect(mockDB.securityEvent).toHaveBeenCalledTimes(1);
      expect(mockDB.securityEvent).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({
          uid,
          ipAddr: clientAddress,
          name: 'account.reset',
        })
      );
    });

    it('should have emitted metrics', () => {
      expect(mockLog.activityEvent).toHaveBeenCalledTimes(1);
      expect(mockLog.activityEvent).toHaveBeenNthCalledWith(1, {
        country: 'United States',
        event: 'account.reset',
        region: 'California',
        service: undefined,
        userAgent: 'test user-agent',
        uid: uid,
        sigsciRequestId: 'test-sigsci-id',
        clientJa4: 'test-ja4',
      });

      expect(mockMetricsContext.validate).toHaveBeenCalledTimes(0);
      expect(mockMetricsContext.setFlowCompleteSignal).toHaveBeenCalledTimes(0);
      expect(mockMetricsContext.propagate).toHaveBeenCalledTimes(2);
      expect(
        glean.resetPassword.recoveryKeyCreatePasswordSuccess
      ).toHaveBeenCalledTimes(1);
      expect(
        glean.resetPassword.recoveryKeyCreatePasswordSuccess
      ).toHaveBeenCalledWith(mockRequest, {
        uid,
      });
    });

    it('should have created session', () => {
      expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
      const args = mockDB.createSessionToken.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0].uaBrowser).toBe('Firefox');
      expect(args[0].uaBrowserVersion).toBe('57');
      expect(args[0].uaOS).toBe('Mac OS X');
      expect(args[0].uaOSVersion).toBe('10.11');
      expect(args[0].uaDeviceType).toBeNull();
      expect(args[0].uaFormFactor).toBeNull();

      // Token is not verified with TOTP-2FA method (AAL2) if account does not have TOTP
      expect(mockDB.verifyTokensWithMethod).toHaveBeenCalledTimes(0);
    });
  });

  describe('passkey wraps', () => {
    const securityEventNames = () =>
      mockDB.securityEvent.mock.calls.map(([event]: any) => event.name);

    beforeEach(() => {
      mockPasskeyService.hasPasskeyWraps.mockResolvedValue(true);
    });

    it('records no wrap_invalidated when a recovery key keeps kB', async () => {
      mockRequest.payload.wrapKb = hexString(32);
      mockRequest.payload.recoveryKeyId = hexString(16);

      await runTest(route, mockRequest);

      expect(mockPasskeyService.hasPasskeyWraps).not.toHaveBeenCalled();
      expect(securityEventNames()).toEqual(['account.reset']);
    });

    it('records no wrap_invalidated when no passkey has a wrap', async () => {
      mockPasskeyService.hasPasskeyWraps.mockResolvedValue(false);

      await runTest(route, mockRequest);

      expect(securityEventNames()).toEqual(['account.reset']);
    });

    it('records wrap_invalidated when kB changes and a passkey had a wrap', async () => {
      await runTest(route, mockRequest);

      expect(mockPasskeyService.hasPasskeyWraps).toHaveBeenCalledWith(uid);
      expect(securityEventNames()).toEqual([
        'account.passkey.wrap_invalidated',
        'account.reset',
      ]);
    });

    it('still resets, logging the error, when the passkey lookup fails', async () => {
      const err = new Error('db is down');
      mockPasskeyService.hasPasskeyWraps.mockRejectedValue(err);

      const res: any = await runTest(route, mockRequest);

      expect(res.sessionToken).toBeTruthy();
      expect(mockDB.resetAccount).toHaveBeenCalledTimes(1);
      expect(mockLog.error).toHaveBeenCalledWith(
        'Account.reset.hasPasskeyWraps',
        { err }
      );
      expect(securityEventNames()).toEqual(['account.reset']);
    });

    it('still resets, logging the error, when the wrap_invalidated write fails', async () => {
      const err = new Error('statsd is down');
      const recordSecurityEvent = jest.fn((_db: any, { name }: any) =>
        name === 'account.passkey.wrap_invalidated'
          ? Promise.reject(err)
          : Promise.resolve()
      );
      Container.set(AccountEventsManager, { recordSecurityEvent });

      const res: any = await runTest(route, mockRequest);

      expect(res.sessionToken).toBeTruthy();
      expect(mockLog.error).toHaveBeenCalledWith(
        'Account.reset.wrapInvalidated',
        { err }
      );
      expect(recordSecurityEvent.mock.calls.map(([, e]) => e.name)).toEqual([
        'account.passkey.wrap_invalidated',
        'account.reset',
      ]);
    });
  });

  describe('reset account with account recovery key, TOTP enabled', () => {
    let res: any;
    beforeEach(() => {
      mockDB.totpToken = jest.fn(() => {
        return Promise.resolve({
          verified: true,
          enabled: true,
        });
      });
      mockRequest.payload.wrapKb = hexString(32);
      mockRequest.payload.recoveryKeyId = hexString(16);
      return runTest(route, mockRequest, (result: any) => (res = result));
    });

    it('should return response', () => {
      expect(res.sessionToken).toBeTruthy();
      expect(res.keyFetchToken).toBeTruthy();
    });

    it('should verify token with TOTP-2FA method (AAL2) if account has TOTP', () => {
      expect(mockDB.verifyTokensWithMethod).toHaveBeenCalledTimes(1);
      expect(mockDB.verifyTokensWithMethod).toHaveBeenNthCalledWith(
        1,
        expect.anything(),
        'totp-2fa'
      );
    });
  });

  describe('reset account with a disabled (unconfirmed) account recovery key', () => {
    beforeEach(() => {
      // A disabled key must not satisfy 2FA during reset: db.getRecoveryKey
      // rejects it as if it were missing.
      mockDB.getRecoveryKey = jest.fn(() =>
        Promise.reject(error.recoveryKeyNotFound())
      );
      mockRequest.payload.wrapKb = hexString(32);
      mockRequest.payload.recoveryKeyId = hexString(16);
    });

    it('rejects with recoveryKeyNotFound and does not reset the account', async () => {
      await expect(runTest(route, mockRequest)).rejects.toMatchObject({
        errno: error.recoveryKeyNotFound().errno,
      });
      expect(mockDB.resetAccount).not.toHaveBeenCalled();
    });
  });

  describe('reset account with an already-consumed account reset token', () => {
    beforeEach(() => {
      mockDB.consumeAccountResetToken = jest.fn(() =>
        Promise.reject(error.invalidToken())
      );
    });

    it('rejects with invalidToken', async () => {
      await expect(runTest(route, mockRequest)).rejects.toMatchObject({
        errno: error.invalidToken().errno,
      });
    });
  });

  describe('reset account with account recovery key, isFirefoxMobileClient=true', () => {
    beforeEach(() => {
      mockRequest.payload.wrapKb = hexString(32);
      mockRequest.payload.recoveryKeyId = hexString(16);
      mockRequest.payload.isFirefoxMobileClient = true;
      return runTest(route, mockRequest);
    });

    it('called mailer.sendPasswordResetWithRecoveryKeyPromptEmail correctly', () => {
      expect(
        fxaMailer.sendPasswordResetWithRecoveryKeyPromptEmail
      ).toHaveBeenCalledTimes(1);
      expect(
        fxaMailer.sendPasswordResetWithRecoveryKeyPromptEmail
      ).toHaveBeenNthCalledWith(1, expect.objectContaining({ to: TEST_EMAIL }));
    });
  });

  describe('reset account with verified totp', () => {
    let res: any;
    beforeEach(() => {
      mockDB.totpToken = jest.fn(() => {
        return Promise.resolve({
          verified: true,
          enabled: true,
        });
      });
      mockRequest.auth.credentials.verificationMethod = 2; // Token has been verified
      return runTest(route, mockRequest, (result: any) => (res = result));
    });

    it('should return response', () => {
      expect(res.sessionToken).toBeTruthy();
      expect(res.keyFetchToken).toBeTruthy();
      expect(res.emailVerified).toBe(true);
      expect(res.sessionVerified).toBe(true);
      expect(res.verificationMethod).toBeUndefined();
    });

    it('should have created verified sessionToken', () => {
      expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
      const args = mockDB.createSessionToken.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0].tokenVerificationId).toBeFalsy();
    });

    it('should have created verified keyFetchToken', () => {
      expect(mockDB.createKeyFetchToken).toHaveBeenCalledTimes(1);
      const args = mockDB.createKeyFetchToken.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0].tokenVerificationId).toBeFalsy();
    });
  });

  describe('reset account with TOTP recovery code', () => {
    beforeEach(() => {
      mockDB.totpToken = jest.fn(() => {
        return Promise.resolve({
          verified: true,
          enabled: true,
        });
      });
      mockRequest.auth.credentials.verificationMethod = 3;
      return runTest(route, mockRequest);
    });

    it('should have created a sessionToken with the copied verification method', () => {
      expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
      const args = mockDB.createSessionToken.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0].tokenVerificationId).toBeFalsy();
      expect(mockDB.verifyTokensWithMethod).toHaveBeenCalledTimes(1);
      const updateArgs = mockDB.verifyTokensWithMethod.mock.calls[0];
      expect(updateArgs[1]).toBe(
        mockRequest.auth.credentials.verificationMethod
      );
    });
  });

  describe('reset account with unverified totp', () => {
    it('should fail with unverified session', async () => {
      mockDB.totpToken = jest.fn(() => {
        return Promise.resolve({
          verified: true,
          enabled: true,
        });
      });
      await expect(runTest(route, mockRequest)).rejects.toMatchObject({
        errno: 138,
      });
    });
  });

  describe('reset account without account recovery key', () => {
    it('sends the password reset email', async () => {
      await runTest(route, mockRequest);

      expect(fxaMailer.sendPasswordResetEmail).toHaveBeenCalledTimes(1);
      expect(fxaMailer.sendPasswordResetEmail).toHaveBeenCalledWith(
        expect.objectContaining({ to: TEST_EMAIL, uid })
      );
      expect(
        fxaMailer.sendPasswordResetWithRecoveryKeyPromptEmail
      ).not.toHaveBeenCalled();
      expect(
        fxaMailer.sendPasswordResetAccountRecoveryEmail
      ).not.toHaveBeenCalled();
    });

    it('resolves and logs the error when the password reset email fails', async () => {
      const err = new Error('mailer down');
      fxaMailer.sendPasswordResetEmail.mockRejectedValueOnce(err);

      await runTest(route, mockRequest);

      expect(mockDB.resetAccount).toHaveBeenCalledTimes(1);
      expect(mockLog.error).toHaveBeenCalledWith(
        'mailer.sendPasswordResetEmail',
        { err }
      );
    });

    it('sends the recovery key prompt email when includeRecoveryKeyPrompt is true', async () => {
      mockRequest.payload.includeRecoveryKeyPrompt = true;
      await runTest(route, mockRequest);

      expect(
        fxaMailer.sendPasswordResetWithRecoveryKeyPromptEmail
      ).toHaveBeenCalledTimes(1);
      expect(
        fxaMailer.sendPasswordResetWithRecoveryKeyPromptEmail
      ).toHaveBeenCalledWith(expect.objectContaining({ to: TEST_EMAIL, uid }));
      expect(fxaMailer.sendPasswordResetEmail).not.toHaveBeenCalled();
    });
  });

  it('should reset account', () => {
    return runTest(route, mockRequest, (res: any) => {
      expect(mockDB.resetAccount).toHaveBeenCalledTimes(1);

      expect(mockPush.notifyPasswordReset).toHaveBeenCalledTimes(1);
      expect(mockPush.notifyPasswordReset).toHaveBeenNthCalledWith(
        1,
        uid,
        expect.anything()
      );

      expect(mockDB.account).toHaveBeenCalledTimes(1);
      expect(mockCustoms.reset).toHaveBeenCalledTimes(1);

      expect(mockLog.activityEvent).toHaveBeenCalledTimes(1);
      expect(glean.resetPassword.accountReset).toHaveBeenCalledTimes(1);
      expect(glean.resetPassword.accountReset).toHaveBeenCalledWith(
        mockRequest,
        {
          uid,
        }
      );
      expect(glean.resetPassword.createNewSuccess).toHaveBeenCalledTimes(1);
      expect(glean.resetPassword.createNewSuccess).toHaveBeenCalledWith(
        mockRequest,
        {
          uid,
        }
      );
      expect(mockLog.activityEvent).toHaveBeenNthCalledWith(1, {
        country: 'United States',
        event: 'account.reset',
        region: 'California',
        service: undefined,
        userAgent: 'test user-agent',
        uid: uid,
        sigsciRequestId: 'test-sigsci-id',
        clientJa4: 'test-ja4',
      });

      expect(mockDB.securityEvent).toHaveBeenCalledTimes(1);
      expect(mockDB.securityEvent).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({
          uid,
          ipAddr: clientAddress,
          name: 'account.reset',
        })
      );

      expect(mockMetricsContext.validate).toHaveBeenCalledTimes(0);
      expect(mockMetricsContext.setFlowCompleteSignal).toHaveBeenCalledTimes(0);

      expect(mockMetricsContext.propagate).toHaveBeenCalledTimes(2);

      let args: any = mockMetricsContext.propagate.mock.calls[0];
      expect(args).toHaveLength(2);
      expect(args[0].uid).toBe(uid);
      expect(args[1].uid).toBe(uid);
      expect(args[1].id).toBe(sessionTokenId);

      args = mockMetricsContext.propagate.mock.calls[1];
      expect(args).toHaveLength(2);
      expect(args[0].uid).toBe(uid);
      expect(args[1].uid).toBe(uid);
      expect(args[1].id).toBe(keyFetchTokenId);

      expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
      args = mockDB.createSessionToken.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0].tokenVerificationId).toBeNull();
      expect(args[0].uaBrowser).toBe('Firefox');
      expect(args[0].uaBrowserVersion).toBe('57');
      expect(args[0].uaOS).toBe('Mac OS X');
      expect(args[0].uaOSVersion).toBe('10.11');
      expect(args[0].uaDeviceType).toBeNull();
      expect(args[0].uaFormFactor).toBeNull();
    });
  });
});

describe('deleteAccountIfUnverified', () => {
  const uid = crypto.randomBytes(16).toString('hex');
  const mockDB = mocks.mockDB({
    email: TEST_EMAIL,
    uid,
  });
  const mockLog = {
    info: () => {},
  };
  const mockRequest = mocks.mockRequest({
    payload: {
      email: TEST_EMAIL,
      metricsContext: {},
    },
  });

  const mockConfig: any = {};
  mockConfig.oauth = {};
  mockConfig.signinConfirmation = {};
  mockConfig.signinConfirmation.skipForEmailRegex = /^$/;
  const emailRecord: any = {
    isPrimary: true,
    isVerified: false,
  };
  mockDB.getSecondaryEmail = jest.fn(async () => Promise.resolve(emailRecord));
  beforeEach(() => {
    mockDB.deleteAccount = jest.fn(async () => Promise.resolve());
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });
  it('refuses to replace a disabled account with ACCOUNT_EXISTS', async () => {
    mockDB.accountDisabledAt.mockResolvedValueOnce(MOCK_DISABLED_AT);
    const mockStripeHelper = {
      hasActiveSubscription: async () => Promise.resolve(false),
    };

    await expect(
      deleteAccountIfUnverified(
        mockDB,
        mockStripeHelper,
        mockLog,
        mockRequest,
        TEST_EMAIL
      )
    ).rejects.toMatchObject({ errno: error.ERRNO.ACCOUNT_EXISTS });
  });

  it('should delete an unverified account with no linked Stripe account', async () => {
    const mockStripeHelper = {
      hasActiveSubscription: async () => Promise.resolve(false),
    };

    await deleteAccountIfUnverified(
      mockDB,
      mockStripeHelper,
      mockLog,
      mockRequest,
      TEST_EMAIL
    );
    expect(mockDB.deleteAccount).toHaveBeenCalledWith(
      expect.objectContaining(emailRecord),
      ReasonForDeletion.AccountRecreated
    );
  });
  it('should not delete an unverified account with a linked Stripe account and return early', async () => {
    const mockStripeHelper = {
      hasActiveSubscription: async () => Promise.resolve(true),
    };
    let failed = false;
    try {
      await deleteAccountIfUnverified(
        mockDB,
        mockStripeHelper,
        mockLog,
        mockRequest,
        TEST_EMAIL
      );
    } catch (err: any) {
      failed = true;
      expect(err.errno).toBe(error.ERRNO.ACCOUNT_EXISTS);
    }
    expect(failed).toBe(true);
    expect(mockDB.deleteAccount).not.toHaveBeenCalled();
  });
  it('should delete a Stripe customer with no subscriptions', async () => {
    const mockStripeHelper = {
      hasActiveSubscription: async () => Promise.resolve(false),
      removeCustomer: jest.fn().mockResolvedValue(undefined),
    };

    await deleteAccountIfUnverified(
      mockDB,
      mockStripeHelper,
      mockLog,
      mockRequest,
      TEST_EMAIL
    );
    expect(mockStripeHelper.removeCustomer).toHaveBeenCalledTimes(1);
    expect(mockStripeHelper.removeCustomer).toHaveBeenCalledWith(
      emailRecord.uid
    );
  });
  it('should report to Sentry when a Stripe customer deletion fails', async () => {
    const stripeError = new Error('no good');
    const mockStripeHelper = {
      hasActiveSubscription: async () => Promise.resolve(false),
      removeCustomer: jest.fn(() => {
        throw stripeError;
      }),
    };
    const sentryModule = require('../sentry');
    jest.spyOn(sentryModule, 'reportSentryError').mockReturnValue({});
    try {
      await deleteAccountIfUnverified(
        mockDB,
        mockStripeHelper,
        mockLog,
        mockRequest,
        TEST_EMAIL
      );
      expect(mockStripeHelper.removeCustomer).toHaveBeenCalledTimes(1);
      expect(mockStripeHelper.removeCustomer).toHaveBeenCalledWith(
        emailRecord.uid
      );
      expect(sentryModule.reportSentryError).toHaveBeenCalledTimes(1);
      expect(sentryModule.reportSentryError).toHaveBeenCalledWith(
        stripeError,
        mockRequest
      );
    } catch (e) {
      throw new Error('should not have re-thrown');
    }
    (sentryModule.reportSentryError as jest.Mock).mockRestore();
  });
});

describe('/account/create', () => {
  beforeEach(() => {
    profile.deleteCache.mockClear();
  });
  afterEach(() => {
    glean.registration.accountCreated.mockReset();
    glean.registration.confirmationEmailSent.mockReset();
  });

  function setup(
    extraConfig?: any,
    mockRequestOptsCb?: any,
    makeRoutesOptions: any = {}
  ) {
    const config = {
      securityHistory: {
        enabled: true,
      },
      ...extraConfig,
    };
    const mockLog = log('ERROR', 'test');
    mockLog.activityEvent = jest.fn(() => {
      return Promise.resolve();
    });
    mockLog.flowEvent = jest.fn(() => {
      return Promise.resolve();
    });
    mockLog.error = jest.fn();
    mockLog.notifier.send = jest.fn();

    const mockMetricsContext = mocks.mockMetricsContext();
    const defaultMockRequestOpts = {
      locale: 'en-GB',
      log: mockLog,
      metricsContext: mockMetricsContext,
      payload: {
        email: TEST_EMAIL,
        authPW: hexString(32),
        service: 'sync',
        metricsContext: {
          deviceId: '20a11921ee094629aafdea72cc973c27',
          entrypoint: 'blee',
          entrypointExperiment: 'exp',
          entrypointVariation: 'var',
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
        keys: 'true',
      },
      uaBrowser: 'Firefox Mobile',
      uaBrowserVersion: '9',
      uaOS: 'iOS',
      uaOSVersion: '11',
      uaDeviceType: 'tablet',
      uaFormFactor: 'iPad',
    };
    const mockRequestOpts = mockRequestOptsCb
      ? mockRequestOptsCb(defaultMockRequestOpts)
      : defaultMockRequestOpts;
    const mockRequest = mocks.mockRequest(mockRequestOpts);
    const clientAddress = mockRequest.app.clientAddress;
    const emailCode = hexString(16);
    const keyFetchTokenId = hexString(16);
    const sessionTokenId = hexString(16);
    const uid = crypto.randomBytes(16).toString('hex');
    const mockDB = mocks.mockDB(
      {
        email: TEST_EMAIL,
        emailCode: emailCode,
        emailVerified: false,
        locale: 'en',
        keyFetchTokenId: keyFetchTokenId,
        sessionTokenId: sessionTokenId,
        uaBrowser: 'Firefox',
        uaBrowserVersion: 52,
        uaOS: 'Mac OS X',
        uaOSVersion: '10.10',
        uid: uid,
        wrapWrapKb: 'wibble',
      },
      {
        emailRecord: error.unknownAccount(),
      }
    );
    const mockMailer = mocks.mockMailer();
    const mockFxaMailer = installMockFxaMailer();
    const mockPush = mocks.mockPush();
    const verificationReminders = mocks.mockVerificationReminders();
    const subscriptionAccountReminders = mocks.mockVerificationReminders();
    const accountRoutes = makeRoutes({
      config,
      db: mockDB,
      log: mockLog,
      mailer: mockMailer,
      Password: function () {
        return {
          unwrap: function () {
            return Promise.resolve('wibble');
          },
          verifyHash: function () {
            return Promise.resolve('wibble');
          },
        };
      },
      push: mockPush,
      verificationReminders,
      subscriptionAccountReminders,
      ...makeRoutesOptions,
    });
    const route = getRoute(accountRoutes, '/account/create');

    return {
      config,
      clientAddress,
      emailCode,
      keyFetchTokenId,
      mockDB,
      mockLog,
      mockMailer,
      mockMetricsContext: mockRequestOpts.metricsContext,
      mockRequest,
      route,
      sessionTokenId,
      uid,
      verificationReminders,
      subscriptionAccountReminders,
      mockFxaMailer,
    };
  }

  it('should create a sync account', () => {
    const {
      clientAddress,
      emailCode,
      keyFetchTokenId,
      mockDB,
      mockLog,
      mockMetricsContext,
      mockRequest,
      route,
      sessionTokenId,
      uid,
      verificationReminders,
      mockFxaMailer,
    } = setup();

    const now = Date.now();
    jest.useFakeTimers();
    jest.setSystemTime(now);

    return runTest(route, mockRequest, () => {
      expect(mockDB.createAccount).toHaveBeenCalledTimes(1);

      expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
      let args = mockDB.createSessionToken.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0].uaBrowser).toBe('Firefox Mobile');
      expect(args[0].uaBrowserVersion).toBe('9');
      expect(args[0].uaOS).toBe('iOS');
      expect(args[0].uaOSVersion).toBe('11');
      expect(args[0].uaDeviceType).toBe('tablet');
      expect(args[0].uaFormFactor).toBe('iPad');

      // New accounts are always unverified, and the session stays unverified
      // until the user confirms with the emailed code.
      const accountArgs = mockDB.createAccount.mock.calls[0][0];
      expect(accountArgs.emailVerified).toBe(false);
      expect(args[0].tokenVerificationId).toBe(accountArgs.emailCode);

      expect(mockLog.notifier.send).toHaveBeenCalledTimes(2);
      let eventData = mockLog.notifier.send.mock.calls[0][0];
      expect(eventData.event).toBe('login');
      expect(eventData.data.service).toBe('sync');
      expect(eventData.data.email).toBe(TEST_EMAIL);
      expect(eventData.data.userAgent).toBe('test user-agent');
      expect(eventData.data.country).toBe('United States');
      expect(eventData.data.countryCode).toBe('US');
      expect(eventData.data.ts).toBeTruthy();
      expect(eventData.data.metricsContext).toEqual({
        entrypoint: 'blee',
        entrypoint_experiment: 'exp',
        entrypoint_variation: 'var',
        flowBeginTime: mockRequest.payload.metricsContext.flowBeginTime,
        flowCompleteSignal: 'account.signed',
        flowType: undefined,
        flow_id: mockRequest.payload.metricsContext.flowId,
        flow_time: now - mockRequest.payload.metricsContext.flowBeginTime,
        product_id: undefined,
        plan_id: undefined,
        time: now,
        utm_campaign: 'utm campaign',
        utm_content: 'utm content',
        utm_medium: 'utm medium',
        utm_source: 'utm source',
        utm_term: 'utm term',
      });

      expect(profile.deleteCache).toHaveBeenCalledTimes(1);
      expect(profile.deleteCache).toHaveBeenNthCalledWith(1, uid);

      eventData = mockLog.notifier.send.mock.calls[1][0];
      expect(eventData.event).toBe('profileDataChange');
      expect(eventData.data.uid).toBe(uid);

      expect(mockLog.activityEvent).toHaveBeenCalledTimes(1);
      expect(mockLog.activityEvent).toHaveBeenNthCalledWith(1, {
        country: 'United States',
        event: 'account.created',
        region: 'California',
        service: 'sync',
        userAgent: 'test user-agent',
        uid: uid,
        sigsciRequestId: 'test-sigsci-id',
        clientJa4: 'test-ja4',
      });

      expect(mockLog.flowEvent).toHaveBeenCalledTimes(1);
      args = mockLog.flowEvent.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0]).toEqual({
        country: 'United States',
        entrypoint: 'blee',
        entrypoint_experiment: 'exp',
        entrypoint_variation: 'var',
        event: 'account.created',
        flowBeginTime: mockRequest.payload.metricsContext.flowBeginTime,
        flowCompleteSignal: 'account.signed',
        flowType: undefined,
        flow_time: now - mockRequest.payload.metricsContext.flowBeginTime,
        flow_id:
          'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
        locale: 'en-GB',
        product_id: undefined,
        plan_id: undefined,
        region: 'California',
        time: now,
        uid: uid,
        userAgent: 'test user-agent',
        utm_campaign: 'utm campaign',
        utm_content: 'utm content',
        utm_medium: 'utm medium',
        utm_source: 'utm source',
        utm_term: 'utm term',
        sigsciRequestId: 'test-sigsci-id',
        clientJa4: 'test-ja4',
      });

      expect(mockMetricsContext.validate).toHaveBeenCalledTimes(1);
      expect(mockMetricsContext.validate).toHaveBeenNthCalledWith(1);

      expect(mockMetricsContext.stash).toHaveBeenCalledTimes(3);

      let stashArgs: any = mockMetricsContext.stash.mock.calls[0];
      expect(stashArgs.length).toBe(1);
      expect(stashArgs[0].id).toEqual(sessionTokenId);
      expect(stashArgs[0].uid).toEqual(uid);
      expect(mockMetricsContext.stash.mock.contexts[0]).toBe(mockRequest);

      stashArgs = mockMetricsContext.stash.mock.calls[1];
      expect(stashArgs.length).toBe(1);
      expect(stashArgs[0].id).toBe(emailCode);
      expect(stashArgs[0].uid).toEqual(uid);
      expect(mockMetricsContext.stash.mock.contexts[1]).toBe(mockRequest);

      stashArgs = mockMetricsContext.stash.mock.calls[2];
      expect(stashArgs.length).toBe(1);
      expect(stashArgs[0].id).toEqual(keyFetchTokenId);
      expect(stashArgs[0].uid).toEqual(uid);
      expect(mockMetricsContext.stash.mock.contexts[2]).toBe(mockRequest);

      expect(mockMetricsContext.setFlowCompleteSignal).toHaveBeenCalledTimes(1);
      expect(mockMetricsContext.setFlowCompleteSignal).toHaveBeenNthCalledWith(
        1,
        'account.signed',
        'registration'
      );

      let securityEvent = mockDB.securityEvent;
      expect(securityEvent).toHaveBeenCalledTimes(1);
      securityEvent = securityEvent.mock.calls[0][0];
      expect(securityEvent.name).toBe('account.create');
      expect(securityEvent.uid).toBe(uid);
      expect(securityEvent.ipAddr).toBe(clientAddress);

      expect(mockFxaMailer.sendVerifyEmail).toHaveBeenCalledTimes(1);
      args = mockFxaMailer.sendVerifyEmail.mock.calls[0];
      expect(args[0].location.city).toBe('Mountain View');
      expect(args[0].location.country).toBe('United States');
      expect(args[0].acceptLanguage).toBe('en');
      expect(args[0].timeZone).toBe('America/Los_Angeles');
      expect(args[0].device.uaBrowser).toBe('Firefox Mobile');
      expect(args[0].device.uaOS).toBe('iOS');
      expect(args[0].device.uaOSVersion).toBe('11');
      expect(args[0].deviceId).toBe(
        mockRequest.payload.metricsContext.deviceId
      );
      expect(args[0].flowId).toBe(mockRequest.payload.metricsContext.flowId);
      expect(args[0].flowBeginTime).toBe(
        mockRequest.payload.metricsContext.flowBeginTime
      );
      expect(args[0].sync).toBe(true);
      expect(args[0].uid).toBe(uid);

      expect(verificationReminders.create).toHaveBeenCalledTimes(1);
      args = verificationReminders.create.mock.calls[0];
      expect(args).toHaveLength(3);
      expect(args[0]).toBe(uid);
      expect(args[1]).toBe(mockRequest.payload.metricsContext.flowId);
      expect(args[2]).toBe(mockRequest.payload.metricsContext.flowBeginTime);

      expect(mockLog.error).toHaveBeenCalledTimes(0);

      expect(glean.registration.accountCreated).toHaveBeenCalledTimes(1);
    }).finally(() => jest.useRealTimers());
  });

  it('should reject creation when email is reserved in Redis', async () => {
    const authServerCacheRedis = {
      get: async () => JSON.stringify({ uid: 'someone-else', secret: 'abc' }),
      del: async () => 1,
    };
    const { route, mockRequest } = setup({}, undefined, {
      authServerCacheRedis,
    });
    await expect(runTest(route, mockRequest)).rejects.toMatchObject({
      errno: error.ERRNO.VERIFIED_SECONDARY_EMAIL_EXISTS,
      message: 'Email already exists',
    });
  });

  it('should create a non-sync account', () => {
    const {
      mockLog,
      mockRequest,
      route,
      uid,
      verificationReminders,
      mockFxaMailer,
    } = setup();

    const now = Date.now();
    jest.useFakeTimers();
    jest.setSystemTime(now);

    mockRequest.payload.service = 'foo';

    return runTest(route, mockRequest, () => {
      expect(mockLog.notifier.send).toHaveBeenCalledTimes(2);
      let eventData = mockLog.notifier.send.mock.calls[0][0];
      expect(eventData.event).toBe('login');
      expect(eventData.data.service).toBe('foo');

      expect(profile.deleteCache).toHaveBeenCalledTimes(1);
      expect(profile.deleteCache).toHaveBeenNthCalledWith(1, uid);

      eventData = mockLog.notifier.send.mock.calls[1][0];
      expect(eventData.event).toBe('profileDataChange');
      expect(eventData.data.uid).toBe(uid);

      expect(mockLog.activityEvent).toHaveBeenCalledTimes(1);
      expect(mockLog.activityEvent).toHaveBeenNthCalledWith(1, {
        country: 'United States',
        event: 'account.created',
        region: 'California',
        service: 'foo',
        userAgent: 'test user-agent',
        uid: uid,
        sigsciRequestId: 'test-sigsci-id',
        clientJa4: 'test-ja4',
      });

      expect(mockFxaMailer.sendVerifyEmail).toHaveBeenCalledTimes(1);
      expect(mockFxaMailer.sendVerifyEmail).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ sync: false })
      );

      expect(glean.registration.confirmationEmailSent).toHaveBeenCalledTimes(1);

      expect(verificationReminders.create).toHaveBeenCalledTimes(1);

      expect(mockLog.error).toHaveBeenCalledTimes(0);
    }).finally(() => jest.useRealTimers());
  });

  describe('should accept `verficationMethod`', () => {
    describe('email-otp', () => {
      it('should send sign-up code from `email-otp` method', async () => {
        const { config, emailCode, mockFxaMailer, mockRequest, route } =
          setup();

        mockRequest.payload.verificationMethod = 'email-otp';

        await runTest(route, mockRequest, (res: any) => {
          expect(mockFxaMailer.sendVerifyShortCodeEmail).toHaveBeenCalledTimes(
            1
          );

          const authenticator = new otplib.authenticator.Authenticator();
          authenticator.options = Object.assign(
            {},
            otplib.authenticator.options,
            config.otp,
            { secret: emailCode }
          );
          const expectedCode = authenticator.generate();
          const args = mockFxaMailer.sendVerifyShortCodeEmail.mock.calls[0];
          expect(args[0].code).toBe(expectedCode);
          expect(args[0].location).toEqual({
            stateCode: mockRequest.app.geo.location.stateCode,
            country: mockRequest.app.geo.location.country,
            city: mockRequest.app.geo.location.city,
          });

          expect(res.verificationMethod).toBe(
            mockRequest.payload.verificationMethod
          );
        });
      });
    });
  });

  it('should return an error if email fails to send', async () => {
    const { mockRequest, route, verificationReminders, mockFxaMailer } =
      setup();

    mockFxaMailer.sendVerifyEmail = jest.fn((_opts: any): any =>
      Promise.reject()
    );

    await expect(runTest(route, mockRequest)).rejects.toMatchObject({
      message: 'Failed to send email',
      output: {
        payload: {
          code: 422,
          errno: 151,
          error: 'Unprocessable Entity',
        },
      },
    });
    expect(verificationReminders.create).toHaveBeenCalledTimes(0);
  });

  it('should return a bounce error if send fails with one', async () => {
    const { mockRequest, route, verificationReminders, mockFxaMailer } =
      setup();

    mockFxaMailer.sendVerifyEmail = jest.fn((_opts: any): any =>
      Promise.reject(error.emailBouncedHard(42))
    );

    await expect(runTest(route, mockRequest)).rejects.toMatchObject({
      message: 'Email account hard bounced',
      output: {
        payload: {
          code: 400,
          errno: 134,
          error: 'Bad Request',
        },
      },
    });
    expect(verificationReminders.create).toHaveBeenCalledTimes(0);
  });

  it('can refuse new account creations for selected OAuth clients', async () => {
    const { mockRequest, route } = setup({
      oauth: {
        disableNewConnectionsForClients: ['d15ab1edd15ab1ed'],
      },
    });

    mockRequest.payload.service = 'd15ab1edd15ab1ed';

    await expect(runTest(route, mockRequest)).rejects.toMatchObject({
      output: { statusCode: 503 },
      errno: error.ERRNO.DISABLED_CLIENT_ID,
    });
  });

  it('should use RP CMS email content for verify email', () => {
    rpConfigManager.fetchCMSData.mockClear();
    const mockRequestOpts = (defaults: any) => ({
      ...defaults,
      payload: {
        ...defaults.payload,
        metricsContext: {
          ...defaults.payload.metricsContext,
          service: '00f00f',
          clientId: '00f00f',
          entrypoint: 'testo',
        },
        verificationMethod: 'email-otp',
      },
    });
    const { mockFxaMailer, mockRequest, route } = setup({}, mockRequestOpts);

    const now = Date.now();
    jest.useFakeTimers();
    jest.setSystemTime(now);

    return runTest(route, mockRequest, () => {
      expect(mockFxaMailer.sendVerifyShortCodeEmail).toHaveBeenCalledTimes(1);
      const args = mockFxaMailer.sendVerifyShortCodeEmail.mock.calls[0];
      const emailMessage = args[0];
      expect(emailMessage.cmsRpClientId).toBe('00f00f');
      expect(emailMessage.cmsRpFromName).toBe('Testo Inc.');
      expect(emailMessage.entrypoint).toBe('testo');
      expect(emailMessage.logoUrl).toBe('http://img.exmpl.gg/logo.svg');
      expect(emailMessage.subject).toBe('Verify Your Account');
      expect(emailMessage.headline).toBe('Enter code to verify');
      expect(emailMessage.description).toBe('Use code below and gogogo');
    }).finally(() => jest.useRealTimers());
  });

  it('rejects account creation when email matches the blocklist', async () => {
    const { mockRequest, mockLog, mockDB } = setup();

    mockLog.info = jest.fn();

    const blockedRegex = '@blocked\\.example\\.com$';
    const accountRoutes = makeRoutes(
      { log: mockLog, db: mockDB },
      {
        '@fxa/shared/db/mysql/legacy/models/auth': {
          EmailBlocklist: {
            findMatchingRegex: jest.fn().mockResolvedValue(blockedRegex),
          },
          DomainBlocklist: {
            findMatchingDomain: jest.fn().mockResolvedValue(null),
          },
        },
      }
    );
    const route = getRoute(accountRoutes, '/account/create');

    statsd.increment.mockClear();

    await expect(runTest(route, mockRequest)).rejects.toMatchObject({
      errno: error.ERRNO.REQUEST_BLOCKED,
    });

    expect(statsd.increment).toHaveBeenCalledWith('account.create.blocked', {
      blocker: 'regex',
    });
    expect(mockLog.info).toHaveBeenCalledWith(
      'account.create.blocked',
      expect.objectContaining({
        domain: expect.any(String),
        blockedRegex,
        blocker: 'regex',
      })
    );
  });

  it('rejects account creation when email domain matches the domain blocklist', async () => {
    const { mockRequest, mockLog, mockDB } = setup();

    mockLog.info = jest.fn();

    const blockedDomain = 'blocked.example.com';
    const accountRoutes = makeRoutes(
      { log: mockLog, db: mockDB },
      {
        '@fxa/shared/db/mysql/legacy/models/auth': {
          EmailBlocklist: {
            findMatchingRegex: jest.fn().mockResolvedValue(null),
          },
          DomainBlocklist: {
            findMatchingDomain: jest.fn().mockResolvedValue(blockedDomain),
          },
        },
      }
    );
    const route = getRoute(accountRoutes, '/account/create');

    statsd.increment.mockClear();

    await expect(runTest(route, mockRequest)).rejects.toMatchObject({
      errno: error.ERRNO.REQUEST_BLOCKED,
    });

    expect(statsd.increment).toHaveBeenCalledWith('account.create.blocked', {
      blocker: 'domain',
    });
    expect(mockLog.info).toHaveBeenCalledWith(
      'account.create.blocked',
      expect.objectContaining({
        domain: blockedDomain,
        blocker: 'domain',
      })
    );
  });

  it.each([
    'first.last.@example.com',
    'fi..rst@example.com',
    'first@example.123',
  ])('rejects %s in the payload schema', (email) => {
    const { route } = setup();
    expect(() =>
      (route.options as any).validate.payload.validate({
        email,
        authPW: new Array(65).join('f'),
      })
    ).toThrow();
  });

  it('accepts a normal address in the payload schema', () => {
    const { route } = setup();
    expect(() =>
      (route.options as any).validate.payload.validate({
        email: 'user@example.com',
        authPW: new Array(65).join('f'),
      })
    ).not.toThrow();
  });
});

describe('/account/status', () => {
  function setup(
    { extraConfig = {}, dbOptions = {}, shouldError = true }: any = {},
    makeRoutesOptions: any = {}
  ) {
    const config = {
      securityHistory: {
        enabled: true,
      },
      ...extraConfig,
    };
    const mockLog = log('ERROR', 'test');
    mockLog.activityEvent = jest.fn(() => {
      return Promise.resolve();
    });
    mockLog.flowEvent = jest.fn(() => {
      return Promise.resolve();
    });
    mockLog.error = jest.fn();
    mockLog.notifier.send = jest.fn();

    const mockMetricsContext = mocks.mockMetricsContext();
    const email = Math.random() + '_stub@mozilla.com';
    const mockRequest = mocks.mockRequest({
      locale: 'en-GB',
      log: mockLog,
      metricsContext: mockMetricsContext,
      payload: {
        email,
        checkDomain: true,
      },
      uaBrowser: 'Firefox Mobile',
      uaBrowserVersion: '9',
      uaOS: 'iOS',
      uaOSVersion: '11',
      uaDeviceType: 'tablet',
      uaFormFactor: 'iPad',
    });
    const clientAddress = mockRequest.app.clientAddress;
    const emailCode = hexString(16);
    const uid = crypto.randomBytes(16).toString('hex');
    const mockDB = mocks.mockDB(
      {
        email,
        emailCode,
        emailVerified: false,
        locale: 'en',
        uaBrowser: 'Firefox',
        uaBrowserVersion: 52,
        uaOS: 'Mac OS X',
        uaOSVersion: '10.10',
        uid,
        wrapWrapKb: 'wibble',
        ...dbOptions,
      },
      {
        ...(shouldError && {
          emailRecord: error.unknownAccount(),
        }),
      }
    );
    const mockMailer = mocks.mockMailer();
    installMockFxaMailer();
    mocks.mockOAuthClientInfo();
    const mockPush = mocks.mockPush();
    const mockCustoms = mocks.mockCustoms();
    const verificationReminders = mocks.mockVerificationReminders();
    const subscriptionAccountReminders = mocks.mockVerificationReminders();
    const accountRoutes = makeRoutes({
      config,
      db: mockDB,
      log: mockLog,
      mailer: mockMailer,
      customs: mockCustoms,
      Password: function () {
        return {
          unwrap: function () {
            return Promise.resolve('wibble');
          },
          verifyHash: function () {
            return Promise.resolve('wibble');
          },
        };
      },
      push: mockPush,
      verificationReminders,
      subscriptionAccountReminders,
      ...makeRoutesOptions,
    });
    const route = getRoute(accountRoutes, '/account/status', 'POST');

    return {
      config,
      clientAddress,
      email,
      emailCode,
      mockDB,
      mockLog,
      mockMailer,
      mockMetricsContext,
      mockRequest,
      route,
      uid,
      verificationReminders,
      subscriptionAccountReminders,
    };
  }

  it('returns valid for a valid email domain', async () => {
    const { route, mockRequest } = setup();

    return runTest(route, mockRequest, (response: any) => {
      expect(response.invalidDomain).toBe(false);
    });
  });

  it('rejects with EMAIL_EXISTS when reserved in Redis', async () => {
    const authServerCacheRedis = {
      get: async () => JSON.stringify({ uid: 'someone-else', secret: 'zzz' }),
      del: async () => 1,
    };
    const { route, mockRequest } = setup({}, { authServerCacheRedis });
    await expect(runTest(route, mockRequest)).rejects.toMatchObject({
      errno: error.ERRNO.VERIFIED_SECONDARY_EMAIL_EXISTS,
      message: 'Email already exists',
    });
  });

  describe('email domain check', () => {
    const dnsError = (code: string) => Object.assign(new Error(code), { code });
    const mockResolver = (
      method: 'resolveMx' | 'resolve4',
      result: unknown[] | Error
    ) => {
      const spy = jest.spyOn(dns.promises.Resolver.prototype, method);
      if (result instanceof Error) {
        spy.mockRejectedValue(result);
      } else {
        spy.mockResolvedValue(result as never);
      }
    };

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it.each([
      {
        name: 'an MX record is found',
        mx: [{ exchange: 'mx.bad.domain', priority: 10 }],
        a: ['192.0.2.1'],
        invalidDomain: false,
      },
      {
        name: 'only an A record is found',
        mx: dnsError(dns.NOTFOUND),
        a: ['192.0.2.1'],
        invalidDomain: false,
      },
      {
        name: 'no record is found',
        mx: dnsError(dns.NOTFOUND),
        a: dnsError(dns.NODATA),
        invalidDomain: true,
      },
      {
        name: 'the DNS query fails',
        mx: dnsError(dns.SERVFAIL),
        a: [],
        invalidDomain: false,
      },
    ])(
      'returns invalidDomain $invalidDomain when $name',
      async ({ mx, a, invalidDomain }) => {
        mockResolver('resolveMx', mx);
        mockResolver('resolve4', a);
        const { route, mockRequest } = setup();
        mockRequest.payload.email = 'test@bad.domain';

        return runTest(route, mockRequest, (response: any) => {
          expect(response.invalidDomain).toBe(invalidDomain);
        });
      }
    );
  });

  it('does not check domain if not requested to do so', async () => {
    const { route, mockRequest } = setup();
    mockRequest.payload.checkDomain = false;

    return runTest(route, mockRequest, (response: any) => {
      expect(response.invalidDomain).toBeUndefined();
    });
  });

  it('calls accountRecord and returns expected values when thirdPartyAuthStatus is requested', async () => {
    const { route, mockRequest, mockDB } = setup({
      dbOptions: {
        linkedAccounts: [{}],
        verifierSetAt: 0,
      },
      shouldError: false,
      extraConfig: {
        passwordlessOtp: {
          forcedEmailAddresses: /^$/,
          allowedClientIds: [],
        },
      },
    });
    mockRequest.payload.thirdPartyAuthStatus = true;

    return runTest(route, mockRequest, (response: any) => {
      expect(mockDB.accountRecord).toHaveBeenCalledTimes(1);
      expect(mockDB.accountExists).toHaveBeenCalledTimes(0);

      expect(response.exists).toBe(true);
      expect(response.hasLinkedAccount).toBe(true);
      expect(response.hasPassword).toBe(false);
    });
  });

  // Key-wrap presence is scoped to /password/forgot/verify_otp, which is reached
  // only after the emailed OTP is verified. This route is unauthenticated, so
  // carrying the signal here would disclose per-account credential state to
  // anyone who knows an email address.
  describe('hasPasskeyWraps is never exposed', () => {
    let mockPasskeyService: PasskeyService;

    beforeEach(() => {
      mockPasskeyService = createMock<PasskeyService>({
        hasPasskey: jest.fn().mockResolvedValue(true),
        listPasskeysForUser: jest.fn().mockResolvedValue([]),
      });
      Container.set(PasskeyService, mockPasskeyService);
    });

    afterEach(() => {
      Container.remove(PasskeyService);
    });

    const setupStatusRoute = () => {
      const { route, mockRequest } = setup({
        dbOptions: { linkedAccounts: [{}], verifierSetAt: 0 },
        shouldError: false,
        extraConfig: {
          passkeys: { enabled: true, authenticationEnabled: true },
          passwordlessOtp: { forcedEmailAddresses: /^$/, allowedClientIds: [] },
        },
      });
      mockRequest.payload.thirdPartyAuthStatus = true;
      return { route, mockRequest };
    };

    it('is rejected by the response schema', () => {
      const { route } = setupStatusRoute();

      let error: any;
      try {
        route.options.response.schema.validate({
          exists: true,
          hasPasskeyWraps: true,
        });
      } catch (err) {
        error = err;
      }

      expect(
        error?.details.some(
          (detail: any) => detail.context?.key === 'hasPasskeyWraps'
        )
      ).toBe(true);
    });

    it('is absent from the response, and never looked up', async () => {
      const { route, mockRequest } = setupStatusRoute();

      const response: any = await runTest(route, mockRequest);

      expect(response.hasPasskey).toBe(true);
      expect(response).not.toHaveProperty('hasPasskeyWraps');
      expect(mockPasskeyService.listPasskeysForUser).not.toHaveBeenCalled();
    });
  });

  it('calls accountExists when thirdPartyAuthStatus is not requested', async () => {
    const { route, mockRequest, mockDB } = setup({
      dbOptions: { exists: false },
    });

    return runTest(route, mockRequest, (response: any) => {
      expect(mockDB.accountRecord).toHaveBeenCalledTimes(0);
      expect(mockDB.accountExists).toHaveBeenCalledTimes(1);

      expect(response.exists).toBe(false);
      expect(response.linkedAccounts).toBeUndefined();
      expect(response.hasPassword).toBeUndefined();
    });
  });

  it('returns passwordlessSupported true for existing passwordless account (no password, no linked account)', async () => {
    const { route, mockRequest, mockDB } = setup({
      dbOptions: {
        verifierSetAt: 0,
      },
      shouldError: false,
      extraConfig: {
        passwordlessOtp: {
          enabled: true,
          allowedClientIds: ['test-client-id'],
        },
      },
    });
    mockRequest.payload.thirdPartyAuthStatus = true;
    mockRequest.payload.clientId = 'test-client-id';

    return runTest(route, mockRequest, (response: any) => {
      expect(mockDB.accountRecord).toHaveBeenCalledTimes(1);
      expect(response.exists).toBe(true);
      expect(response.hasPassword).toBe(false);
      expect(response.passwordlessSupported).toBe(true);
    });
  });

  it('returns passwordlessSupported false for third-party auth account (verifierSetAt=0 with linkedAccounts) when thirdPartyAuthStatus is requested', async () => {
    const { route, mockRequest, mockDB } = setup({
      dbOptions: {
        linkedAccounts: [{}],
        verifierSetAt: 0,
      },
      shouldError: false,
      extraConfig: {
        passwordlessOtp: {
          enabled: true,
          allowedClientIds: ['test-client-id'],
        },
      },
    });
    mockRequest.payload.thirdPartyAuthStatus = true;
    mockRequest.payload.clientId = 'test-client-id';

    return runTest(route, mockRequest, (response: any) => {
      expect(mockDB.accountRecord).toHaveBeenCalledTimes(1);
      expect(response.exists).toBe(true);
      expect(response.hasPassword).toBe(false);
      expect(response.passwordlessSupported).toBe(false);
    });
  });

  it('returns passwordlessSupported false for existing account with password when thirdPartyAuthStatus is requested', async () => {
    const { route, mockRequest, mockDB } = setup({
      dbOptions: {
        linkedAccounts: [{}],
        verifierSetAt: Date.now(),
      },
      shouldError: false,
      extraConfig: {
        passwordlessOtp: {
          forcedEmailAddresses: /^$/,
          allowedClientIds: [],
        },
      },
    });
    mockRequest.payload.thirdPartyAuthStatus = true;

    return runTest(route, mockRequest, (response: any) => {
      expect(mockDB.accountRecord).toHaveBeenCalledTimes(1);
      expect(response.exists).toBe(true);
      expect(response.hasPassword).toBe(true);
      expect(response.passwordlessSupported).toBe(false);
    });
  });

  it('returns passwordlessSupported true for non-existing account when globally enabled', async () => {
    const { route, mockRequest } = setup({
      extraConfig: {
        passwordlessOtp: {
          enabled: true,
          allowedClientServices: {
            'test-client-id': { allowedServices: ['*'] },
          },
        },
      },
      shouldError: true,
    });
    mockRequest.payload.thirdPartyAuthStatus = true;
    mockRequest.payload.clientId = 'test-client-id';

    return runTest(route, mockRequest, (response: any) => {
      expect(response.exists).toBe(false);
      expect(response.passwordlessSupported).toBe(true);
    });
  });

  it('returns passwordlessSupported false for non-existing account when not enabled', async () => {
    const { route, mockRequest } = setup({
      extraConfig: {
        passwordlessOtp: {
          enabled: false,
        },
      },
      shouldError: true,
    });
    mockRequest.payload.email = 'regular@example.com';
    mockRequest.payload.thirdPartyAuthStatus = true;

    return runTest(route, mockRequest, (response: any) => {
      expect(response.exists).toBe(false);
      expect(response.passwordlessSupported).toBe(false);
    });
  });

  it('does not return passwordlessSupported when thirdPartyAuthStatus is not requested', async () => {
    const { route, mockRequest } = setup({
      dbOptions: { exists: false },
    });
    mockRequest.payload.thirdPartyAuthStatus = false;

    return runTest(route, mockRequest, (response: any) => {
      expect(response.exists).toBe(false);
      expect(response.passwordlessSupported).toBeUndefined();
    });
  });

  it('returns passwordlessSupported true for existing passwordless account even when flag OFF', async () => {
    const { route, mockRequest, mockDB } = setup({
      dbOptions: {
        linkedAccounts: [],
        verifierSetAt: 0,
      },
      shouldError: false,
      extraConfig: {
        passwordlessOtp: {
          enabled: false,
          allowedClientIds: [],
        },
      },
    });
    mockRequest.payload.thirdPartyAuthStatus = true;

    return runTest(route, mockRequest, (response: any) => {
      expect(mockDB.accountRecord).toHaveBeenCalledTimes(1);
      expect(response.exists).toBe(true);
      expect(response.hasPassword).toBe(false);
      expect(response.passwordlessSupported).toBe(true);
    });
  });

  it('returns passwordlessSupported true for existing passwordless account with mismatched clientId', async () => {
    const { route, mockRequest, mockDB } = setup({
      dbOptions: {
        linkedAccounts: [],
        verifierSetAt: 0,
      },
      shouldError: false,
      extraConfig: {
        passwordlessOtp: {
          enabled: true,
          allowedClientIds: ['some-other-client'],
        },
      },
    });
    mockRequest.payload.thirdPartyAuthStatus = true;
    mockRequest.payload.clientId = 'not-in-allowlist';

    return runTest(route, mockRequest, (response: any) => {
      expect(mockDB.accountRecord).toHaveBeenCalledTimes(1);
      expect(response.exists).toBe(true);
      expect(response.hasPassword).toBe(false);
      expect(response.passwordlessSupported).toBe(true);
    });
  });
});

describe('/account/login', () => {
  const config: any = {
    securityHistory: {
      ipProfiling: {},
    },
    signinConfirmation: {},
    signinUnblock: {
      codeLifetime: 1000,
    },
    servicesWithEmailVerification: [],
  };
  const mockLog = log('ERROR', 'test');
  mockLog.activityEvent = jest.fn(() => {
    return Promise.resolve();
  });
  mockLog.flowEvent = jest.fn(() => {
    return Promise.resolve();
  });
  mockLog.notifier.send = jest.fn();
  const mockMetricsContext = mocks.mockMetricsContext();

  const mockRequest = mocks.mockRequest({
    log: mockLog,
    headers: {
      dnt: '1',
      'user-agent': 'test user-agent',
      'x-sigsci-requestid': 'test-sigsci-id',
      'client-ja4': 'test-ja4',
    },
    metricsContext: mockMetricsContext,
    payload: {
      authPW: hexString(32),
      email: TEST_EMAIL,
      service: 'sync',
      reason: 'signin',
      metricsContext: {
        deviceId: '20a11921ee094629aafdea72cc973c27',
        entrypoint: 'flub',
        entrypointExperiment: 'exp',
        entrypointVariation: 'var',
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
      keys: 'true',
    },
    uaBrowser: 'Firefox',
    uaBrowserVersion: '50',
    uaOS: 'Android',
    uaOSVersion: '6',
    uaDeviceType: 'mobile',
  });
  const mockRequestNoKeys = mocks.mockRequest({
    log: mockLog,
    metricsContext: mockMetricsContext,
    payload: {
      authPW: hexString(32),
      email: 'test@mozilla.com',
      service: 'dcdb5ae7add825d2',
      reason: 'signin',
      metricsContext: {
        deviceId: 'blee',
        flowBeginTime: Date.now(),
        flowId:
          'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
        service: 'dcdb5ae7add825d2',
      },
    },
    query: {},
  });
  const mockRequestSuspect = mocks.mockRequest({
    log: mockLog,
    metricsContext: mockMetricsContext,
    payload: {
      authPW: hexString(32),
      email: TEST_EMAIL,
      service: undefined,
      reason: 'signin',
      metricsContext: {
        deviceId: 'blee',
        flowBeginTime: Date.now(),
        flowId:
          'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
        service: 'dcdb5ae7add825d2',
      },
    },
    query: {},
    app: {
      isSuspiciousRequest: true,
    },
  });
  const mockRequestWithUnblockCode = mocks.mockRequest({
    log: mockLog,
    payload: {
      authPW: hexString(32),
      email: TEST_EMAIL,
      unblockCode: 'ABCD1234',
      service: 'dcdb5ae7add825d2',
      reason: 'signin',
      metricsContext: {
        deviceId: 'ble20a11921ee094629aafdea72cc973c27e',
        flowBeginTime: Date.now(),
        flowId:
          'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
      },
    },
    clientAddress: '127.0.0.1',
  });
  const mockRequestWithRpCmsConfig = mocks.mockRequest({
    log: mockLog,
    metricsContext: mockMetricsContext,
    payload: {
      authPW: hexString(32),
      email: 'test@mozilla.com',
      service: 'dcdb5ae7add825d2',
      reason: 'signin',
      metricsContext: {
        deviceId: 'blee',
        flowBeginTime: Date.now(),
        flowId:
          'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
        service: '00f00f',
        clientId: '00f00f',
        entrypoint: 'testo',
      },
    },
    query: {},
  });
  const keyFetchTokenId = hexString(16);
  const sessionTokenId = hexString(16);
  const uid = crypto.randomBytes(16).toString('hex');
  const mockDB = mocks.mockDB({
    email: TEST_EMAIL,
    emailVerified: true,
    emailCode: 'ab12cd34',
    keyFetchTokenId: keyFetchTokenId,
    sessionTokenId: sessionTokenId,
    uaBrowser: 'Firefox',
    uaBrowserVersion: 50,
    uaOS: 'Android',
    uaOSVersion: '6',
    uaDeviceType: 'mobile',
    uid: uid,
  });
  const mockMailer = mocks.mockMailer();
  const mockFxaMailer = installMockFxaMailer();
  const mockOAuthClientInfo = mocks.mockOAuthClientInfo();

  const mockPush = mocks.mockPush();
  const mockCustoms: any = {
    v2Enabled: () => true,
    check: () => Promise.resolve(),
    checkAuthenticated: () => Promise.resolve(),
    flag: () => Promise.resolve(),
    resetV2: () => Promise.resolve(),
  };
  const mockCadReminders = mocks.mockCadReminders();
  const accountRoutes = makeRoutes({
    checkPassword: function () {
      return Promise.resolve(true);
    },
    config: config,
    customs: mockCustoms,
    db: mockDB,
    log: mockLog,
    mailer: mockMailer,
    push: mockPush,
    cadReminders: mockCadReminders,
  });
  let route = getRoute(accountRoutes, '/account/login');

  const defaultEmailRecord = mockDB.emailRecord;
  const defaultEmailAccountRecord = mockDB.accountRecord;

  beforeEach(() => {
    Container.set(AppConfig, config);
    Container.set(AuthLogger, mockLog);
    Container.set(AccountEventsManager, new AccountEventsManager());
    Container.set(CapabilityService, {});
    Container.set(OAuthClientInfoServiceName, mockOAuthClientInfo);
    Container.set(FxaMailer, mockFxaMailer);
    Container.set(RelyingPartyConfigurationManager, rpConfigManager);
  });

  afterEach(() => {
    glean.login.success.mockReset();
    mockLog.activityEvent.mockClear();
    mockLog.flowEvent.mockClear();
    mockMailer.sendNewDeviceLoginEmail = jest.fn(() => Promise.resolve([]));
    mockMailer.sendVerifyLoginEmail = jest.fn(() => Promise.resolve());
    mockMailer.sendVerifyLoginCodeEmail = jest.fn(() => Promise.resolve());
    mockMailer.sendVerifyShortCodeEmail = jest.fn(() => Promise.resolve());
    mockMailer.sendVerifyEmail.mockClear();
    // some tests change what these resolve (or reject) to, so we completely reset
    mockFxaMailer.sendNewDeviceLoginEmail = jest
      .fn()
      .mockResolvedValue(undefined);
    mockFxaMailer.sendVerifyEmail = jest.fn().mockResolvedValue(undefined);
    mockFxaMailer.sendVerifyLoginEmail = jest.fn().mockResolvedValue(undefined);
    mockDB.createSessionToken.mockClear();
    mockDB.sessions.mockClear();
    mockMetricsContext.stash.mockClear();
    mockMetricsContext.validate.mockClear();
    mockMetricsContext.setFlowCompleteSignal.mockClear();
    mockDB.emailRecord = defaultEmailRecord;
    mockDB.emailRecord.mockClear();
    mockDB.accountRecord = defaultEmailAccountRecord;
    mockDB.accountRecord.mockClear();
    mockDB.getSecondaryEmail = jest.fn(() =>
      Promise.reject(error.unknownSecondaryEmail())
    );
    mockDB.getSecondaryEmail.mockClear();
    mockRequest.payload.email = TEST_EMAIL;
    mockRequest.payload.verificationMethod = undefined;
    mockCadReminders.delete.mockClear();
    mockDB.verifiedLoginSecurityEvents.mockClear();
    if (
      mockDB.securityEvent &&
      typeof mockDB.securityEvent.mockClear === 'function'
    ) {
      mockDB.securityEvent.mockClear();
    }
    Container.reset();
  });

  it('rejects a disabled account with ACCOUNT_DISABLED', async () => {
    mockDB.accountRecord = jest.fn(async () => ({
      ...(await defaultEmailAccountRecord()),
      disabledAt: MOCK_DISABLED_AT,
    }));

    await expect(runTest(route, mockRequest)).rejects.toMatchObject({
      errno: error.ERRNO.ACCOUNT_DISABLED,
    });
  });

  describe('with a Password spy', () => {
    const verifyHash = jest.fn().mockResolvedValue('');
    const Password = jest.fn(() => ({ verifyHash }));
    const spyRoute = getRoute(
      makeRoutes({
        config,
        customs: mockCustoms,
        db: mockDB,
        log: mockLog,
        mailer: mockMailer,
        push: mockPush,
        cadReminders: mockCadReminders,
        Password,
      }),
      '/account/login'
    );

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('runs a dummy password hash for an unknown account', async () => {
      mockDB.accountRecord = jest.fn(() =>
        Promise.reject(error.unknownAccount())
      );

      await expect(runTest(spyRoute, mockRequest)).rejects.toMatchObject({
        errno: error.ERRNO.ACCOUNT_UNKNOWN,
      });
      expect(Password).toHaveBeenCalledTimes(1);
      expect(Password).toHaveBeenCalledWith(
        mockRequest.payload.authPW,
        '00'.repeat(32),
        1
      );
      expect(verifyHash).toHaveBeenCalledTimes(1);
    });

    it('does not hash when customs blocks the request', async () => {
      jest
        .spyOn(mockCustoms, 'check')
        .mockRejectedValueOnce(error.tooManyRequests(60));

      await expect(runTest(spyRoute, mockRequest)).rejects.toMatchObject({
        errno: error.ERRNO.THROTTLED,
      });
      expect(Password).not.toHaveBeenCalled();
    });
  });

  describe('wrong password for an account whose signup email differs from the primary', () => {
    const wrongPasswordRoute = getRoute(
      makeRoutes({
        checkPassword: () => Promise.resolve(false),
        config,
        customs: mockCustoms,
        db: mockDB,
        log: mockLog,
        mailer: mockMailer,
        push: mockPush,
        cadReminders: mockCadReminders,
      }),
      '/account/login'
    );
    const defaultConsumeUnblockCode = mockDB.consumeUnblockCode;

    beforeEach(() => {
      mockDB.accountRecord = jest.fn(async () => ({
        ...(await defaultEmailAccountRecord()),
        email: 'signup@example.com',
      }));
    });

    afterEach(() => {
      delete mockRequest.payload.originalLoginEmail;
      mockDB.consumeUnblockCode = defaultConsumeUnblockCode;
    });

    it('returns INCORRECT_EMAIL_CASE when originalLoginEmail is unset', async () => {
      await expect(
        runTest(wrongPasswordRoute, mockRequest)
      ).rejects.toMatchObject({
        errno: error.ERRNO.INCORRECT_EMAIL_CASE,
      });
    });

    it('returns INCORRECT_PASSWORD when originalLoginEmail is set', async () => {
      mockRequest.payload.originalLoginEmail = TEST_EMAIL;

      await expect(
        runTest(wrongPasswordRoute, mockRequest)
      ).rejects.toMatchObject({
        errno: error.ERRNO.INCORRECT_PASSWORD,
      });
      expect(statsd.increment).toHaveBeenCalledWith(
        'account.password.signupSaltRetry.failed',
        { route: 'login' }
      );
    });

    it('does not reuse the consumed unblock code on the signup-email retry', async () => {
      // Models the rate limiter at its boundary: a valid unblock code calls
      // resetV2, which clears the ip_email and email blocks (rate-limit.ts unblock).
      let blocked = true;
      const unblockingCustoms = {
        v2Enabled: () => true,
        check: jest.fn(
          async (_request: unknown, _email: unknown, action: string) => {
            if (blocked && action === 'accountLogin') {
              throw error.requestBlocked(true);
            }
          }
        ),
        checkAuthenticated: () => Promise.resolve(),
        flag: () => Promise.resolve(),
        resetV2: jest.fn(async () => {
          blocked = false;
        }),
      };
      mockDB.consumeUnblockCode = jest
        .fn()
        .mockResolvedValueOnce({ createdAt: Date.now() })
        .mockRejectedValue(error.invalidUnblockCode());
      const unblockRoute = getRoute(
        makeRoutes({
          checkPassword: () => Promise.resolve(false),
          config,
          customs: unblockingCustoms,
          db: mockDB,
          log: mockLog,
          mailer: mockMailer,
          push: mockPush,
          cadReminders: mockCadReminders,
        }),
        '/account/login'
      );
      const loginRequest = (payload: Record<string, unknown>) =>
        mocks.mockRequest({
          log: mockLog,
          metricsContext: mockMetricsContext,
          payload: {
            ...mockRequest.payload,
            unblockCode: 'ABCD1234',
            ...payload,
          },
          query: { keys: 'true' },
        });

      await expect(
        runTest(unblockRoute, loginRequest({ email: TEST_EMAIL }))
      ).rejects.toMatchObject({ errno: error.ERRNO.INCORRECT_EMAIL_CASE });
      // SigninUnblock retries with the signup email and the same unblock code.
      await expect(
        runTest(
          unblockRoute,
          loginRequest({
            email: 'signup@example.com',
            originalLoginEmail: TEST_EMAIL,
          })
        )
      ).rejects.toMatchObject({ errno: error.ERRNO.INCORRECT_PASSWORD });
      expect(mockDB.consumeUnblockCode).toHaveBeenCalledTimes(1);
    });
  });

  it('emits the correct series of calls and events', () => {
    const now = Date.now();
    const dateNowSpy = jest.spyOn(Date, 'now').mockReturnValue(now);

    return runTest(route, mockRequest, (response: any) => {
      expect(mockDB.accountRecord).toHaveBeenCalledTimes(1);

      expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
      let args = mockDB.createSessionToken.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0].uaBrowser).toBe('Firefox');
      expect(args[0].uaBrowserVersion).toBe('50');
      expect(args[0].uaOS).toBe('Android');
      expect(args[0].uaOSVersion).toBe('6');
      expect(args[0].uaDeviceType).toBe('mobile');
      expect(args[0].uaFormFactor).toBeNull();

      expect(mockLog.notifier.send).toHaveBeenCalledTimes(1);
      const eventData = mockLog.notifier.send.mock.calls[0][0];
      expect(eventData.event).toBe('login');
      expect(eventData.data.service).toBe('sync');
      expect(eventData.data.email).toBe(TEST_EMAIL);
      expect(eventData.data.ts).toBeTruthy();
      expect(eventData.data.metricsContext).toEqual({
        time: now,
        flow_id: mockRequest.payload.metricsContext.flowId,
        flow_time: now - mockRequest.payload.metricsContext.flowBeginTime,
        flowBeginTime: mockRequest.payload.metricsContext.flowBeginTime,
        flowCompleteSignal: 'account.signed',
        flowType: undefined,
      });

      expect(mockLog.activityEvent).toHaveBeenCalledTimes(1);
      args = mockLog.activityEvent.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0]).toEqual({
        country: 'United States',
        event: 'account.login',
        region: 'California',
        service: 'sync',
        userAgent: 'test user-agent',
        uid: uid,
        sigsciRequestId: 'test-sigsci-id',
        clientJa4: 'test-ja4',
      });

      expect(mockLog.flowEvent).toHaveBeenCalledTimes(2);
      args = mockLog.flowEvent.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0]).toEqual({
        country: 'United States',
        event: 'account.login',
        flow_time: now - mockRequest.payload.metricsContext.flowBeginTime,
        flow_id:
          'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
        flowBeginTime: mockRequest.payload.metricsContext.flowBeginTime,
        flowCompleteSignal: 'account.signed',
        flowType: undefined,
        locale: 'en-US',
        region: 'California',
        time: now,
        uid: uid,
        userAgent: 'test user-agent',
        sigsciRequestId: 'test-sigsci-id',
        clientJa4: 'test-ja4',
      });
      args = mockLog.flowEvent.mock.calls[1];
      expect(args.length).toBe(1);
      expect(args[0]).toEqual({
        country: 'United States',
        event: 'email.confirmation.sent',
        flow_time: now - mockRequest.payload.metricsContext.flowBeginTime,
        flow_id:
          'F1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF1031DF103',
        flowBeginTime: mockRequest.payload.metricsContext.flowBeginTime,
        flowCompleteSignal: 'account.signed',
        flowType: undefined,
        locale: 'en-US',
        region: 'California',
        time: now,
        userAgent: 'test user-agent',
        sigsciRequestId: 'test-sigsci-id',
        clientJa4: 'test-ja4',
      });

      expect(mockMetricsContext.validate).toHaveBeenCalledTimes(1);
      expect(mockMetricsContext.validate).toHaveBeenNthCalledWith(1);

      expect(mockMetricsContext.stash).toHaveBeenCalledTimes(3);

      args = mockMetricsContext.stash.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0].id).toEqual(sessionTokenId);
      expect(args[0].uid).toEqual(uid);
      expect(mockMetricsContext.stash.mock.contexts[0]).toBe(mockRequest);

      args = mockMetricsContext.stash.mock.calls[1];
      expect(args.length).toBe(1);
      expect(args[0].id).toMatch(/^[0-9a-f]{32}$/);
      expect(args[0].uid).toEqual(uid);
      expect(mockMetricsContext.stash.mock.contexts[1]).toBe(mockRequest);

      args = mockMetricsContext.stash.mock.calls[2];
      expect(args.length).toBe(1);
      expect(args[0].id).toEqual(keyFetchTokenId);
      expect(args[0].uid).toEqual(uid);
      expect(mockMetricsContext.stash.mock.contexts[2]).toBe(mockRequest);

      expect(mockMetricsContext.setFlowCompleteSignal).toHaveBeenCalledTimes(1);
      expect(mockMetricsContext.setFlowCompleteSignal).toHaveBeenNthCalledWith(
        1,
        'account.signed',
        'login',
        'email'
      );

      expect(mockFxaMailer.sendVerifyLoginEmail).toHaveBeenCalledTimes(1);
      args = mockFxaMailer.sendVerifyLoginEmail.mock.calls[0];
      expect(args[0].acceptLanguage).toBe('en');
      expect(args[0].location.city).toBe('Mountain View');
      expect(args[0].location.country).toBe('United States');
      expect(args[0].timeZone).toBe('America/Los_Angeles');
      expect(args[0].device.uaBrowser).toBe('Firefox');
      expect(args[0].device.uaOS).toBe('Android');
      expect(args[0].device.uaOSVersion).toBe('6');
      expect(args[0].deviceId).toBe(
        mockRequest.payload.metricsContext.deviceId
      );
      expect(args[0].flowId).toBe(mockRequest.payload.metricsContext.flowId);
      expect(args[0].flowBeginTime).toBe(
        mockRequest.payload.metricsContext.flowBeginTime
      );
      expect(args[0].sync).toBe(true);
      expect(args[0].uid).toBe(uid);

      expect(mockFxaMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(0);
      expect(response.verified).toBeFalsy();
      expect(response.verificationMethod).toBe('email');
      expect(response.verificationReason).toBe('login');
    }).finally(() => dateNowSpy.mockRestore());
  });

  describe('sign-in unverified account', () => {
    it('sends email code', () => {
      const emailCode = hexString(16);
      mockDB.accountRecord = function () {
        return Promise.resolve({
          authSalt: hexString(32),
          data: hexString(32),
          email: TEST_EMAIL,
          emailVerified: false,
          emailCode: emailCode,
          primaryEmail: {
            normalizedEmail: normalizeEmail(TEST_EMAIL),
            email: TEST_EMAIL,
            isVerified: false,
            isPrimary: true,
          },
          kA: hexString(32),
          lastAuthAt: function () {
            return Date.now();
          },
          uid: uid,
          wrapWrapKb: hexString(32),
        });
      };

      return runTest(route, mockRequest, (response: any) => {
        expect(mockFxaMailer.sendVerifyEmail).toHaveBeenCalledTimes(1);

        // Verify that the email code was sent
        const verifyCallArgs = mockFxaMailer.sendVerifyEmail.mock.calls[0];
        expect(verifyCallArgs[0].code).not.toBe(emailCode);
        expect(mockLog.flowEvent).toHaveBeenCalledTimes(2);
        expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
          1,
          expect.objectContaining({ event: 'account.login' })
        );
        expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
          2,
          expect.objectContaining({ event: 'email.verification.sent' })
        );
        expect(mockMailer.sendVerifyLoginEmail).toHaveBeenCalledTimes(0);
        expect(mockMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(0);
        expect(response.emailVerified).toBe(false);
        expect(response.verified).toBe(false);
        expect(response.verificationMethod).toBe('email');
        expect(response.verificationReason).toBe('signup');
      });
    });
  });

  describe('sign-in confirmation', () => {
    beforeAll(() => {
      config.signinConfirmation.forcedSyncEmailAddresses = /.+@mozilla\.com$/;

      mockDB.accountRecord = function () {
        return Promise.resolve({
          authSalt: hexString(32),
          data: hexString(32),
          email: TEST_EMAIL,
          emailVerified: true,
          primaryEmail: {
            normalizedEmail: normalizeEmail(TEST_EMAIL),
            email: TEST_EMAIL,
            isVerified: true,
            isPrimary: true,
            emailCode: 'ab12cd34',
          },
          kA: hexString(32),
          lastAuthAt: function () {
            return Date.now();
          },
          uid: uid,
          wrapWrapKb: hexString(32),
        });
      };
    });

    it('is enabled by default', () => {
      return runTest(route, mockRequest, (response: any) => {
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        const tokenData = mockDB.createSessionToken.mock.calls[0][0];
        expect(tokenData.mustVerify).toBeTruthy();
        expect(tokenData.tokenVerificationId).toBeTruthy();
        expect(mockMailer.sendVerifyEmail).toHaveBeenCalledTimes(0);
        expect(mockMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(0);
        expect(response.verified).toBeFalsy();
        expect(response.verificationMethod).toBe('email');
        expect(response.verificationReason).toBe('login');

        expect(mockFxaMailer.sendVerifyLoginEmail).toHaveBeenCalledTimes(1);
        const args = mockFxaMailer.sendVerifyLoginEmail.mock.calls[0][0];
        expect(args.acceptLanguage).toBe('en');
        expect(args.location.city).toBe('Mountain View');
        expect(args.location.country).toBe('United States');
        expect(args.timeZone).toBe('America/Los_Angeles');
      });
    });

    it('requires verification when the request is suspicious, even with no keys', () => {
      const email = TEST_EMAIL;
      mockDB.accountRecord = function () {
        return Promise.resolve({
          authSalt: hexString(32),
          data: hexString(32),
          email: email,
          emailVerified: true,
          primaryEmail: {
            normalizedEmail: normalizeEmail(email),
            email: email,
            isVerified: true,
            isPrimary: true,
          },
          kA: hexString(32),
          lastAuthAt: function () {
            return Date.now();
          },
          uid: uid,
          wrapWrapKb: hexString(32),
        });
      };

      return runTest(route, mockRequestSuspect, (response: any) => {
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        const tokenData = mockDB.createSessionToken.mock.calls[0][0];
        expect(tokenData.mustVerify).toBeTruthy();
        expect(tokenData.tokenVerificationId).toBeTruthy();
        expect(mockMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(0);
        expect(mockFxaMailer.sendVerifyLoginEmail).toHaveBeenCalledTimes(1);

        expect(mockMetricsContext.setFlowCompleteSignal).toHaveBeenCalledTimes(
          1
        );
        expect(
          mockMetricsContext.setFlowCompleteSignal
        ).toHaveBeenNthCalledWith(1, 'account.confirmed', 'login', 'email');

        expect(response.verified).toBeFalsy();
        expect(response.verificationMethod).toBe('email');
        expect(response.verificationReason).toBe('login');
      });
    });

    it('does not require verification when session is verified', () => {
      const email = 'test@mozilla.com';
      mockDB.accountRecord = function () {
        return Promise.resolve({
          authSalt: hexString(32),
          data: hexString(32),
          email: 'test@mozilla.com',
          emailVerified: true,
          primaryEmail: {
            normalizedEmail: normalizeEmail(email),
            email: email,
            isVerified: true,
            isPrimary: true,
          },
          kA: hexString(32),
          lastAuthAt: function () {
            return Date.now();
          },
          uid: uid,
          wrapWrapKb: hexString(32),
        });
      };
      const originalCreateSessionToken = mockDB.createSessionToken;
      mockDB.createSessionToken = jest.fn(async (opts: any) => {
        const result = await originalCreateSessionToken(opts);
        result.tokenVerificationId = null;
        result.tokenVerified = true;
        return result;
      });

      const replacementMock = mockDB.createSessionToken;
      return runTest(route, mockRequestNoKeys, (response: any) => {
        // Restore the original function before assertions so a test failure
        // does not leave a stale mock that cascades into subsequent tests.
        mockDB.createSessionToken = originalCreateSessionToken;

        expect(replacementMock).toHaveBeenCalledTimes(1);
        const tokenData = replacementMock.mock.calls[0][0];
        expect(tokenData.mustVerify).toBeTruthy();
        const sessionToken = replacementMock.mock.results[0].value;
        sessionToken.then((token: any) => {
          expect(token.tokenVerificationId).toBeFalsy();
          expect(token.tokenVerified).toBeTruthy();
        });
        expect(mockFxaMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(1);
        expect(mockAuthServerCacheRedis.set).toHaveBeenCalledWith(
          expect.stringMatching(/^newDeviceEmailSent:/),
          '1',
          'EX',
          300
        );
        expect(mockMailer.sendVerifyLoginEmail).toHaveBeenCalledTimes(0);

        expect(mockMetricsContext.setFlowCompleteSignal).toHaveBeenCalledTimes(
          1
        );
        expect(
          mockMetricsContext.setFlowCompleteSignal
        ).toHaveBeenNthCalledWith(1, 'account.login', 'login', 'email');

        expect(response.emailVerified).toBeTruthy();
        expect(response.sessionVerified).toBeTruthy();
        expect(response.verified).toBeTruthy();
        expect(response.verificationMethod).toBeFalsy();
        expect(response.verificationReason).toBeFalsy();
      });
    });

    // Regression test: when a session is unverified but mustVerify=false (e.g. a non-sync
    // login for an older account), the newDeviceLogin email must NOT be sent during login.
    // It will be sent by session.js:verify_code after the user completes token verification.
    // Previously the condition `tokenVerified || !mustVerify` would send it here too,
    // resulting in two emails.
    it('does not send new device login email during login when session is unverified (deferred to verify_code)', () => {
      const email = 'test@mozilla.com';
      mockDB.accountRecord = function () {
        return Promise.resolve({
          authSalt: hexString(32),
          data: hexString(32),
          email: email,
          emailVerified: true,
          primaryEmail: {
            normalizedEmail: normalizeEmail(email),
            email: email,
            isVerified: true,
            isPrimary: true,
          },
          kA: hexString(32),
          lastAuthAt: function () {
            return Date.now();
          },
          uid: uid,
          wrapWrapKb: hexString(32),
        });
      };

      // Simulate an unverified session state. This will suppress the sending of
      // a 'new device login' email.
      const originalCreateSessionToken = mockDB.createSessionToken;
      mockDB.createSessionToken = jest.fn(async (opts: any) => {
        const result = await originalCreateSessionToken(opts);
        result.tokenVerificationId = hexString(16);
        result.tokenVerified = false;
        return result;
      });

      return runTest(route, mockRequestNoKeys, (response: any) => {
        mockDB.createSessionToken = originalCreateSessionToken;

        const tokenData = mockDB.createSessionToken.mock.calls[0][0];
        expect(tokenData.tokenVerificationId).toBeTruthy();
        // newDeviceLogin email must NOT be sent during login when the session is
        // unverified — it will be sent by session.js:verify_code after verification.
        expect(mockFxaMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(0);
        expect(response.verified).toBeFalsy();

        // Restore the original function
        mockDB.createSessionToken = originalCreateSessionToken;
      });
    });

    it('creates an unverified session without mustVerify for forcedHeuristicEmailAddresses', () => {
      const email = 'test@mozilla.com';
      const { forcedSyncEmailAddresses, forcedHeuristicEmailAddresses } =
        config.signinConfirmation;
      config.signinConfirmation.forcedSyncEmailAddresses = /^$/;
      config.signinConfirmation.forcedHeuristicEmailAddresses =
        /.+@mozilla\.com$/;
      mockDB.accountRecord = function () {
        return Promise.resolve({
          authSalt: hexString(32),
          data: hexString(32),
          email: email,
          emailVerified: true,
          primaryEmail: {
            normalizedEmail: normalizeEmail(email),
            email: email,
            isVerified: true,
            isPrimary: true,
          },
          kA: hexString(32),
          lastAuthAt: function () {
            return Date.now();
          },
          uid: uid,
          wrapWrapKb: hexString(32),
        });
      };

      return runTest(route, mockRequestNoKeys, (response: any) => {
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        const tokenData = mockDB.createSessionToken.mock.calls[0][0];
        expect(tokenData.mustVerify).toBeFalsy();
        expect(tokenData.tokenVerificationId).toBeTruthy();
        expect(response.sessionVerified).toBeFalsy();
        expect(response.verificationMethod).toBe('email');
        expect(response.verificationReason).toBe('login');
      }).finally(() => {
        config.signinConfirmation.forcedSyncEmailAddresses =
          forcedSyncEmailAddresses;
        config.signinConfirmation.forcedHeuristicEmailAddresses =
          forcedHeuristicEmailAddresses;
      });
    });

    it('requires change password verification when the lockedAt field is set', () => {
      const email = 'test@mozilla.com';
      mockDB.accountRecord = function () {
        return Promise.resolve({
          authSalt: hexString(32),
          data: hexString(32),
          email: email,
          emailVerified: true,
          primaryEmail: {
            normalizedEmail: normalizeEmail(email),
            email: email,
            emailCode: 'ab12cd34',
            isVerified: true,
            isPrimary: true,
          },
          kA: hexString(32),
          lastAuthAt: function () {
            return Date.now();
          },
          uid: uid,
          wrapWrapKb: hexString(32),
          lockedAt: Date.now(),
        });
      };

      return runTest(route, mockRequestNoKeys, (response: any) => {
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        const tokenData = mockDB.createSessionToken.mock.calls[0][0];
        expect(tokenData.mustVerify).toBeTruthy();
        expect(tokenData.tokenVerificationId).toBeTruthy();
        expect(mockFxaMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(0);
        expect(mockFxaMailer.sendVerifyLoginCodeEmail).toHaveBeenCalledTimes(1);

        expect(mockMetricsContext.setFlowCompleteSignal).toHaveBeenCalledTimes(
          1
        );
        expect(
          mockMetricsContext.setFlowCompleteSignal
        ).toHaveBeenNthCalledWith(1, 'account.confirmed', 'login', 'email');

        expect(response.verified).toBeFalsy();
        expect(response.verificationMethod).toBe('email-otp');
        expect(response.verificationReason).toBe('change_password');
      });
    });

    it('requires verification when config.forcePasswordChange.forcedEmailAddresses match', () => {
      config.forcePasswordChange = {
        forcedEmailAddresses: /.+@forcepwdchange\.com$/,
      };
      const email = 'u5osi@forcepwdchange.com';
      mockDB.accountRecord = function () {
        return Promise.resolve({
          authSalt: hexString(32),
          data: hexString(32),
          email: email,
          emailVerified: true,
          primaryEmail: {
            normalizedEmail: normalizeEmail(email),
            email: email,
            emailCode: 'ab12cd34',
            isVerified: true,
            isPrimary: true,
          },
          kA: hexString(32),
          lastAuthAt: function () {
            return Date.now();
          },
          uid: uid,
          wrapWrapKb: hexString(32),
          lockedAt: Date.now(),
        });
      };
      mockRequestNoKeys.payload.email = email;

      return runTest(route, mockRequestNoKeys, (response: any) => {
        expect(response.verified).toBeFalsy();
        expect(response.verificationMethod).toBe('email-otp');
        expect(response.verificationReason).toBe('change_password');
      });
    });

    it('unverified account gets account confirmation email', () => {
      const email = 'test@mozilla.com';
      mockRequest.payload.email = email;
      mockDB.accountRecord = function () {
        return Promise.resolve({
          authSalt: hexString(32),
          data: hexString(32),
          email: mockRequest.payload.email,
          emailVerified: false,
          primaryEmail: {
            normalizedEmail: normalizeEmail(email),
            email: email,
            isVerified: false,
            isPrimary: true,
          },
          kA: hexString(32),
          lastAuthAt: function () {
            return Date.now();
          },
          uid: uid,
          wrapWrapKb: hexString(32),
        });
      };

      return runTest(route, mockRequest, (response: any) => {
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        const tokenData = mockDB.createSessionToken.mock.calls[0][0];
        expect(tokenData.mustVerify).toBeTruthy();
        expect(tokenData.tokenVerificationId).toBeTruthy();
        expect(mockFxaMailer.sendVerifyEmail).toHaveBeenCalledTimes(1);
        expect(mockMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(0);
        expect(mockMailer.sendVerifyLoginEmail).toHaveBeenCalledTimes(0);
        expect(response.verified).toBeFalsy();
        expect(response.verificationMethod).toBe('email');
        expect(response.verificationReason).toBe('signup');
      });
    });

    it('should return an error if email fails to send', async () => {
      mockFxaMailer.sendVerifyLoginEmail = jest.fn((_opts: any): any =>
        Promise.reject()
      );

      await expect(runTest(route, mockRequest)).rejects.toMatchObject({
        message: 'Failed to send email',
        output: {
          payload: {
            code: 500,
            errno: 151,
            error: 'Internal Server Error',
          },
        },
      });
    });

    describe('skip for new accounts', () => {
      function setupSkipNewAccounts(
        enabled: any,
        accountCreatedSince: any,
        makeRoutesOptions: any = {}
      ) {
        config.signinConfirmation.skipForNewAccounts = {
          enabled: enabled,
          maxAge: 5,
        };

        const email = mockRequest.payload.email;

        mockDB.accountRecord = function () {
          return Promise.resolve({
            authSalt: hexString(32),
            createdAt: Date.now() - accountCreatedSince,
            data: hexString(32),
            email: email,
            emailVerified: true,
            primaryEmail: {
              normalizedEmail: normalizeEmail(email),
              email: email,
              isVerified: true,
              isPrimary: true,
            },
            kA: hexString(32),
            lastAuthAt: function () {
              return Date.now();
            },
            uid: uid,
            wrapWrapKb: hexString(32),
          });
        };

        const innerAccountRoutes = makeRoutes({
          ...makeRoutesOptions,
          checkPassword: function () {
            return Promise.resolve(true);
          },
          config: config,
          customs: mockCustoms,
          db: mockDB,
          log: mockLog,
          mailer: mockMailer,
          push: mockPush,
          cadReminders: mockCadReminders,
        });

        route = getRoute(innerAccountRoutes, '/account/login');
      }

      it('is disabled', () => {
        setupSkipNewAccounts(false, 0);

        return runTest(route, mockRequest, (response: any) => {
          expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
          const tokenData = mockDB.createSessionToken.mock.calls[0][0];
          expect(tokenData.mustVerify).toBeTruthy();
          expect(tokenData.tokenVerificationId).toBeTruthy();
          expect(mockFxaMailer.sendVerifyEmail).toHaveBeenCalledTimes(0);
          expect(mockMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(0);
          expect(response.verified).toBeFalsy();
          expect(response.verificationMethod).toBe('email');
          expect(response.verificationReason).toBe('login');

          expect(mockFxaMailer.sendVerifyLoginEmail).toHaveBeenCalledTimes(1);
          const sendVerifyLoginEmailArgs =
            mockFxaMailer.sendVerifyLoginEmail.mock.calls[0][0];
          expect(sendVerifyLoginEmailArgs.acceptLanguage).toBe('en');
          expect(sendVerifyLoginEmailArgs.location.city).toBe('Mountain View');
          expect(sendVerifyLoginEmailArgs.location.country).toBe(
            'United States'
          );
          expect(sendVerifyLoginEmailArgs.timeZone).toBe('America/Los_Angeles');
        });
      });

      it('skip sign-in confirmation on recently created account', () => {
        setupSkipNewAccounts(true, 0);

        return runTest(route, mockRequest, (response: any) => {
          expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
          const tokenData = mockDB.createSessionToken.mock.calls[0][0];
          expect(tokenData.tokenVerificationId).toBeFalsy();
          expect(mockMailer.sendVerifyEmail).toHaveBeenCalledTimes(0);
          expect(mockFxaMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(
            1
          );
          expect(response.emailVerified).toBeTruthy();

          expect(mockCadReminders.delete).toHaveBeenCalledTimes(1);

          expect(glean.login.success).toHaveBeenCalledTimes(1);
        });
      });

      it("don't skip sign-in confirmation on older account", () => {
        setupSkipNewAccounts(true, 10);

        return runTest(route, mockRequest, (response: any) => {
          expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
          const tokenData = mockDB.createSessionToken.mock.calls[0][0];
          expect(tokenData.tokenVerificationId).toBeTruthy();
          expect(mockFxaMailer.sendVerifyLoginEmail).toHaveBeenCalledTimes(1);
          expect(mockFxaMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(
            0
          );
          expect(response.verified).toBeFalsy();
        });
      });

      it('do not error if new device login notification is blocked', () => {
        setupSkipNewAccounts(true, 0);

        mockMailer.sendNewDeviceLoginEmail = jest.fn(() =>
          Promise.reject(error.emailBouncedHard())
        );

        return runTest(route, mockRequest, (response: any) => {
          expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
          const tokenData = mockDB.createSessionToken.mock.calls[0][0];
          expect(tokenData.tokenVerificationId).toBeFalsy();
          expect(mockFxaMailer.sendVerifyEmail).toHaveBeenCalledTimes(0);
          expect(mockFxaMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(
            1
          );
          expect(mockFxaMailer.sendNewDeviceLoginEmail).toHaveBeenNthCalledWith(
            1,
            expect.objectContaining({
              deviceId: mockRequest.payload.metricsContext.deviceId,
              flowId: mockRequest.payload.metricsContext.flowId,
              flowBeginTime: mockRequest.payload.metricsContext.flowBeginTime,
              sync: true,
              uid,
            })
          );
          expect(response.emailVerified).toBeTruthy();
        });
      });

      it('logs metrics when accountAge is under maxAge config threshold', () => {
        glean.loginConfirmSkipFor.newAccount.mockReset();

        const mockAccountEventsManager = {
          recordSecurityEvent: jest.fn(),
        };
        setupSkipNewAccounts(true, 0, { mockAccountEventsManager });

        return runTest(route, mockRequest, () => {
          expect(glean.loginConfirmSkipFor.newAccount).toHaveBeenCalledTimes(1);
          expect(statsd.increment).toHaveBeenNthCalledWith(
            1,
            'account.signin.confirm.bypass.newAccount',
            expect.anything()
          );
          expect(
            mockAccountEventsManager.recordSecurityEvent
          ).toHaveBeenCalledWith(
            mockDB,
            expect.objectContaining({
              name: 'account.signin_confirm_bypass_new_account',
              uid,
              ipAddr: mockRequest.app.clientAddress,
              additionalInfo: expect.objectContaining({
                userAgent: mockRequest.headers['user-agent'],
                location: mockRequest.app.geo.location,
              }),
            })
          );
        });
      });

      it('logs metrics when sign-in ipProfiling is allowed and a known ip address is used within threshold', () => {
        glean.loginConfirmSkipFor.knownIp.mockReset();
        config.securityHistory.ipProfiling.allowedRecency = 1 * 60 * 1000; // 1 minute
        mockDB.verifiedLoginSecurityEvents = jest.fn(() => {
          return Promise.resolve([
            {
              name: 'account.login',
              createdAt: Date.now(),
              verified: true,
            },
          ]);
        });
        const mockAccountEventsManager = {
          recordSecurityEvent: jest.fn(),
        };
        setupSkipNewAccounts(true, 0, { mockAccountEventsManager });

        return runTest(route, mockRequest, () => {
          expect(mockDB.verifiedLoginSecurityEvents).toHaveBeenCalledTimes(1);

          expect(glean.loginConfirmSkipFor.knownIp).toHaveBeenCalled();
          expect(
            mockAccountEventsManager.recordSecurityEvent
          ).toHaveBeenCalledWith(
            mockDB,
            expect.objectContaining({
              name: 'account.signin_confirm_bypass_known_ip',
              uid,
              ipAddr: mockRequest.app.clientAddress,
              additionalInfo: expect.objectContaining({
                userAgent: mockRequest.headers['user-agent'],
                location: mockRequest.app.geo.location,
              }),
            })
          );
        });
      });

      afterEach(() => {
        config.signinConfirmation.skipForNewAccounts = undefined;
        config.securityHistory.ipProfiling.allowedRecency =
          defaultConfig.securityHistory.ipProfiling.allowedRecency;
        mockDB.verifiedLoginSecurityEvents = jest.fn(() => Promise.resolve([]));
      });
    });

    it('logs a Glean ping on verify login code email sent', () => {
      glean.login.verifyCodeEmailSent.mockReset();
      return runTest(
        route,
        {
          ...mockRequest,
          payload: {
            ...mockRequest.payload,
            verificationMethod: 'email-otp',
          },
        },
        () => {
          expect(glean.login.verifyCodeEmailSent).toHaveBeenCalledTimes(1);
        }
      );
    });

    describe('skip for email regex', () => {
      function setupSkipForEmailRegex(email: string, regex: RegExp) {
        config.securityHistory.ipProfiling.allowedRecency = 0;
        config.signinConfirmation.skipForNewAccounts = { enabled: false };
        config.signinConfirmation.skipForEmailRegex = regex;

        mockDB.verifiedLoginSecurityEvents = jest.fn(() => Promise.resolve([]));

        mockRequest.payload.email = email;

        mockDB.accountRecord = () => {
          return Promise.resolve({
            authSalt: hexString(32),
            data: hexString(32),
            email,
            emailVerified: true,
            primaryEmail: {
              normalizedEmail: normalizeEmail(email),
              email,
              isVerified: true,
              isPrimary: true,
            },
            kA: hexString(32),
            lastAuthAt: () => Date.now(),
            uid,
            wrapWrapKb: hexString(32),
          });
        };

        const innerAccountRoutes = makeRoutes({
          checkPassword: () => Promise.resolve(true),
          config,
          customs: mockCustoms,
          db: mockDB,
          log: mockLog,
          mailer: mockMailer,
          push: mockPush,
        });

        route = getRoute(innerAccountRoutes, '/account/login');
      }
      beforeEach(() => {
        // one test is checking the statsd, and this is included in it.
        // We set it here, and reset in the afterEach to avoid having the
        // config state leak to other tests if these fail
        mockRequest.app.clientIdTag = 'test-client-id';
        statsd.increment.mockClear();
      });
      afterEach(() => {
        config.securityHistory.ipProfiling.allowedRecency =
          defaultConfig.securityHistory.ipProfiling.allowedRecency;
        config.signinConfirmation.skipForEmailRegex = /^$/;
        mockRequest.app.clientIdTag = undefined;
      });

      it('should skip sign-in confirmation for email matching regex', () => {
        setupSkipForEmailRegex('qa-test@example.com', /.+@example\.com$/);

        return runTest(route, mockRequest, (response: any) => {
          expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
          const tokenData = mockDB.createSessionToken.mock.calls[0][0];
          expect(tokenData.tokenVerificationId).toBeFalsy();
          expect(response.emailVerified).toBeTruthy();
        });
      });

      it('should not skip sign-in confirmation for email not matching regex', () => {
        setupSkipForEmailRegex('user@other.com', /.+@example\.com$/);

        return runTest(route, mockRequest, (response: any) => {
          expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
          const tokenData = mockDB.createSessionToken.mock.calls[0][0];
          expect(tokenData.tokenVerificationId).toBeTruthy();
          expect(response.verified).toBeFalsy();
        });
      });

      it('should increment statsd metric for emailAlways', () => {
        setupSkipForEmailRegex('qa-test@example.com', /.+@example\.com$/);

        return runTest(route, mockRequest, () => {
          expect(statsd.increment).toHaveBeenNthCalledWith(
            1,
            'account.signin.confirm.bypass.emailAlways',
            { clientId: 'test-client-id' }
          );
          mockRequest.app.clientIdTag = undefined;
        });
      });
    });

    describe('skip for known device', () => {
      let mockAccountEventsManager: any;
      let savedIpProfiling: any;
      let savedRoute: any;

      beforeEach(() => {
        savedIpProfiling = config.securityHistory.ipProfiling;
        savedRoute = route;
        config.securityHistory.ipProfiling = {};
        config.signinConfirmation.skipForNewAccounts = { enabled: false };
        config.signinConfirmation.deviceFingerprinting = {
          enabled: true,
          reportOnlyMode: false,
          duration: 604800000, // 7 days
        };

        const email = mockRequest.payload.email;

        mockDB.accountRecord = function () {
          return Promise.resolve({
            authSalt: hexString(32),
            createdAt: Date.now(),
            data: hexString(32),
            email: email,
            emailVerified: true,
            primaryEmail: {
              normalizedEmail: normalizeEmail(email),
              email: email,
              isVerified: true,
              isPrimary: true,
            },
            kA: hexString(32),
            lastAuthAt: function () {
              return Date.now();
            },
            uid: uid,
            wrapWrapKb: hexString(32),
          });
        };

        mockAccountEventsManager = {
          recordSecurityEvent: jest.fn(),
        };

        const innerAccountRoutes = makeRoutes({
          checkPassword: function () {
            return Promise.resolve(true);
          },
          config: {
            ...config,
            oauth: {
              ...config.oauth,
              openid: {
                key: 'test-key',
              },
            },
          },
          customs: mockCustoms,
          db: mockDB,
          log: mockLog,
          mailer: mockMailer,
          push: mockPush,
          cadReminders: mockCadReminders,
          mockAccountEventsManager: mockAccountEventsManager,
        });

        route = getRoute(innerAccountRoutes, '/account/login');
      });

      afterEach(() => {
        config.securityHistory.ipProfiling = savedIpProfiling;
        route = savedRoute;
      });

      it('should skip verification when device is recognized and not in report-only mode', () => {
        mockDB.verifiedLoginSecurityEventsByUid = jest.fn(() =>
          Promise.resolve([
            {
              name: 'account.login',
              verified: true,
              createdAt: Date.now() - 60 * 60 * 1000, // 1 hour ago
              additionalInfo: JSON.stringify({
                userAgent:
                  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                location: { country: 'US', state: 'CA' },
              }),
            },
          ])
        );

        const requestWithUserAgent = {
          ...mockRequest,
          headers: {
            'user-agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          },
        };

        return runTest(route, requestWithUserAgent, (response: any) => {
          expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
          const tokenData = mockDB.createSessionToken.mock.calls[0][0];
          expect(tokenData.mustVerify).toBeFalsy();
          expect(response.sessionVerified).toBeTruthy();

          expect(statsd.increment).toHaveBeenNthCalledWith(
            1,
            'account.signin.confirm.bypass.knownDevice',
            expect.anything()
          );

          expect(
            mockAccountEventsManager.recordSecurityEvent
          ).toHaveBeenCalledWith(
            mockDB,
            expect.objectContaining({
              name: 'account.signin_confirm_bypass_known_device',
              uid: uid,
              ipAddr: requestWithUserAgent.app.clientAddress,
              tokenId: undefined,
              additionalInfo: expect.objectContaining({
                userAgent:
                  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                location: requestWithUserAgent.app.geo.location,
              }),
            })
          );
        });
      });

      it('should not skip verification when device is not recognized', () => {
        mockDB.verifiedLoginSecurityEventsByUid = jest.fn(() =>
          Promise.resolve([])
        );

        const requestWithDifferentUserAgent = {
          ...mockRequest,
          headers: {
            'user-agent':
              'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
          },
        };

        return runTest(
          route,
          requestWithDifferentUserAgent,
          (response: any) => {
            expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
            const tokenData = mockDB.createSessionToken.mock.calls[0][0];
            expect(tokenData.mustVerify).toBeTruthy();
            expect(response.verified).toBeFalsy();

            expect(statsd.increment).toHaveBeenNthCalledWith(
              1,
              'account.signin.confirm.device.notfound',
              expect.anything()
            );
          }
        );
      });

      it('should not skip verification when in report-only mode', () => {
        config.signinConfirmation.deviceFingerprinting.reportOnlyMode = true;

        mockDB.verifiedLoginSecurityEventsByUid = jest.fn(() =>
          Promise.resolve([
            {
              name: 'account.login',
              verified: true,
              createdAt: Date.now() - 60 * 60 * 1000,
              additionalInfo: JSON.stringify({
                userAgent:
                  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                location: { country: 'US', state: 'CA' },
              }),
            },
          ])
        );

        const requestWithUserAgent = {
          ...mockRequest,
          headers: {
            'user-agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          },
        };

        return runTest(route, requestWithUserAgent, (response: any) => {
          expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
          const tokenData = mockDB.createSessionToken.mock.calls[0][0];
          expect(tokenData.mustVerify).toBeTruthy();
          expect(response.verified).toBeFalsy();

          // StatsD metric is emitted for report-only mode (non-enforcing)
          expect(statsd.increment).toHaveBeenNthCalledWith(
            1,
            'account.signin.confirm.bypass.knownDevice.reportOnly',
            expect.anything()
          );
        });
      });

      it('should handle errors gracefully and continue to existing logic', () => {
        mockDB.verifiedLoginSecurityEventsByUid = jest.fn(() =>
          Promise.reject(new Error('Database connection failed'))
        );

        return runTest(route, mockRequest, () => {
          // Should continue to existing verification logic despite fingerprinting error
          expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
          const tokenData = mockDB.createSessionToken.mock.calls[0][0];
          expect(tokenData.mustVerify).toBeTruthy();
        });
      });

      it('should not call device fingerprinting when disabled', () => {
        config.signinConfirmation.deviceFingerprinting.enabled = false;

        const originalSpy = mockDB.verifiedLoginSecurityEventsByUid;
        mockDB.verifiedLoginSecurityEventsByUid = jest.fn(() =>
          Promise.resolve([])
        );

        return runTest(route, mockRequest, () => {
          // Should not call the device fingerprinting database method
          expect(mockDB.verifiedLoginSecurityEventsByUid).toHaveBeenCalledTimes(
            0
          );
          mockDB.verifiedLoginSecurityEventsByUid = originalSpy;
        });
      });
    });
  });

  it('creating too many sessions causes an error to be logged', () => {
    const oldSessions = mockDB.sessions;
    mockDB.sessions = jest.fn(() => {
      return Promise.resolve(new Array(200));
    });
    mockLog.error = jest.fn();
    mockRequest.app.clientAddress = '63.245.221.32';
    return runTest(route, mockRequest, () => {
      expect(mockLog.error).toHaveBeenCalledTimes(0);
    }).then(() => {
      mockDB.sessions = jest.fn(() => {
        return Promise.resolve(new Array(201));
      });
      mockLog.error.mockClear();
      return runTest(route, mockRequest, () => {
        expect(mockLog.error).toHaveBeenCalledTimes(1);
        expect(mockLog.error).toHaveBeenNthCalledWith(
          1,
          'Account.login',
          expect.objectContaining({ numSessions: 201 })
        );
        mockDB.sessions = oldSessions;
      });
    });
  });

  describe('checks security history', () => {
    let record: any;
    const clientAddress = mockRequest.app.clientAddress;
    beforeEach(() => {
      mockLog.info = jest.fn((op: any, arg: any) => {
        if (op.indexOf('Account.history') === 0) {
          record = arg;
        }
      });
    });

    it('with a seen ip address', () => {
      record = undefined;
      let securityQuery: any;
      mockDB.verifiedLoginSecurityEvents = jest.fn((arg: any) => {
        securityQuery = arg;
        return Promise.resolve([
          {
            name: 'account.login',
            createdAt: Date.now(),
            verified: true,
          },
        ]);
      });
      return runTest(route, mockRequest, () => {
        expect(mockDB.verifiedLoginSecurityEvents).toHaveBeenCalledTimes(1);
        expect(securityQuery.uid).toBe(uid);
        expect(securityQuery.ipAddr).toBe(clientAddress);

        expect(record).toBeTruthy();
        expect(mockLog.info).toHaveBeenNthCalledWith(
          1,
          'Account.history.verified',
          expect.anything()
        );
        expect(record.uid).toBe(uid);
        expect(record.events).toBe(1);
        expect(record.recency).toBe('day');
      });
    });

    it('with a seen, unverified ip address', () => {
      record = undefined;
      let securityQuery: any;
      mockDB.verifiedLoginSecurityEvents = jest.fn((arg: any) => {
        securityQuery = arg;
        return Promise.resolve([
          {
            name: 'account.login',
            createdAt: Date.now(),
            verified: false,
          },
        ]);
      });
      return runTest(route, mockRequest, () => {
        expect(mockDB.verifiedLoginSecurityEvents).toHaveBeenCalledTimes(1);
        expect(securityQuery.uid).toBe(uid);
        expect(securityQuery.ipAddr).toBe(clientAddress);

        expect(record).toBeTruthy();
        expect(mockLog.info).toHaveBeenNthCalledWith(
          1,
          'Account.history.unverified',
          expect.anything()
        );
        expect(record.uid).toBe(uid);
        expect(record.events).toBe(1);
      });
    });

    it('with a new ip address', () => {
      record = undefined;
      let securityQuery: any;
      mockDB.verifiedLoginSecurityEvents = jest.fn((arg: any) => {
        securityQuery = arg;
        return Promise.resolve([]);
      });
      return runTest(route, mockRequest, () => {
        expect(mockDB.verifiedLoginSecurityEvents).toHaveBeenCalledTimes(1);
        expect(securityQuery.uid).toBe(uid);
        expect(securityQuery.ipAddr).toBe(clientAddress);

        expect(record).toBeUndefined();
      });
    });
  });

  it('records security event', () => {
    const clientAddress = mockRequest.app.clientAddress;
    let securityQuery: any;
    mockDB.securityEvent = jest.fn((arg: any) => {
      securityQuery = arg;
      return Promise.resolve();
    });
    return runTest(route, mockRequest, () => {
      expect(mockDB.securityEvent).toHaveBeenCalledTimes(
        ((expect as any).toBeGreaterThanOrEqual ? undefined : 1) as number
      );
      expect(securityQuery.uid).toBe(uid);
      expect(securityQuery.ipAddr).toBe(clientAddress);
      expect(securityQuery.name).toBe('account.login');
    });
  });

  describe('blocked by customs', () => {
    describe('can unblock', () => {
      const oldCheck = mockCustoms.check;

      beforeAll(() => {
        mockCustoms.check = (_request: any, _email: any, action: any) => {
          if (action === 'unblockCodeFailed') {
            return Promise.resolve(false);
          }
          return Promise.reject(error.requestBlocked(true));
        };
      });

      beforeEach(() => {
        mockLog.activityEvent.mockClear();
        mockLog.flowEvent.mockClear();
      });

      afterAll(() => {
        mockCustoms.check = oldCheck;
      });

      describe('signin unblock enabled', () => {
        beforeAll(() => {
          mockLog.flowEvent.mockClear();
        });

        it('without unblock code', async () => {
          await expect(runTest(route, mockRequest)).rejects.toMatchObject({
            errno: error.ERRNO.REQUEST_BLOCKED,
            output: {
              statusCode: 400,
              payload: {
                verificationMethod: 'email-captcha',
                verificationReason: 'login',
              },
            },
          });
          expect(mockLog.flowEvent).toHaveBeenCalledTimes(1);
          expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
            1,
            expect.objectContaining({ event: 'account.login.blocked' })
          );
          mockLog.flowEvent.mockClear();
        });

        describe('with unblock code', () => {
          it('invalid code', async () => {
            mockDB.consumeUnblockCode = () =>
              Promise.reject(error.invalidUnblockCode());
            await expect(
              runTest(route, mockRequestWithUnblockCode)
            ).rejects.toMatchObject({
              errno: error.ERRNO.INVALID_UNBLOCK_CODE,
              output: { statusCode: 400 },
            });
            expect(mockLog.flowEvent).toHaveBeenCalledTimes(2);
            expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
              2,
              expect.objectContaining({
                event: 'account.login.invalidUnblockCode',
              })
            );
            mockLog.flowEvent.mockClear();
          });

          it('expired code', async () => {
            // test 5 seconds old, to reduce flakiness of test
            mockDB.consumeUnblockCode = () =>
              Promise.resolve({
                createdAt:
                  Date.now() - (config.signinUnblock.codeLifetime + 5000),
              });
            await expect(
              runTest(route, mockRequestWithUnblockCode)
            ).rejects.toMatchObject({
              errno: error.ERRNO.INVALID_UNBLOCK_CODE,
              output: { statusCode: 400 },
            });
            expect(mockLog.flowEvent).toHaveBeenCalledTimes(2);
            expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
              2,
              expect.objectContaining({
                event: 'account.login.invalidUnblockCode',
              })
            );
            mockLog.activityEvent.mockClear();
            mockLog.flowEvent.mockClear();
          });

          it('unknown account', async () => {
            mockDB.accountRecord = () => Promise.reject(error.unknownAccount());
            mockDB.emailRecord = () => Promise.reject(error.unknownAccount());
            await expect(
              runTest(route, mockRequestWithUnblockCode)
            ).rejects.toMatchObject({
              errno: error.ERRNO.REQUEST_BLOCKED,
              output: { statusCode: 400 },
            });
          });

          it('valid code', () => {
            mockDB.consumeUnblockCode = () =>
              Promise.resolve({ createdAt: Date.now() });
            return runTest(route, mockRequestWithUnblockCode, (res: any) => {
              expect(mockLog.flowEvent).toHaveBeenCalledTimes(4);
              expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
                1,
                expect.objectContaining({ event: 'account.login.blocked' })
              );
              expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
                2,
                expect.objectContaining({
                  event: 'account.login.confirmedUnblockCode',
                })
              );
              expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
                3,
                expect.objectContaining({ event: 'account.login' })
              );
              expect(mockLog.flowEvent).toHaveBeenNthCalledWith(
                4,
                expect.objectContaining({ event: 'flow.complete' })
              );
            });
          });
        });
      });
    });

    describe('cannot unblock', () => {
      const oldCheck = mockCustoms.check;
      beforeAll(() => {
        mockCustoms.check = () => Promise.reject(error.requestBlocked(false));
      });

      afterAll(() => {
        mockCustoms.check = oldCheck;
      });

      it('without an unblock code', async () => {
        try {
          await runTest(route, mockRequest);
          expect(true).toBe(false); // should not reach
        } catch (err: any) {
          expect(err.errno).toBe(error.ERRNO.REQUEST_BLOCKED);
          expect(err.output.statusCode).toBe(400);
          expect(err.output.payload.verificationMethod).toBeUndefined();
          expect(err.output.payload.verificationReason).toBeUndefined();
        }
      });

      it('with unblock code', async () => {
        try {
          await runTest(route, mockRequestWithUnblockCode);
          expect(true).toBe(false); // should not reach
        } catch (err: any) {
          expect(err.errno).toBe(error.ERRNO.REQUEST_BLOCKED);
          expect(err.output.statusCode).toBe(400);
          expect(err.output.payload.verificationMethod).toBeUndefined();
          expect(err.output.payload.verificationReason).toBeUndefined();
        }
      });
    });
  });

  it('fails login with non primary email', () => {
    const email = 'foo@mail.com';
    mockDB.accountRecord = jest.fn(() => {
      return Promise.resolve({
        primaryEmail: {
          normalizedEmail: normalizeEmail(email),
          email: email,
          isVerified: true,
          isPrimary: false,
        },
      });
    });
    return runTest(route, mockRequest).then(
      () => {
        throw new Error('should have thrown');
      },
      (err: any) => {
        expect(mockDB.accountRecord).toHaveBeenCalledTimes(1);
        expect(err.errno).toBe(142);
      }
    );
  });

  it('fails login when requesting TOTP verificationMethod and TOTP not setup', () => {
    mockDB.totpToken = jest.fn(() => {
      return Promise.resolve({
        verified: true,
        enabled: false,
      });
    });
    mockRequest.payload.verificationMethod = 'totp-2fa';
    return runTest(route, mockRequest).then(
      () => {
        throw new Error('should have thrown');
      },
      (err: any) => {
        expect(mockDB.totpToken).toHaveBeenCalledTimes(1);
        expect(err.errno).toBe(160);
      }
    );
  });

  it('can refuse new account logins for selected OAuth clients', async () => {
    const innerRoute = getRoute(
      makeRoutes({
        config: {
          oauth: {
            disableNewConnectionsForClients: ['d15ab1edd15ab1ed'],
          },
        },
      }),
      '/account/login'
    );

    const innerMockRequest = mocks.mockRequest({
      payload: {
        service: 'd15ab1edd15ab1ed',
      },
    });

    await expect(runTest(innerRoute, innerMockRequest)).rejects.toMatchObject({
      output: { statusCode: 503 },
      errno: error.ERRNO.DISABLED_CLIENT_ID,
    });
  });

  it('should use RP CMS email content for new login email', () => {
    rpConfigManager.fetchCMSData.mockClear();
    const email = 'test@mozilla.com';
    mockDB.accountRecord = function () {
      return Promise.resolve({
        authSalt: hexString(32),
        data: hexString(32),
        email: 'test@mozilla.com',
        emailVerified: true,
        primaryEmail: {
          normalizedEmail: normalizeEmail(email),
          email: email,
          isVerified: true,
          isPrimary: true,
        },
        kA: hexString(32),
        lastAuthAt: function () {
          return Date.now();
        },
        uid: uid,
        wrapWrapKb: hexString(32),
      });
    };

    const originalCreateSessionToken = mockDB.createSessionToken;

    // Simulate a verified session state. This will result in a new device
    // login email being sent.
    mockDB.createSessionToken = jest.fn(async (opts: any) => {
      const result = await originalCreateSessionToken(opts);
      result.tokenVerificationId = null;
      result.tokenVerified = true;
      return result;
    });

    return runTest(route, mockRequestWithRpCmsConfig, () => {
      mockDB.createSessionToken = originalCreateSessionToken;
      expect(mockFxaMailer.sendNewDeviceLoginEmail).toHaveBeenCalledTimes(1);
      const args = mockFxaMailer.sendNewDeviceLoginEmail.mock.calls[0];
      const emailMessage = args[0];
      expect(emailMessage.cmsRpClientId).toBe('00f00f');
      expect(emailMessage.cmsRpFromName).toBe('Testo Inc.');
      expect(emailMessage.entrypoint).toBe('testo');
      expect(emailMessage.logoUrl).toBe('http://img.exmpl.gg/logo.svg');
      expect(emailMessage.subject).toBe(
        rpCmsConfig.NewDeviceLoginEmail.subject
      );
      expect(emailMessage.headline).toBe(
        rpCmsConfig.NewDeviceLoginEmail.headline
      );
      expect(emailMessage.description).toBe(
        rpCmsConfig.NewDeviceLoginEmail.description
      );
    });
  });
});

describe('/account/credentials/status', () => {
  const uid = 'f9416ce3703e4916a4cd6b1e665a3f1a';

  beforeEach(() => {
    mocks.mockOAuthClientInfo();
  });

  afterEach(() => {
    Container.reset();
  });

  function makeRequest() {
    return mocks.mockRequest({ payload: { email: TEST_EMAIL } });
  }

  function makeRoute(mockDB: any) {
    return getRoute(
      makeRoutes({
        db: mockDB,
        customs: { check: () => Promise.resolve() },
      }),
      '/account/credentials/status'
    );
  }

  it('reports the credential version for an enabled account', async () => {
    const mockDB = mocks.mockDB({ email: TEST_EMAIL, uid });
    const response = await runTest(makeRoute(mockDB), makeRequest());
    expect(response).toEqual({
      currentVersion: 'v1',
      clientSalt: undefined,
      upgradeNeeded: true,
    });
  });

  it('rejects a disabled account with ACCOUNT_DISABLED', async () => {
    const mockDB = mocks.mockDB({
      email: TEST_EMAIL,
      uid,
      disabledAt: MOCK_DISABLED_AT,
    });
    await expect(
      runTest(makeRoute(mockDB), makeRequest())
    ).rejects.toMatchObject({ errno: error.ERRNO.ACCOUNT_DISABLED });
  });
});

describe('/account/keys', () => {
  const keyFetchTokenId = hexString(16);
  const uid = crypto.randomBytes(16).toString('hex');
  const mockLog = createMock<AuthLoggerType>();
  const mockRequest = mocks.mockRequest({
    credentials: {
      emailVerified: true,
      id: keyFetchTokenId,
      keyBundle: hexString(16),
      tokenVerificationId: undefined,
      tokenVerified: true,
      uid: uid,
    },
    log: mockLog,
  });
  const mockDB = mocks.mockDB();
  const accountRoutes = makeRoutes({
    db: mockDB,
    log: mockLog,
  });
  const route = getRoute(accountRoutes, '/account/keys');

  it('verified token', () => {
    return runTest(route, mockRequest, (response: any) => {
      expect(response).toEqual({
        bundle: mockRequest.auth.credentials.keyBundle,
      });

      expect(mockDB.deleteKeyFetchToken).toHaveBeenCalledTimes(1);
      let args = mockDB.deleteKeyFetchToken.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0]).toBe(mockRequest.auth.credentials);

      expect(mockLog.activityEvent).toHaveBeenCalledTimes(1);
      args = mockLog.activityEvent.mock.calls[0];
      expect(args.length).toBe(1);
      expect(args[0]).toEqual({
        country: 'United States',
        event: 'account.keyfetch',
        region: 'California',
        service: undefined,
        userAgent: 'test user-agent',
        uid: uid,
        sigsciRequestId: 'test-sigsci-id',
        clientJa4: 'test-ja4',
      });
    }).then(() => {
      mockLog.activityEvent.mockClear();
      mockDB.deleteKeyFetchToken.mockClear();
    });
  });

  it('unverified token', () => {
    mockRequest.auth.credentials.tokenVerificationId = hexString(16);
    mockRequest.auth.credentials.tokenVerified = false;
    return runTest(route, mockRequest)
      .then(
        () => {
          throw new Error('should have thrown');
        },
        (response: any) => {
          expect(response.errno).toBe(104);
          expect(response.message).toBe('Unconfirmed account');
        }
      )
      .then(() => {
        mockLog.activityEvent.mockClear();
      });
  });
});

describe('/account/destroy', () => {
  const email = 'foo@example.com';
  const tokenVerified = true;
  const uid = crypto.randomBytes(16).toString('hex');

  let mockDB: any,
    mockLog: any,
    mockRequest: any,
    mockPush: any,
    mockPushbox: any,
    mockCustoms: any;

  beforeEach(async () => {
    mockDB = {
      ...mocks.mockDB({ email: email, uid: uid }),
    };
    mockLog = createMock<AuthLoggerType>();
    mockCustoms = mocks.mockCustoms();
    mockRequest = mocks.mockRequest({
      credentials: { uid, email, tokenVerified },
      log: mockLog,
      payload: {
        email: email,
        authPW: new Array(65).join('f'),
      },
    });
    installMockFxaMailer();
    mocks.mockOAuthClientInfo();
  });

  afterEach(() => {
    glean.account.deleteComplete.mockReset();
  });

  function buildRoute(subscriptionsEnabled = true, passwordMatches = true) {
    const accountRoutes = makeRoutes({
      checkPassword: function () {
        return Promise.resolve(passwordMatches);
      },
      config: {
        subscriptions: {
          enabled: subscriptionsEnabled,
          paypalNvpSigCredentials: {
            enabled: true,
          },
        },
        accountDestroy: {
          requireVerifiedAccount: false,
        },
        domain: 'wibble',
      },
      db: mockDB,
      log: mockLog,
      push: mockPush,
      pushbox: mockPushbox,
      customs: mockCustoms,
    });
    return getRoute(accountRoutes, '/account/destroy');
  }

  it('should delete the account and enqueue account task', () => {
    const route = buildRoute();

    return runTest(route, mockRequest, () => {
      expect(mockDB.account).toHaveBeenCalledTimes(1);
      expect(mockDB.account).toHaveBeenCalledWith(uid);

      expect(mockAccountQuickDelete).toHaveBeenCalledTimes(1);
      expect(mockAccountQuickDelete).toHaveBeenCalledWith(
        uid,
        ReasonForDeletion.UserRequested
      );

      expect(mockGetAccountCustomerByUid).toHaveBeenCalledTimes(1);
      expect(mockGetAccountCustomerByUid).toHaveBeenCalledWith(uid);
      expect(mockAccountTasksDeleteAccount).toHaveBeenCalledTimes(1);
      expect(mockAccountTasksDeleteAccount).toHaveBeenCalledWith({
        uid,
        customerId: 'customer123',
        reason: ReasonForDeletion.UserRequested,
      });
      expect(glean.account.deleteComplete).toHaveBeenCalledTimes(1);
      expect(glean.account.deleteComplete).toHaveBeenCalledWith(mockRequest, {
        uid,
      });
      expect(mockLog.info).toHaveBeenCalledTimes(1);
      expect(mockLog.info).toHaveBeenCalledWith('accountDeleted.ByRequest', {
        uid,
      });
    });
  });

  it('should propagate the error and skip enqueueing the cloud task when quickDelete fails', async () => {
    const route = buildRoute();
    // makeRoutes() reassigns mockAccountQuickDelete during buildRoute(),
    // so attach the rejection AFTER buildRoute().
    const quickDeleteError = error.accountDeletionFailed();
    mockAccountQuickDelete.mockRejectedValueOnce(quickDeleteError);

    await expect(runTest(route, mockRequest)).rejects.toMatchObject({
      errno: error.ERRNO.ACCOUNT_DELETION_FAILED,
      output: { statusCode: 500 },
    });

    expect(mockDB.account).toHaveBeenCalledTimes(1);
    expect(mockDB.account).toHaveBeenCalledWith(uid);
    expect(mockAccountQuickDelete).toHaveBeenCalledTimes(1);
    // Crucially: the cloud task is NOT enqueued and the user is NOT told
    // the deletion succeeded when the immediate cleanup failed.
    expect(mockAccountTasksDeleteAccount).not.toHaveBeenCalled();
    expect(glean.account.deleteComplete).not.toHaveBeenCalled();
  });

  it('should surface ACCOUNT_UNKNOWN and skip deletion when checkPassword races a concurrent destroy', async () => {
    // Reproduce FXA-11660: the row is deleted by a concurrent /account/destroy
    // between account() and checkPassword(). DB.checkPassword translates
    // the resulting notFound into ACCOUNT_UNKNOWN; the route must propagate it
    // without enqueueing follow-up work or claiming success.
    const accountRoutes = makeRoutes({
      checkPassword: () => Promise.reject(error.unknownAccount()),
      config: {
        subscriptions: {
          enabled: true,
          paypalNvpSigCredentials: { enabled: true },
        },
        accountDestroy: { requireVerifiedAccount: false },
        domain: 'wibble',
      },
      db: mockDB,
      log: mockLog,
      push: mockPush,
      pushbox: mockPushbox,
      customs: mockCustoms,
    });
    const route = getRoute(accountRoutes, '/account/destroy');

    await expect(runTest(route, mockRequest)).rejects.toMatchObject({
      errno: error.ERRNO.ACCOUNT_UNKNOWN,
      output: { statusCode: 400 },
    });

    expect(mockDB.account).toHaveBeenCalledTimes(1);
    expect(mockAccountQuickDelete).not.toHaveBeenCalled();
    expect(mockAccountTasksDeleteAccount).not.toHaveBeenCalled();
    expect(glean.account.deleteComplete).not.toHaveBeenCalled();
  });

  describe('wrong password when the request email differs from the signup email', () => {
    beforeEach(() => {
      mockRequest.payload.email = 'primary@example.com';
    });

    it('returns INCORRECT_EMAIL_CASE when originalLoginEmail is unset', async () => {
      await expect(
        runTest(buildRoute(true, false), mockRequest)
      ).rejects.toMatchObject({
        errno: error.ERRNO.INCORRECT_EMAIL_CASE,
      });
      expect(mockAccountQuickDelete).not.toHaveBeenCalled();
    });

    it('returns INCORRECT_PASSWORD when originalLoginEmail is set', async () => {
      mockRequest.payload.originalLoginEmail = 'primary@example.com';

      await expect(
        runTest(buildRoute(true, false), mockRequest)
      ).rejects.toMatchObject({
        errno: error.ERRNO.INCORRECT_PASSWORD,
      });
      expect(mockAccountQuickDelete).not.toHaveBeenCalled();
      expect(statsd.increment).toHaveBeenCalledWith(
        'account.password.signupSaltRetry.failed',
        { route: 'destroy' }
      );
    });

    it('accepts originalLoginEmail in the payload schema', () => {
      expect(() =>
        (buildRoute().options as any).validate.payload.validate({
          email: 'primary@example.com',
          authPW: new Array(65).join('f'),
          originalLoginEmail: 'primary@example.com',
        })
      ).not.toThrow();
    });
  });

  it('should delete the passwordless account', () => {
    mockDB = { ...mocks.mockDB({ email, uid, verifierSetAt: 0 }) };
    mockRequest = mocks.mockRequest({
      credentials: { uid, email, tokenVerified },
      log: mockLog,
      payload: {
        email: email,
      },
    });
    const route = buildRoute();

    return runTest(route, mockRequest, () => {
      expect(mockDB.account).toHaveBeenCalledTimes(1);
      expect(mockDB.account).toHaveBeenCalledWith(uid);
      expect(mockAccountQuickDelete).toHaveBeenCalledTimes(1);
      expect(mockAccountQuickDelete).toHaveBeenCalledWith(
        uid,
        ReasonForDeletion.UserRequested
      );
      expect(mockAccountTasksDeleteAccount).toHaveBeenCalledTimes(1);
      expect(mockAccountTasksDeleteAccount).toHaveBeenCalledWith({
        uid,
        customerId: 'customer123',
        reason: ReasonForDeletion.UserRequested,
      });
      expect(glean.account.deleteComplete).toHaveBeenCalledTimes(1);
      expect(glean.account.deleteComplete).toHaveBeenCalledWith(mockRequest, {
        uid,
      });
    });
  });

  it('deletes the session account when the payload email now belongs to another account', async () => {
    // The signup email was removed from this account and re-registered
    // elsewhere; it is still the v1 password salt the client sends.
    mockDB.accountRecord = jest.fn(() =>
      Promise.resolve({ uid: 'someone-else', email })
    );
    const route = buildRoute();

    await runTest(route, mockRequest);

    expect(mockDB.accountRecord).not.toHaveBeenCalled();
    expect(mockDB.account).toHaveBeenCalledWith(uid);
    expect(mockAccountQuickDelete).toHaveBeenCalledWith(
      uid,
      ReasonForDeletion.UserRequested
    );
    expect(mockCustoms.flag).not.toHaveBeenCalled();
  });
});

describe('/account', () => {
  const email = 'foo@example.com';
  const uid = crypto.randomBytes(16).toString('hex');

  let log: any, request: any, mockStripeHelper: any;

  function buildRoute() {
    const accountRoutes = makeRoutes({
      config: {
        subscriptions: {
          enabled: true,
          playApiServiceAccount: { enabled: true },
          appStore: { enabled: true },
        },
      },
      log: log,
      db: mocks.mockDB({ email, uid }),
      stripeHelper: mockStripeHelper,
    });
    return getRoute(accountRoutes, '/account');
  }

  beforeEach(() => {
    log = createMock<AuthLoggerType>();
    request = mocks.mockRequest({
      credentials: { uid, email },
      log: log,
    });
    mockStripeHelper = mocks.mockStripeHelper([
      'fetchCustomer',
      'removeFirestoreCustomer',
    ]);
    installMockFxaMailer();
    mocks.mockOAuthClientInfo();
    mockStripeHelper.fetchCustomer = jest.fn();
    mockStripeHelper.removeFirestoreCustomer = jest
      .fn()
      .mockResolvedValue(undefined);
    Container.set(CapabilityService, {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
    Container.remove(PlaySubscriptions);
    Container.remove(AppStoreSubscriptions);
  });

  it('does not read or return subscriptions', async () => {
    const mockPlaySubscriptions = { getSubscriptions: jest.fn() };
    const mockAppStoreSubscriptions = { getSubscriptions: jest.fn() };
    Container.set(PlaySubscriptions, mockPlaySubscriptions);
    Container.set(AppStoreSubscriptions, mockAppStoreSubscriptions);

    const result: any = await runTest(buildRoute(), request);

    expect(mockStripeHelper.fetchCustomer).not.toHaveBeenCalled();
    expect(mockPlaySubscriptions.getSubscriptions).not.toHaveBeenCalled();
    expect(mockAppStoreSubscriptions.getSubscriptions).not.toHaveBeenCalled();
    expect(result).not.toHaveProperty('subscriptions');
  });

  describe('expanded account data fields', () => {
    it('should return account metadata and 2FA status', () => {
      return runTest(buildRoute(), request, (result: any) => {
        expect(
          Object.prototype.hasOwnProperty.call(result, 'createdAt')
        ).toBeTruthy();
        expect(
          Object.prototype.hasOwnProperty.call(result, 'passwordCreatedAt')
        ).toBeTruthy();
        expect(
          Object.prototype.hasOwnProperty.call(result, 'hasPassword')
        ).toBeTruthy();
        expect(
          Object.prototype.hasOwnProperty.call(result, 'emails')
        ).toBeTruthy();
        expect(
          Object.prototype.hasOwnProperty.call(result, 'totp')
        ).toBeTruthy();
        expect(
          Object.prototype.hasOwnProperty.call(result, 'backupCodes')
        ).toBeTruthy();
        expect(
          Object.prototype.hasOwnProperty.call(result, 'recoveryKey')
        ).toBeTruthy();
        expect(
          Object.prototype.hasOwnProperty.call(result, 'recoveryPhone')
        ).toBeTruthy();
        expect(
          Object.prototype.hasOwnProperty.call(result, 'securityEvents')
        ).toBeTruthy();
        expect(
          Object.prototype.hasOwnProperty.call(result, 'linkedAccounts')
        ).toBeTruthy();
        expect(Array.isArray(result.emails)).toBe(true);
        expect(Array.isArray(result.securityEvents)).toBe(true);
        expect(Array.isArray(result.linkedAccounts)).toBe(true);
      });
    });
  });

  describe('recoveryPhone.available', () => {
    function buildRouteWithRecoveryPhone(recoveryPhoneConfig: any) {
      const accountRoutes = makeRoutes({
        config: {
          subscriptions: { enabled: false },
          recoveryPhone: recoveryPhoneConfig,
        },
        log: log,
        db: mocks.mockDB({ email, uid }),
        stripeHelper: mockStripeHelper,
      });
      return getRoute(accountRoutes, '/account');
    }

    it('should pass geo countryCode to the service', () => {
      const mockService = {
        hasConfirmedMasked: jest
          .fn()
          .mockResolvedValue({ exists: false, phoneNumber: null }),
        available: jest.fn().mockResolvedValue(true),
      };
      const route = buildRouteWithRecoveryPhone({
        enabled: true,
        allowedRegions: ['US'],
      });
      // Set after route creation — handler reads from Container at call time
      Container.set(RecoveryPhoneService, mockService);
      return runTest(route, request, (result: any) => {
        expect(mockService.available).toHaveBeenNthCalledWith(
          1,
          expect.anything(),
          'US'
        );
        expect(result.recoveryPhone.available).toBe(true);
      });
    });

    it('should return available false when service returns false', () => {
      const route = buildRouteWithRecoveryPhone({
        enabled: true,
        allowedRegions: ['US'],
      });
      Container.set(RecoveryPhoneService, {
        hasConfirmedMasked: jest
          .fn()
          .mockResolvedValue({ exists: false, phoneNumber: null }),
        available: jest.fn().mockResolvedValue(false),
      });
      return runTest(route, request, (result: any) => {
        expect(result.recoveryPhone.available).toBe(false);
      });
    });

    it('should return available false when service call fails', () => {
      const route = buildRouteWithRecoveryPhone({
        enabled: true,
        allowedRegions: ['US'],
      });
      Container.set(RecoveryPhoneService, {
        hasConfirmedMasked: jest
          .fn()
          .mockResolvedValue({ exists: false, phoneNumber: null }),
        available: jest.fn().mockRejectedValue(new Error('service error')),
      });
      return runTest(route, request, (result: any) => {
        expect(result.recoveryPhone.available).toBe(false);
      });
    });

    it('should return available false when geo location cannot be parsed', () => {
      const noGeoRequest = mocks.mockRequest({
        credentials: { uid, email },
        log: log,
        geo: {},
      });
      const route = buildRouteWithRecoveryPhone({
        enabled: true,
        allowedRegions: ['US'],
      });
      Container.set(RecoveryPhoneService, {
        hasConfirmedMasked: jest
          .fn()
          .mockResolvedValue({ exists: false, phoneNumber: null }),
        available: jest.fn().mockResolvedValue(false),
      });
      return runTest(route, noGeoRequest, (result: any) => {
        expect(result.recoveryPhone.available).toBe(false);
      });
    });

    // Reachable with only a password-derived session.
    it('delegates to hasConfirmedMasked and merges available into recoveryPhone', () => {
      const mockService = {
        hasConfirmed: jest.fn(),
        hasConfirmedMasked: jest
          .fn()
          .mockResolvedValue({ exists: true, phoneNumber: '1234' }),
        available: jest.fn().mockResolvedValue(false),
      };
      const route = buildRouteWithRecoveryPhone({
        enabled: true,
        allowedRegions: ['US'],
      });
      Container.set(RecoveryPhoneService, mockService);
      return runTest(route, request, (result: any) => {
        expect(result.recoveryPhone).toEqual({
          exists: true,
          phoneNumber: '1234',
          available: false,
        });
        expect(mockService.hasConfirmedMasked).toHaveBeenCalledWith(uid, {
          keepFormatting: expect.any(Boolean),
        });
        expect(mockService.hasConfirmed).not.toHaveBeenCalled();
      });
    });
  });

  describe('passkeys', () => {
    const { PasskeyService } = require('@fxa/accounts/passkey');

    const mockPasskey = {
      credentialId: 'mock-cred-id',
      name: 'My Passkey',
      createdAt: 1000000,
      lastUsedAt: 2000000,
      transports: ['internal'],
      aaguid: 'adce0002-35bc-c60a-648b-0b25f1f05503',
      backupEligible: true,
      backupState: false,
      prfEnabled: true,
      hasPasswordlessSync: true,
    };

    function buildPasskeysRoute(
      passkeyServiceMock: any,
      passkeysEnabled = true
    ) {
      Container.set(PasskeyService, passkeyServiceMock);
      const accountRoutes = makeRoutes({
        config: {
          subscriptions: { enabled: false },
          passkeys: { enabled: passkeysEnabled },
        },
        log: log,
        db: mocks.mockDB({ email, uid }),
      });
      return getRoute(accountRoutes, '/account');
    }

    it('includes passkeys with prfEnabled when feature flag is enabled', async () => {
      const mockService = {
        listPasskeysForUser: jest.fn().mockResolvedValue([mockPasskey]),
      };
      const route = buildPasskeysRoute(mockService);
      const result: any = await runTest(route, request);

      expect(mockService.listPasskeysForUser).toHaveBeenCalledWith(uid);
      expect(result.passkeys).toHaveLength(1);
      expect(result.passkeys[0]).toEqual({
        credentialId: mockPasskey.credentialId,
        name: mockPasskey.name,
        createdAt: mockPasskey.createdAt,
        lastUsedAt: mockPasskey.lastUsedAt,
        transports: mockPasskey.transports,
        aaguid: mockPasskey.aaguid,
        backupEligible: mockPasskey.backupEligible,
        backupState: mockPasskey.backupState,
        prfEnabled: mockPasskey.prfEnabled,
        hasPasswordlessSync: mockPasskey.hasPasswordlessSync,
      });
    });

    it('returns empty passkeys array when feature flag is disabled', async () => {
      const mockService = {
        listPasskeysForUser: jest.fn().mockResolvedValue([mockPasskey]),
      };
      const route = buildPasskeysRoute(mockService, false);
      const result: any = await runTest(route, request);

      expect(mockService.listPasskeysForUser).not.toHaveBeenCalled();
      expect(result.passkeys).toEqual([]);
    });

    it('returns empty passkeys array when PasskeyService rejects', async () => {
      const mockService = {
        listPasskeysForUser: jest.fn().mockRejectedValue(new Error('db error')),
      };
      const route = buildPasskeysRoute(mockService);
      const result: any = await runTest(route, request);

      expect(result.passkeys).toEqual([]);
    });
  });
});

describe('/account/email_bounce_status', () => {
  let log: any, mockDB: any;

  const email = 'test@example.com';

  function buildRoute(dbOverrides: any = {}) {
    log = createMock<AuthLoggerType>();
    mockDB = {
      emailBounces: jest.fn(() => Promise.resolve([])),
      ...dbOverrides,
    };
    const accountRoutes = makeRoutes({
      config: { smtp: { bounces: {} } },
      log: log,
      db: mockDB,
      customs: {
        check: jest.fn(() => Promise.resolve()),
        checkAuthenticated: jest.fn(() => Promise.resolve()),
      },
    });
    return getRoute(accountRoutes, '/account/email_bounce_status');
  }

  it('should return hasHardBounce: false when no bounces exist', () => {
    const request = mocks.mockRequest({ payload: { email } });
    return runTest(buildRoute(), request, (result: any) => {
      expect(result).toEqual({ hasHardBounce: false });
    });
  });

  it('should return hasHardBounce: true when a hard bounce exists', () => {
    const request = mocks.mockRequest({ payload: { email } });
    const route = buildRoute({
      emailBounces: jest.fn(() =>
        Promise.resolve([{ bounceType: 1, email, createdAt: Date.now() }])
      ),
    });
    return runTest(route, request, (result: any) => {
      expect(result).toEqual({ hasHardBounce: true });
    });
  });

  it('should return hasHardBounce: false on db error', () => {
    const request = mocks.mockRequest({ payload: { email } });
    const route = buildRoute({
      emailBounces: jest.fn(() => Promise.reject(new Error('db error'))),
    });
    return runTest(route, request, (result: any) => {
      expect(result).toEqual({ hasHardBounce: false });
    });
  });

  it('escapes LIKE wildcards in the email before the non-alias lookup', () => {
    const request = mocks.mockRequest({
      payload: { email: 'bob_smith@example.com' },
    });
    const route = buildRoute();
    return runTest(route, request, () => {
      expect(mockDB.emailBounces).toHaveBeenCalledWith(
        'bob\\_smith@example.com'
      );
    });
  });

  it('validates with the shared DTOs and matches the Joi payload', () => {
    const { validate, response } = buildRoute().options;
    expect(response.schema.zodSchema).toBe(
      accountEmailBounceStatusResponseSchema
    );
    // Joi reference schema for the parity check.
    const joiPayload = Joi.object({ email: validators.email().required() });
    for (const payload of [
      { email },
      { email, other: 'x' },
      { email: 'user@é' },
      { email: 'bad' },
      { email: '' },
      {},
    ]) {
      const joi = joiPayload.validate(payload, { stripUnknown: true });
      let zod;
      try {
        zod = validate.payload.validate(payload);
      } catch {
        zod = 'invalid';
      }
      expect([payload, zod]).toEqual([
        payload,
        joi.error ? 'invalid' : joi.value,
      ]);
    }
  });
});

describe('/account/status validation', () => {
  const routes = makeRoutes({});
  const options = (method: string) =>
    getRoute(routes, '/account/status', method).options;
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
  // Joi reference schemas for the parity checks.
  const joiQuery = Joi.object({
    uid: Joi.string().min(32).max(32).regex(validators.HEX_STRING),
  });
  const joiPayload = Joi.object({
    email: validators.email().required(),
    thirdPartyAuthStatus: Joi.boolean().optional().default(false),
    checkDomain: Joi.optional(),
    clientId: Joi.string().optional(),
    service: validators.service.optional(),
  });

  it('uses the shared DTOs', () => {
    expect(options('GET').validate.query.zodSchema).toBe(
      accountStatusQuerySchema
    );
    expect(options('POST').response.schema.zodSchema).toBe(
      accountStatusResponseSchema
    );
  });

  it.each([
    'thirdPartyAuthStatus',
    'checkDomain',
    'clientId',
    'service',
  ] as const)('uses the shared DTO for the POST payload field %s', (key) => {
    expect(options('POST').validate.payload.zodSchema.shape[key]).toBe(
      accountStatusRequestSchema.shape[key]
    );
  });

  it.each([
    {},
    { uid: '0123456789abcdef0123456789abcdef' },
    { uid: '0123456789ABCDEF0123456789ABCDEF' },
    { uid: 'abc' },
    { uid: 'z'.repeat(32) },
    { uid: '' },
    { uid: '0123456789abcdef0123456789abcdef', unknownKey: '1' },
  ])('GET query %p matches Joi', (query) => {
    expect(zodResult(options('GET').validate.query, query)).toEqual(
      joiResult(joiQuery, query)
    );
  });

  it.each([
    {},
    { email: 'user@example.com' },
    { email: 'bad' },
    { email: 'user@é' },
    { email: 'user@example.com', unknownKey: true },
    { email: 'user@example.com', thirdPartyAuthStatus: true },
    { email: 'user@example.com', thirdPartyAuthStatus: 'FALSE' },
    { email: 'user@example.com', thirdPartyAuthStatus: 'yes' },
    { email: 'user@example.com', checkDomain: true },
    { email: 'user@example.com', checkDomain: 'x' },
    { email: 'user@example.com', clientId: 'abc' },
    { email: 'user@example.com', clientId: '' },
    { email: 'user@example.com', service: 'sync' },
    { email: 'user@example.com', service: 's'.repeat(17) },
  ])('POST payload %p matches Joi', (payload) => {
    expect(zodResult(options('POST').validate.payload, payload)).toEqual(
      joiResult(joiPayload, payload)
    );
  });

  it.each([
    { exists: false },
    {
      exists: true,
      hasLinkedAccount: false,
      hasPassword: true,
      hasPasskey: false,
      invalidDomain: undefined,
      passwordlessSupported: true,
    },
  ])('POST accepts the handler response %p', (response) => {
    expect(() =>
      options('POST').response.schema.validate(response)
    ).not.toThrow();
  });
});

describe('account create, login, keys, reset and destroy validation', () => {
  const routes = makeRoutes({
    config: { smtp: { redirectDomain: 'example.com' } },
  });
  const options = (path: string, method = 'POST') =>
    getRoute(routes, path, method).options;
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
  const hex = (c: string) => c.repeat(64);
  const email = 'user@example.com';
  const authPW = hex('a');
  const clientSalt =
    'identity.mozilla.com/picl/v1/quickStretchV2:0123456789abcdef0123456789abcdef';
  const v2 = {
    authPWVersion2: hex('b'),
    wrapKb: hex('c'),
    wrapKbVersion2: hex('d'),
    clientSalt,
  };
  // Joi reference schemas for the parity checks.
  const redirectTo = validators.redirectTo('example.com').optional();
  const metricsContext = require('../metrics/context').schema;
  const joiCreatePayload = Joi.object({
    email: validators.strictEmail().required(),
    authPW: validators.authPW,
    authPWVersion2: validators.authPWVersion2.optional(),
    wrapKb: validators.wrapKb.optional(),
    wrapKbVersion2: validators.wrapKb.optional(),
    clientSalt: validators.clientSalt.optional(),
    service: validators.service,
    redirectTo,
    resume: Joi.string().max(2048).optional(),
    metricsContext,
    style: Joi.string().allow('trailhead').optional(),
    verificationMethod: validators.verificationMethod.optional(),
  }).and('authPWVersion2', 'wrapKb', 'wrapKbVersion2', 'clientSalt');
  const joiLoginPayload = Joi.object({
    email: validators.email().required(),
    authPW: validators.authPW,
    service: validators.service,
    redirectTo,
    resume: Joi.string().optional(),
    reason: Joi.string().max(16).optional(),
    unblockCode: Joi.string().regex(validators.BASE_36).length(8).optional(),
    metricsContext,
    originalLoginEmail: validators.email().optional(),
    verificationMethod: validators.verificationMethod.optional(),
    sendSigninVerificationEmail: Joi.boolean().optional(),
  });
  const joiKeysQuery = Joi.object({
    keys: Joi.boolean().optional(),
    service: validators.service,
  });
  const joiResetPayload = Joi.object({
    authPW: validators.authPW,
    authPWVersion2: validators.authPW.optional(),
    wrapKb: validators.wrapKb.optional(),
    wrapKbVersion2: validators.wrapKb.optional(),
    clientSalt: validators.clientSalt.optional(),
    recoveryKeyId: validators.recoveryKeyId.optional(),
    sessionToken: Joi.boolean().optional(),
    isFirefoxMobileClient: Joi.boolean().optional(),
    includeRecoveryKeyPrompt: Joi.boolean().optional(),
  }).custom((value, helper) => {
    if (value.authPWVersion2 && !value.wrapKb) {
      return helper.error('any.invalid');
    }
    if (value.authPWVersion2 && !value.wrapKbVersion2) {
      return helper.error('any.invalid');
    }
    if (value.authPWVersion2 && !value.clientSalt) {
      return helper.error('any.invalid');
    }
    if (!value.authPWVersion2 && value.recoveryKeyId && !value.wrapKb) {
      return helper.error('any.invalid');
    }
    if (!value.authPWVersion2 && value.wrapKb && !value.recoveryKeyId) {
      return helper.error('any.invalid');
    }
    return value;
  });
  const joiDestroyPayload = Joi.object({
    email: validators.email().required(),
    authPW: validators.authPW,
    originalLoginEmail: validators.email().optional(),
  });

  it.each([
    { keys: 'FALSE', service: 'sync' },
    { keys: 'yes' },
    { keys: true, unknownKey: '1' },
  ])('create query %p matches Joi', (query) => {
    expect(zodResult(options('/account/create').validate.query, query)).toEqual(
      joiResult(joiKeysQuery, query)
    );
  });

  it.each([
    {},
    { email, authPW },
    { email, authPW, unknownKey: 1 },
    { email, authPW, ...v2 },
    { email, authPW, ...v2, clientSalt: undefined },
    { email, authPW, wrapKb: hex('c') },
    { email, authPW, ...v2, clientSalt: 'nope' },
    { email: 'first.last.@example.com', authPW },
    { email, authPW: 'abc' },
    { email, authPW, redirectTo: 'https://example.com/x' },
    { email, authPW, redirectTo: 'https://evil.com/x' },
    { email, authPW, resume: '' },
    { email, authPW, style: 'trailhead' },
    { email, authPW, verificationMethod: 'email-otp' },
    { email, authPW, verificationMethod: 'sms' },
    { email, authPW, metricsContext: { flowId: hex('e'), flowBeginTime: 1 } },
  ])('create payload %p matches Joi', (payload) => {
    expect(
      zodResult(options('/account/create').validate.payload, payload)
    ).toEqual(joiResult(joiCreatePayload, payload));
  });

  it.each([
    {},
    { email, authPW },
    { email, authPW, unknownKey: 1 },
    { email: 'bad', authPW },
    { email, authPW, unblockCode: 'ABCD1234' },
    { email, authPW, unblockCode: 'ABC' },
    { email, authPW, reason: 'r'.repeat(17) },
    { email, authPW, sendSigninVerificationEmail: 'false' },
    { email, authPW, originalLoginEmail: email },
    { email, authPW, redirectTo: 'https://evil.com/x' },
  ])('login payload %p matches Joi', (payload) => {
    expect(
      zodResult(options('/account/login').validate.payload, payload)
    ).toEqual(joiResult(joiLoginPayload, payload));
  });

  it.each([
    { authPW },
    { authPW, unknownKey: 1 },
    { authPW, ...v2 },
    { authPW, ...v2, wrapKbVersion2: undefined },
    { authPW, authPWVersion2: hex('b') },
    { authPW, wrapKb: hex('c') },
    { authPW, recoveryKeyId: 'ab' },
    { authPW, wrapKb: hex('c'), recoveryKeyId: 'ab' },
    { authPW, ...v2, recoveryKeyId: 'ab' },
    { authPW, sessionToken: 'true', isFirefoxMobileClient: 'false' },
    { authPW, includeRecoveryKeyPrompt: 'yes' },
    {},
  ])('reset payload %p matches Joi', (payload) => {
    expect(
      zodResult(options('/account/reset').validate.payload, payload)
    ).toEqual(joiResult(joiResetPayload, payload));
  });

  it.each([
    {},
    { email, authPW },
    { email, authPW, unknownKey: 1 },
    { email, authPW, originalLoginEmail: 'bad' },
    { email: 'user@é', authPW },
  ])('destroy payload %p matches Joi', (payload) => {
    expect(
      zodResult(options('/account/destroy').validate.payload, payload)
    ).toEqual(joiResult(joiDestroyPayload, payload));
  });

  it('uses the shared response DTOs', () => {
    expect(options('/account/create').response.schema.zodSchema).toBe(
      accountCreateResponseSchema
    );
    expect(options('/account/login').response.schema.zodSchema).toBe(
      accountLoginResponseSchema
    );
    expect(options('/account/keys', 'GET').response.schema.zodSchema).toBe(
      accountKeysResponseSchema
    );
  });
});

describe('/account/metrics_opt', () => {
  let log: any, mockDB: any, mockCustoms: any;

  const uid = 'abc123';
  const email = 'test@example.com';

  function buildRoute(setMetricsOptStub: any) {
    log = createMock<AuthLoggerType>();
    mockCustoms = {
      check: jest.fn(() => Promise.resolve()),
      checkAuthenticated: jest.fn(() => Promise.resolve()),
    };
    mockDB = mocks.mockDB({ email, uid });
    // Reset the shared profile mock's deleteCache spy
    profile.deleteCache.mockClear();
    const accountRoutes = makeRoutes(
      {
        log: log,
        db: mockDB,
        customs: mockCustoms,
      },
      {
        '@fxa/shared/db/mysql/legacy/models/auth': {
          Account: { setMetricsOpt: setMetricsOptStub },
          getAccountCustomerByUid: mockGetAccountCustomerByUid,
        },
      }
    );
    return getRoute(accountRoutes, '/account/metrics_opt');
  }

  it('should call setMetricsOpt and notify services on opt-out', () => {
    const setMetricsOptStub = jest.fn().mockResolvedValue(undefined);
    const route = buildRoute(setMetricsOptStub);
    const request = mocks.mockRequest({
      credentials: { uid, email },
      payload: { state: 'out' },
      log: log,
    });
    return runTest(route, request, (result: any) => {
      expect(result).toEqual({});
      expect(setMetricsOptStub).toHaveBeenCalledTimes(1);
      expect(setMetricsOptStub).toHaveBeenCalledWith(uid, 'out');
      expect(mockCustoms.checkAuthenticated).toHaveBeenCalledTimes(1);
      expect(profile.deleteCache).toHaveBeenCalledTimes(1);
    });
  });

  it('should call setMetricsOpt and notify services on opt-in', () => {
    const setMetricsOptStub = jest.fn().mockResolvedValue(undefined);
    const route = buildRoute(setMetricsOptStub);
    const request = mocks.mockRequest({
      credentials: { uid, email },
      payload: { state: 'in' },
      log: log,
    });
    return runTest(route, request, (result: any) => {
      expect(result).toEqual({});
      expect(setMetricsOptStub).toHaveBeenCalledTimes(1);
      expect(setMetricsOptStub).toHaveBeenCalledWith(uid, 'in');
    });
  });

  describe('Zod schemas match the Joi schemas they replace', () => {
    // Each side gives [input, the stripped value or 'invalid'].
    const answers = (
      joi: Joi.Schema,
      zod: any,
      inputs: unknown[],
      strip: boolean
    ) =>
      inputs.map((input) => {
        const { error, value } = joi.validate(input, { stripUnknown: strip });
        let out: unknown;
        try {
          out = zod.validate(input);
        } catch {
          out = 'invalid';
        }
        return { zod: [input, out], joi: [input, error ? 'invalid' : value] };
      });

    it('accepts and rejects the same payloads', () => {
      const joiPayload = Joi.object({
        state: Joi.string().valid('in', 'out').required(),
      });
      const { validate } = buildRoute(jest.fn()).options;
      const inputs = [
        { state: 'in' },
        { state: 'out', metricsContext: { flowId: 'x' } },
        { state: 'maybe' },
        { state: '' },
        { state: 1 },
        {},
      ];
      for (const pair of answers(joiPayload, validate.payload, inputs, true)) {
        expect(pair.zod).toEqual(pair.joi);
      }
    });
  });
});

describe('/account/emails', () => {
  let log: any, db: any, config: any, routes: any, route: any;

  beforeEach(() => {
    jest.clearAllMocks();
    log = mocks.mockLog();
    installMockFxaMailer();
    mocks.mockOAuthClientInfo();
    db = {
      account: jest.fn().mockResolvedValue({
        uid: 'account-123',
        email: 'signup@example.com',
        primaryEmail: { email: 'signup+1@example.com' },
      }),
    };
    config = {};
    routes = makeRoutes({ log, db, config });
    route = getRoute(routes, '/account/emails');
  });

  it('returns the signup email for the session uid', async () => {
    const request = mocks.mockRequest({
      credentials: { uid: 'account-123' },
    });
    const resp = await runTest(route, request);
    expect(db.account).toHaveBeenCalledWith('account-123');
    expect(resp).toEqual({
      originalEmail: 'signup@example.com',
      primaryEmail: 'signup+1@example.com',
    });
    expect(() => route.options.response.schema.validate(resp)).not.toThrow();
  });

  it('validates its response with the shared DTO', () => {
    expect(route.options.response.schema.zodSchema).toBe(
      accountEmailsResponseSchema
    );
  });
});

describe('/account/profile response schema', () => {
  it('validates its response with the shared DTO', () => {
    const route = getRoute(makeRoutes({}), '/account/profile', 'GET');
    expect(route.options.response.schema.zodSchema).toBe(
      accountProfileResponseSchema
    );
  });
});

describe('/account response schema', () => {
  const VALID_PASSKEY = {
    credentialId: 'A_z-09Aa',
    name: 'Work laptop',
    createdAt: 1700000000000,
    lastUsedAt: null,
    transports: ['internal'],
    aaguid: 'adce0002-35bc-c60a-648b-0b25f1f05503',
    backupEligible: true,
    backupState: true,
    prfEnabled: false,
    hasPasswordlessSync: false,
  };

  let schema: ReturnType<typeof zodValidator>;

  beforeEach(() => {
    const routes = makeRoutes({});
    schema = getRoute(routes, '/account', 'GET').options.response.schema;
  });

  it('validates its response with the shared DTO', () => {
    expect(schema.zodSchema).toBe(accountResponseSchema);
  });

  it('accepts a well-formed passkey', () => {
    expect(() => schema.validate({ passkeys: [VALID_PASSKEY] })).not.toThrow();
  });

  // The shared schema itself is covered in accounts-dto; this checks wiring.
  it('rejects an aaguid that is not a hyphenated UUID', () => {
    expect(() =>
      schema.validate({
        passkeys: [
          { ...VALID_PASSKEY, aaguid: 'adce000235bcc60a648b0b25f1f05503' },
        ],
      })
    ).toThrow('"passkeys[0].aaguid" is invalid');
  });
});

describe('/account/status CORS credentials', () => {
  const corsOf = (corsOrigin: string[], method: string) => {
    const routes = makeRoutes({ config: { corsOrigin } });
    return (
      getRoute(routes, '/account/status', method) as {
        options: { cors?: object };
      }
    ).options.cors;
  };

  it('allows credentials on POST for an explicit origin', () => {
    expect(corsOf(['https://accounts.firefox.com'], 'POST')).toEqual({
      credentials: true,
    });
  });

  it('sets no CORS override on POST for a wildcard origin', () => {
    expect(corsOf(['*'], 'POST')).toBeUndefined();
  });

  // GET takes a uid or a session token and must not send the challenge cookie.
  it('sets no CORS override on GET', () => {
    expect(corsOf(['https://accounts.firefox.com'], 'GET')).toBeUndefined();
  });
});
