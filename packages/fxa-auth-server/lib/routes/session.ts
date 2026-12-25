/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AppError as error } from '@fxa/accounts/errors';
import requestHelper = require('../routes/utils/request_helper');
import validators = require('./validators');
import SESSION_DOCS from '../../docs/swagger/session-api';
import { recordSecurityEvent } from './utils/security-event';
import { zodValidator } from './utils/zod';
import {
  sessionDestroyRequestSchema,
  sessionDuplicateRequestSchema,
  sessionDuplicateResponseSchema,
  sessionReauthQuerySchema,
  sessionReauthRequestSchema,
  sessionReauthResponseSchema,
  sessionStatusResponseSchema,
  sessionVerifyCodeRequestSchema,
  sessionVerifyCodeResponseSchema,
  unblockCode,
} from '@fxa/accounts/dto';
import { platformFromOS } from '@fxa/shared/user-agent';
import { getOptionalCmsEmailConfig } from './utils/account';
import { computeSessionTokenHandle } from './utils/session-token-handle';
import { markNewDeviceEmailSent } from './utils/new-device-email-sent';
import { Container } from 'typedi';
import { RelyingPartyConfigurationManager } from '@fxa/shared/cms';
import authMethods = require('../authMethods');
import { FxaMailer } from '../senders/fxa-mailer';
import { FxaMailerFormat } from '../senders/fxa-mailer-format';
import { OAuthClientInfoServiceName } from '../senders/oauth_client_info';
import { getClientServiceTags } from '../metrics/client-tags';
import { makePostLookupGuard } from './auth-schemes/verified-session-token';

