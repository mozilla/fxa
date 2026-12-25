/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import crypto from 'crypto';
import {
  filterExpiredTokens,
  findUnlistedCachedSessionTokenIds,
  mergeCachedSessionTokens,
  mergeDeviceAndSessionToken,
  mergeDevicesAndSessionTokens,
} from '@fxa/accounts/connected-services';
import { setupAuthDatabase } from '@fxa/shared/db/mysql/legacy';
import {
  Account,
  BaseToken,
  DeletedAccount,
  Device,
  Email,
  EmailBounce,
  LinkedAccount,
  AccountResetToken as RawAccountResetToken,
  KeyFetchToken as RawKeyFetchToken,
  PasswordChangeToken as RawPasswordChangeToken,
  PasswordForgotToken as RawPasswordForgotToken,
  SessionToken as RawSessionToken,
  RecoveryKey,
  SecurityEvent,
  TotpToken,
} from '@fxa/shared/db/mysql/legacy/models/auth';
import { normalizeEmail } from '@fxa/shared/email';
import { Knex } from 'knex';
import { StatsD } from 'hot-shots';
import { Container } from 'typedi';
import random, { base32 } from './crypto/random';
import { AppError as error } from '@fxa/accounts/errors';
import {
  verificationMethodToNumber,
  verificationMethodToString,
  VerificationMethod,
} from '@fxa/shared/db/mysql/legacy/models/auth/session-token';
import { uuidTransformer } from '@fxa/shared/db/mysql/legacy/transformers';
import { ReasonForDeletion } from '@fxa/shared/cloud-tasks';
import { createServerDeletionRequestPing } from './metrics/glean/server-deletion-request';

function resolveMetrics(): StatsD | undefined {
  return Container.has(StatsD) ? Container.get(StatsD) : undefined;
}

// Note that these errno's were defined in the fxa-auth-db-mysql repo
// and don't necessarily match the errnos in this repo...

function isRecordAlreadyExistsError(err: any) {
  return err.statusCode === 409 && err.errno === 101;
}

function isNotFoundError(err: any) {
  return err.statusCode === 404 && err.errno === 116;
}

function isEmailAlreadyExistsError(err: any) {
  return err.statusCode === 409 && err.errno === 101;
}

function isEmailDeletePrimaryError(err: any) {
  return err.statusCode === 400 && err.errno === 136;
}

