/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Container } from 'typedi';
import { StatsD } from 'hot-shots';
import { Redis } from 'ioredis';
import { DEL_IF_EQUAL_SCRIPT, OtpManager, OtpStorage } from '@fxa/shared/otp';
import { SecurityEvent } from '@fxa/shared/db/mysql/legacy/models/auth/security-event';
import { Account, Email } from '@fxa/shared/db/mysql/legacy/models/auth';
import { AuthRequest, SessionTokenAuthCredential } from '../types';
import { recordSecurityEvent } from './utils/security-event';
import { signMfaToken } from './utils/mfa-token';
import { ConfigType } from '../../config';
import { AppError } from '@fxa/accounts/errors';
import { FxaMailer } from '../senders/fxa-mailer';
import { FxaMailerFormat } from '../senders/fxa-mailer-format';
import { getClientServiceTags } from '../metrics/client-tags';
import {
  mfaOtpRequestRequestSchema,
  mfaOtpRequestResponseSchema,
  mfaOtpVerifyRequestSchema,
  mfaOtpVerifyResponseSchema,
} from '@fxa/accounts/dto';
import { zodValidator } from './utils/zod';

/** Customs interface for mfa specific operations. */
interface Customs {
  check: (req: AuthRequest, email: string, action: string) => Promise<void>;
  checkAuthenticated: (
    req: AuthRequest,
    uid: string,
    email: string,
    action: string
  ) => Promise<void>;
}

/** Mailer interface for mfa specific operations  */
interface Mailer {
  sendVerifyAccountChangeEmail(
    emails: Email[] | undefined,
    account: Account,
    emailOptions: {
      uid: string;
      code: string;
      expirationTime: number;
    }
  ): Promise<void>;
}

/** DB interface for MFA specific db operations */
interface DB {
  account(uid): Promise<Account>;
  securityEvent: (arg: SecurityEvent) => Promise<void>;
}

class OtpRedisAdapter implements OtpStorage {
  constructor(
    private redis: Redis,
    private ttl: number
  ) {}

  async set(key: string, value: string) {
    await this.redis.set(key, value, 'EX', this.ttl);
  }

  async get(key: string) {
    return this.redis.get(key);
  }

  async del(key: string) {
    return this.redis.del(key);
  }

  async delIfEqual(key: string, value: string) {
    return (await this.redis.eval(
      DEL_IF_EQUAL_SCRIPT,
      1,
      key,
      value
    )) as number;
  }
}

const toPascal = (str) =>
  str.replace(/(^|_)(\w)/g, (_, __, c) => c.toUpperCase());

class MfaHandler {
  private fxaMailer: FxaMailer;
  constructor(
    private readonly config: ConfigType,
    private readonly db: DB,
    private readonly otpManager: OtpManager,
    private readonly otpTtl: number,
    private readonly customs: Customs,
    private readonly mailer: Mailer,
    private readonly statsd: StatsD
  ) {
    this.fxaMailer = Container.get(FxaMailer);
  }

  async requestOtpCode(request: AuthRequest) {
    const { uid, id: sessionTokenId } = request.auth
      .credentials as SessionTokenAuthCredential;

    const { action } = request.payload as { action: string };

    const account = await this.db.account(uid);
    await this.customs.checkAuthenticated(
      request,
      uid,
      account.email,
      `mfaOtpCodeRequestFor${toPascal(action)}` // turns mfaOtpCodeRequest_recovery_key into mfaOtpCodeRequestRecoveryKey
    );

    let success = false;
    try {
      // A new code replaces the earlier code for the same session and action.
      const code = await this.otpManager.create(
        `${uid}:${sessionTokenId}:${action}`
      );
      const expirationTime = this.otpTtl / 60;
      await this.fxaMailer.sendVerifyAccountChangeEmail({
        ...FxaMailerFormat.account(account),
        ...(await FxaMailerFormat.metricsContext(request)),
        ...FxaMailerFormat.localTime(request),
        ...FxaMailerFormat.location(request),
        ...FxaMailerFormat.device(request),
        ...FxaMailerFormat.sync(false),
        code,
        expirationTime,
      });

      success = true;
    } catch (error) {
      throw AppError.backendServiceFailure(
        'mfa',
        'otpCodeRequest',
        { uid, action },
        error
      );
    }

    if (success) {
      this.statsd.increment(
        'account.mfa.otp.sendCode.success',
        getClientServiceTags(request)
      );

      // TODO Create equivalent glean event
      // await this.glean.mfaOtpCode.sent(request);

      await recordSecurityEvent('account.mfa_send_otp_code', {
        db: this.db,
        request,
      });

      return { status: 'success' };
    }

    // TODO: Create glean event
    // await this.glean.mfaOtpCode.sendError(request);

    return { status: 'failure' };
  }

