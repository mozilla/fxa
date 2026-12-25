/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { createMock, DeepMocked } from '@golevelup/ts-jest';
import { StatsD } from 'hot-shots';
import { AuthLogger } from '../types';
import {
  installMockFxaMailer,
  uninstallMockFxaMailer,
} from '../../test/fixtures/fxa-mailer';

// Mutable mock implementations — changed per-test via makeRoutes(options, requireMocks)
// eslint-disable-next-line no-var
var mockOAuth2ClientClass: any = class {};
// eslint-disable-next-line no-var
var mockThirdPartyEventsModule: any = {};

// jest.mock with getters so linked-accounts.ts picks up per-test values.
// Use jest.requireActual to preserve real exports (googleapis depends on google-auth-library internals).
jest.mock('google-auth-library', () => {
  const actual = jest.requireActual('google-auth-library');
  return {
    ...actual,
    get OAuth2Client() {
      return mockOAuth2ClientClass;
    },
  };
});

// The jwksUri branches verify with jose against a remote JWKS. Tests drive
// jwtVerify's result directly; createRemoteJWKSet only has to return something.
// eslint-disable-next-line no-var
var mockJwtVerify: jest.Mock = jest.fn();
jest.mock('jose', () => {
  const actual = jest.requireActual('jose');
  return {
    ...actual,
    createRemoteJWKSet: () => 'remote-jwks',
    jwtVerify: (...args: unknown[]) => mockJwtVerify(...args),
  };
});

jest.mock('./utils/third-party-events', () => {
  const actual = jest.requireActual('./utils/third-party-events');
  return new Proxy(actual, {
    get: (target: any, prop: string) =>
      prop in mockThirdPartyEventsModule
        ? mockThirdPartyEventsModule[prop]
        : target[prop],
  });
});

// Default to "not blocked" so happy paths run without a DB.
jest.mock('@fxa/shared/db/mysql/legacy/models/auth', () => ({
  EmailBlocklist: {
    findMatchingRegex: jest.fn().mockResolvedValue(null),
  },
  DomainBlocklist: {
    findMatchingDomain: jest.fn().mockResolvedValue(null),
  },
}));

jest.mock('./utils/security-event', () => ({
  recordSecurityEvent: jest.fn(),
}));

import Joi from 'joi';

const mocks = require('../../test/mocks');
const { getRoute } = require('../../test/routes_helpers');
const { recordSecurityEvent } = require('./utils/security-event');
const { AppError: error } = require('@fxa/accounts/errors');

// Install a typed mock FxaMailer in the Container before loading linked-accounts
const mockFxaMailer = installMockFxaMailer();

const { linkedAccountRoutes } = require('./linked-accounts');

const glean = mocks.mockGlean();

const GOOGLE_PROVIDER = 'google';
const APPLE_PROVIDER = 'apple';