export = function (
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
  authServerCacheRedis
) {
  const otpUtils = require('./utils/otp').default(db, statsd);
  const sessionTokenHandleKey = config.sessionTokenHandle.key;
  const postLookupGuard = makePostLookupGuard(db, config, statsd);

  const OAUTH_DISABLE_NEW_CONNECTIONS_FOR_CLIENTS = new Set(
    config.oauth.disableNewConnectionsForClients || []
  );

  const otpOptions = config.otp;
  const verifyCodeResponse = zodValidator(sessionVerifyCodeResponseSchema);
  const reauthRedirectTo = sessionReauthRequestSchema.shape.redirectTo
    .unwrap()
    .refine((value) =>
      validators.isValidRedirectTo(value, config.smtp.redirectDomain)
    )
    .optional();

  const cmsManager = Container.has(RelyingPartyConfigurationManager)
    ? Container.get(RelyingPartyConfigurationManager)
    : null;

  const fxaMailer = Container.get(FxaMailer);
  const oauthClientInfoService = Container.get<any>(OAuthClientInfoServiceName);

  const routes = [
    {
      method: 'POST',
      path: '/session/destroy',
      options: {
        ...SESSION_DOCS.SESSION_DESTROY_POST,
        auth: {
          strategies: ['sessionTokenBearer', 'sessionToken'],
          // since payload is allowed to be empty we do not
          // do hawk payload validation otherwise we may break existing clients
        },
        validate: {
          payload: zodValidator(sessionDestroyRequestSchema),
        },
      },
      handler: async function (request) {
        log.begin('Session.destroy', request);

        let sessionToken = request.auth.credentials;
        const { uid } = sessionToken;

        if (request.payload && request.payload.customSessionTokenHandle) {
          const handle = request.payload.customSessionTokenHandle;

          // Resolve the opaque handle back to the caller's real sessionTokenId
          // by scanning their own sessions (counts per user are small). A raw
          // sessionTokenId is a bearer credential and is never accepted from a
          // client; matching against the user's own sessions also guarantees
          // the target belongs to them.
          const sessions = await db.sessions(uid);
          const match = sessions.find(
            (session) =>
              computeSessionTokenHandle(
                sessionTokenHandleKey,
                uid,
                session.id
              ) === handle
          );
          if (!match) {
            throw error.invalidToken('Invalid session token');
          }
          // Destroying another session needs the same bar as attached_client/destroy.
          if (match.id !== sessionToken.id) {
            await postLookupGuard(request, sessionToken);
          }
          sessionToken = {
            id: match.id,
            uid,
          };
        }

        await db.deleteSessionToken(sessionToken);
        await recordSecurityEvent('session.destroy', {
          db,
          request,
        });

        // Best-effort telemetry; don't let a Glean failure fail the sign-out.
        glean.account
          .sessionDestroyed(request, {
            uid,
            platform: platformFromOS(request.app.ua && request.app.ua.os),
          })
          ?.catch(() => {});

        return {};
      },
    },
    {
      method: 'POST',
      path: '/session/reauth',
      apidoc: {
        errors: [
          error.unknownAccount,
          error.requestBlocked,
          error.incorrectPassword,
          error.cannotLoginWithSecondaryEmail,
          error.invalidUnblockCode,
          error.cannotLoginWithEmail,
          error.accountDisabled,
          error.insufficientAal,
        ],
      },
      options: {
        ...SESSION_DOCS.SESSION_REAUTH_POST,
        auth: {
          strategies: ['sessionTokenBearer', 'sessionToken'],
          payload: 'required',
        },
        validate: {
          query: zodValidator(sessionReauthQuerySchema),
          // Reauth shares `sendSigninNotifications` with /account/login, so it
          // honours `sendSigninVerificationEmail` the same way.
          payload: zodValidator(
            sessionReauthRequestSchema.extend({
              email: validators.zodEmail,
              originalLoginEmail: validators.zodEmail.optional(),
              redirectTo: reauthRedirectTo,
              unblockCode: unblockCode
                .length(signinUtils.validators.unblockCodeLength)
                .optional(),
            })
          ),
        },
        response: {
          schema: zodValidator(sessionReauthResponseSchema),
        },
      },
      handler: async function (request) {
        log.begin('Session.reauth', request);

        const sessionToken = request.auth.credentials;
        const { authPW, email, originalLoginEmail } = request.payload;
        const service = request.payload.service || request.query.service;

        let { verificationMethod } = request.payload;

        request.validateMetricsContext();
        if (OAUTH_DISABLE_NEW_CONNECTIONS_FOR_CLIENTS.has(service)) {
          throw error.disabledClientId(service);
        }

        // Customs keys on the session's own email. The payload email is only
        // the password salt input and may belong to someone else by now.
        const { accountRecord } = await signinUtils.checkCustomsAndLoadAccount(
          request,
          sessionToken.email,
          sessionToken.uid
        );

        // Start temporary metrics section
        if (!accountRecord?.primaryEmail?.isVerified) {
          statsd.increment(
            'session_reauth.primary_email_not_verified',
            getClientServiceTags(request)
          );
        }
        if (!sessionToken.tokenVerified) {
          statsd.increment(
            'session_reauth.token_not_verified',
            getClientServiceTags(request)
          );
        }
        const requiresAal2 = await authMethods.accountRequiresAAL2(
          db,
          accountRecord
        );
        const sessionAal = sessionToken.authenticatorAssuranceLevel;
        if (requiresAal2 && sessionAal < 2) {
          statsd.increment(
            'session_reauth.all_not_met',
            getClientServiceTags(request)
          );
          // A session verified before the account enabled 2FA stays AAL1, and
          // the keyFetchToken minted below would inherit its verified state.
          throw error.insufficientAal();
        }
        // End temporary metrics section

        await signinUtils.checkEmailAddress(
          accountRecord,
          email,
          originalLoginEmail
        );

        const password = new Password(
          authPW,
          accountRecord.authSalt,
          accountRecord.verifierVersion
        );
        const match = await signinUtils.checkPassword(
          accountRecord,
          password,
          request
        );
        if (!match) {
          // originalLoginEmail marks the retry with the signup email salt: return 103, not 120.
          if (originalLoginEmail) {
            statsd.increment('account.password.signupSaltRetry.failed', {
              route: 'reauth',
            });
          }
          throw error.incorrectPassword(
            accountRecord.email,
            originalLoginEmail ? accountRecord.email : email
          );
        }

        // Check to see if the user has a TOTP token and it is verified and
        // enabled, if so then the verification method is automatically forced so that
        // they have to verify the token.
        const hasTotpToken = await otpUtils.hasTotpToken(accountRecord);
        if (hasTotpToken) {
          // User has enabled TOTP, no way around it, they must verify TOTP token
          verificationMethod = 'totp-2fa';
        } else if (verificationMethod === 'totp-2fa') {
          // Error if requesting TOTP verification with TOTP not setup
          throw error.totpRequired();
        }

        sessionToken.authAt = sessionToken.lastAccessTime = Date.now();
        const { ua } = request.app;
        sessionToken.setUserAgentInfo({
          uaBrowser: ua.browser,
          uaBrowserVersion: ua.browserVersion,
          uaOS: ua.os,
          uaOSVersion: ua.osVersion,
          uaDeviceType: ua.deviceType,
          uaFormFactor: ua.formFactor,
        });

        if (
          !sessionToken.mustVerify &&
          (requestHelper.wantsKeys(request) || verificationMethod)
        ) {
          sessionToken.mustVerify = true;
        }

        await db.updateSessionToken(sessionToken);

        await signinUtils.sendSigninNotifications(
          request,
          accountRecord,
          sessionToken,
          verificationMethod
        );

        const response: Record<string, any> = {
          uid: sessionToken.uid,
          authAt: sessionToken.lastAuthAt(),
          metricsEnabled: !accountRecord.metricsOptOut,
          emailVerified: sessionToken.emailVerified,
        };

        if (requestHelper.wantsKeys(request)) {
          const keyFetchToken = await signinUtils.createKeyFetchToken(
            request,
            accountRecord,
            password,
            sessionToken
          );
          response.keyFetchToken = keyFetchToken.data;
        }

        Object.assign(
          response,
          signinUtils.getSessionVerificationStatus(
            sessionToken,
            verificationMethod
          )
        );

        // Needed to prevent breaking API changes!
        // Legacy implemenation would set verified true when
        // session and email are flagged as verified
        response.verified = response.emailVerified && response.sessionVerified;

        return response;
      },
    },
    {
      method: 'GET',
      path: '/session/status',
      options: {
        ...SESSION_DOCS.SESSION_STATUS_GET,
        auth: {
          strategies: ['sessionTokenBearer', 'sessionToken'],
        },
        response: {
          schema: zodValidator(sessionStatusResponseSchema),
        },
      },
      handler: async function (request) {
        log.begin('Session.status', request);
        const sessionToken = request.auth.credentials;
        const account = await db.account(sessionToken.uid);

        // Make sure the account still exists
        if (!account) {
          throw error.unknownAccount();
        }

        // Check account assurance level
        const requiresAal2 = await authMethods.accountRequiresAAL2(db, account);
        const sessionAal = sessionToken.authenticatorAssuranceLevel;

        // Build response
        const accountEmailVerified = account.primaryEmail.isVerified;

        const sessionVerificationMethod =
          sessionToken.verificationMethodValue || null;

        // See verified-session-token auth strategy
        const sessionVerified = sessionToken.tokenVerified;

        // Account Assurance Level
        const sessionVerificationMeetsMinimumAAL =
          !requiresAal2 || sessionAal >= 2;

        // Legacy verified flag. Keep for backwards compatibility.
        const verified = accountEmailVerified && sessionVerified;

        return {
          state: sessionToken.state,
          uid: sessionToken.uid,
          details: {
            accountEmailVerified,
            sessionVerificationMethod,
            sessionVerified,
            sessionVerificationMeetsMinimumAAL,
            verified,
          },
        };
      },
    },
    {
      method: 'POST',
      path: '/session/duplicate',
      options: {
        ...SESSION_DOCS.SESSION_DUPLICATE_POST,
        auth: {
          strategies: ['sessionTokenBearer', 'sessionToken'],
          payload: 'required',
        },
        validate: {
          payload: zodValidator(sessionDuplicateRequestSchema),
        },
        response: {
          schema: zodValidator(sessionDuplicateResponseSchema),
        },
      },
      handler: async function (request) {
        log.begin('Session.duplicate', request);

        const origSessionToken = request.auth.credentials;
        const newTokenState = await origSessionToken.copyTokenState();

        // Update UA info based on the requesting device.
        const { ua } = request.app;
        const newUAInfo = {
          uaBrowser: ua.browser,
          uaBrowserVersion: ua.browserVersion,
          uaOS: ua.os,
          uaOSVersion: ua.osVersion,
          uaDeviceType: ua.deviceType,
          uaFormFactor: ua.formFactor,
        };

        // Copy all other details from the original sessionToken.
        // We have to lie a little here and copy the creation time
        // of the original sessionToken. If we set createdAt to the
        // current time, we would falsely report the new session's
        // `lastAuthAt` value as the current timestamp.
        const sessionTokenOptions = {
          ...newTokenState,
          ...newUAInfo,
        };
        const newSessionToken =
          await db.createSessionToken(sessionTokenOptions);

        const response: Record<string, any> = {
          uid: newSessionToken.uid,
          sessionToken: newSessionToken.data,
          authAt: newSessionToken.lastAuthAt(),
          emailVerified: newSessionToken.emailVerified,
        };

        if (!newSessionToken.emailVerified) {
          response.sessionVerified = newSessionToken.tokenVerified;
          response.verificationMethod = 'email';
          response.verificationReason = 'signup';
        } else if (!newSessionToken.tokenVerified) {
          response.sessionVerified = false;
          response.verificationMethod = 'email';
          response.verificationReason = 'login';
        } else {
          response.sessionVerified = true;
        }

        // Prevents breaking API changes!
        response.verified =
          newSessionToken.emailVerified && newSessionToken.tokenVerified;

        return response;
      },
    },
    {
      method: 'POST',
      path: '/session/verify_code',
      options: {
        ...SESSION_DOCS.SESSION_VERIFY_CODE_POST,
        auth: {
          strategies: ['sessionTokenBearer', 'sessionToken'],
          payload: 'required',
        },
        validate: {
          payload: zodValidator(sessionVerifyCodeRequestSchema),
        },
        response: {
          schema: verifyCodeResponse,
        },
      },
      handler: async function (request) {
        log.begin('Session.verify_code', request);
        const options = request.payload;
        const sessionToken = request.auth.credentials;
        const { code } = options;
        const { uid, email } = sessionToken;
        const devices = await request.app.devices;

        await customs.checkAuthenticated(
          request,
          uid,
          email,
          'verifySessionCode'
        );

        request.emitMetricsEvent('session.verify_code');

        const account = await db.account(uid);
        const secret = otpUtils.getEmailOtpSecret(
          account.primaryEmail,
          sessionToken
        );

        // A verified session has no tokenVerificationId, so no code can match.
        const isValidCode =
          !!secret &&
          otpUtils.verifyOtpCode(
            code,
            secret,
            otpOptions,
            'session.verify_code'
          ).valid;

        if (!isValidCode) {
          if (customs.v2Enabled()) {
            await customs.check(request, email, 'verifySessionCodeFailed');
          }
          throw error.invalidOrExpiredOtpCode();
        }

        // Mirror resend_code: a TOTP account must not verify its session (and co-minted
        // keyFetchToken) at AAL1 via an email code, nor downgrade totp-2fa to email-2fa.
        // Skipped pre-email-verification so signup/email confirmation is never gated.
        if (
          account.primaryEmail.isVerified &&
          (await otpUtils.hasTotpToken({ uid }))
        ) {
          throw error.insufficientAal();
        }

        // If a valid code was sent, this verifies the session using the `email-2fa` method.
        // The assurance level will be ["pwd", "email"] or level 1.
        // `email-2fa` maps to AAL1, so only refresh the authentication event when it
        // would not *lower* an already-AAL2 session — otherwise a re-verification here
        // would downgrade the session's assurance level (now load-bearing for auth_time).
        // **Note** the order of operations, to avoid any race conditions with push
        // notifications, we perform all DB operations first.
        if (sessionToken.authenticatorAssuranceLevel <= 1) {
          await db.verifyTokensWithMethod(sessionToken.id, 'email-2fa');
        }

        // We have a matching code! Let's verify the account, session and send the
        // corresponding email and emit metrics.
        if (!account.primaryEmail.isVerified) {
          await signupUtils.verifyAccount(request, account, options);
        } else {
          await request.emitMetricsEvent('account.confirmed', { uid });
          glean.login.verifyCodeConfirmed(request, { uid });
          await signinUtils.cleanupReminders({ verified: true }, account);
          push
            .notifyAccountUpdated(uid, devices, 'accountConfirm')
            .catch((err) =>
              log.error('push.accountConfirm.error', { uid, err })
            );

          // Send new device login notification email after successful verification
          const service = options.service || request.query.service;

          try {
            const clientInfo = await oauthClientInfoService.fetch(service);
            await fxaMailer.sendNewDeviceLoginEmail({
              ...FxaMailerFormat.account(account),
              ...FxaMailerFormat.device(request),
              ...FxaMailerFormat.localTime(request),
              ...FxaMailerFormat.location(request),
              ...(await FxaMailerFormat.metricsContext(request)),
              ...FxaMailerFormat.sync(service),
              clientName: clientInfo.name,
              showBannerWarning: false,
            });
            await markNewDeviceEmailSent(
              authServerCacheRedis,
              log,
              sessionToken.id
            );
          } catch (err) {
            log.trace('Session.verify_code.sendNewDeviceLoginEmail.error', {
              error: err,
            });
          }
        }

        return {};
      },
    },
    {
      method: 'POST',
      path: '/session/resend_code',
      options: {
        ...SESSION_DOCS.SESSION_RESEND_CODE_POST,
        auth: {
          strategies: ['sessionTokenBearer', 'sessionToken'],
        },
        response: {
          schema: verifyCodeResponse,
        },
      },
      handler: async function (request) {
        log.begin('Session.resend_code', request);
        const sessionToken = request.auth.credentials;

        request.emitMetricsEvent('session.resend_code');
        const metricsContext = await request.app.metricsContext;

        // Check to see if this account has a verified TOTP token. If so, then it should
        // not be allowed to bypass TOTP requirement by sending a sign-in confirmation email.
        try {
          const result = await db.totpToken(sessionToken.uid);

          if (result && result.verified && result.enabled) {
            return {};
          }
        } catch (err) {
          if (err.errno !== error.ERRNO.TOTP_TOKEN_NOT_FOUND) {
            throw err;
          }
        }

        const account = await db.account(sessionToken.uid);
        const secret = otpUtils.getEmailOtpSecret(
          account.primaryEmail,
          sessionToken
        );
        // The session is already verified, so there is nothing to confirm.
        if (!secret) {
          return {};
        }

        await customs.checkAuthenticated(
          request,
          account.uid,
          account.primaryEmail.normalizedEmail,
          'sendVerifyCode'
        );

        const code = otpUtils.generateOtpCode(secret, otpOptions);

        const options = {
          acceptLanguage: account.locale || request.app.locale,
          code,
          location: request.app.geo.location,
          timeZone: request.app.geo.timeZone,
          uaBrowser: sessionToken.uaBrowser,
          uaBrowserVersion: sessionToken.uaBrowserVersion,
          uaOS: sessionToken.uaOS,
          uaOSVersion: sessionToken.uaOSVersion,
          uaDeviceType: sessionToken.uaDeviceType,
          uid: sessionToken.uid,
          flowId: metricsContext.flowId,
          flowBeginTime: metricsContext.flowBeginTime,
          deviceId: metricsContext.deviceId,
        };

        if (account.primaryEmail.isVerified) {
          // Unverified emails mean that the user is attempting to resend the code from signup page,
          // therefore they get sent a different email template with the code.
          // This will just short-circuit to Mozilla, but leaving for future proofing.
          const clientInfo = await oauthClientInfoService.fetch(undefined);
          const cmsConfig = await getOptionalCmsEmailConfig(options, {
            request,
            cmsManager,
            log,
            emailTemplate: 'VerifyLoginCodeEmail',
          });
          await fxaMailer.sendVerifyLoginCodeEmail({
            ...FxaMailerFormat.account(account),
            ...(await FxaMailerFormat.metricsContext(request)),
            ...FxaMailerFormat.localTime(request),
            ...FxaMailerFormat.location(request),
            ...FxaMailerFormat.device(request),
            ...FxaMailerFormat.sync(false),
            ...FxaMailerFormat.cmsLogo(cmsConfig),
            ...FxaMailerFormat.cmsEmailSubject(cmsConfig),
            code,
            // @ts-expect-error The mailer type does not list service.
            service: clientInfo.name,
            serviceName: clientInfo.name,
          });
        } else {
          const cmsConfig = await getOptionalCmsEmailConfig(options, {
            request,
            cmsManager,
            log,
            emailTemplate: 'VerifyShortCodeEmail',
          });
          await fxaMailer.sendVerifyShortCodeEmail({
            ...FxaMailerFormat.account(account),
            ...(await FxaMailerFormat.metricsContext(request)),
            ...FxaMailerFormat.localTime(request),
            ...FxaMailerFormat.location(request),
            ...FxaMailerFormat.device(request),
            ...FxaMailerFormat.sync(false),
            ...FxaMailerFormat.cmsLogo(cmsConfig),
            ...FxaMailerFormat.cmsEmailSubject(cmsConfig),
            code,
          });
        }

        return {};
      },
    },
  ];

  return routes;
};
