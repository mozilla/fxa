/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { createMock, DeepMocked } from '@golevelup/ts-jest';
import crypto from 'crypto';
import http from 'http';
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

// The Google and Apple jwksUri branches verify with jose against a remote
// JWKS. Their tests drive jwtVerify's result directly; createRemoteJWKSet only
// has to return something. The oidc tests use the real jose (mockRealJose),
// with real keys and a local provider.
// eslint-disable-next-line no-var
var mockJwtVerify: jest.Mock = jest.fn();
// eslint-disable-next-line no-var
var mockRealJose = false;
jest.mock('jose', () => {
  const actual = jest.requireActual('jose');
  return {
    ...actual,
    createRemoteJWKSet: (...args: any[]) =>
      mockRealJose ? actual.createRemoteJWKSet(...args) : 'remote-jwks',
    jwtVerify: (...args: any[]) =>
      mockRealJose ? actual.jwtVerify(...args) : mockJwtVerify(...args),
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
  mockFxaMailer.sendPostAddLinkedAccountEmail.mockResolvedValue(undefined);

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
    describe('oidc auth', () => {
      // A local OpenID Connect provider on a loopback address: discovery, a
      // JWKS and a token endpoint, with real keys. Nothing of the id_token
      // verification is mocked.
      const realJose = jest.requireActual('jose');
      const KID = 'test-key';
      const CODE_VERIFIER = 'v'.repeat(43);
      const REDIRECT_URI =
        'https://accounts.example.org/post_verify/third_party_auth/callback?provider=oidc';
      const mockOidcUser = {
        sub: 'f1e2d3c4',
        email: 'someone@example.org',
        email_verified: true,
        name: 'Some One',
      };

      let server: http.Server;
      let base: string;
      let ISSUER: string;
      let privateKey: any;
      let jwks: any;
      type IdpResponse = {
        status: number;
        body: any;
        headers?: Record<string, string>;
      };
      let idp: {
        hits: Record<string, number>;
        discovery: (issuer: string) => IdpResponse;
        token: (form: Record<string, string>) => Promise<IdpResponse>;
        tokenRequests: Record<string, string>[];
      };

      // The real clock, as jose's, even when a test moves Date.now()
      const now = () => Math.floor(new Date().getTime() / 1000);

      // Signs an id_token with the provider's key; a claim set to undefined
      // is left out.
      async function signIdToken(
        claims: Record<string, unknown> = {},
        {
          key = privateKey,
          alg = 'RS256',
          kid = KID,
        }: { key?: any; alg?: string; kid?: string } = {}
      ) {
        const payload: Record<string, unknown> = {
          iss: ISSUER,
          aud: 'fxa',
          azp: 'fxa',
          iat: now(),
          exp: now() + 300,
          ...mockOidcUser,
          ...claims,
        };
        for (const key of Object.keys(payload)) {
          if (payload[key] === undefined) {
            delete payload[key];
          }
        }
        return new realJose.SignJWT(payload)
          .setProtectedHeader({ alg, kid })
          .sign(key);
      }

      const discoveryFor = (issuer: string) => ({
        issuer,
        authorization_endpoint: `${issuer.replace(/\/$/, '')}/auth`,
        token_endpoint: `${base}/token`,
        jwks_uri: `${base}/certs`,
        id_token_signing_alg_values_supported: ['RS256'],
      });

      const oidcConfig = (overrides: any = {}) => ({
        oidcAuthConfig: {
          enabled: true,
          name: 'Example SSO',
          issuer: ISSUER,
          tokenEndpoint: '',
          jwksUri: '',
          idTokenSigningAlgs: [],
          clientId: 'fxa',
          clientSecret: 'shh',
          redirectUri: REDIRECT_URI,
          ...overrides,
        },
      });

      let mockProfile: any;

      const makeOidcRoute = (config: any) =>
        getRoute(
          makeRoutes({
            config,
            db: mockDB,
            log: mockLog,
            mailer: mockMailer,
            profile: mockProfile,
            statsd,
          }),
          '/linked_account/login'
        );

      const expectRefused = async () => {
        await expect(runTest(route, mockRequest)).rejects.toMatchObject({
          errno: error.ERRNO.THIRD_PARTY_ACCOUNT_ERROR,
        });
        expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
        expect(mockDB.createAccount).not.toHaveBeenCalled();
        expect(mockDB.createSessionToken).not.toHaveBeenCalled();
      };

      const sha256Hex = (value: string) =>
        crypto.createHash('sha256').update(value).digest('hex');
      const issuerScopedId = (issuer: string, sub: string) =>
        `${sha256Hex(issuer).slice(0, 16)}:${sha256Hex(sub)}`;

      beforeAll(async () => {
        mockRealJose = true;
        const keys = await realJose.generateKeyPair('RS256');
        privateKey = keys.privateKey;
        jwks = {
          keys: [
            {
              ...(await realJose.exportJWK(keys.publicKey)),
              kid: KID,
              alg: 'RS256',
              use: 'sig',
            },
          ],
        };
        server = http.createServer((req, res) => {
          const url = new URL(req.url ?? '/', base);
          idp.hits[url.pathname] = (idp.hits[url.pathname] ?? 0) + 1;
          const send = ({ status, body, headers }: IdpResponse) => {
            res.writeHead(status, {
              'Content-Type': 'application/json',
              ...headers,
            });
            res.end(JSON.stringify(body));
          };
          if (url.pathname.endsWith('/.well-known/openid-configuration')) {
            const issuer = `${base}${url.pathname.replace(
              /\.well-known\/openid-configuration$/,
              ''
            )}`;
            return send(idp.discovery(issuer.replace(/\/$/, '')));
          }
          if (url.pathname === '/certs') {
            return send({ status: 200, body: jwks });
          }
          if (url.pathname === '/token' && req.method === 'POST') {
            let raw = '';
            req.on('data', (chunk) => (raw += chunk));
            req.on('end', async () => {
              const form = Object.fromEntries(new URLSearchParams(raw));
              idp.tokenRequests.push(form);
              send(await idp.token(form));
            });
            return;
          }
          send({ status: 404, body: {} });
        });
        await new Promise<void>((resolve) =>
          server.listen(0, '127.0.0.1', resolve)
        );
        base = `http://127.0.0.1:${(server.address() as any).port}`;
        ISSUER = `${base}/realms/fxa`;
      });

      afterAll(async () => {
        mockRealJose = false;
        await new Promise((resolve) => server.close(resolve));
      });

      beforeEach(() => {
        idp = {
          hits: {},
          discovery: (issuer) => ({ status: 200, body: discoveryFor(issuer) }),
          token: async () => ({
            status: 200,
            body: { id_token: await signIdToken(), token_type: 'Bearer' },
          }),
          tokenRequests: [],
        };
        mockLog = createMock<AuthLogger>();
        statsd = createMock<StatsD>();
        mockDB = mocks.mockDB({ email: mockOidcUser.email, uid: UID });
        mockMailer = mocks.mockMailer();
        mockProfile = mocks.mockProfile();
        mockFxaMailer = installMockFxaMailer();
        mockRequest = mocks.mockRequest({
          log: mockLog,
          payload: {
            provider: 'oidc',
            code: 'the-code',
            codeVerifier: CODE_VERIFIER,
          },
        });
        route = makeOidcRoute(oidcConfig());
        glean.login.complete.mockClear();
        glean.registration.complete.mockClear();
      });

      afterEach(() => {
        jest.restoreAllMocks();
      });

      it.each([
        ['it is not enabled', { enabled: false }],
        ['there is no issuer', { issuer: '' }],
        ['there is no client id', { clientId: '' }],
      ])('fails when %s', async (_case, overrides) => {
        route = makeOidcRoute(oidcConfig(overrides));

        await expectRefused();
        expect(idp.hits).toEqual({});
      });

      it('discovers the endpoints, exchanges the code with PKCE and links the existing account', async () => {
        const result: any = await runTest(route, mockRequest);

        expect(idp.hits[`/realms/fxa/.well-known/openid-configuration`]).toBe(
          1
        );
        expect(idp.tokenRequests).toEqual([
          {
            code: 'the-code',
            client_id: 'fxa',
            client_secret: 'shh',
            redirect_uri: REDIRECT_URI,
            grant_type: 'authorization_code',
            code_verifier: CODE_VERIFIER,
          },
        ]);
        expect(mockDB.getLinkedAccount).toHaveBeenCalledWith(
          issuerScopedId(ISSUER, mockOidcUser.sub),
          'oidc'
        );
        expect(mockDB.createLinkedAccount).toHaveBeenCalledWith(
          UID,
          issuerScopedId(ISSUER, mockOidcUser.sub),
          'oidc'
        );
        expect(
          mockFxaMailer.sendPostAddLinkedAccountEmail
        ).toHaveBeenCalledWith(
          expect.objectContaining({ providerName: 'Example SSO' })
        );
        expect(result.uid).toBe(UID);
        expect(result.providerUid).toBe(
          issuerScopedId(ISSUER, mockOidcUser.sub)
        );
      });

      it('scopes the linked id to the issuer', () => {
        expect(issuerScopedId(ISSUER, 'x')).not.toBe(
          issuerScopedId(`${base}/realms/other`, 'x')
        );
      });

      it('names the provider "OpenID Connect" in the email when it has no name', async () => {
        route = makeOidcRoute(oidcConfig({ name: '' }));

        await runTest(route, mockRequest);

        expect(
          mockFxaMailer.sendPostAddLinkedAccountEmail
        ).toHaveBeenCalledWith(
          expect.objectContaining({ providerName: 'OpenID Connect' })
        );
      });

      it('fetches the discovery document once, and again after a day', async () => {
        await runTest(route, mockRequest);
        await runTest(route, mockRequest);
        expect(idp.hits['/realms/fxa/.well-known/openid-configuration']).toBe(
          1
        );

        // The cache's clock moves a day on; the tokens keep the real time.
        const later = Date.now() + 24 * 60 * 60 * 1000 + 1;
        jest.spyOn(Date, 'now').mockReturnValue(later);
        await runTest(route, mockRequest);

        expect(idp.hits['/realms/fxa/.well-known/openid-configuration']).toBe(
          2
        );
      });

      it('retries a failed discovery on the next sign-in', async () => {
        idp.discovery = () => ({ status: 500, body: {} });
        await expectRefused();
        expect(mockLog.error).toHaveBeenCalledWith(
          'linked_account.oidc_discovery_error',
          expect.objectContaining({ status: 500 })
        );

        idp.discovery = (issuer) => ({
          status: 200,
          body: discoveryFor(issuer),
        });
        await runTest(route, mockRequest);

        expect(idp.hits['/realms/fxa/.well-known/openid-configuration']).toBe(
          2
        );
        expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
      });

      it('handles an issuer with a trailing slash', async () => {
        const issuer = `${base}/application/o/fxa/`;
        idp.discovery = () => ({ status: 200, body: discoveryFor(issuer) });
        idp.token = async () => ({
          status: 200,
          body: { id_token: await signIdToken({ iss: issuer }) },
        });
        route = makeOidcRoute(oidcConfig({ issuer }));

        await runTest(route, mockRequest);

        expect(
          idp.hits['/application/o/fxa/.well-known/openid-configuration']
        ).toBe(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledWith(
          UID,
          issuerScopedId(issuer, mockOidcUser.sub),
          'oidc'
        );
      });

      it('uses the configured endpoints without discovery', async () => {
        route = makeOidcRoute(
          oidcConfig({
            tokenEndpoint: `${base}/token`,
            jwksUri: `${base}/certs`,
          })
        );

        await runTest(route, mockRequest);

        expect(
          idp.hits['/realms/fxa/.well-known/openid-configuration']
        ).toBeUndefined();
        expect(idp.tokenRequests).toHaveLength(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
      });

      // Discovery 1.0, 4.3: the issuers have to be identical, a trailing
      // slash included.
      it.each([
        ['adds a trailing slash to the issuer', '', '/'],
        ['drops the trailing slash of the issuer', '/', ''],
      ])(
        'fails when the discovery document %s',
        async (_case, configuredSuffix, discoveredSuffix) => {
          idp.discovery = () => ({
            status: 200,
            body: discoveryFor(`${ISSUER}${discoveredSuffix}`),
          });
          route = makeOidcRoute(
            oidcConfig({ issuer: `${ISSUER}${configuredSuffix}` })
          );

          await expectRefused();
          expect(idp.tokenRequests).toHaveLength(0);
        }
      );

      it('fails when the discovery document names another issuer', async () => {
        idp.discovery = () => ({
          status: 200,
          body: discoveryFor('https://evil.example'),
        });

        await expectRefused();
        expect(idp.tokenRequests).toHaveLength(0);
      });

      it('leaves out the client secret for a public client', async () => {
        route = makeOidcRoute(oidcConfig({ clientSecret: '' }));

        await runTest(route, mockRequest);

        expect(idp.tokenRequests[0]).not.toHaveProperty('client_secret');
        expect(idp.tokenRequests[0].code_verifier).toBe(CODE_VERIFIER);
      });

      it('gives the discovery and token requests a 10 second timeout', async () => {
        const fetchSpy = jest.spyOn(global, 'fetch');
        const timeoutSpy = jest.spyOn(AbortSignal, 'timeout');

        await runTest(route, mockRequest);

        const requests = fetchSpy.mock.calls.filter(
          ([url]) => !String(url).endsWith('/certs')
        );
        expect(requests.map(([url]) => String(url))).toEqual([
          `${ISSUER}/.well-known/openid-configuration`,
          `${base}/token`,
        ]);
        // Each signal comes from AbortSignal.timeout(10_000)
        for (const [, init] of requests) {
          const index = timeoutSpy.mock.results.findIndex(
            ({ value }) => value === init?.signal
          );
          expect(timeoutSpy.mock.calls[index]).toEqual([10_000]);
        }
      });

      describe('redirects', () => {
        const redirectTo = (path: string) => ({
          status: 307,
          body: {},
          headers: { Location: `${base}${path}` },
        });

        it('does not follow a redirect of the discovery document', async () => {
          idp.discovery = () => redirectTo('/elsewhere/openid-configuration');

          await expectRefused();
          expect(idp.hits['/elsewhere/openid-configuration']).toBeUndefined();
          expect(idp.tokenRequests).toHaveLength(0);
          expect(mockLog.error).toHaveBeenCalledWith(
            'linked_account.oidc_discovery_error',
            expect.objectContaining({ provider: 'oidc' })
          );
        });

        it('does not resend the token request to a redirect target', async () => {
          idp.token = async () => redirectTo('/elsewhere/token');

          await expectRefused();
          expect(idp.tokenRequests).toHaveLength(1);
          expect(idp.hits['/elsewhere/token']).toBeUndefined();
          // "fetch failed" alone doesn't say why
          expect(mockLog.error).toHaveBeenCalledWith(
            'linked_account.code_exchange_error',
            expect.objectContaining({
              message: 'fetch failed',
              causeMessage: 'unexpected redirect',
            })
          );
        });
      });

      it('logs the code of a refused connection', async () => {
        const closed = http.createServer();
        await new Promise<void>((resolve) =>
          closed.listen(0, '127.0.0.1', resolve)
        );
        const port = (closed.address() as any).port;
        await new Promise((resolve) => closed.close(resolve));
        route = makeOidcRoute(
          oidcConfig({
            tokenEndpoint: `http://127.0.0.1:${port}/token`,
            jwksUri: `${base}/certs`,
          })
        );

        await expectRefused();
        expect(mockLog.error).toHaveBeenCalledWith(
          'linked_account.code_exchange_error',
          expect.objectContaining({
            message: 'fetch failed',
            causeCode: 'ECONNREFUSED',
          })
        );
        expect(JSON.stringify(mockLog.error.mock.calls)).not.toContain('shh');
      });

      const linksByEmailWarnings = (log: any) =>
        log.warn.mock.calls.filter(
          ([event]: [string]) => event === 'linked_account.oidc_links_by_email'
        );

      it('warns once at startup that a new link is made by email', () => {
        // beforeEach built the routes once
        expect(linksByEmailWarnings(mockLog)).toEqual([
          [
            'linked_account.oidc_links_by_email',
            {
              provider: 'oidc',
              message:
                'New links are made by the email the provider says is verified: anyone who can get an address marked verified there, its user admins included, can sign in to the Mozilla account with that address',
            },
          ],
        ]);
      });

      it.each([
        ['is disabled', () => oidcConfig({ enabled: false })],
        ['is not configured', () => ({})],
      ])(
        'does not warn about linking by email when oidc %s',
        (_case, config) => {
          const log = createMock<AuthLogger>();
          makeRoutes({ config: config(), log });

          expect(linksByEmailWarnings(log)).toEqual([]);
        }
      );

      it('warns when the discovery document does not offer S256 for PKCE', async () => {
        idp.discovery = (issuer) => ({
          status: 200,
          body: {
            ...discoveryFor(issuer),
            code_challenge_methods_supported: ['plain'],
          },
        });

        await runTest(route, mockRequest);

        expect(mockLog.warn).toHaveBeenCalledWith(
          'linked_account.oidc_pkce_s256_not_offered',
          { provider: 'oidc' }
        );
      });

      it.each([
        ['offers S256', ['plain', 'S256']],
        ['leaves out code_challenge_methods_supported', undefined],
      ])(
        'does not warn when the discovery document %s',
        async (_case, methods) => {
          idp.discovery = (issuer) => ({
            status: 200,
            body: {
              ...discoveryFor(issuer),
              code_challenge_methods_supported: methods,
            },
          });

          await runTest(route, mockRequest);

          expect(mockLog.warn).not.toHaveBeenCalledWith(
            'linked_account.oidc_pkce_s256_not_offered',
            expect.anything()
          );
        }
      );

      describe('PKCE and the authorization response', () => {
        it('fails without a code_verifier, before any request', async () => {
          delete mockRequest.payload.codeVerifier;

          await expectRefused();
          expect(idp.hits).toEqual({});
        });

        it('fails when the iss of the response names another issuer', async () => {
          mockRequest.payload.iss = 'https://evil.example';

          await expectRefused();
          expect(idp.hits).toEqual({});
        });

        it('accepts the iss of the configured issuer', async () => {
          mockRequest.payload.iss = ISSUER;

          await runTest(route, mockRequest);

          expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
        });

        describe('when discovery says the response has an iss (RFC 9207)', () => {
          beforeEach(() => {
            idp.discovery = (issuer) => ({
              status: 200,
              body: {
                ...discoveryFor(issuer),
                authorization_response_iss_parameter_supported: true,
              },
            });
          });

          it('fails without an iss, before the code exchange', async () => {
            await expectRefused();
            expect(idp.tokenRequests).toHaveLength(0);
            expect(mockLog.error).toHaveBeenCalledWith(
              'linked_account.code_exchange_error',
              expect.objectContaining({
                message: 'OIDC authorization response has no iss',
              })
            );
          });

          it('accepts the iss of the configured issuer', async () => {
            mockRequest.payload.iss = ISSUER;

            await runTest(route, mockRequest);

            expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
          });
        });

        it.each([false, 'true'])(
          'does not need an iss when authorization_response_iss_parameter_supported is %p',
          async (supported) => {
            idp.discovery = (issuer) => ({
              status: 200,
              body: {
                ...discoveryFor(issuer),
                authorization_response_iss_parameter_supported: supported,
              },
            });

            await runTest(route, mockRequest);

            expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
          }
        );
      });

      describe('HTTPS', () => {
        it('refuses an http issuer that is not on a loopback host', async () => {
          const fetchSpy = jest.spyOn(global, 'fetch');
          route = makeOidcRoute(
            oidcConfig({ issuer: 'http://sso.example.org/realms/fxa' })
          );

          await expectRefused();
          expect(fetchSpy).not.toHaveBeenCalled();
        });

        it('refuses an issuer with a user name and password, before any request', async () => {
          const fetchSpy = jest.spyOn(global, 'fetch');
          route = makeOidcRoute(
            oidcConfig({
              issuer: ISSUER.replace('http://', 'http://user:secret-pw@'),
            })
          );

          await expectRefused();
          expect(fetchSpy).not.toHaveBeenCalled();
          expect(JSON.stringify(mockLog.error.mock.calls)).not.toContain(
            'secret-pw'
          );
        });

        it('refuses a discovered token endpoint with a user name and password, and does not log them', async () => {
          idp.discovery = (issuer) => ({
            status: 200,
            body: {
              ...discoveryFor(issuer),
              token_endpoint: `${base.replace(
                'http://',
                'http://user:secret-pw@'
              )}/token`,
            },
          });

          await expectRefused();
          expect(idp.tokenRequests).toHaveLength(0);
          expect(mockLog.error).toHaveBeenCalledWith(
            'linked_account.code_exchange_error',
            expect.objectContaining({
              message:
                'OIDC token_endpoint is not an https URL without credentials',
            })
          );
          expect(JSON.stringify(mockLog.error.mock.calls)).not.toContain(
            'secret-pw'
          );
        });

        it('refuses a discovered http token endpoint that is not on a loopback host', async () => {
          idp.discovery = (issuer) => ({
            status: 200,
            body: {
              ...discoveryFor(issuer),
              token_endpoint: 'http://sso.example.org/token',
            },
          });
          const fetchSpy = jest.spyOn(global, 'fetch');

          await expectRefused();
          expect(idp.tokenRequests).toHaveLength(0);
          expect(fetchSpy.mock.calls.map(([url]) => String(url))).toEqual([
            `${ISSUER}/.well-known/openid-configuration`,
          ]);
        });
      });

      it('logs the token endpoint error code, not its description', async () => {
        idp.token = async () => ({
          status: 400,
          body: {
            error: 'invalid_grant',
            error_description: 'Code not valid for someone@example.org',
          },
        });

        await expectRefused();
        expect(mockLog.error).toHaveBeenCalledWith(
          'linked_account.code_exchange_error',
          expect.objectContaining({ status: 400, error: 'invalid_grant' })
        );
        expect(JSON.stringify(mockLog.error.mock.calls)).not.toContain(
          'someone@example.org'
        );
      });

      describe('id_token verification', () => {
        const refusedTokens: [string, () => Promise<string>][] = [
          [
            'is signed by another key',
            async () =>
              signIdToken(
                {},
                {
                  key: (await realJose.generateKeyPair('RS256')).privateKey,
                }
              ),
          ],
          [
            'has another issuer',
            () => signIdToken({ iss: 'https://evil.example' }),
          ],
          ['is for another audience', () => signIdToken({ aud: 'other' })],
          [
            'has expired',
            () => signIdToken({ iat: now() - 600, exp: now() - 300 }),
          ],
          ['has no exp', () => signIdToken({ exp: undefined })],
          ['has no iat', () => signIdToken({ iat: undefined })],
          [
            'was issued more than 10 minutes ago',
            () => signIdToken({ iat: now() - 11 * 60, exp: now() + 300 }),
          ],
          ['has no sub', () => signIdToken({ sub: undefined })],
          ['has a numeric sub', () => signIdToken({ sub: 12 })],
          ['has an empty sub', () => signIdToken({ sub: '' })],
          [
            'has a sub with a trailing space',
            () => signIdToken({ sub: `${mockOidcUser.sub} ` }),
          ],
          [
            'has a sub with a leading space',
            () => signIdToken({ sub: ` ${mockOidcUser.sub}` }),
          ],
          [
            'has a sub longer than 255 characters',
            () => signIdToken({ sub: 'x'.repeat(256) }),
          ],
          [
            'has several audiences and azp another client',
            () => signIdToken({ aud: ['fxa', 'other'], azp: 'other' }),
          ],
          [
            'has several audiences and no azp',
            () => signIdToken({ aud: ['fxa', 'other'], azp: undefined }),
          ],
          ['has azp another client', () => signIdToken({ azp: 'other' })],
          [
            'is not signed (alg none)',
            async () =>
              new realJose.UnsecuredJWT({
                iss: ISSUER,
                aud: 'fxa',
                iat: now(),
                exp: now() + 300,
                ...mockOidcUser,
              }).encode(),
          ],
          [
            'is signed with HS256 and the public key as the secret',
            async () =>
              signIdToken(
                {},
                {
                  alg: 'HS256',
                  key: new TextEncoder().encode(JSON.stringify(jwks.keys[0])),
                }
              ),
          ],
          [
            'uses an algorithm the provider does not offer',
            async () => {
              const ec = await realJose.generateKeyPair('ES256');
              jwks.keys.push({
                ...(await realJose.exportJWK(ec.publicKey)),
                kid: 'ec-key',
                alg: 'ES256',
              });
              return signIdToken(
                {},
                { key: ec.privateKey, alg: 'ES256', kid: 'ec-key' }
              );
            },
          ],
        ];

        afterEach(() => {
          jwks.keys = jwks.keys.filter((key: any) => key.kid === KID);
        });

        it.each(refusedTokens)(
          'refuses an id_token that %s',
          async (_case, idToken) => {
            const token = await idToken();
            idp.token = async () => ({
              status: 200,
              body: { id_token: token },
            });

            await expectRefused();
            expect(JSON.stringify(mockLog.error.mock.calls)).not.toContain(
              mockOidcUser.email
            );
          }
        );

        it.each([
          [
            'issued 20 seconds in the future',
            () => signIdToken({ iat: now() + 20, exp: now() + 320 }),
          ],
          [
            'expired 20 seconds ago',
            () => signIdToken({ iat: now() - 120, exp: now() - 20 }),
          ],
        ])(
          'accepts an id_token %s (30 s clock tolerance)',
          async (_case, idToken) => {
            const token = await idToken();
            idp.token = async () => ({
              status: 200,
              body: { id_token: token },
            });

            await runTest(route, mockRequest);

            expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
          }
        );

        it.each([
          [
            'issued 60 seconds in the future',
            () => signIdToken({ iat: now() + 60, exp: now() + 360 }),
          ],
          [
            'expired 60 seconds ago',
            () => signIdToken({ iat: now() - 120, exp: now() - 60 }),
          ],
        ])(
          'refuses an id_token %s, past the clock tolerance',
          async (_case, idToken) => {
            const token = await idToken();
            idp.token = async () => ({
              status: 200,
              body: { id_token: token },
            });

            await expectRefused();
          }
        );

        it('refuses a token response without an id_token', async () => {
          idp.token = async () => ({
            status: 200,
            body: { access_token: 'x' },
          });

          await expectRefused();
        });

        it('accepts several audiences when azp is this client', async () => {
          idp.token = async () => ({
            status: 200,
            body: {
              id_token: await signIdToken({
                aud: ['fxa', 'other'],
                azp: 'fxa',
              }),
            },
          });

          await runTest(route, mockRequest);

          expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
        });

        it('accepts an algorithm configured in idTokenSigningAlgs', async () => {
          const ec = await realJose.generateKeyPair('ES256');
          jwks.keys.push({
            ...(await realJose.exportJWK(ec.publicKey)),
            kid: 'ec-key',
            alg: 'ES256',
          });
          const token = await signIdToken(
            {},
            { key: ec.privateKey, alg: 'ES256', kid: 'ec-key' }
          );
          idp.token = async () => ({ status: 200, body: { id_token: token } });
          route = makeOidcRoute(oidcConfig({ idTokenSigningAlgs: ['ES256'] }));

          await runTest(route, mockRequest);

          expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
        });

        it('trims the algorithms of idTokenSigningAlgs', async () => {
          // OIDC_AUTH_ID_TOKEN_SIGNING_ALGS="ES256, RS256"
          route = makeOidcRoute(
            oidcConfig({ idTokenSigningAlgs: ['ES256', ' RS256', ''] })
          );

          await runTest(route, mockRequest);

          expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
        });
      });

      describe('email_verified', () => {
        it('accepts "true" as a string', async () => {
          idp.token = async () => ({
            status: 200,
            body: { id_token: await signIdToken({ email_verified: 'true' }) },
          });

          await runTest(route, mockRequest);

          expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
        });

        it.each([false, 'false', undefined])(
          'refuses the auto-link when it is %p',
          async (emailVerified) => {
            idp.token = async () => ({
              status: 200,
              body: {
                id_token: await signIdToken({ email_verified: emailVerified }),
              },
            });

            await expectRefused();
          }
        );
      });

      describe('the email and name claims', () => {
        const withClaims = (claims: Record<string, unknown>) => {
          idp.token = async () => ({
            status: 200,
            body: { id_token: await signIdToken(claims) },
          });
        };
        const noAccount = () => {
          mockDB.accountRecord = jest.fn((email: string) =>
            Promise.reject(error.unknownAccount(email))
          );
        };

        it.each([
          ['a number', 12345],
          ['null', null],
          ['an array', [mockOidcUser.email]],
          ['malformed', 'not-an-email'],
          ['empty', ''],
          ['with a leading space', ` ${mockOidcUser.email}`],
          ['with a trailing space', `${mockOidcUser.email} `],
          ['with a trailing newline', `${mockOidcUser.email}\n`],
          [
            'over 255 characters',
            `${'a'.repeat(64)}@${'b'.repeat(60)}.${'c'.repeat(60)}.${'d'.repeat(
              60
            )}.example.org`,
          ],
        ])('refuses an email that is %s', async (_case, email) => {
          noAccount();
          withClaims({ email });

          await expectRefused();
          expect(mockDB.accountRecord).not.toHaveBeenCalled();
          expect(mockLog.error).toHaveBeenCalledWith(
            'linked_account.code_exchange_error',
            {
              provider: 'oidc',
              message: 'OIDC id_token email is not a valid address',
            }
          );
        });

        it('does not make a second account for a padded email next to an existing one', async () => {
          // The lookup ignores case, as the database does, but not a leading
          // space, so " someone@example.org" would be a new account.
          const existing = await mockDB.accountRecord(mockOidcUser.email);
          mockDB.accountRecord = jest.fn(async (email: string) => {
            if (email.toLowerCase() === mockOidcUser.email) {
              return existing;
            }
            throw error.unknownAccount(email);
          });
          withClaims({ email: ` ${mockOidcUser.email}` });

          await expectRefused();
          expect(mockDB.accountRecord).not.toHaveBeenCalled();
        });

        describe('an address that signup refuses (isEmailStrict)', () => {
          const addresses = [
            'fi..rst@example.com',
            'first@example.c',
            '.first@example.com',
          ];

          it.each(addresses)('creates no account for %s', async (email) => {
            noAccount();
            withClaims({ email });

            await expectRefused();
            expect(mockLog.error).toHaveBeenCalledWith(
              'linked_account.code_exchange_error',
              {
                provider: 'oidc',
                message: 'OIDC id_token email is not valid for a new account',
              }
            );
          });

          it.each(addresses)(
            'still links an existing account at %s',
            async (email) => {
              withClaims({ email });

              await runTest(route, mockRequest);

              expect(mockDB.accountRecord).toHaveBeenCalledWith(email);
              expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
            }
          );
        });

        it('refuses a malformed email for an already-linked account too', async () => {
          mockDB.getLinkedAccount = jest.fn(async () => ({
            id: issuerScopedId(ISSUER, mockOidcUser.sub),
            uid: UID,
          }));
          withClaims({ email: 12345 });

          await expectRefused();
        });

        it('still signs in an already-linked account without an email', async () => {
          mockDB.getLinkedAccount = jest.fn(async () => ({
            id: issuerScopedId(ISSUER, mockOidcUser.sub),
            uid: UID,
          }));
          withClaims({ email: undefined });

          const result: any = await runTest(route, mockRequest);

          expect(result.uid).toBe(UID);
        });

        it('sets the display name from a string name', async () => {
          await runTest(route, mockRequest);

          expect(mockProfile.updateDisplayName).toHaveBeenCalledWith(
            UID,
            mockOidcUser.name
          );
        });

        describe('a name the profile server refuses', () => {
          beforeEach(() => {
            // As the profile server: a 400 for a name over 256 characters or
            // with a control character
            mockProfile.updateDisplayName = jest.fn(
              async (_uid: string, name: string) => {
                // eslint-disable-next-line no-control-regex
                if (name.length > 256 || /[\u0000-\u001f]/.test(name)) {
                  throw new Error('Profile server returned status 400');
                }
              }
            );
          });

          const names: [string, string][] = [
            ['300 characters long', 'x'.repeat(300)],
            ['with a newline', 'Some\nOne'],
          ];

          it.each(names)(
            'ignores a name %s: links the existing account, signs in and sends the email',
            async (_case, name) => {
              withClaims({ name });

              const result: any = await runTest(route, mockRequest);

              expect(mockProfile.updateDisplayName).not.toHaveBeenCalled();
              expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
              expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
              expect(
                mockFxaMailer.sendPostAddLinkedAccountEmail
              ).toHaveBeenCalledTimes(1);
              expect(result.uid).toBe(UID);
              expect(result.sessionToken).toBeDefined();
            }
          );

          it.each(names)(
            'ignores a name %s for a new account, which signs in',
            async (_case, name) => {
              noAccount();
              withClaims({ name });

              const result: any = await runTest(route, mockRequest);

              expect(mockProfile.updateDisplayName).not.toHaveBeenCalled();
              expect(mockDB.createAccount).toHaveBeenCalledTimes(1);
              expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);
              expect(mockDB.createSessionToken).toHaveBeenCalledTimes(1);
              expect(result.sessionToken).toBeDefined();
            }
          );

          it('uses a name of 256 characters', async () => {
            const name = 'x'.repeat(256);
            withClaims({ name });

            await runTest(route, mockRequest);

            expect(mockProfile.updateDisplayName).toHaveBeenCalledWith(
              UID,
              name
            );
          });
        });

        it.each([
          ['a number', 42],
          ['an object', { first: 'Some' }],
          ['null', null],
          ['empty', ''],
          ['only spaces', '   '],
        ])(
          'ignores a name that is %s, for a new link and a new account',
          async (_case, name) => {
            withClaims({ name });

            await runTest(route, mockRequest);
            expect(mockDB.createLinkedAccount).toHaveBeenCalledTimes(1);

            noAccount();
            await runTest(route, mockRequest);
            expect(mockDB.createAccount).toHaveBeenCalledTimes(1);

            expect(mockProfile.updateDisplayName).not.toHaveBeenCalled();
          }
        );
      });

      it('creates a new account linked to the provider', async () => {
        mockDB.accountRecord = jest.fn(() =>
          Promise.reject(error.unknownAccount(mockOidcUser.email))
        );

        await runTest(route, mockRequest);

        expect(mockDB.createAccount).toHaveBeenCalledTimes(1);
        expect(mockDB.createLinkedAccount).toHaveBeenCalledWith(
          UID,
          issuerScopedId(ISSUER, mockOidcUser.sub),
          'oidc'
        );
        expect(glean.registration.complete).toHaveBeenCalledWith(
          mockRequest,
          expect.objectContaining({ reason: 'oidc' })
        );
      });

      describe('the linkedAccounts id collation', () => {
        // linkedAccounts.id is utf8_unicode_ci: it ignores case and trailing
        // spaces. This lookup compares the same way.
        const linkCollatingLikeTheDb = () => {
          const rows: { id: string; uid: string }[] = [];
          const collate = (id: string) => id.toLowerCase().trimEnd();
          mockDB.getLinkedAccount = jest.fn(async (id: string) =>
            rows.find((row) => collate(row.id) === collate(id))
          );
          mockDB.createLinkedAccount = jest.fn(
            async (uid: string, id: string) => {
              rows.push({ uid, id });
            }
          );
          return rows;
        };

        it('keeps two subs that differ only in case apart', async () => {
          const rows = linkCollatingLikeTheDb();
          const uids = ['a'.repeat(32), 'b'.repeat(32)];
          for (const [index, sub] of ['AbC', 'abc'].entries()) {
            const email = `user${index}@example.org`;
            mockDB.accountRecord = jest.fn(async () => ({
              ...(await mocks
                .mockDB({ email, uid: uids[index] })
                .accountRecord(email)),
              uid: uids[index],
              email,
            }));
            idp.token = async () => ({
              status: 200,
              body: { id_token: await signIdToken({ sub, email }) },
            });

            const result: any = await runTest(route, mockRequest);

            expect(result.uid).toBe(uids[index]);
          }

          expect(rows).toEqual([
            { uid: uids[0], id: issuerScopedId(ISSUER, 'AbC') },
            { uid: uids[1], id: issuerScopedId(ISSUER, 'abc') },
          ]);
        });

        it('refuses a link that only matches through the collation', async () => {
          mockDB.getLinkedAccount = jest.fn(async () => ({
            id: issuerScopedId(ISSUER, mockOidcUser.sub).toUpperCase(),
            uid: UID,
          }));

          await expectRefused();
        });
      });

      it('signs in an already-linked account', async () => {
        mockDB.getLinkedAccount = jest.fn(() =>
          Promise.resolve({
            id: issuerScopedId(ISSUER, mockOidcUser.sub),
            uid: UID,
          })
        );

        const result: any = await runTest(route, mockRequest);

        expect(mockDB.createLinkedAccount).not.toHaveBeenCalled();
        expect(
          mockFxaMailer.sendPostAddLinkedAccountEmail
        ).not.toHaveBeenCalled();
        expect(glean.login.complete).toHaveBeenCalledWith(
          mockRequest,
          expect.objectContaining({ reason: 'oidc' })
        );
        expect(result.uid).toBe(UID);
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

    it('unlinks the OpenID Connect provider without a Google client', async () => {
      route = getRoute(
        makeRoutes({ config: {}, db: mockDB, log: mockLog, statsd }),
        '/linked_account/unlink'
      );
      mockRequest.payload.provider = 'oidc';

      const result: any = await runTest(route, mockRequest);

      expect(mockDB.deleteLinkedAccount).toHaveBeenCalledWith(UID, 'oidc');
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