const makeRoutes = function (options: any = {}, requireMocks?: any) {
  const config = options.config || {};
  config.signinConfirmation = config.signinConfirmation || {};

  const log = options.log || createMock<AuthLogger>();
  const db = options.db || mocks.mockDB();
  const mailer = options.mailer || mocks.mockMailer();
  const profile = options.profile || mocks.mockProfile();
  const statsd = options.statsd || createMock<StatsD>();

  // Apply per-test mock implementations
  if (requireMocks) {
    if (requireMocks['google-auth-library']) {
      mockOAuth2ClientClass = requireMocks['google-auth-library'].OAuth2Client;
    }
    if (requireMocks['./utils/third-party-events']) {
      mockThirdPartyEventsModule = requireMocks['./utils/third-party-events'];
    }
  }

  // Reset FxaMailer mocks
  mockFxaMailer.sendPostAddLinkedAccountEmail.mockClear();
  mockFxaMailer.sendPostAddLinkedAccountEmail.mockResolvedValue(
    undefined as any
  );

  return linkedAccountRoutes(log, db, config, mailer, profile, statsd, glean);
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

afterAll(() => uninstallMockFxaMailer());

describe('/linked_account', () => {
  let mockLog: any,
    mockDB: any,
    mockMailer: any,
    mockFxaMailer: any,
    mockRequest: any,
    route: any,
    statsd: DeepMocked<StatsD>;
  let originalFetch: typeof global.fetch;

  const UID = 'fxauid';
  beforeEach(() => {
    originalFetch = global.fetch;
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  describe('/linked_account/login', () => {
    describe('google auth', () => {
      const mockGoogleUser = {
        sub: '123123123',
        email: `${Math.random()}@gmail.com`,
        email_verified: true,
      };

      beforeEach(async () => {
        mockLog = createMock<AuthLogger>();
        mockDB = mocks.mockDB({
          email: mockGoogleUser.email,
          uid: UID,
        });
        const mockConfig = {
          googleAuthConfig: { clientId: 'OooOoo' },
        };
        mockMailer = mocks.mockMailer();
        mockFxaMailer = installMockFxaMailer();
        mocks.mockOAuthClientInfo();
        mockRequest = mocks.mockRequest({
          log: mockLog,
          payload: {
            provider: 'google',
            code: '123',
            service: 'sync',
          },
        });
        statsd = createMock<StatsD>();

        const OAuth2ClientMock = class OAuth2Client {
          verifyIdToken() {
            return {
              getPayload: () => {
                return mockGoogleUser;
              },
            };
          }
        };

        global.fetch = jest.fn().mockResolvedValue({
          ok: true,
          json: async () => ({ id_token: 'somedata' }),
        } as unknown as Response);

        route = getRoute(
          makeRoutes(
            {
              config: mockConfig,
              db: mockDB,
              log: mockLog,
              mailer: mockMailer,
              statsd,
            },
            {
              'google-auth-library': {
                OAuth2Client: OAuth2ClientMock,
              },
            }
          ),
          '/linked_account/login'
        );
        glean.registration.complete.mockClear();
        glean.thirdPartyAuth.googleLoginComplete.mockClear();
        glean.thirdPartyAuth.googleRegComplete.mockClear();
      });

      it('fails if no google config', async () => {
        const mockConfig: any = {};
        mockConfig.googleAuthConfig = {};

        route = getRoute(
          makeRoutes({
            config: mockConfig,
            db: mockDB,
            log: mockLog,
            mailer: mockMailer,
            statsd,
          }),
          '/linked_account/login'
        );

        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
        });
      });

      it('should exchange oauth code for `id_token` and create account', async () => {
        mockDB.accountRecord = jest.fn(() =>
          Promise.reject(error.unknownAccount(mockGoogleUser.email))
        );

        mockRequest.payload.code = 'oauth code';
        const result: any = await runTest(route, mockRequest);

        expect(global.fetch).toHaveBeenCalledTimes(1);
        const requestBody = JSON.parse(
          (global.fetch as jest.Mock).mock.calls[0][1].body
        );
        expect(requestBody).toEqual(
          expect.objectContaining({ code: 'oauth code' })
        );

        expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(
          mockGoogleUser.sub,
          GOOGLE_PROVIDER
        );
        expect(mockDB.createAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledWith(
          UID,
          mockGoogleUser.sub,
          'google'
        );
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(result.uid).toBe(UID);
        expect(result.sessionToken).toBeTruthy();
      });

      it('records an account.login security event tagged as third party', async () => {
        // The stored proc derives `verified` from the token id, so the new
        // session token id has to reach the event. Without it a TOTP-gated
        // sign-in is recorded as a verified login.
        const SESSION_TOKEN_ID = 'sessiontokenid';
        mockDB.createSessionToken = jest.fn(() =>
          Promise.resolve({
            id: SESSION_TOKEN_ID,
            uid: UID,
            data: 'sessiontoken123',
          })
        );

        await runTest(route, mockRequest);

        expect(recordSecurityEvent).toHaveBeenCalledWith(
          'account.login',
          expect.objectContaining({
            account: { uid: UID },
            tokenId: SESSION_TOKEN_ID,
            method: 'passwordless.thirdParty',
          })
        );
      });

      it('does not create a new account when the domain is blocklisted', async () => {
        const {
          DomainBlocklist,
        } = require('@fxa/shared/db/mysql/legacy/models/auth');
        mockDB.accountRecord = jest.fn(() =>
          Promise.reject(error.unknownAccount(mockGoogleUser.email))
        );
        (DomainBlocklist.findMatchingDomain as jest.Mock).mockResolvedValueOnce(
          mockGoogleUser.email.split('@')[1]
        );

        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.requestBlocked().errno,
        });
        expect(mockDB.createAccount).not.toHaveBeenCalled();
        expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
        (DomainBlocklist.findMatchingDomain as jest.Mock).mockResolvedValue(
          null
        );
      });

      it('throws thirdPartyAccountError when the Google token endpoint responds non-ok', async () => {
        global.fetch = jest
          .fn()
          .mockResolvedValue({ ok: false, status: 400 } as unknown as Response);
        mockRequest.payload.code = 'oauth code';

        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
        });
      });

      it('should create new fxa account from new google account, return session, emit Glean events', async () => {
        mockDB.accountRecord = jest.fn(() =>
          Promise.reject(error.unknownAccount(mockGoogleUser.email))
        );

        const result: any = await runTest(route, mockRequest);

        expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(
          mockGoogleUser.sub,
          GOOGLE_PROVIDER
        );
        expect(mockDB.createAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledWith(
          UID,
          mockGoogleUser.sub,
          GOOGLE_PROVIDER
        );
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(mockDB.createSessionToken).toHaveBeenCalledWith(
          expect.objectContaining({
            uid: 'fxauid',
            email: mockGoogleUser.email,
            mustVerify: false,
            uaBrowser: 'Firefox',
            uaBrowserVersion: '57.0',
            uaOS: 'Mac OS X',
            uaOSVersion: '10.13',
            uaDeviceType: null,
            uaFormFactor: null,
            providerId: 1,
          })
        );

        expect(result.uid).toBe(UID);
        expect(result.sessionToken).toBeTruthy();
        expect(glean.registration.complete).toHaveBeenCalledTimes(1);
        expect(glean.thirdPartyAuth.googleRegComplete).toHaveBeenCalledTimes(1);
        expect(glean.thirdPartyAuth.googleRegComplete).toHaveBeenCalledWith(
          mockRequest
        );

        // Should emit SNS verified + login + profileDataChange events so
        // Basket/Braze learn about the new account.
        const notifyEvents = mockLog.notifyAttachedServices.mock.calls.map(
          (call: any[]) => call[0]
        );
        expect(notifyEvents).toContain('verified');
        expect(notifyEvents).toContain('login');
        expect(notifyEvents).toContain('profileDataChange');
        expect(mockLog.notifyAttachedServices).toHaveBeenCalledWith(
          'verified',
          mockRequest,
          expect.objectContaining({
            email: mockGoogleUser.email,
            uid: UID,
            service: 'sync',
          })
        );
      });

      it('should link existing fxa account and new google account and return session', async () => {
        const result: any = await runTest(route, mockRequest);

        expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(
          mockGoogleUser.sub,
          GOOGLE_PROVIDER
        );
        expect(mockDB.createAccount).not.toHaveBeenCalled();
        expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledWith(
          UID,
          mockGoogleUser.sub,
          GOOGLE_PROVIDER
        );
        expect(
          mockFxaMailer.sendPostAddLinkedAccountEmail
        ).toHaveBeenCalledTimes(1);
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(result.uid).toBe(UID);
        expect(result.sessionToken).toBeTruthy();
        // should not be called for existing account
        expect(glean.registration.complete).not.toHaveBeenCalled();
        expect(glean.thirdPartyAuth.googleLoginComplete).toHaveBeenCalledTimes(
          1
        );
        expect(glean.thirdPartyAuth.googleLoginComplete).toHaveBeenCalledWith(
          mockRequest,
          { reason: 'linking' }
        );

        // Should emit SNS login + profileDataChange but NOT verified
        // (the account already existed).
        const notifyEvents = mockLog.notifyAttachedServices.mock.calls.map(
          (call: any[]) => call[0]
        );
        expect(notifyEvents).not.toContain('verified');
        expect(notifyEvents).toContain('login');
        expect(notifyEvents).toContain('profileDataChange');
      });

      it('should return session with valid google id token', async () => {
        mockDB.getLinkedAccount = jest.fn(() =>
          Promise.resolve({
            id: mockGoogleUser.sub,
            uid: UID,
          })
        );

        const result: any = await runTest(route, mockRequest);

        expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(
          mockGoogleUser.sub,
          GOOGLE_PROVIDER
        );
        expect(mockDB.account).toHaveBeenCalledTimes(1);
        expect(mockDB.account).toHaveBeenCalledWith(UID);
        expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(result.uid).toBe(UID);
        expect(result.sessionToken).toBeTruthy();

        // Re-login: login event only, no verified, no profileDataChange.
        const notifyEvents = mockLog.notifyAttachedServices.mock.calls.map(
          (call: any[]) => call[0]
        );
        expect(notifyEvents).toEqual(['login']);
        expect(glean.thirdPartyAuth.googleLoginComplete).toHaveBeenCalledTimes(
          1
        );
        expect(glean.thirdPartyAuth.googleLoginComplete).toHaveBeenCalledWith(
          mockRequest
        );
      });

      it('with 2fa enabled', async () => {
        mockDB.getLinkedAccount = jest.fn(() =>
          Promise.resolve({
            id: mockGoogleUser.sub,
            uid: UID,
          })
        );

        mockDB.totpToken = jest.fn(() =>
          Promise.resolve({
            verified: true,
            enabled: true,
          })
        );

        const result: any = await runTest(route, mockRequest);

        expect(mockDB.totpToken).toHaveBeenCalledTimes(1);
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(mockDB.createSessionToken).toHaveBeenNthCalledWith(
          1,
          expect.objectContaining({
            tokenVerificationId: expect.anything(),
          })
        );
        expect(result.uid).toBe(UID);
        expect(result.sessionToken).toBeTruthy();
        expect(result.verificationMethod).toBe('totp-2fa');
      });

      // Builds a login route whose Google id_token decodes to `payload`, so a
      // test can drive the email_verified gate with an arbitrary claim shape.
      const makeGoogleRoute = (payload: any) => {
        const OAuth2ClientMock = class OAuth2Client {
          verifyIdToken() {
            return { getPayload: () => payload };
          }
        };
        return getRoute(
          makeRoutes(
            {
              config: { googleAuthConfig: { clientId: 'OooOoo' } },
              db: mockDB,
              log: mockLog,
              mailer: mockMailer,
              statsd,
            },
            { 'google-auth-library': { OAuth2Client: OAuth2ClientMock } }
          ),
          '/linked_account/login'
        );
      };

      it('rejects the auto-link when google email_verified is false', async () => {
        route = makeGoogleRoute({ ...mockGoogleUser, email_verified: false });

        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
        });
        expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
        expect(mockDB.createSessionToken).not.toHaveBeenCalled();
      });

      it('rejects the auto-link when google email_verified is absent', async () => {
        route = makeGoogleRoute({
          sub: mockGoogleUser.sub,
          email: mockGoogleUser.email,
        });

        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
        });
        expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
        expect(mockDB.createSessionToken).not.toHaveBeenCalled();
      });

      it('creates a new account when google email_verified is true and no FxA account exists', async () => {
        mockDB.accountRecord = jest.fn(() =>
          Promise.reject(error.unknownAccount(mockGoogleUser.email))
        );
        route = makeGoogleRoute({ ...mockGoogleUser, email_verified: true });

        const result: any = await runTest(route, mockRequest);

        expect(mockDB.createAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(result.uid).toBe(UID);
      });

      // Local mock IdP: jwksUri set, id_token verified with jose instead of
      // the google-auth-library client.
      describe('with jwksUri configured', () => {
        const jwksConfig = {
          googleAuthConfig: {
            clientId: 'OooOoo',
            issuer: 'http://localhost:9300',
            jwksUri: 'http://localhost:9300/jwks',
          },
        };
        // Never reached when jwksUri is set; fail loudly if it is.
        const OAuth2ClientMock = class OAuth2Client {
          verifyIdToken() {
            throw new Error('google-auth-library must not verify in mock mode');
          }
        };

        beforeEach(() => {
          mockJwtVerify.mockReset();
          route = getRoute(
            makeRoutes(
              {
                config: jwksConfig,
                db: mockDB,
                log: mockLog,
                mailer: mockMailer,
                statsd,
              },
              { 'google-auth-library': { OAuth2Client: OAuth2ClientMock } }
            ),
            '/linked_account/login'
          );
        });

        it('verifies the id_token against the configured issuer and audience', async () => {
          mockJwtVerify.mockResolvedValue({ payload: mockGoogleUser });

          const result: any = await runTest(route, mockRequest);

          expect(mockJwtVerify).toHaveBeenCalledWith(
            'somedata',
            'remote-jwks',
            {
              issuer: 'http://localhost:9300',
              audience: 'OooOoo',
            }
          );
          expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
          expect(result.uid).toBe(UID);
        });

        it.each([
          ['signature', 'signature verification failed'],
          ['issuer', 'unexpected "iss" claim value'],
          ['audience', 'unexpected "aud" claim value'],
        ])(
          'rejects with thirdPartyAccountError when the %s check fails',
          async (_check, message) => {
            mockJwtVerify.mockRejectedValue(new Error(message));

            await expect(runTest(route, mockRequest)).rejects.toMatchObject({
              errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
            });
            expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
            expect(mockDB.createSessionToken).not.toHaveBeenCalled();
          }
        );
      });
    });

    describe('apple auth', () => {
      const mockAppleUser = {
        sub: 'OooOoo',
        email: 'bloop@mozilla.com',
      };

      // Apple's id_token is now signature-verified via getApplePublicKey +
      // validateSecurityToken. These mocks stand in for the JWKS fetch and
      // verification so tests can drive the returned claims (email_verified,
      // or a verification failure) without a real Apple-signed token.
      let appleGetPublicKey: jest.Mock;
      let appleValidateToken: jest.Mock;

      const privateKey = `-----BEGIN PRIVATE KEY-----
      MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgiyvo0X+VQ0yIrOaN
      nlrnUclopnvuuMfoc8HHly3505OhRANCAAQWUcdZ8uTSAsFuwtNy4KtsKqgeqYxg
      l6kwL5D4N3pEGYGIDjV69Sw0zAt43480WqJv7HCL0mQnyqFmSrxj8jMa
      -----END PRIVATE KEY-----`;

      beforeEach(async () => {
        mockLog = createMock<AuthLogger>();
        statsd = createMock<StatsD>();
        mockDB = mocks.mockDB({
          email: mockAppleUser.email,
          uid: UID,
        });
        const mockConfig = {
          appleAuthConfig: {
            clientId: 'OooOoo',
            keyId: 'ABC123DEFG',
            privateKey,
            teamId: 'My cool team yo',
          },
        };
        mockMailer = mocks.mockMailer();
        mockRequest = mocks.mockRequest({
          log: mockLog,
          payload: {
            provider: 'apple',
            code: 'ABC123DEFG',
          },
        });

        global.fetch = jest.fn().mockResolvedValue({
          ok: true,
          json: async () => ({
            id_token:
              'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IkFCQzEyM0RFRkcifQ.eyJpc3MiOiJERUYxMjNHSElKIiwic3ViIjoiT29vT29vIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMiwiZXhwIjoxNTcyMzU4MDg2LCJhdWQiOiJodHRwczovL2FwcGxlaWQuYXBwbGUuY29tIiwiZW1haWwiOiJibG9vcEBtb3ppbGxhLmNvbSIsInRlYW1JZCI6Ik15IGNvb2wgdGVhbSB5byJ9.owz0xkgzDr9rLwXhd3TWV2QSRfH2YSnLt7LkS_TS42oGq_cbp1pyqhBtOBNTyvpZT6YKlxAxdmDkAr9x_KI7-A',
            email: 'bloop@mozilla.com',
            user: 'OooOoo',
          }),
        } as unknown as Response);

        appleGetPublicKey = jest.fn().mockResolvedValue({ pem: 'apple-pem' });
        appleValidateToken = jest.fn().mockResolvedValue({
          sub: mockAppleUser.sub,
          email: mockAppleUser.email,
          email_verified: 'true',
          name: 'John Doe',
        });

        route = getRoute(
          makeRoutes(
            {
              config: mockConfig,
              db: mockDB,
              log: mockLog,
              mailer: mockMailer,
              statsd,
            },
            {
              './utils/third-party-events': {
                getApplePublicKey: appleGetPublicKey,
                validateSecurityToken: appleValidateToken,
              },
            }
          ),
          '/linked_account/login'
        );
        glean.registration.complete.mockClear();
        glean.thirdPartyAuth.appleLoginComplete.mockClear();
        glean.thirdPartyAuth.appleRegComplete.mockClear();
      });

      it('fails if no apple config', async () => {
        const mockConfig: any = {};
        mockConfig.appleAuthConfig = {};

        route = getRoute(
          makeRoutes({
            config: mockConfig,
            db: mockDB,
            log: mockLog,
            mailer: mockMailer,
            statsd,
          }),
          '/linked_account/login'
        );

        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
        });
      });

      // Local mock IdP: jwksUri set, so no Apple signing key is required and
      // the id_token is verified with jose instead of Apple's published keys.
      describe('with jwksUri configured', () => {
        beforeEach(() => {
          mockJwtVerify.mockReset();
          route = getRoute(
            makeRoutes(
              {
                config: {
                  appleAuthConfig: {
                    clientId: 'OooOoo',
                    issuer: 'http://localhost:9300',
                    jwksUri: 'http://localhost:9300/jwks',
                  },
                },
                db: mockDB,
                log: mockLog,
                mailer: mockMailer,
                statsd,
              },
              {
                './utils/third-party-events': {
                  getApplePublicKey: appleGetPublicKey,
                  validateSecurityToken: appleValidateToken,
                },
              }
            ),
            '/linked_account/login'
          );
        });

        it('signs in without keyId, teamId, or privateKey and sends a placeholder client secret', async () => {
          mockJwtVerify.mockResolvedValue({
            payload: { ...mockAppleUser, email_verified: 'true' },
          });

          const result: any = await runTest(route, mockRequest);

          const tokenBody = new URLSearchParams(
            (global.fetch as jest.Mock).mock.calls[0][1].body
          );
          expect(tokenBody.get('client_secret')).toBe('local-mock');
          expect(mockJwtVerify).toHaveBeenCalledWith(
            expect.any(String),
            'remote-jwks',
            { issuer: 'http://localhost:9300', audience: 'OooOoo' }
          );
          expect(appleGetPublicKey).not.toHaveBeenCalled();
          expect(appleValidateToken).not.toHaveBeenCalled();
          expect(result.uid).toBe(UID);
        });

        it.each([
          ['signature', 'signature verification failed'],
          ['issuer', 'unexpected "iss" claim value'],
          ['audience', 'unexpected "aud" claim value'],
        ])(
          'rejects with thirdPartyAccountError when the %s check fails',
          async (_check, message) => {
            mockJwtVerify.mockRejectedValue(new Error(message));

            await expect(runTest(route, mockRequest)).rejects.toMatchObject({
              errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
            });
            expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
            expect(mockDB.createSessionToken).not.toHaveBeenCalled();
          }
        );
      });

      it('should exchange oauth code for `id_token` and create account', async () => {
        mockDB.accountRecord = jest.fn(() =>
          Promise.reject(error.unknownAccount(mockAppleUser.email))
        );

        mockRequest.payload.code = 'oauth code';
        const result: any = await runTest(route, mockRequest);

        expect(global.fetch).toHaveBeenCalledTimes(1);
        // The body is a pre-encoded form string, so the request must set this
        // Content-Type explicitly — fetch won't infer it from a string body.
        expect((global.fetch as jest.Mock).mock.calls[0][1].headers).toEqual({
          'Content-Type': 'application/x-www-form-urlencoded',
        });
        const urlSearchParams = new URLSearchParams(
          (global.fetch as jest.Mock).mock.calls[0][1].body
        );
        const params = Object.fromEntries(urlSearchParams.entries());

        expect(params.client_secret).toBeDefined();

        expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(
          mockAppleUser.sub,
          APPLE_PROVIDER
        );
        expect(mockDB.createAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledWith(
          UID,
          mockAppleUser.sub,
          'apple'
        );
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(result.uid).toBe(UID);
        expect(result.sessionToken).toBeTruthy();
      });

      it('throws thirdPartyAccountError when the Apple token endpoint responds non-ok', async () => {
        global.fetch = jest
          .fn()
          .mockResolvedValue({ ok: false, status: 400 } as unknown as Response);
        mockRequest.payload.code = 'oauth code';

        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
        });
      });

      it('should create new fxa account from new apple account, return session, emit Glean events', async () => {
        mockDB.accountRecord = jest.fn(() =>
          Promise.reject(error.unknownAccount(mockAppleUser.email))
        );

        const result: any = await runTest(route, mockRequest);

        expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(
          mockAppleUser.sub,
          APPLE_PROVIDER
        );
        expect(mockDB.createAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledWith(
          UID,
          mockAppleUser.sub,
          APPLE_PROVIDER
        );
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(result.uid).toBe(UID);
        expect(result.sessionToken).toBeTruthy();
        expect(result.email).toBe(mockAppleUser.email);
        expect(glean.registration.complete).toHaveBeenCalledTimes(1);
        expect(glean.thirdPartyAuth.appleRegComplete).toHaveBeenCalledTimes(1);
        expect(glean.thirdPartyAuth.appleRegComplete).toHaveBeenCalledWith(
          mockRequest
        );

        // Should emit SNS verified + login + profileDataChange events.
        const notifyEvents = mockLog.notifyAttachedServices.mock.calls.map(
          (call: any[]) => call[0]
        );
        expect(notifyEvents).toContain('verified');
        expect(notifyEvents).toContain('login');
        expect(notifyEvents).toContain('profileDataChange');
      });

      it('should link existing fxa account and new apple account and return session', async () => {
        const result: any = await runTest(route, mockRequest);

        expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(
          mockAppleUser.sub,
          APPLE_PROVIDER
        );
        expect(mockDB.createAccount).not.toHaveBeenCalled();
        expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledWith(
          UID,
          mockAppleUser.sub,
          APPLE_PROVIDER
        );
        expect(
          mockFxaMailer.sendPostAddLinkedAccountEmail
        ).toHaveBeenCalledTimes(1);
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(result.uid).toBe(UID);
        expect(result.sessionToken).toBeTruthy();
        expect(result.email).toBe(mockAppleUser.email);
        expect(glean.thirdPartyAuth.appleLoginComplete).toHaveBeenCalledTimes(
          1
        );
        expect(glean.thirdPartyAuth.appleLoginComplete).toHaveBeenCalledWith(
          mockRequest,
          { reason: 'linking' }
        );

        // New link on existing account: login + profileDataChange, no verified.
        const notifyEvents = mockLog.notifyAttachedServices.mock.calls.map(
          (call: any[]) => call[0]
        );
        expect(notifyEvents).not.toContain('verified');
        expect(notifyEvents).toContain('login');
        expect(notifyEvents).toContain('profileDataChange');
      });

      it('should return session with valid apple id token', async () => {
        mockDB.getLinkedAccount = jest.fn(() =>
          Promise.resolve({
            id: mockAppleUser.sub,
            uid: UID,
          })
        );

        const result: any = await runTest(route, mockRequest);

        expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(
          mockAppleUser.sub,
          APPLE_PROVIDER
        );
        expect(mockDB.account).toHaveBeenCalledTimes(1);
        expect(mockDB.account).toHaveBeenCalledWith(UID);
        expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(result.uid).toBe(UID);
        expect(result.sessionToken).toBeTruthy();
        expect(glean.thirdPartyAuth.appleLoginComplete).toHaveBeenCalledWith(
          mockRequest
        );

        // Re-login: login event only.
        const notifyEvents = mockLog.notifyAttachedServices.mock.calls.map(
          (call: any[]) => call[0]
        );
        expect(notifyEvents).toEqual(['login']);
      });

      it('accepts the auto-link when apple email_verified is the string "true"', async () => {
        appleValidateToken.mockResolvedValue({
          sub: mockAppleUser.sub,
          email: mockAppleUser.email,
          email_verified: 'true',
        });

        const result: any = await runTest(route, mockRequest);

        expect(mockDB.createLinkedAccount).toHaveBeenCalledWith(
          UID,
          mockAppleUser.sub,
          APPLE_PROVIDER
        );
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(result.uid).toBe(UID);
      });

      it('rejects the auto-link when apple email_verified is false', async () => {
        appleValidateToken.mockResolvedValue({
          sub: mockAppleUser.sub,
          email: mockAppleUser.email,
          email_verified: false,
        });

        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
        });
        expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
        expect(mockDB.createSessionToken).not.toHaveBeenCalled();
      });

      it('rejects the auto-link when apple email_verified is absent', async () => {
        appleValidateToken.mockResolvedValue({
          sub: mockAppleUser.sub,
          email: mockAppleUser.email,
        });

        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
        });
        expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
        expect(mockDB.createSessionToken).not.toHaveBeenCalled();
      });

      it('blocks new account creation when apple email_verified is not truthy', async () => {
        mockDB.accountRecord = jest.fn(() =>
          Promise.reject(error.unknownAccount(mockAppleUser.email))
        );
        appleValidateToken.mockResolvedValue({
          sub: mockAppleUser.sub,
          email: mockAppleUser.email,
          email_verified: false,
        });

        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
        });
        expect(mockDB.createAccount).not.toHaveBeenCalled();
        expect(mockDB.createSessionToken).not.toHaveBeenCalled();
      });

      it('rejects the login when apple id_token signature verification fails', async () => {
        // validateSecurityToken returns undefined on any verification failure
        // (bad signature, wrong aud/iss, unsigned) — the login must not proceed.
        appleValidateToken.mockResolvedValue(undefined);

        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
        });
        expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
        expect(mockDB.createSessionToken).not.toHaveBeenCalled();
      });

      it('verifies the apple id_token against apple public keys with the configured audience', async () => {
        await runTest(route, mockRequest);

        expect(appleGetPublicKey).toHaveBeenCalledTimes(1);
        expect(appleValidateToken).toHaveBeenCalledWith(
          expect.any(String),
          ['OooOoo'],
          'apple-pem',
          'https://appleid.apple.com',
          statsd
        );
      });

      it('still logs in an already-linked apple account when email_verified is absent', async () => {
        mockDB.getLinkedAccount = jest.fn(() =>
          Promise.resolve({ id: mockAppleUser.sub, uid: UID })
        );
        appleValidateToken.mockResolvedValue({
          sub: mockAppleUser.sub,
          email: mockAppleUser.email,
        });

        const result: any = await runTest(route, mockRequest);

        expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
        expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
        expect(result.uid).toBe(UID);
      });

      describe('already-linked account whose primary email differs from the token', () => {
        beforeEach(() => {
          mockDB.getLinkedAccount = jest.fn(() =>
            Promise.resolve({ id: mockAppleUser.sub, uid: UID })
          );
          mockDB.account = jest.fn(() =>
            Promise.resolve({
              uid: UID,
              primaryEmail: { email: 'primary@example.com', isVerified: true },
            })
          );
        });

        it('returns the primary email when the apple id_token has no email', async () => {
          appleValidateToken.mockResolvedValue({ sub: mockAppleUser.sub });

          const result: any = await runTest(route, mockRequest);

          expect(result.email).toBe('primary@example.com');
        });

        it('returns the primary email when the apple id_token email differs', async () => {
          appleValidateToken.mockResolvedValue({
            sub: mockAppleUser.sub,
            email: 'user@example.com',
            email_verified: 'true',
          });

          const result: any = await runTest(route, mockRequest);

          expect(result.email).toBe('primary@example.com');
        });
      });
    });
  });

  describe('/linked_account/unlink', () => {
    let mockLog: any, mockDB: any, mockRequest: any, route: any;

    const UID = 'fxauid';
    const mockGoogleUser = {
      sub: '123123123',
      email: `${Math.random()}@gmail.com`,
    };

    beforeEach(async () => {
      mockLog = createMock<AuthLogger>();
      mockDB = mocks.mockDB({
        email: mockGoogleUser.email,
        uid: UID,
      });
      const mockConfig = {
        googleAuthConfig: { clientId: 'OooOoo' },
      };
      mockRequest = mocks.mockRequest({
        log: mockLog,
        credentials: {
          uid: UID,
        },
        payload: {
          provider: 'google',
        },
      });

      const OAuth2ClientMock = class OAuth2Client {
        verifyIdToken() {
          return {
            getPayload: () => {
              return mockGoogleUser;
            },
          };
        }
      };

      route = getRoute(
        makeRoutes(
          {
            config: mockConfig,
            db: mockDB,
            log: mockLog,
            statsd,
          },
          {
            'google-auth-library': {
              OAuth2Client: OAuth2ClientMock,
            },
          }
        ),
        '/linked_account/unlink'
      );
    });

    it('requires verifiedSessionToken auth strategy', () => {
      expect(route.options.auth.strategies).toEqual([
        'verifiedSessionTokenBearer',
        'verifiedSessionToken',
      ]);
    });

    it('calls deleteLinkedAccount', async () => {
      const result: any = await runTest(route, mockRequest);
      expect(mockDB.deleteLinkedAccount).toHaveBeenCalledTimes(1);
      expect(mockDB.deleteLinkedAccount).toHaveBeenCalledWith(UID, 'google');
      expect(result.success).toBe(true);
    });

    it('fails to unlink with incorrect assurance level', async () => {
      mockRequest.auth.credentials.authenticatorAssuranceLevel = 1;
      mockDB.totpToken = jest.fn(() =>
        Promise.resolve({
          verified: true,
          enabled: true,
        })
      );

      await expect(runTest(route, mockRequest)).rejects.toMatchObject({
        errno: 138,
      });
      expect(mockDB.deleteLinkedAccount).not.toHaveBeenCalled();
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

      it('accepts and rejects the same payloads and responses', () => {
        const joiPayload = Joi.object({
          provider: Joi.string().max(256).allow('google', 'apple').required(),
        });
        const joiResponse = Joi.object({ success: Joi.boolean().required() });
        const { validate, response } = route.options;
        const inputs = [
          { provider: 'google' },
          { provider: 'apple', extra: 1 },
          { provider: 'other' },
          { provider: 'a'.repeat(256) },
          { provider: 'a'.repeat(257) },
          { provider: '' },
          { provider: 2 },
          {},
        ];
        for (const pair of answers(
          joiPayload,
          validate.payload,
          inputs,
          true
        )) {
          expect(pair.zod).toEqual(pair.joi);
        }
        const outputs = [
          { success: true },
          {},
          { success: 'x' },
          { success: true, x: 1 },
        ];
        for (const pair of answers(
          joiResponse,
          response.schema,
          outputs,
          false
        )) {
          expect(pair.zod).toEqual(pair.joi);
        }
      });
    });
  });

  describe('/linked_account/login validation', () => {
    const validators = require('./validators');
    const { validate, response } = getRoute(
      makeRoutes({
        config: { googleAuthConfig: { clientId: 'OooOoo' } },
        db: mocks.mockDB({ uid: UID }),
        log: createMock<AuthLogger>(),
        statsd: createMock<StatsD>(),
      }),
      '/linked_account/login'
    ).options;
    const result = (schema: any, input: unknown) => {
      try {
        return schema.validate(input);
      } catch {
        return 'invalid';
      }
    };
    // Joi reference schemas for the parity checks.
    const joiPayload = Joi.object({
      idToken: validators.thirdPartyIdToken,
      provider: validators.thirdPartyProvider,
      code: validators.thirdPartyOAuthCode,
      metricsContext: require('../metrics/context').schema,
      service: validators.service.optional(),
    });
    const joiResponse = Joi.object({
      uid: Joi.string().regex(validators.HEX_STRING).required(),
      sessionToken: Joi.string().regex(validators.HEX_STRING).required(),
      providerUid: Joi.string().required(),
      email: Joi.string().required(),
      verificationMethod: Joi.string().optional(),
    });

    it.each([
      { provider: 'google', code: '123' },
      { provider: 'apple', code: '123', unknownKey: 1 },
      { provider: 'other', idToken: 'a.b.c', service: 'sync' },
      { provider: 'google', idToken: 'not-a-jwt' },
      { provider: 'google', code: '' },
      { provider: '' },
      { provider: 'google', service: 's'.repeat(17) },
      {},
    ])('payload %p matches Joi', (payload) => {
      const joi = joiPayload.validate(payload, { stripUnknown: true });
      expect(result(validate.payload, payload)).toEqual(
        joi.error ? 'invalid' : joi.value
      );
    });

    it.each([
      { uid: 'ab', sessionToken: 'cd', providerUid: '1', email: 'a@b.c' },
      {
        uid: 'ab',
        sessionToken: 'cd',
        providerUid: '1',
        email: 'a@b.c',
        verificationMethod: 'email-otp',
      },
      { uid: 'ab', sessionToken: 'cd', providerUid: '', email: 'a@b.c' },
      { uid: 'ab', sessionToken: 'cd', providerUid: '1' },
      { uid: 'ab', sessionToken: 'cd', providerUid: '1', email: 'x', x: 1 },
    ])('response %p matches Joi', (body) => {
      const joi = joiResponse.validate(body);
      expect(result(response.schema, body)).toEqual(
        joi.error ? 'invalid' : joi.value
      );
    });
  });

  describe('/linked_account/webhook/google_event_receiver', () => {
    const SUB = '7375626A656374';
    let mockLog: any, mockDB: any, mockRequest: any, route: any;

    function makeJWT(type = 'test') {
      const baseEvent: any = {
        iss: 'https://accounts.google.com/',
        aud: '123456789-abcedfgh.apps.googleusercontent.com',
        iat: 1508184845,
        jti: '756E69717565206964656E746966696572',
      };
      const event = {
        subject: {
          subject_type: 'iss-sub',
          iss: 'https://accounts.google.com/',
          sub: SUB,
        },
        reason: 'hijacking',
      };
      switch (type) {
        case 'test':
          baseEvent.events = {
            'https://schemas.openid.net/secevent/risc/event-type/verification':
              { state: 'Celo' },
          };
          return baseEvent;
        case 'sessionRevoked':
          baseEvent.events = {
            'https://schemas.openid.net/secevent/risc/event-type/sessions-revoked':
              event,
          };
          return baseEvent;
        case 'tokensRevoked':
          baseEvent.events = {
            'https://schemas.openid.net/secevent/oauth/event-type/tokens-revoked':
              event,
          };
          return baseEvent;
        case 'tokenRevoked':
          baseEvent.events = {
            'https://schemas.openid.net/secevent/oauth/event-type/token-revoked':
              event,
          };
          return baseEvent;
        case 'accountPurged':
          baseEvent.events = {
            'https://schemas.openid.net/secevent/risc/event-type/account-purged':
              event,
          };
          return baseEvent;
        case 'passwordChanged':
          baseEvent.events = {
            'https://schemas.openid.net/secevent/risc/event-type/account-credential-change-required':
              event,
          };
          return baseEvent;
        case 'accountDisabled':
          baseEvent.events = {
            'https://schemas.openid.net/secevent/risc/event-type/account-disabled':
              event,
          };
          return baseEvent;
        case 'accountEnabled':
          baseEvent.events = {
            'https://schemas.openid.net/secevent/risc/event-type/account-enabled':
              event,
          };
          return baseEvent;
        default:
          // Invalid event type
          baseEvent.events = {
            'https://schemas.openid.net/secevent/risc/event-type/unknown': {
              abc: '123',
            },
          };
          return baseEvent;
      }
    }

    function setupTest(options: any) {
      mockLog = createMock<AuthLogger>();
      mockDB = mocks.mockDB({
        uid: UID,
        sessions: [
          {
            id: 'sessionTokenId1',
            uid: UID,
            providerId: 1, // Google based session
          },
          {
            id: 'sessionTokenId2',
            uid: UID,
            providerId: null, // FxA based session
          },
        ],
      });

      const linkedAccount = { uid: UID };
      mockDB.getLinkedAccount = jest.fn(() =>
        Promise.resolve(options.unknownAccount ? undefined : linkedAccount)
      );
      const mockConfig = {
        googleAuthConfig: { clientId: 'OooOoo' },
      };
      mockRequest = mocks.mockRequest({
        payload: [],
      });
      statsd = createMock<StatsD>();

      route = getRoute(
        makeRoutes(
          {
            config: mockConfig,
            db: mockDB,
            log: mockLog,
            statsd,
          },
          {
            './utils/third-party-events': {
              validateSecurityToken: async () =>
                options.validateSecurityToken !== undefined
                  ? typeof options.validateSecurityToken === 'function'
                    ? await options.validateSecurityToken()
                    : options.validateSecurityToken
                  : makeJWT(),
              isValidClientId: () => true,
              getGooglePublicKey: () => {
                return {
                  pem: 'somekey',
                };
              },
            },
          }
        ),
        '/linked_account/webhook/google_event_receiver'
      );
    }

    it('handles test event', async () => {
      setupTest({ validateSecurityToken: makeJWT() });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(mockLog.debug).toHaveBeenCalledWith('Received test event: Celo');
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processed.verification'
      );
    });

    it('handles session revoked event', async () => {
      setupTest({ validateSecurityToken: makeJWT('sessionRevoked') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
      expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(SUB, 'google');
      expect(mockDB.sessions).toHaveBeenCalledTimes(1);
      expect(mockDB.sessions).toHaveBeenCalledWith(UID);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledTimes(1);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledWith({
        id: 'sessionTokenId1',
        uid: 'fxauid',
        providerId: 1,
      });
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processed.sessions_revoked'
      );
      expect(mockLog.debug).toHaveBeenCalledWith(
        'Revoked 1 third party sessions for user fxauid'
      );
    });

    it('handles tokens revoked event', async () => {
      setupTest({ validateSecurityToken: makeJWT('tokensRevoked') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
      expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(SUB, 'google');
      expect(mockDB.sessions).toHaveBeenCalledTimes(1);
      expect(mockDB.sessions).toHaveBeenCalledWith(UID);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledTimes(1);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledWith({
        id: 'sessionTokenId1',
        uid: 'fxauid',
        providerId: 1,
      });
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processed.tokens_revoked'
      );
      expect(mockLog.debug).toHaveBeenCalledWith(
        'Revoked 1 third party sessions for user fxauid'
      );
    });

    it('handles token revoked event', async () => {
      setupTest({ validateSecurityToken: makeJWT('tokenRevoked') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
      expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(SUB, 'google');
      expect(mockDB.sessions).toHaveBeenCalledTimes(1);
      expect(mockDB.sessions).toHaveBeenCalledWith(UID);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledTimes(1);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledWith({
        id: 'sessionTokenId1',
        uid: 'fxauid',
        providerId: 1,
      });
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processed.token_revoked'
      );
      expect(mockLog.debug).toHaveBeenCalledWith(
        'Revoked 1 third party sessions for user fxauid'
      );
    });

    it('handles account purged event', async () => {
      setupTest({ validateSecurityToken: makeJWT('accountPurged') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(mockDB.deleteSessionToken).toHaveBeenCalledTimes(1);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledWith({
        id: 'sessionTokenId1',
        uid: UID,
        providerId: 1,
      });
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processed.account_purged'
      );
      expect(mockLog.debug).toHaveBeenCalledWith(
        'Revoked 1 third party sessions for user fxauid'
      );
      expect(mockDB.deleteLinkedAccount).toHaveBeenCalledWith(UID, 'google');
    });

    it('handles credentials changed event', async () => {
      setupTest({ validateSecurityToken: makeJWT('passwordChanged') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(mockDB.deleteSessionToken).toHaveBeenCalledTimes(1);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledWith({
        id: 'sessionTokenId1',
        uid: 'fxauid',
        providerId: 1,
      });
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processed.credential_change_required'
      );
      expect(mockLog.debug).toHaveBeenCalledWith(
        'Revoked 1 third party sessions for user fxauid'
      );
    });

    it('handles account disabled event', async () => {
      setupTest({ validateSecurityToken: makeJWT('accountDisabled') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(mockDB.getLinkedAccount).toHaveBeenCalledTimes(1);
      expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(SUB, 'google');
      expect(mockDB.sessions).toHaveBeenCalledTimes(1);
      expect(mockDB.sessions).toHaveBeenCalledWith(UID);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledTimes(1);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledWith({
        id: 'sessionTokenId1',
        uid: UID,
        providerId: 1,
      });
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processed.account_disabled'
      );
      expect(mockLog.debug).toHaveBeenCalledWith(
        'Revoked 1 third party sessions for user fxauid'
      );
      expect(mockDB.deleteLinkedAccount).toHaveBeenCalledWith(UID, 'google');
    });

    it('handles account enabled event', async () => {
      setupTest({ validateSecurityToken: makeJWT('accountEnabled') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(mockDB.getLinkedAccount).not.toHaveBeenCalled();
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processed.account_enabled'
      );
    });

    it('handles unknown event', async () => {
      setupTest({ validateSecurityToken: makeJWT('unknown event') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(mockLog.debug).toHaveBeenCalledWith(
        'Received unknown event: https://schemas.openid.net/secevent/risc/event-type/unknown'
      );
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.unknownEventType.unknown'
      );
    });

    it('ignores unknown sub', async () => {
      const jwt = makeJWT('accountDisabled');
      setupTest({ validateSecurityToken: jwt, unknownAccount: true });
      await runTest(route, mockRequest);
      expect(mockDB.deleteLinkedAccount).not.toHaveBeenCalled();
      expect(mockDB.deleteSessionToken).not.toHaveBeenCalled();
    });

    it('handles database errors gracefully without unhandled promise rejection', async () => {
      setupTest({ validateSecurityToken: makeJWT('sessionRevoked') });

      // Mock database to throw an error
      mockDB.getLinkedAccount = jest
        .fn()
        .mockRejectedValue(new Error('Database connection failed'));

      // This should not throw an unhandled promise rejection
      await runTest(route, mockRequest);

      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.decoded');
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processing.sessions_revoked'
      );
      // Should not call processed because the event handler failed
      expect(mockDB.sessions).not.toHaveBeenCalled();
      expect(mockDB.deleteSessionToken).not.toHaveBeenCalled();
    });

    it('handles session deletion errors gracefully', async () => {
      setupTest({ validateSecurityToken: makeJWT('sessionRevoked') });

      // Mock database to throw an error during session deletion
      mockDB.getLinkedAccount = jest.fn().mockResolvedValue({ uid: UID });
      mockDB.sessions = jest.fn().mockResolvedValue([
        { id: 'sessionTokenId1', uid: UID, providerId: 1 },
        { id: 'sessionTokenId2', uid: UID, providerId: 1 },
      ]);
      mockDB.deleteSessionToken = jest
        .fn()
        .mockResolvedValueOnce(undefined)
        .mockRejectedValueOnce(new Error('Session deletion failed'));

      await runTest(route, mockRequest);

      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.decoded');
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processed.sessions_revoked'
      );
      // Should still process the first session successfully
      expect(mockDB.deleteSessionToken).toHaveBeenCalledWith({
        id: 'sessionTokenId1',
        uid: UID,
        providerId: 1,
      });
      expect(mockDB.deleteSessionToken).toHaveBeenCalledWith({
        id: 'sessionTokenId2',
        uid: UID,
        providerId: 1,
      });
    });

    it('verifies statsd metrics are incremented for successful operations', async () => {
      setupTest({ validateSecurityToken: makeJWT('sessionRevoked') });

      // First call - should succeed and revoke sessions
      await runTest(route, mockRequest);

      // Verify that the expected statsd metrics are called for first call
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.decoded');
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processing.sessions_revoked'
      );
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processed.sessions_revoked'
      );

      // Reset the statsd mock to clear previous calls
      statsd.increment.mockClear();

      // Second call - should fail because sessions were already revoked
      await runTest(route, mockRequest);

      // Verify that the expected statsd metrics are called for second call
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.received');
      expect(statsd.increment).toHaveBeenCalledWith('handleGoogleSET.decoded');
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processing.sessions_revoked'
      );
      // The processed metric should still be called even if no sessions were found to revoke
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleGoogleSET.processed.sessions_revoked'
      );
    });

    it('handles JWT validation failure gracefully', async () => {
      setupTest({ validateSecurityToken: async () => undefined });

      await runTest(route, mockRequest);

      // Only these two metrics should be called, in order
      expect(statsd.increment).toHaveBeenCalledTimes(2);
      expect(statsd.increment).toHaveBeenNthCalledWith(
        1,
        'handleGoogleSET.received'
      );
      expect(statsd.increment).toHaveBeenNthCalledWith(
        2,
        'handleGoogleSET.validationError'
      );

      // Should not call decoded or processing metrics since validation failed
      expect(mockDB.getLinkedAccount).not.toHaveBeenCalled();
      expect(mockDB.sessions).not.toHaveBeenCalled();
      expect(mockDB.deleteSessionToken).not.toHaveBeenCalled();
    });
  });

  describe('/linked_account/webhook/apple_event_receiver', () => {
    const SUB = '7375626A656374';
    let mockLog: any, mockDB: any, mockRequest: any, route: any;

    function makeJWT(type = 'test') {
      const baseEvent: any = {
        iss: 'https://appleid.apple.com',
        aud: 'teamId',
        iat: 1508184845,
        jti: '756E69717565206964656E746966696572',
        events: {
          type: 'email-disabled',
          sub: SUB,
          email: 'ep9ks2tnph@privaterelay.appleid.com',
          is_private_email: 'true',
          event_time: 1508184845,
        },
      };
      baseEvent.events.type = type;
      baseEvent.events = JSON.stringify(baseEvent.events);
      return baseEvent;
    }

    function setupTest(options: any) {
      mockLog = createMock<AuthLogger>();
      mockDB = mocks.mockDB({
        uid: UID,
        sessions: [
          {
            id: 'sessionTokenId1',
            uid: UID,
            providerId: 2, // Apple based session
          },
          {
            id: 'sessionTokenId2',
            uid: UID,
            providerId: null, // FxA based session
          },
        ],
      });
      mockDB.getLinkedAccount = jest.fn(() => Promise.resolve({ uid: UID }));
      const mockConfig = {
        appleAuthConfig: { clientId: 'OooOoo', teamId: 'teamId' },
      };
      mockRequest = mocks.mockRequest({
        payload: [],
      });
      statsd = createMock<StatsD>();

      route = getRoute(
        makeRoutes(
          {
            config: mockConfig,
            db: mockDB,
            log: mockLog,
            statsd,
          },
          {
            './utils/third-party-events': {
              validateSecurityToken: () =>
                options.validateSecurityToken || makeJWT(),
              isValidClientId: () => true,
              getApplePublicKey: () => {
                return {
                  pem: 'somekey',
                };
              },
            },
          }
        ),
        '/linked_account/webhook/apple_event_receiver'
      );
    }

    it('handles email disabled event', async () => {
      setupTest({ validateSecurityToken: makeJWT('email-disabled') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleAppleSET.received');
      expect(mockDB.getLinkedAccount).not.toHaveBeenCalled();
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleAppleSET.processed.email-disabled'
      );
    });

    it('handles email enabled event', async () => {
      setupTest({ validateSecurityToken: makeJWT('email-enabled') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleAppleSET.received');
      expect(mockDB.getLinkedAccount).not.toHaveBeenCalled();
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleAppleSET.processed.email-enabled'
      );
    });

    it('handles consent revoked event', async () => {
      setupTest({ validateSecurityToken: makeJWT('consent-revoked') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleAppleSET.received');
      expect(mockDB.deleteSessionToken).toHaveBeenCalledTimes(1);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledWith({
        id: 'sessionTokenId1',
        uid: UID,
        providerId: 2,
      });
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleAppleSET.processed.consent-revoked'
      );
      expect(mockLog.debug).toHaveBeenCalledWith(
        'Revoked 1 third party sessions for user fxauid'
      );
      expect(mockDB.deleteLinkedAccount).toHaveBeenCalledWith(UID, 'apple');
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleAppleSET.processed.consent-revoked'
      );
    });

    it('handles account delete event', async () => {
      setupTest({ validateSecurityToken: makeJWT('account-delete') });
      await runTest(route, mockRequest);
      expect(statsd.increment).toHaveBeenCalledWith('handleAppleSET.received');
      expect(mockDB.deleteSessionToken).toHaveBeenCalledTimes(1);
      expect(mockDB.deleteSessionToken).toHaveBeenCalledWith({
        id: 'sessionTokenId1',
        uid: UID,
        providerId: 2,
      });
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleAppleSET.processed.account-delete'
      );
      expect(mockLog.debug).toHaveBeenCalledWith(
        'Revoked 1 third party sessions for user fxauid'
      );
      expect(mockDB.deleteLinkedAccount).toHaveBeenCalledWith(UID, 'apple');
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleAppleSET.processed.account-delete'
      );
    });

    it('ignores unknown sub', async () => {
      const jwt = makeJWT();
      setupTest({ validateSecurityToken: jwt, unknownAccount: true });
      await runTest(route, mockRequest);
      expect(mockDB.deleteLinkedAccount).not.toHaveBeenCalled();
      expect(mockDB.deleteSessionToken).not.toHaveBeenCalled();
    });

    it('handles database errors gracefully without unhandled promise rejection', async () => {
      setupTest({ validateSecurityToken: makeJWT('consent-revoked') });

      // Mock database to throw an error
      mockDB.getLinkedAccount = jest
        .fn()
        .mockRejectedValue(new Error('Database connection failed'));

      // This should not throw an unhandled promise rejection
      await runTest(route, mockRequest);

      expect(statsd.increment).toHaveBeenCalledWith('handleAppleSET.received');
      expect(statsd.increment).toHaveBeenCalledWith('handleAppleSET.decoded');
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleAppleSET.processing.consent-revoked'
      );
      // Should not call processed because the event handler failed
      expect(mockDB.sessions).not.toHaveBeenCalled();
      expect(mockDB.deleteLinkedAccount).not.toHaveBeenCalled();
    });

    it('verifies statsd metrics are incremented for successful operations', async () => {
      setupTest({ validateSecurityToken: makeJWT('consent-revoked') });

      await runTest(route, mockRequest);

      // Verify that the expected statsd metrics are called
      expect(statsd.increment).toHaveBeenCalledWith('handleAppleSET.received');
      expect(statsd.increment).toHaveBeenCalledWith('handleAppleSET.decoded');
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleAppleSET.processing.consent-revoked'
      );
      expect(statsd.increment).toHaveBeenCalledWith(
        'handleAppleSET.processed.consent-revoked'
      );
    });
  });
});