  async verifyOtpCode(request: AuthRequest): Promise<{ accessToken: string }> {
    const { uid, id: sessionTokenId } = request.auth
      .credentials as SessionTokenAuthCredential;

    const { action, code } = request.payload as {
      action: string;
      code: string;
    };

    const account = await this.db.account(uid);

    await this.customs.checkAuthenticated(
      request,
      uid,
      account.email,
      `mfaOtpCodeVerifyFor${toPascal(action)}` // turns mfaOtpCodeRequest_recovery_key into mfaOtpCodeRequestRecoveryKey
    );

    let success = false;
    try {
      success = await this.otpManager.consume(
        `${uid}:${sessionTokenId}:${action}`,
        code
      );
    } catch (error) {
      // TODO: Handle specific OTP verification errors

      throw AppError.backendServiceFailure(
        'OtpService',
        'verifyCode',
        { uid },
        error
      );
    }

    if (success) {
      // TODO: Create glean metric
      // await this.glean.otp.verifyOtpSuccess(request);

      const account = await this.db.account(uid);

      this.statsd.increment(
        'account.otp.verifyOtp.success',
        getClientServiceTags(request)
      );

      // TODO: At some point we might want to create a mapping between actions and scopes.
      // this would allow us to let multiple actions to all be sanctioned by a single jwt.
      const scope = action;

      const accessToken = signMfaToken(this.config, {
        uid: account.uid,
        scope,
        sessionTokenId,
      });

      await recordSecurityEvent('account.mfa_verify_otp_code_success', {
        db: this.db,
        request,
      });

      return { accessToken };
    }

    await recordSecurityEvent('account.mfa_verify_otp_code_failed', {
      db: this.db,
      request,
    });

    throw AppError.invalidOrExpiredOtpCode();
  }
}

export const mfaRoutes = (
  customs: Customs,
  db: any,
  // TODO: Add glean metrics
  // glean: GleanMetricsType,
  log: any,
  mailer: any,
  statsd: any,
  config: ConfigType,
  authServerCacheRedis: Redis
) => {
  const featureEnabledCheck = () => {
    if (!config.mfa.enabled) {
      throw AppError.featureNotEnabled();
    }
    return true;
  };

  const otpTtl = config.mfa.otp.step * config.mfa.otp.window;
  const otpManager = new OtpManager(
    {
      kind: 'mfa',
      digits: config.mfa.otp.digits,
      hashKey: config.otp.hashKey,
    },
    new OtpRedisAdapter(authServerCacheRedis, otpTtl)
  );

  const otpHandler = new MfaHandler(
    config,
    db,
    otpManager,
    otpTtl,
    customs,
    mailer,
    statsd
  );

  const routes = [
    {
      method: 'POST',
      path: '/mfa/otp/request',
      options: {
        pre: [{ method: featureEnabledCheck }],
        auth: {
          strategies: ['verifiedSessionTokenBearer', 'verifiedSessionToken'],
          payload: false,
        },
        validate: {
          payload: zodValidator(mfaOtpRequestRequestSchema(config.mfa.actions)),
        },
        response: {
          schema: zodValidator(mfaOtpRequestResponseSchema),
        },
      },
      handler: function (request: AuthRequest) {
        log.begin('mfa.otp.request', request);
        return otpHandler.requestOtpCode(request);
      },
    },
    {
      method: 'POST',
      path: '/mfa/otp/verify',
      options: {
        auth: {
          strategies: ['verifiedSessionTokenBearer', 'verifiedSessionToken'],
          payload: false,
        },
        validate: {
          payload: zodValidator(
            mfaOtpVerifyRequestSchema(config.mfa.actions, config.mfa.otp.digits)
          ),
        },
        response: {
          schema: zodValidator(mfaOtpVerifyResponseSchema),
        },
      },
      handler: function (request: AuthRequest) {
        log.begin('mfa.otp.verify', request);
        return otpHandler.verifyOtpCode(request);
      },
    },
  ];

  return routes;
};

export default mfaRoutes;