export const createDB = (
  config: any,
  log: any,
  Token: any,
  UnblockCode: any = null
) => {
  const scrypt = require('./crypto/scrypt')(log, config);
  const features = require('./features')(config);
  const {
    SessionToken,
    KeyFetchToken,
    AccountResetToken,
    PasswordForgotToken,
    PasswordChangeToken,
  } = Token;
  const MAX_AGE_SESSION_TOKEN_WITHOUT_DEVICE =
    config.tokenLifetimes.sessionTokenWithoutDevice;
  const { enabled: TOKEN_PRUNING_ENABLED, maxAge: TOKEN_PRUNING_MAX_AGE } =
    config.tokenPruning;
  const ORPHAN_CLEANUP_ENABLED =
    config.redis?.sessionTokens?.pruneSessionTokensServerSide !== false;
  const submitServerDeletionRequest = createServerDeletionRequestPing(config);

  // Configure the shared model's expiry from the server's config
  if (MAX_AGE_SESSION_TOKEN_WITHOUT_DEVICE) {
    RawSessionToken.sessionExpiryMs = MAX_AGE_SESSION_TOKEN_WITHOUT_DEVICE;
  }

  class DB {
    redis: any;
    knex: Knex | null;
    metrics?: StatsD;

    constructor(options: { redis?: any; knex?: Knex; metrics?: StatsD }) {
      this.redis =
        options.redis ||
        require('./redis')(
          { ...config.redis, ...config.redis.sessionTokens },
          log
        );
      this.knex = options.knex ?? null;
      this.metrics = options.metrics || resolveMetrics();
    }

    static async connect(config: any, redis?: any) {
      // Establish database connection and bind instance to Model using Knex
      const metrics = resolveMetrics();
      const knex = setupAuthDatabase(
        config.database?.mysql?.auth,
        log,
        metrics
      );
      return new DB({ redis, knex, metrics });
    }

    async close() {
      if (this.redis) {
        await this.redis.close();
        this.redis = null;
      }
      if (this.knex) {
        await this.knex.destroy();
        this.knex = null;
      }
    }

    async ping() {
      await Account.query().limit(1);
      return true;
    }

    // CREATE

    async createAccount(data: any) {
      const { uid, email } = data;
      log.trace('DB.createAccount', { uid, email });
      data.verifierSetAt = data.verifierSetAt ?? Date.now(); // allow 0 to indicate no-password-set
      data.createdAt = Date.now();
      data.normalizedEmail = normalizeEmail(data.email);
      data.primaryEmail = {
        email,
        emailCode: data.emailCode,
        normalizeEmail: data.normalizedEmail,
        isVerified: data.emailVerified,
      };
      try {
        await Account.create(data);
        this.metrics?.increment('db.account.created', { result: 'success' });
        return data;
      } catch (err) {
        if (isRecordAlreadyExistsError(err)) {
          this.metrics?.increment('db.account.created', {
            result: 'accountExists',
          });
          throw error.accountExists(data.email);
        }
        this.metrics?.increment('db.account.created', { result: 'error' });
        throw err;
      }
    }

    // Every sign-in and reset path ends by creating one of the tokens below,
    // so refusing here blocks a disabled account whichever route it came
    // through. Existing sessions are rejected at lookup instead (server.js).
    private async assertAccountEnabled(uid: string) {
      if (await this.accountDisabledAt(uid)) {
        throw error.accountDisabled();
      }
    }

    async createSessionToken(authToken: any) {
      const { uid } = authToken;

      log.trace('DB.createSessionToken', { uid });
      await this.assertAccountEnabled(uid);

      const sessionToken = await SessionToken.create(authToken);

      const { id } = sessionToken;

      // Ensure there are no clashes with zombie tokens left behind in Redis
      await this.deleteSessionTokenFromRedis(uid, id);
      await RawSessionToken.create(sessionToken);

      this.metrics?.increment('db.sessionToken.created');
      return sessionToken;
    }

    async createPasskeyVerifiedSessionToken(authToken: any) {
      const { uid } = authToken;

      log.trace('DB.createPasskeyVerifiedSessionToken', { uid });
      await this.assertAccountEnabled(uid);

      const verifiedAt = Date.now();
      const sessionToken = await SessionToken.create({
        ...authToken,
        mustVerify: false,
        tokenVerificationId: null,
        verificationMethod: verificationMethodToNumber('passkey'),
        verifiedAt,
      });

      const { id } = sessionToken;

      // Ensure there are no clashes with zombie tokens left behind in Redis
      await this.deleteSessionTokenFromRedis(uid, id);
      await RawSessionToken.createVerified(sessionToken);

      this.metrics?.increment('db.sessionToken.created', { method: 'passkey' });
      return sessionToken;
    }

    async createKeyFetchToken(authToken: any) {
      log.trace('DB.createKeyFetchToken', { uid: authToken && authToken.uid });
      await this.assertAccountEnabled(authToken.uid);
      const keyFetchToken = await KeyFetchToken.create(authToken);
      await RawKeyFetchToken.create(keyFetchToken);
      this.metrics?.increment('db.keyFetchToken.created');
      return keyFetchToken;
    }

    async createPasswordForgotToken(emailRecord: any) {
      log.trace('DB.createPasswordForgotToken', {
        uid: emailRecord && emailRecord.uid,
      });
      await this.assertAccountEnabled(emailRecord.uid);
      const passwordForgotToken = await PasswordForgotToken.create(emailRecord);
      await RawPasswordForgotToken.create(passwordForgotToken);
      this.metrics?.increment('db.passwordForgotToken.created');
      return passwordForgotToken;
    }

    async createPasswordChangeToken(data: any) {
      log.trace('DB.createPasswordChangeToken', { uid: data.uid });
      await this.assertAccountEnabled(data.uid);
      const passwordChangeToken = await PasswordChangeToken.create(data);
      await RawPasswordChangeToken.create(passwordChangeToken);
      this.metrics?.increment('db.passwordChangeToken.created');
      return passwordChangeToken;
    }

    // READ

    async checkPassword(uid: string, verifyHash: string) {
      log.trace('DB.checkPassword', { uid });
      let result;
      try {
        result = await Account.checkPassword(uid, verifyHash);
      } catch (err) {
        // Concurrent /account/destroy can delete the row between the route's
        // accountRecord() and this read. Translate to ACCOUNT_UNKNOWN to
        // match the pattern in db.account() / db.accountRecord().
        if (isNotFoundError(err)) {
          this.metrics?.increment('db.checkPassword.notFound');
          throw error.unknownAccount();
        }
        throw err;
      }

      if (result.v1) {
        this.metrics?.increment('check.password.v1.success');
      }
      if (result.v2) {
        this.metrics?.increment('check.password.v2.success');
      }

      return result;
    }

    async accountExists(email: string) {
      log.trace('DB.accountExists', { email: email });
      // TODO this could be optimized with a new query
      const account = await Account.findByPrimaryEmail(email);
      this.metrics?.increment('db.account.exists', {
        exists: (!!account).toString(),
      });
      return !!account;
    }

    async sessions(uid: string) {
      log.trace('DB.sessions', { uid });
      const getMysqlSessionTokens = async () => {
        const { sessionTokens, expiredSessionTokens } = filterExpiredTokens(
          await RawSessionToken.findByUid(uid),
          MAX_AGE_SESSION_TOKEN_WITHOUT_DEVICE
        );

        if (expiredSessionTokens.length === 0) {
          return sessionTokens;
        }

        // Prune session tokens
        try {
          await this.pruneSessionTokens(uid, expiredSessionTokens);
        } catch (unusedErr) {
          // Ignore errors
        }
        return sessionTokens;
      };
      const promises = [getMysqlSessionTokens()];

      if (this.redis) {
        promises.push(this.redis.getSessionTokens(uid));
      }

      const [mysqlSessionTokens, redisSessionTokens = {}] =
        await Promise.all(promises);

      // Not awaited: the response is built from MySQL and never shows orphaned
      // entries, so a slow Redis should not slow this read.
      this.pruneOrphanedCachedSessionTokens(
        uid,
        mysqlSessionTokens,
        redisSessionTokens
      ).catch(() => {});

      // for each db session token, if there is a matching redis token
      // overwrite the properties of the db token with the redis token values
      const lastAccessTimeEnabled =
        features.isLastAccessTimeEnabledForUser(uid);

      const sessions = mergeCachedSessionTokens(
        mysqlSessionTokens,
        redisSessionTokens,
        lastAccessTimeEnabled
      );
      log.debug('db.sessions.count', {
        lastAccessTimeEnabled,
        mysql: mysqlSessionTokens.length,
        redis: Object.keys(redisSessionTokens).length,
      });
      this.metrics?.increment('db.sessions');
      return sessions;
    }

    async keyFetchToken(id: string) {
      log.trace('DB.keyFetchToken');
      const data = await RawKeyFetchToken.findByTokenId(id);
      if (!data) {
        this.metrics?.increment('db.keyFetchToken.retrieve', {
          result: 'notFound',
        });
        throw error.invalidToken('The authentication token could not be found');
      }
      this.metrics?.increment('db.keyFetchToken.retrieve', {
        result: 'success',
      });
      return KeyFetchToken.fromId(id, data);
    }

    async keyFetchTokenWithVerificationStatus(id: string) {
      log.trace('DB.keyFetchTokenWithVerificationStatus');
      const data = await RawKeyFetchToken.findByTokenId(id, true);
      if (!data) {
        this.metrics?.increment(
          'db.keyFetchTokenWithVerificationStatus.retrieve',
          { result: 'notFound' }
        );
        throw error.invalidToken('The authentication token could not be found');
      }
      this.metrics?.increment(
        'db.keyFetchTokenWithVerificationStatus.retrieve',
        { result: 'success' }
      );
      return KeyFetchToken.fromId(id, data);
    }

    async accountResetToken(id: string) {
      log.trace('DB.accountResetToken');
      const data = await RawAccountResetToken.findByTokenId(id);
      if (!data) {
        this.metrics?.increment('db.accountResetToken.retrieve', {
          result: 'notFound',
        });
        throw error.invalidToken('The authentication token could not be found');
      }
      this.metrics?.increment('db.accountResetToken.retrieve', {
        result: 'success',
      });
      return AccountResetToken.fromHex(data.tokenData, data);
    }

    async passwordForgotToken(id: string) {
      log.trace('DB.passwordForgotToken');
      const data = await RawPasswordForgotToken.findByTokenId(id);
      if (!data) {
        this.metrics?.increment('db.passwordForgotToken.retrieve', {
          result: 'notFound',
        });
        throw error.invalidToken('The authentication token could not be found');
      }
      this.metrics?.increment('db.passwordForgotToken.retrieve', {
        result: 'success',
      });
      return PasswordForgotToken.fromHex(data.tokenData, data);
    }

    async passwordChangeToken(id: string) {
      log.trace('DB.passwordChangeToken');
      const data = await RawPasswordChangeToken.findByTokenId(id);
      if (!data) {
        this.metrics?.increment('db.passwordChangeToken.retrieve', {
          result: 'notFound',
        });
        throw error.invalidToken('The authentication token could not be found');
      }
      this.metrics?.increment('db.passwordChangeToken.retrieve', {
        result: 'success',
      });
      return PasswordChangeToken.fromHex(data.tokenData, data);
    }

    async accountRecord(email: string, options?: { linkedAccounts?: boolean }) {
      log.trace('DB.accountRecord', { email });
      const account = await Account.findByPrimaryEmail(email, options);
      if (!account) {
        this.metrics?.increment('db.accountRecord.retrieve', {
          result: 'notFound',
        });
        throw error.unknownAccount(email);
      }
      this.metrics?.increment('db.accountRecord.retrieve', {
        result: 'success',
      });
      return account;
    }
    // Legacy alias
    // TODO delete me
    emailRecord = this.accountRecord;

    async account(
      uid: string
    ): Promise<Account & Required<Pick<Account, 'emails'>>> {
      log.trace('DB.account', { uid });
      const account = (await Account.findByUid(uid, {
        include: ['emails'],
      })) as Account & Required<Pick<Account, 'emails'>>;
      if (!account) {
        this.metrics?.increment('db.account.retrieve', { result: 'notFound' });
        throw error.unknownAccount();
      }
      this.metrics?.increment('db.account.retrieve', { result: 'success' });
      return account;
    }

    /**
     * Single-column read for hot paths that only need to know whether the
     * account is disabled.
     */
    async accountDisabledAt(uid: string): Promise<number | null> {
      log.trace('DB.accountDisabledAt', { uid });
      const row = await Account.query()
        .select('disabledAt')
        .where('uid', uuidTransformer.to(uid))
        .first();
      return row?.disabledAt ?? null;
    }

    async deletedAccount(uid: string): Promise<DeletedAccount> {
      const deletedAccount = await DeletedAccount.query().findById(
        uuidTransformer.to(uid)
      );
      if (!deletedAccount) {
        throw error.unknownAccount();
      }
      return deletedAccount;
    }

    async listAllUnverifiedAccounts() {
      log.trace('DB.listAllUnverifiedAccounts');
      return await Account.listAllUnverified({ include: ['emails'] });
    }

    async getEmailUnverifiedAccounts(options: any) {
      log.trace('DB.getEmailUnverifiedAccounts');
      return await Account.getEmailUnverifiedAccounts(options);
    }

    async devices(uid: string) {
      log.trace('DB.devices', { uid });

      if (!uid) {
        this.metrics?.increment('db.devices.retrieve', {
          result: 'uidNotFound',
        });
        throw error.unknownAccount();
      }

      const promises = [Device.findByUid(uid)];

      if (this.redis) {
        promises.push(this.redis.getSessionTokens(uid));
      }

      try {
        const [devices, redisSessionTokens = {}] = await Promise.all(promises);
        const lastAccessTimeEnabled =
          features.isLastAccessTimeEnabledForUser(uid);

        this.metrics?.increment('db.devices.retrieve', { result: 'success' });
        return mergeDevicesAndSessionTokens(
          devices,
          redisSessionTokens,
          lastAccessTimeEnabled
        );
      } catch (err) {
        if (isNotFoundError(err)) {
          this.metrics?.increment('db.devices.retrieve', {
            result: 'notFound',
          });
          throw error.unknownAccount();
        }

        this.metrics?.increment('db.devices.retrieve', { result: 'error' });
        throw err;
      }
    }

    async deviceCount(uid: string): Promise<number> {
      log.trace('DB.deviceCount', { uid });
      try {
        const count = await Device.countByUid(uid);
        this.metrics?.increment('db.deviceCount.retrieve', {
          result: 'success',
        });
        return count;
      } catch (err) {
        this.metrics?.increment('db.deviceCount.retrieve', {
          result: 'error',
        });
        throw err;
      }
    }

    async sessionToken(id: string) {
      log.trace('DB.sessionToken');
      const data = await RawSessionToken.findByTokenId(id);
      if (!data) {
        this.metrics?.increment('db.sessionToken.retrieve', {
          result: 'notFound',
        });
        throw error.invalidToken('The authentication token could not be found');
      }
      this.metrics?.increment('db.sessionToken.retrieve', {
        result: 'success',
      });
      return SessionToken.fromHex(data.tokenData, data);
    }

    async accountEmails(uid: string) {
      log.trace('DB.accountEmails', { uid });
      return Email.findByUid(uid);
    }

    async device(uid: string, deviceId: string) {
      log.trace('DB.device', { uid: uid, id: deviceId });

      const promises = [Device.findByPrimaryKey(uid, deviceId)];

      if (this.redis) {
        promises.push(this.redis.getSessionTokens(uid));
      }
      const [device, redisSessionTokens = {}] = await Promise.all(promises);
      if (!device) {
        this.metrics?.increment('db.device.retrieve', { result: 'notFound' });
        throw error.unknownDevice();
      }
      const lastAccessTimeEnabled =
        features.isLastAccessTimeEnabledForUser(uid);
      const token = (redisSessionTokens as any)[device.sessionTokenId];

      this.metrics?.increment('db.device.retrieve', { result: 'success' });
      return mergeDeviceAndSessionToken(device, token, lastAccessTimeEnabled);
    }

    async getSecondaryEmail(email: string) {
      log.trace('DB.getSecondaryEmail', { email });
      const emailRecord = await Email.findByEmail(email);
      if (!emailRecord) {
        throw error.unknownSecondaryEmail();
      }
      return emailRecord;
    }

    async getLinkedAccounts(uid: string) {
      log.trace('DB.getLinkedAccounts', { uid });
      this.metrics?.increment('db.linkedAccounts.retrieve');
      return LinkedAccount.findByUid(uid);
    }

    async createLinkedAccount(
      uid: string,
      id: string,
      provider: any
    ): Promise<LinkedAccount> {
      log.trace('DB.createLinkedAccount', { uid, id, provider });
      this.metrics?.increment('db.linkedAccount.create');
      return LinkedAccount.createLinkedAccount(uid, id, provider);
    }

    async deleteLinkedAccount(uid: string, provider: any) {
      log.trace('DB.deleteLinkedAccount', { uid, provider });
      this.metrics?.increment('db.linkedAccount.delete');
      return LinkedAccount.deleteLinkedAccount(uid, provider);
    }

    async getLinkedAccount(id: string, provider: any) {
      log.trace('DB.getLinkedAccount', { id, provider });
      this.metrics?.increment('db.linkedAccount.retrieve');
      return LinkedAccount.findByLinkedAccount(id, provider);
    }

    async totpToken(uid: string) {
      log.trace('DB.totpToken', { uid });
      const totp = await TotpToken.findByUid(uid);
      if (!totp) {
        this.metrics?.increment('db.totpToken.retrieve', {
          result: 'notFound',
        });
        throw error.totpTokenNotFound();
      }
      this.metrics?.increment('db.totpToken.retrieve', { result: 'success' });
      return totp;
    }

    async getRecoveryKey(uid: string, recoveryKeyId: string) {
      log.trace('DB.getRecoveryKey', { uid });
      const data = await RecoveryKey.findByUid(uid);
      if (!data) {
        this.metrics?.increment('db.recoveryKey.retrieve', {
          result: 'notFound',
        });
        throw error.recoveryKeyNotFound();
      }
      const idHash = crypto
        .createHash('sha256')
        .update(Buffer.from(recoveryKeyId, 'hex') as any)
        .digest();
      if (
        !crypto.timingSafeEqual(
          idHash as any,
          Buffer.from(data.recoveryKeyIdHash, 'hex') as any
        )
      ) {
        this.metrics?.increment('db.recoveryKey.retrieve', {
          result: 'invalid',
        });
        throw error.recoveryKeyInvalid();
      }

      // Legacy disabled rows are not usable keys; reject as if missing
      // (FXA-14201).
      if (!data.enabled) {
        this.metrics?.increment('db.recoveryKey.retrieve', {
          result: 'notFound',
        });
        throw error.recoveryKeyNotFound();
      }

      this.metrics?.increment('db.recoveryKey.retrieve', { result: 'success' });
      return data;
    }

    async recoveryKeyExists(uid: string) {
      log.trace('DB.recoveryKeyExists', { uid });
      this.metrics?.increment('db.recoveryKey.exists');
      return {
        exists: await RecoveryKey.exists(uid),
      };
    }

    async emailBounces(email: string) {
      log.trace('DB.emailBounces', { email });
      return EmailBounce.findByEmail(email);
    }

    async deviceFromTokenVerificationId(
      uid: string,
      tokenVerificationId: string
    ) {
      log.trace('DB.deviceFromTokenVerificationId', {
        uid,
        tokenVerificationId,
      });
      const device = await Device.findByUidAndTokenVerificationId(
        uid,
        tokenVerificationId
      );
      if (!device) {
        throw error.unknownDevice();
      }
      return device;
    }

    async deviceFromRefreshTokenId(uid: string, refreshTokenId: string) {
      log.trace('DB.deviceFromRefreshTokenId', { uid, refreshTokenId });
      const lastAccessTimeEnabled =
        features.isLastAccessTimeEnabledForUser(uid);
      const device = await Device.findByUidAndRefreshTokenId(
        uid,
        refreshTokenId
      );

      this.metrics?.increment('db.deviceFromRefreshTokenId.retrieve', {
        result: device ? 'success' : 'notFound',
      });

      if (!device) {
        // used in the refresh token scheme, we can have a token without
        // a device and that's valid, so return null
        return null;
      }
      // run devices through the 'mergeDevicesAndSessionTokens' function
      // since it normalizes the device object how most of our handlers expect it.
      const normalizedDevice = mergeDevicesAndSessionTokens(
        [device],
        {}, // no session tokens needed here.
        lastAccessTimeEnabled
      )[0];

      return normalizedDevice;
    }

    // UPDATE

    async setPrimaryEmail(uid: string, email: string) {
      log.trace('DB.setPrimaryEmail', { email });
      try {
        const account = await Account.setPrimaryEmail(uid, email);
        this.metrics?.increment('db.primaryEmail.set', { result: 'success' });
        return account;
      } catch (err) {
        if (isNotFoundError(err)) {
          this.metrics?.increment('db.primaryEmail.set', {
            result: 'notFound',
          });
          throw error.unknownAccount(email);
        }
        this.metrics?.increment('db.primaryEmail.set', { result: 'error' });
        throw err;
      }
    }

    async updatePasswordForgotToken(token: {
      id: string;
      uid: string;
      tries: number;
    }) {
      log.trace('DB.udatePasswordForgotToken', { uid: token && token.uid });
      const { id } = token;
      this.metrics?.increment('db.passwordForgotToken.update');
      return RawPasswordForgotToken.update(id, token.tries);
    }

    /**
     * Update cached session-token data, such as timestamps
     * and device info.  This is a comparatively cheap call that
     * only writes to redis, not the underlying DB, and hence
     * can be safely used in frequently-called routes.
     *
     * To do a more expensive write that flushes to the underlying
     * DB, use updateSessionToken instead.
     */
    async touchSessionToken(
      token: any,
      geo: any,
      onlyUpdateLastAccessTime = false
    ) {
      const { id, uid } = token;

      log.trace('DB.touchSessionToken', { uid });

      if (!this.redis || !features.isLastAccessTimeEnabledForUser(uid)) {
        return;
      }

      let t;
      if (onlyUpdateLastAccessTime) {
        const minIntervalSeconds =
          config.lastAccessTimeUpdates?.minIntervalSeconds;
        if (
          minIntervalSeconds > 0 &&
          !(await this.redis.claimLastAccessTimeWrite(id, minIntervalSeconds))
        ) {
          this.metrics?.increment('db.touchSessionToken.throttled');
          return;
        }
        t = {
          lastAccessTime: token.lastAccessTime,
          id,
        };
      } else {
        let location;
        if (geo && geo.location) {
          location = {
            city: geo.location.city,
            country: geo.location.country,
            countryCode: geo.location.countryCode,
            state: geo.location.state,
            stateCode: geo.location.stateCode,
          };
        }

        t = {
          lastAccessTime: token.lastAccessTime,
          location,
          uaBrowser: token.uaBrowser,
          uaBrowserVersion: token.uaBrowserVersion,
          uaDeviceType: token.uaDeviceType,
          uaFormFactor: token.uaFormFactor,
          uaOS: token.uaOS,
          uaOSVersion: token.uaOSVersion,
          id,
        };
      }

      return this.redis.touchSessionToken(uid, t);
    }

    /**
     * Persist updated session-token data to the database.
     * This is a comparatively expensive call that writes through
     * to the underlying DB and hence should not be used in
     * frequently-called routes.
     *
     * To do a cheaper write of transient metadata that only hits
     * redis, use touchSessionToken instead.
     */
    async updateSessionToken(sessionToken: any, geo: any) {
      const { id, uid, lastAccessTime, lastAccessTimeEnabled } = sessionToken;

      // Just for connection pool issue investigation. Make sure the last access time is set to something realistic.
      log.debug('DB.updateSessionToken', {
        uid,
        lastAccessTime,
        lastAccessTimeEnabled,
      });

      await this.touchSessionToken(sessionToken, geo);
      await RawSessionToken.update({ id, ...sessionToken });
      this.metrics?.increment('db.sessionToken.update');
    }

    /**
     * Removes cached entries whose session token no longer exists in MySQL.
     * redis.pruneSessionTokens skips when busy or on a write conflict, so
     * each read of the account's sessions retries what it left behind.
     */
    async pruneOrphanedCachedSessionTokens(
      uid: string,
      mysqlSessionTokens: { tokenId?: string }[],
      redisSessionTokens: Record<string, unknown>
    ) {
      const unlisted = findUnlistedCachedSessionTokenIds(
        mysqlSessionTokens,
        redisSessionTokens
      );
      if (
        !this.redis ||
        !TOKEN_PRUNING_ENABLED ||
        !ORPHAN_CLEANUP_ENABLED ||
        unlisted.length === 0
      ) {
        return;
      }
      try {
        const existing = new Set(
          await RawSessionToken.existingTokenIds(unlisted)
        );
        const orphaned = unlisted.filter((id) => !existing.has(id));
        if (orphaned.length === 0) {
          return;
        }
        this.metrics?.increment(
          'db.sessions.orphanedRedisTokens',
          orphaned.length
        );
        await this.redis.pruneSessionTokens(uid, orphaned);
      } catch (err) {
        // The next read retries, so do not fail the session read.
        this.metrics?.increment('db.sessions.orphanedRedisTokens.error');
        log.error('DB.pruneOrphanedCachedSessionTokens', { uid, err });
      }
    }

    async pruneSessionTokens(uid: string, sessionTokens: any) {
      log.debug('DB.pruneSessionTokens', {
        uid,
        tokenCount: sessionTokens.length,
      });

      if (
        !this.redis ||
        !TOKEN_PRUNING_ENABLED ||
        !features.isLastAccessTimeEnabledForUser(uid)
      ) {
        return;
      }

      const tokenIds = sessionTokens
        .filter(
          (token: any) => token.createdAt <= Date.now() - TOKEN_PRUNING_MAX_AGE
        )
        .map((token: any) => token.id);

      if (tokenIds.length === 0) {
        return;
      }

      return this.redis.pruneSessionTokens(uid, tokenIds);
    }

    async createDevice(uid: string, deviceInfo: any): Promise<any> {
      log.trace('DB.createDevice', { uid: uid, id: deviceInfo.id });
      const sessionTokenId = deviceInfo.sessionTokenId;
      const refreshTokenId = deviceInfo.refreshTokenId;

      const id = await random.hex(16);
      deviceInfo.id = id;
      deviceInfo.createdAt = Date.now();

      try {
        await Device.create({
          ...deviceInfo,
          sessionTokenId,
          refreshTokenId,
          uid,
        });
      } catch (err) {
        if (isRecordAlreadyExistsError(err)) {
          const devices = await this.devices(uid);
          // It's possible (but extraordinarily improbable) that we generated
          // a duplicate device id, so check the devices for this account. If
          // we find a duplicate, retry with a new id. If we don't find one,
          // the problem was caused by the unique sessionToken or
          // refreshToken constraint so return an appropriate error.
          const duplicateDevice = devices.find(
            (device: any) => device.id === deviceInfo.id
          );
          if (duplicateDevice) {
            this.metrics?.increment('db.device.create', {
              result: 'duplicate',
            });
            return this.createDevice(uid, deviceInfo);
          }

          const conflictingDevice = devices.find(
            (device: any) =>
              (sessionTokenId && device.sessionTokenId === sessionTokenId) ||
              (refreshTokenId && device.refreshTokenId === refreshTokenId)
          );
          this.metrics?.increment('db.device.create', {
            result: 'conflict',
          });
          throw error.deviceSessionConflict(conflictingDevice?.id);
        }
        this.metrics?.increment('db.device.create', { result: 'error' });
        throw err;
      }
      deviceInfo.pushEndpointExpired = false;
      this.metrics?.increment('db.device.create', { result: 'success' });
      return deviceInfo;
    }

    async updateDevice(uid: string, deviceInfo: any) {
      const sessionTokenId = deviceInfo.sessionTokenId;
      try {
        await Device.update({
          uid,
          callbackIsExpired: deviceInfo.pushEndpointExpired,
          ...deviceInfo,
        });
      } catch (err) {
        if (isNotFoundError(err)) {
          this.metrics?.increment('db.device.update', { result: 'notfound' });
          throw error.unknownDevice();
        }
        if (isRecordAlreadyExistsError(err)) {
          // Identify the conflicting device in the error response,
          // to save a server round-trip for the client.
          const devices = await this.devices(uid);
          const conflictingDevice = devices.find(
            (device: any) => device.sessionTokenId === sessionTokenId
          );
          this.metrics?.increment('db.device.update', {
            result: 'conflict',
          });
          throw error.deviceSessionConflict(conflictingDevice?.id);
        }
        this.metrics?.increment('db.device.update', { result: 'error' });
        throw err;
      }
      this.metrics?.increment('db.device.update', { result: 'success' });
      return deviceInfo;
    }

    // DELETE

    async deleteAccount(
      authToken: { uid: string },
      reason?: ReasonForDeletion
    ) {
      const { uid } = authToken;

      log.info('DB.deleteAccount', { uid });
      // Every path that removes an account row calls this method, so
      // telemetry deletion request ping needs to be sent here.
      submitServerDeletionRequest(uid);
      if (this.redis) {
        await this.redis.deleteSessionTokens(uid);
      }
      // reason is a bounded enum, so it is safe to use as a metric tag.
      this.metrics?.increment('db.account.delete', {
        reason: reason ?? 'unknown',
      });
      return Account.delete(uid, reason);
    }

    async deleteSessionToken(sessionToken: { id: string; uid: string }) {
      const { id, uid } = sessionToken;

      log.trace('DB.deleteSessionToken', { uid });

      await this.deleteSessionTokenFromRedis(uid, id);
      this.metrics?.increment('db.sessionToken.delete');
      return RawSessionToken.delete(id);
    }

    async deleteKeyFetchToken(keyFetchToken: { id: string; uid: string }) {
      const { id, uid } = keyFetchToken;
      log.trace('DB.deleteKeyFetchToken', { uid });
      this.metrics?.increment('db.keyFetchToken.delete');
      return RawKeyFetchToken.delete(id);
    }

    async deleteAccountResetToken(accountResetToken: {
      id: string;
      uid: string;
    }) {
      const { id, uid } = accountResetToken;
      log.trace('DB.deleteAccountResetToken', { uid });
      this.metrics?.increment('db.accountResetToken.delete');
      return RawAccountResetToken.delete(id);
    }

    /** Delete the token; throw if it was already gone. */
    async consumeAccountResetToken(accountResetToken: {
      id: string;
      uid: string;
    }) {
      const { id, uid } = accountResetToken;
      log.trace('DB.consumeAccountResetToken', { uid });
      const deleted = await RawAccountResetToken.query()
        .delete()
        .where('tokenId', uuidTransformer.to(id));
      if (!deleted) {
        throw error.invalidToken('The authentication token could not be found');
      }
    }

    async deletePasswordForgotToken(passwordForgotToken: {
      id: string;
      uid: string;
    }) {
      const { id, uid } = passwordForgotToken;
      log.trace('DB.deletePasswordForgotToken', { uid });
      this.metrics?.increment('db.passwordForgotToken.delete');
      return RawPasswordForgotToken.delete(id);
    }

    async deletePasswordChangeToken(passwordChangeToken: {
      id: string;
      uid: string;
    }) {
      const { id, uid } = passwordChangeToken;
      log.trace('DB.deletePasswordChangeToken', { uid });
      this.metrics?.increment('db.passwordChangeToken.delete');
      return RawPasswordChangeToken.delete(id);
    }

    async deleteDevice(uid: string, deviceId: string) {
      log.trace('DB.deleteDevice', { uid, id: deviceId });

      try {
        const result = await Device.delete(uid, deviceId);
        await this.deleteSessionTokenFromRedis(uid, result.sessionTokenId);
        this.metrics?.increment('db.device.delete', { result: 'success' });
        return result;
      } catch (err) {
        if (isNotFoundError(err)) {
          this.metrics?.increment('db.device.delete', { result: 'notfound' });
          throw error.unknownDevice();
        }
        this.metrics?.increment('db.device.delete', { result: 'error' });
        throw err;
      }
    }

    // BATCH

    async resetAccount(
      accountResetToken: any,
      data: any,
      keepSessions = false
    ) {
      const { uid } = accountResetToken;

      log.trace('DB.resetAccount', { uid });
      if (this.redis && keepSessions !== true) {
        await this.redis.deleteSessionTokens(uid);
      }
      data.verifierSetAt = Date.now();

      if (data.verifyHashVersion2 != null) {
        this.metrics?.increment('reset.account.v2');
      } else {
        this.metrics?.increment('reset.account.v1');
      }

      return Account.reset({ uid, ...data });
    }

    async verifyEmail(account: { uid: string }, emailCode: string) {
      const { uid } = account;
      log.trace('DB.verifyEmail', { uid, emailCode });
      this.metrics?.increment('db.verify.email');
      await Account.verifyEmail(uid, emailCode);
    }

    async verifyTokens(tokenVerificationId: string, accountData: any) {
      log.trace('DB.verifyTokens', { tokenVerificationId });
      try {
        await BaseToken.verifyToken(accountData.uid, tokenVerificationId);
        this.metrics?.increment('db.verify.tokens', { result: 'success' });
      } catch (err) {
        if (isNotFoundError(err)) {
          this.metrics?.increment('db.verify.tokens', {
            result: 'notfound',
          });
          throw error.invalidVerificationCode();
        }
        this.metrics?.increment('db.verify.tokens', { result: 'error' });
        throw err;
      }
    }

    async verifyTokensWithMethod(
      tokenId: string,
      verificationMethod: VerificationMethod | number
    ) {
      log.trace('DB.verifyTokensWithMethod', { verificationMethod });
      this.metrics?.increment('db.verify.tokensWithMethod', {
        method: verificationMethodToString(verificationMethod),
      });
      await RawSessionToken.verify(tokenId, verificationMethod);
    }

    async verifyPasswordForgotTokenWithMethod(
      tokenId: string,
      verificationMethod: VerificationMethod | number
    ) {
      log.trace('DB.verifyPasswordForgotTokenWithMethod', {
        verificationMethod,
      });

      this.metrics?.increment('db.verify.passwordForgotTokensWithMethod', {
        method: verificationMethodToString(verificationMethod),
      });

      await RawPasswordForgotToken.updateVerificationMethod(
        tokenId,
        verificationMethod
      );
    }

    async forgotPasswordVerified(passwordForgotToken: {
      id: string;
      uid: string;
      verificationMethod: VerificationMethod | number;
    }) {
      const { id, uid, verificationMethod } = passwordForgotToken;
      log.trace('DB.forgotPasswordVerified', { uid });
      await this.assertAccountEnabled(uid);
      const accountResetToken = await AccountResetToken.create({
        uid,
        verificationMethod,
      });
      await RawPasswordForgotToken.verify(id, accountResetToken);
      // Discard the new token if the forgot token is gone.
      if (!(await RawPasswordForgotToken.findByTokenId(id))) {
        await RawAccountResetToken.delete(accountResetToken.id);
        throw error.invalidToken('The authentication token could not be found');
      }
      this.metrics?.increment('db.forgotPasswordVerified');
      return accountResetToken;
    }

    async createPassword(
      uid: string,
      authSalt: string,
      clientSalt: string | undefined,
      verifyHash: string,
      verifyHashVersion2: string | undefined,
      wrapWrapKb: string,
      wrapWrapKbVersion2: string | undefined,
      verifierVersion: number
    ) {
      log.trace('DB.createPassword', { uid });
      if (clientSalt && verifyHashVersion2 && wrapWrapKbVersion2) {
        this.metrics?.increment('create.password.v2');
      } else {
        this.metrics?.increment('create.password.v1');
      }
      return Account.createPassword(
        uid,
        authSalt,
        clientSalt,
        verifyHash,
        verifyHashVersion2,
        wrapWrapKb,
        wrapWrapKbVersion2,
        verifierVersion
      );
    }

    async updateLocale(uid: string, locale: string) {
      log.trace('DB.updateLocale', { uid, locale });
      this.metrics?.increment('db.updateLocale');
      return Account.updateLocale(uid, locale);
    }

    async securityEvent(event: any) {
      log.trace('DB.securityEvent', { uid: event.uid, name: event.name });

      const payload = {
        ...event,
        uid: event.uid,
        name: event.name,
        ipAddr: event.ipAddr,
        tokenId: event.tokenId,
        additionalInfo: event.additionalInfo,
        ipHmacKey: config.securityHistory.ipHmacKey,
      };

      await SecurityEvent.create(payload);
    }

    async securityEvents(params: { uid: string; ipAddr: string }) {
      log.trace('DB.securityEvents', {
        params: params,
      });
      const { uid, ipAddr } = params;
      return SecurityEvent.findByUidAndIP(
        uid,
        ipAddr,
        config.securityHistory.ipHmacKey
      );
    }

    async verifiedLoginSecurityEvents(params: { uid: string; ipAddr: string }) {
      log.trace('DB.verifiedLoginSecurityEvents', {
        params: params,
      });
      const { uid, ipAddr } = params;
      return SecurityEvent.findByUidAndIPAndVerifiedLogin(
        uid,
        ipAddr,
        config.securityHistory.ipHmacKey
      );
    }

    async verifiedLoginSecurityEventsByUid(params: {
      uid: string;
      skipTimeframeMs: number;
    }) {
      log.trace('DB.verifiedLoginSecurityEventsByUid', {
        params: params,
      });
      const { uid, skipTimeframeMs } = params;
      return SecurityEvent.findByUidAndVerifiedLogin(uid, skipTimeframeMs);
    }

    async securityEventsByUid(params: { uid: string }) {
      log.trace('DB.securityEventsByUid', {
        params: params,
      });
      const { uid } = params;
      return SecurityEvent.findByUid(uid);
    }

    async createUnblockCode(uid: string): Promise<any> {
      if (!UnblockCode) {
        throw new Error('Unblock has not been configured');
      }
      log.trace('DB.createUnblockCode', { uid });
      await this.assertAccountEnabled(uid);
      const code = await UnblockCode();
      try {
        await Account.createUnblockCode(uid, code);
        this.metrics?.increment('db.unblockCode.create', { result: 'success' });
        return code;
      } catch (err) {
        // duplicates should be super rare, but it's feasible that a
        // uid already has an existing unblockCode. Just try again.
        if (isRecordAlreadyExistsError(err)) {
          log.error('DB.createUnblockCode.duplicate', {
            err: err,
            uid: uid,
          });
          this.metrics?.increment('db.unblockCode.create', {
            result: 'duplicate',
          });
          return this.createUnblockCode(uid);
        }

        this.metrics?.increment('db.unblockCode.create', { result: 'error' });
        throw err;
      }
    }

    async consumeUnblockCode(uid: string, code: string) {
      log.trace('DB.consumeUnblockCode', { uid });
      try {
        const result = await Account.consumeUnblockCode(uid, code);
        this.metrics?.increment('db.unblockCode.consume', {
          result: 'success',
        });
        return result;
      } catch (err) {
        if (isNotFoundError(err)) {
          this.metrics?.increment('db.unblockCode.consume', {
            result: 'invalid',
          });
          throw error.invalidUnblockCode();
        }
        this.metrics?.increment('db.unblockCode.consume', { result: 'error' });
        throw err;
      }
    }

    async createEmailBounce(
      bounceData: Parameters<typeof EmailBounce.create>[0]
    ) {
      log.trace('DB.createEmailBounce', {
        bounceData: bounceData,
      });
      this.metrics?.increment('db.emailBounce.create');
      await EmailBounce.create(bounceData);
    }

    async createEmail(uid: string, emailData: any) {
      log.trace('DB.createEmail', {
        email: emailData.email,
        uid,
      });

      try {
        await Account.createEmail({ uid, ...emailData });
        this.metrics?.increment('db.email.create', { result: 'success' });
      } catch (err) {
        if (isEmailAlreadyExistsError(err)) {
          this.metrics?.increment('db.email.create', { result: 'duplicate' });
          throw error.emailExists();
        }
        this.metrics?.increment('db.email.create', { result: 'error' });
        throw err;
      }
    }

    async deleteEmail(uid: string, email: string) {
      log.trace('DB.deleteEmail', { uid });

      try {
        const result = await Account.deleteEmail(uid, email);
        this.metrics?.increment('db.email.delete', { result: 'success' });
        return result;
      } catch (err) {
        if (isEmailDeletePrimaryError(err)) {
          this.metrics?.increment('db.email.delete', {
            result: 'noDeletePrimary',
          });
          throw error.cannotDeletePrimaryEmail();
        }
        this.metrics?.increment('db.email.delete', { result: 'error' });
        throw err;
      }
    }

    async createSigninCode(uid: string, flowId: string): Promise<any> {
      log.trace('DB.createSigninCode');

      const code = await random.hex(config.signinCodeSize);
      try {
        await Account.createSigninCode(uid, code, flowId);
      } catch (err) {
        if (isRecordAlreadyExistsError(err)) {
          log.warn('DB.createSigninCode.duplicate');
          this.metrics?.increment('db.signinCode.create', {
            result: 'alreadyExists',
          });
          return this.createSigninCode(uid, flowId);
        }

        this.metrics?.increment('db.signinCode.create', { result: 'error' });
        throw err;
      }

      this.metrics?.increment('db.signinCode.create', { result: 'success' });
      return code;
    }

    async consumeSigninCode(code: string) {
      log.trace('DB.consumeSigninCode', { code });
      try {
        const result = await Account.consumeSigninCode(code);
        this.metrics?.increment('db.signinCode.consume', { result: 'success' });
        return result;
      } catch (err) {
        if (isNotFoundError(err)) {
          this.metrics?.increment('db.signinCode.consume', {
            result: 'invalid',
          });
          throw error.invalidSigninCode();
        }
        this.metrics?.increment('db.signinCode.consume', { result: 'error' });
        throw err;
      }
    }

    async resetAccountTokens(uid: string) {
      log.trace('DB.resetAccountTokens', { uid });

      this.metrics?.increment('db.resetAccountTokens');
      await Account.resetTokens(uid);
    }

    async createTotpToken(uid: string, sharedSecret: string, epoch: number) {
      log.trace('DB.createTotpToken', { uid });

      try {
        await TotpToken.create({
          uid,
          sharedSecret,
          epoch,
        });
        this.metrics?.increment('db.totpToken.create', { result: 'success' });
      } catch (err) {
        if (isRecordAlreadyExistsError(err)) {
          this.metrics?.increment('db.totpToken.create', {
            result: 'alreadyExists',
          });
          throw error.totpTokenAlreadyExists();
        }

        this.metrics?.increment('db.totpToken.create', { result: 'error' });
        throw err;
      }
    }

    async deleteTotpToken(uid: string) {
      log.trace('DB.deleteTotpToken', { uid });

      try {
        const result = await TotpToken.delete(uid);
        this.metrics?.increment('db.totpToken.delete', { result: 'success' });
        return result;
      } catch (err) {
        if (isNotFoundError(err)) {
          this.metrics?.increment('db.totpToken.delete', {
            result: 'notFound',
          });
          throw error.totpTokenNotFound();
        }

        this.metrics?.increment('db.totpToken.delete', { result: 'error' });
        throw err;
      }
    }

    async updateTotpToken(
      uid: string,
      data: { verified: boolean; enabled: boolean }
    ) {
      log.trace('DB.updateTotpToken', { uid, data });

      try {
        await TotpToken.update(uid, data.verified, data.enabled);
        this.metrics?.increment('db.totpToken.update', { result: 'success' });
      } catch (err) {
        if (isNotFoundError(err)) {
          this.metrics?.increment('db.totpToken.update', {
            result: 'notFound',
          });
          throw error.totpTokenNotFound();
        }

        this.metrics?.increment('db.totpToken.update', { result: 'error' });
        throw err;
      }
    }

    async replaceTotpToken({
      uid,
      sharedSecret,
      verified = true,
      enabled = true,
      epoch,
    }: {
      uid: string;
      sharedSecret: string;
      verified?: boolean;
      enabled?: boolean;
      epoch: number;
    }) {
      log.trace('DB.replaceTotpToken', { uid });
      try {
        await TotpToken.replace({
          uid,
          sharedSecret,
          verified,
          enabled,
          epoch,
        });
        this.metrics?.increment('db.totpToken.replace', { result: 'success' });
      } catch (err) {
        this.metrics?.increment('db.totpToken.replace', { result: 'error' });
        throw err;
      }
    }

    async replaceRecoveryCodes(uid: string, count: number) {
      log.trace('DB.replaceRecoveryCodes', { uid });
      const codes = await this.createRecoveryCodes(uid, count);
      await this.updateRecoveryCodes(uid, codes);

      this.metrics?.increment('db.recoveryCodes.replace');
      return codes;
    }

    async createRecoveryCodes(uid: string, count: number) {
      log.trace('DB.createRecoveryCodes', { uid });
      const getCode = base32(config.totp.recoveryCodes.length);
      const codes = await Promise.all(
        Array.from({ length: count }, async () => {
          return (await getCode()).toLowerCase();
        })
      );

      this.metrics?.increment('db.recoveryCodes.create');
      return codes;
    }

    async updateRecoveryCodes(uid: string, codes: string[]) {
      log.trace('DB.updateRecoveryCodes', { uid, count: codes.length });

      // Convert codes into hashes
      const hashes = await Promise.all(
        codes.map(async (code: string) => {
          // eslint-disable-next-line fxa/async-crypto-random
          const salt = crypto.randomBytes(32);
          const hash = Buffer.from(
            await scrypt.hash(Buffer.from(code), salt, 65536, 8, 1, 32),
            'hex'
          );
          return {
            salt,
            hash,
          };
        })
      );
      await Account.replaceRecoveryCodes(uid, hashes);

      this.metrics?.increment('db.recoveryCodes.update');
    }

    async consumeRecoveryCode(uid: string, code: string) {
      log.trace('DB.consumeRecoveryCode', { uid });
      const codeBuffer = Buffer.from(code.toLowerCase());
      const codeChecker = async (hash: any, salt: any) => {
        return crypto.timingSafeEqual(
          hash,
          Buffer.from(
            await scrypt.hash(codeBuffer, salt, 65536, 8, 1, 32),
            'hex'
          ) as any
        );
      };
      try {
        const remaining = await Account.consumeRecoveryCode(uid, codeChecker);
        this.metrics?.increment('db.recoveryCodes.consume', {
          result: 'success',
        });
        return { remaining };
      } catch (err) {
        if (isNotFoundError(err)) {
          this.metrics?.increment('db.recoveryCodes.consume', {
            result: 'notFound',
          });
          throw error.recoveryCodeNotFound();
        }

        this.metrics?.increment('db.recoveryCodes.consume', {
          result: 'error',
        });
        throw err;
      }
    }

    async createRecoveryKey(
      uid: string,
      recoveryKeyId: string,
      recoveryData: string,
      enabled: boolean
    ) {
      log.trace('DB.createRecoveryKey', { uid });

      try {
        await RecoveryKey.create({ uid, recoveryKeyId, recoveryData, enabled });
        this.metrics?.increment('db.recoveryKey.create', { result: 'success' });
      } catch (err) {
        if (isRecordAlreadyExistsError(err)) {
          this.metrics?.increment('db.recoveryKey.create', {
            result: 'alreadyExists',
          });
          throw error.recoveryKeyExists();
        }

        this.metrics?.increment('db.recoveryKey.create', { result: 'error' });
        throw err;
      }
    }

    async deleteRecoveryKey(uid: string) {
      log.trace('DB.deleteRecoveryKey', { uid });

      this.metrics?.increment('db.recoveryKey.delete');
      return RecoveryKey.delete(uid);
    }

    async updateRecoveryKey(
      uid: string,
      recoveryKeyId: string,
      enabled: boolean
    ) {
      log.trace('DB.updateRecoveryKey', { uid });

      this.metrics?.increment('db.recoveryKey.update');
      return RecoveryKey.update({ uid, recoveryKeyId, enabled });
    }

    async getRecoveryKeyRecordWithHint(uid: string) {
      log.trace('DB.getRecoveryKeyRecordWithHint', { uid });

      this.metrics?.increment('db.recoveryKey.getWithHint');
      return await RecoveryKey.findRecordWithHintByUid(uid);
    }

    async updateRecoveryKeyHint(uid: string, hint: string) {
      log.trace('DB.updateRecoveryKeyHint', { uid, hint });

      this.metrics?.increment('db.recoveryKey.updateHint');
      return RecoveryKey.updateRecoveryKeyHint(uid, hint);
    }

    async deleteSessionTokenFromRedis(uid: string, id: string) {
      if (!this.redis) {
        return;
      }

      try {
        await this.redis.pruneSessionTokens(uid, [id]);
      } catch (err) {
        // Redis cleanup is best-effort; sessions() ignores Redis entries without a MySQL token.
        log.error('DB.deleteSessionTokenFromRedis', { uid, err });
        this.metrics?.increment('db.sessionToken.redisPruneFailed');
      }
    }
  }

  return DB;
};

export type DB = InstanceType<ReturnType<typeof createDB>>;
