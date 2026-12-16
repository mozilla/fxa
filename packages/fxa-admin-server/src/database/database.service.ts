/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import { Inject, Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  AuthorizedClientsFactory,
  ConnectedServicesCache,
  ConnectedServicesDb,
  mergeCachedSessionTokens,
  mergeDevicesAndSessionTokens,
} from '@fxa/accounts/connected-services';
import {
  connectionOptions,
  monitorKnexConnectionPool,
} from '@fxa/shared/db/mysql/legacy';
import {
  Account,
  AccountRiskBands,
  BaseAuthModel,
  Device,
  Email,
  EmailBounce,
  LinkedAccount,
  RecoveryCodes,
  RecoveryKey,
  RecoveryPhones,
  RelyingParty,
  Scope,
  SecurityEvent,
  SessionToken,
  TotpToken,
  WafBypassToken,
} from '@fxa/shared/db/mysql/legacy/models/auth';
import { MysqlOAuthShared } from '@fxa/shared/db/mysql/legacy/mysql';
import { RedisShared } from '@fxa/shared/db/mysql/legacy/redis';
import { MozLoggerService } from '@fxa/shared/mozlog';
import { StatsD } from 'hot-shots';
import { Knex, knex } from 'knex';
import { AppConfig } from '../config';
import { AccountAuthorization } from '../types';
import { uuidTransformer } from './transformers';

// A nullable TINY(1) column must stay null, or callers cannot tell "not set" from false.
export function typeCasting(field: any, next: any) {
  if (field.type === 'TINY' && field.length === 1) {
    const value = field.string();
    return value === null ? null : value === '1';
  }
  // Callers parse JSON columns themselves.
  if (field.type === 'JSON') {
    return field.string('utf8');
  }
  return next();
}

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  public knex: Knex;
  public knexOauth: Knex;
  public account: typeof Account;
  public emails: typeof Email;
  public emailBounces: typeof EmailBounce;
  public securityEvents: typeof SecurityEvent;
  public totp: typeof TotpToken;
  public recoveryCodes: typeof RecoveryCodes;
  public recoveryPhones: typeof RecoveryPhones;
  public accountRiskBands: typeof AccountRiskBands;
  public recoveryKeys: typeof RecoveryKey;
  public sessionTokens: typeof SessionToken;
  public device: typeof Device;
  public relyingParty: typeof RelyingParty;
  public scope: typeof Scope;
  public wafBypassTokens: typeof WafBypassToken;
  public linkedAccounts: typeof LinkedAccount;

  protected mySqlOAuthShared: MysqlOAuthShared;
  protected connectedServicesDb: ConnectedServicesDb;

  constructor(
    configService: ConfigService<AppConfig>,
    logger: MozLoggerService,
    @Inject('METRICS') metrics: StatsD
  ) {
    const dbConfig = configService.get('database') as AppConfig['database'];
    const redisConfig = configService.get('redis') as AppConfig['redis'];
    const mySqlOAuthShared = new MysqlOAuthShared(
      dbConfig.fxa_oauth,
      undefined,
      logger,
      metrics
    );

    // Align the connection with the utf8mb4 storage charset; it
    // otherwise defaults to utf8mb3.
    this.knex = knex({
      connection: {
        typeCast: typeCasting,
        ...connectionOptions(dbConfig.fxa),
        charset: 'UTF8MB4_BIN',
      },
      client: 'mysql2',
    });

    this.knexOauth = knex({
      connection: {
        typeCast: typeCasting,
        ...connectionOptions(dbConfig.fxa_oauth),
        charset: 'UTF8MB4_BIN',
      },
      client: 'mysql2',
    });

    monitorKnexConnectionPool(this.knex.client.pool, metrics);

    // Binds knex once, which effectively binds for all inherited types
    BaseAuthModel.knex(this.knex);

    this.account = Account;
    this.emails = Email;
    this.emailBounces = EmailBounce;
    this.securityEvents = SecurityEvent;
    this.totp = TotpToken;
    this.recoveryCodes = RecoveryCodes;
    this.recoveryPhones = RecoveryPhones;
    this.accountRiskBands = AccountRiskBands;
    this.recoveryKeys = RecoveryKey;
    this.sessionTokens = SessionToken;
    this.device = Device;
    this.linkedAccounts = LinkedAccount;

    // Rebind for oauth db
    RelyingParty.knex(this.knexOauth);
    this.relyingParty = RelyingParty;
    Scope.knex(this.knexOauth);
    this.scope = Scope;
    WafBypassToken.knex(this.knexOauth);
    this.wafBypassTokens = WafBypassToken;

    this.mySqlOAuthShared = mySqlOAuthShared;
    this.connectedServicesDb = new ConnectedServicesDb(
      mySqlOAuthShared,
      new ConnectedServicesCache(
        new RedisShared(redisConfig.accessTokens, logger, metrics),
        new RedisShared(redisConfig.refreshTokens, logger, metrics),
        new RedisShared(
          { ...redisConfig, ...redisConfig.sessionTokens },
          logger,
          metrics
        ),
        logger
      )
    );
  }

  /**
   * Deletes the account's sessions, devices, auth tokens, OAuth refresh
   * tokens and authorization codes. The account row is untouched. OAuth
   * access tokens live only in the auth server's Redis and are left to
   * expire, as is the Redis metadata for the deleted rows.
   */
  public async revokeAccountTokens(uid: string) {
    const uidBuffer = uuidTransformer.to(uid);
    await this.account.revokeTokens(uid);
    await this.knexOauth('refreshTokens').where('userId', uidBuffer).del();
    await this.knexOauth('codes').where('userId', uidBuffer).del();
  }

  public async authorizedClients(uid: string) {
    const factory = new AuthorizedClientsFactory(this.connectedServicesDb);
    return await factory.build(uid);
  }

  public async attachedSessions(uid: string) {
    const dbSessionTokens = await this.sessionTokens.findByUid(uid);
    const cachedSessionTokens =
      await this.connectedServicesDb.cache.getSessionTokens(uid);
    return mergeCachedSessionTokens(dbSessionTokens, cachedSessionTokens, true);
  }

  public async accountAuthorizations(
    uid: string
  ): Promise<AccountAuthorization[]> {
    const uidBuffer = uuidTransformer.to(uid);
    const rows = await this.knexOauth('accountAuthorizations')
      .select(
        'scope',
        'service',
        'clientId',
        'firstAuthorizedTosAt',
        'lastAuthorizedTosAt',
        'deauthorizedAt'
      )
      .where('uid', uidBuffer)
      .orderBy([
        { column: 'lastAuthorizedTosAt', order: 'desc' },
        { column: 'service', order: 'asc' },
        { column: 'clientId', order: 'asc' },
      ])
      .limit(50);
    return rows.map(
      (row: {
        scope: string;
        service: string;
        clientId: Buffer;
        firstAuthorizedTosAt: number | string;
        lastAuthorizedTosAt: number | string;
        deauthorizedAt: number | string | null;
      }) => ({
        scope: row.scope,
        service: row.service,
        clientId: row.clientId.toString('hex'),
        firstAuthorizedTosAt: Number(row.firstAuthorizedTosAt),
        lastAuthorizedTosAt: Number(row.lastAuthorizedTosAt),
        deauthorizedAt:
          row.deauthorizedAt === null ? null : Number(row.deauthorizedAt),
      })
    );
  }

  public async attachedDevices(uid: string) {
    const [devices, sessionTokens] = await Promise.all([
      this.device.findByUid(uid),
      this.connectedServicesDb.cache.getSessionTokens(uid),
    ]);
    return mergeDevicesAndSessionTokens(devices, sessionTokens, true);
  }

  async onModuleDestroy() {
    // This tear down is important for jest tests. Without this
    // the tests will hang on completion.
    await this.connectedServicesDb.cache.close();
    await this.connectedServicesDb.db.close();
    await this.knex.destroy();
    await this.knexOauth.destroy();
  }

  async dbHealthCheck(): Promise<Record<string, any>> {
    let status = 'ok';
    try {
      await this.account.query().limit(1);
    } catch (err) {
      status = 'error';
    }
    return {
      db: { status },
    };
  }
}
