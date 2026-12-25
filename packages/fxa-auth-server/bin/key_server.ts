/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Important! Must be required first to get proper hooks in place.
import '../lib/monitoring';
import Sentry = require('@sentry/node');

import { config } from '../config';
import Redis from 'ioredis';
import { CapabilityManager } from '@fxa/payments/capability';
import { FreeAccessProgramConfigurationManager } from '@fxa/shared/cms';
import {
  FreeAccessProgramJournalManager,
  FreeAccessProgramJournalManagerConfig,
  FreeAccessProgramService,
} from '@fxa/free-access-program';
import { FreeAccessInProcessNotifier } from '../lib/payments/free-access-in-process-notifier';
import { EligibilityManager } from '@fxa/payments/eligibility';
import { PriceManager, PromotionCodeManager } from '@fxa/payments/customer';
import { StripeClient } from '@fxa/payments/stripe';
import { ProductConfigurationManager, StrapiClient } from '@fxa/shared/cms';
import TracingProvider = require('@fxa/shared/otel');

import { createNoopStatsd } from '../lib/noop-statsd';
import { AppError as error } from '@fxa/accounts/errors';
import { JWTool } from '@fxa/vendored/jwtool';
import { StatsD } from 'hot-shots';
import { Container } from 'typedi';
import { StripeHelper } from '../lib/payments/stripe';
import { PlayBilling } from '../lib/payments/iap/google-play';
import { CurrencyHelper } from '../lib/payments/currencies';
import { AuthLogger, AuthFirestore, AppConfig } from '../lib/types';
import { setupFirestore } from '../lib/firestore-db';
import { AppleIAP } from '../lib/payments/iap/apple-app-store/apple-iap';
import { AccountEventsManager } from '../lib/account-events';
import { AccountDeleteManager } from '../lib/account-delete';
import { gleanMetrics } from '../lib/metrics/glean';
import Customs = require('../lib/customs');
import { ProfileClient } from '@fxa/profile/client';
import { BackupCodeManager } from '@fxa/accounts/two-factor';
import { Bounces, EmailSender } from '@fxa/accounts/email-sender';
import {
  DeleteAccountTasks,
  DeleteAccountTasksFactory,
} from '@fxa/shared/cloud-tasks';
import { OtpManager } from '@fxa/shared/otp';
import {
  RecoveryPhoneManager,
  SmsManager,
  RecoveryPhoneService,
  TwilioFactory,
} from '@fxa/accounts/recovery-phone';
import {
  buildPasskeyConfig,
  isPrfSigninConfigured,
  PasskeyService,
  PasskeyManager,
  PasskeyChallengeManager,
} from '@fxa/accounts/passkey';
import { parseConfigRules, RateLimit } from '@fxa/accounts/rate-limit';
import {
  RelyingPartyConfigurationManager,
  LegalTermsConfigurationManager,
  DefaultCmsConfigurationManager,
} from '@fxa/shared/cms';
import { AccountManager } from '@fxa/shared/account/account';
import { setupAccountDatabase } from '@fxa/shared/db/mysql/account';
import { EmailCloudTaskManager } from '../lib/email-cloud-tasks';
import { OtpUtils } from '../lib/routes/utils/otp';
import { FxaMailer } from '../lib/senders/fxa-mailer';
import {
  EmailLinkBuilder,
  NodeRendererBindings,
} from '@fxa/accounts/email-renderer';

async function run(config) {
  Container.set(AppConfig, config);

  const statsd: StatsD = config.statsd.enabled
    ? new StatsD({
        ...config.statsd,
        errorHandler: (err) => {
          // eslint-disable-next-line no-use-before-define
          log.error('statsd.error', err);
        },
      })
    : (createNoopStatsd() as any);
  Container.set(StatsD, statsd);

  const log = require('../lib/log')({
    ...config.log,
    statsd,
    nodeTracer: TracingProvider.getCurrent(),
  });
  Container.set(AuthLogger, log);

  if (!Container.has(AuthFirestore)) {
    const authFirestore = setupFirestore(config);
    Container.set(AuthFirestore, authFirestore);
  }

  const sessionTokensRedis = require('../lib/redis')(
    { ...config.redis, ...config.redis.sessionTokens },
    log
  );
  const authServerCacheRedis = require('../lib/redis')(
    { ...config.redis, ...config.redis.authServerCache },
    log
  );

  const { createDB } = require('../lib/db');
  const DB = createDB(
    config,
    log,
    require('../lib/tokens')(log, config),
    require('../lib/crypto/random').base32(config.signinUnblock.codeLength)
  );
  let database: any = null;
  try {
    database = await DB.connect(config, sessionTokensRedis);
  } catch (err) {
    log.error('DB.connect', { err: { message: err.message } });
    process.exit(1);
  }

  const oauthDb = require('../lib/oauth/db');
  const push = require('../lib/push')(log, database, config, statsd);
  const { pushboxApi } = require('../lib/pushbox');
  const pushbox = pushboxApi(log, config, statsd);

  const otpUtils = new OtpUtils(database, statsd);
  Container.set(OtpUtils, otpUtils);

  const accountEventsManager: any = config.accountEvents.enabled
    ? // @ts-expect-error The constructor ignores this argument.
      new AccountEventsManager(database)
    : {
        recordEmailEvent: async () => Promise.resolve(),
        recordSecurityEvent: async () => Promise.resolve(),
      };
  Container.set(AccountEventsManager, accountEventsManager);

  const accountDatabase = await setupAccountDatabase(
    config.database.mysql.auth
  );

  const accountManager = new AccountManager(accountDatabase);
  Container.set(AccountManager, accountManager);

  const backupCodeManager = new BackupCodeManager(accountDatabase);
  Container.set(BackupCodeManager, backupCodeManager);

  // Set currencyHelper before stripe and paypal helpers, so they can use it.
  try {
    // eslint-disable-next-line
    const currencyHelper = new CurrencyHelper(config);
    Container.set(CurrencyHelper, currencyHelper);
  } catch (err) {
    log.error('Invalid currency configuration', {
      err: { message: err.message },
    });
    process.exit(1);
  }

  let stripeHelper: StripeHelper | undefined = undefined;
  let freeAccessConfigurationManager:
    | FreeAccessProgramConfigurationManager
    | undefined;
  let freeAccessJournalManagerConfig:
    | FreeAccessProgramJournalManagerConfig
    | undefined;
  if (config.subscriptions && config.subscriptions.stripeApiKey) {
    // @ts-expect-error The third argument, log, is not passed here.
    const stripeClient = new StripeClient(
      {
        apiKey: config.subscriptions.stripeApiKey,
      },
      statsd
    );
    const priceManager = new PriceManager(stripeClient);
    Container.set(PriceManager, priceManager);
    // @ts-expect-error The second argument, invoiceManager, is not passed here.
    const promotionCodeManager = new PromotionCodeManager(stripeClient);
    Container.set(PromotionCodeManager, promotionCodeManager);

    if (
      config.cms.enabled ||
      (config.cms.strapiClient &&
        config.cms.strapiClient.graphqlApiUri &&
        config.cms.strapiClient.apiKey &&
        config.cms.strapiClient.firestoreCacheCollectionName)
    ) {
      const strapiClientConfig = config.cms.strapiClient;
      const { graphqlApiUri, apiKey, firestoreCacheCollectionName } =
        strapiClientConfig;
      if (!(graphqlApiUri && apiKey && firestoreCacheCollectionName)) {
        throw new Error('Missing required configuration for CMS Strapi Client');
      }
      const firestore = Container.get(AuthFirestore);
      // @ts-expect-error The third argument, log, is not passed here.
      const strapiClient = new StrapiClient(strapiClientConfig, firestore);
      Container.set(StrapiClient, strapiClient);
      const productConfigurationManager = new ProductConfigurationManager(
        strapiClient,
        priceManager,
        stripeClient,
        statsd
      );
      Container.set(ProductConfigurationManager, productConfigurationManager);
      const capabilityManager = new CapabilityManager(
        productConfigurationManager
      );
      const eligibilityManager = new EligibilityManager(
        productConfigurationManager,
        priceManager
      );
      Container.set(CapabilityManager, capabilityManager);
      Container.set(EligibilityManager, eligibilityManager);

      const cmsAccounts = new RelyingPartyConfigurationManager(
        strapiClient,
        statsd,
        firestore,
        log
      );
      Container.set(RelyingPartyConfigurationManager, cmsAccounts);

      const legalTermsManager = new LegalTermsConfigurationManager(
        strapiClient,
        statsd
      );
      Container.set(LegalTermsConfigurationManager, legalTermsManager);

      const defaultCmsManager = new DefaultCmsConfigurationManager(
        strapiClient,
        statsd,
        log
      );
      Container.set(DefaultCmsConfigurationManager, defaultCmsManager);

      if (config.subscriptions.freeAccessProgram.enabled) {
        freeAccessConfigurationManager =
          new FreeAccessProgramConfigurationManager(
            strapiClientConfig,
            strapiClient,
            firestore,
            log,
            statsd
          );
        freeAccessJournalManagerConfig = Object.assign(
          new FreeAccessProgramJournalManagerConfig(),
          {
            collectionName:
              config.subscriptions.freeAccessProgramJournal.collectionName,
          }
        );
      }
    }

    const { createStripeHelper } = require('../lib/payments/stripe');
    stripeHelper = createStripeHelper(log, config, statsd);
    Container.set(StripeHelper, stripeHelper);

    if (config.subscriptions.paypalNvpSigCredentials.enabled) {
      const { PayPalClient } = require('@fxa/payments/paypal');
      const { PayPalHelper } = require('../lib/payments/paypal/helper');
      const paypalClient = new PayPalClient(
        config.subscriptions.paypalNvpSigCredentials,
        statsd
      );
      Container.set(PayPalClient, paypalClient);
      const paypalHelper = new PayPalHelper({ log });
      Container.set(PayPalHelper, paypalHelper);
    }
  }

  // Create PlayBilling if enabled by fetching it.
  if (
    config.subscriptions &&
    config.subscriptions.playApiServiceAccount &&
    config.subscriptions.playApiServiceAccount.enabled
  ) {
    Container.get(PlayBilling);
  }

  // Create AppleIAP if enabled by fetching it.
  if (config?.subscriptions?.appStore?.enabled) {
    Container.get(AppleIAP);
  }

  // Create rate limiter (aka customs v2)
  const rules = parseConfigRules(config.rateLimit.rules);
  const rateLimitRedis = new Redis({
    ...config.redis,
    ...config.redis.ratelimit,
  });

  // Create BigQuery writer for rate limit check logging (if enabled)
  const { RateLimitBqWriter } = require('@fxa/accounts/rate-limit');
  const bqWriter =
    config.rateLimit.bigquery && config.rateLimit.bigquery.enabled
      ? new RateLimitBqWriter(
          {
            projectId: config.rateLimit.bigquery.projectId,
            dataset: config.rateLimit.bigquery.dataset,
            table: config.rateLimit.bigquery.table,
            flushIntervalMs: config.rateLimit.bigquery.flushIntervalMs,
            batchSize: config.rateLimit.bigquery.batchSize,
          },
          undefined,
          statsd
        )
      : undefined;

  const rateLimit = new RateLimit(
    {
      rules,
      ignoreIPs: config.rateLimit.ignoreIPs,
      ignoreEmails: config.rateLimit.ignoreEmails,
      ignoreUIDs: config.rateLimit.ignoreUIDs,
    },
    rateLimitRedis,
    statsd,
    bqWriter
  );
  Container.set(RateLimit, rateLimit);

  // Create Recovery Phone Service
  const twilio = (TwilioFactory as any).useFactory(config.twilio);
  const recoveryPhoneRedis = new Redis({
    ...config.redis,
    ...config.redis.recoveryPhone,
  });
  const otpCodeManager = new OtpManager(
    { ...config.recoveryPhone.otp, hashKey: config.otp.hashKey },
    // This manager only generates codes, so it does not need delIfEqual.
    recoveryPhoneRedis as any
  );
  const recoveryPhoneManager = new RecoveryPhoneManager(
    accountDatabase,
    recoveryPhoneRedis,
    config.otp.hashKey
  );
  const smsManager = new SmsManager(
    twilio,
    statsd,
    log,
    config.recoveryPhone.sms
  );
  const recoveryPhoneService = new RecoveryPhoneService(
    recoveryPhoneManager,
    smsManager,
    otpCodeManager,
    config.recoveryPhone,
    config.twilio,
    statsd,
    log
  );
  Container.set(RecoveryPhoneService, recoveryPhoneService);

  // Create the PasskeyService and register it with the DI
  const passkeyRedis = new Redis({
    ...config.redis,
    ...config.redis.passkey,
  });
  let passkeyConfig;
  try {
    passkeyConfig = buildPasskeyConfig(config.passkeys);
  } catch (err) {
    log.error('startup.passkey.configInvalid', { err });
    process.exit(8);
  }
  if (
    passkeyConfig.enabled &&
    config.passkeys.passwordlessSyncEnabled &&
    !isPrfSigninConfigured(passkeyConfig)
  ) {
    // The wrap routes refuse every call until this is fixed; never log the salt.
    log.warn('startup.passkey.passwordlessSyncMisconfigured', {
      hasSalt: !!passkeyConfig.prfSalt,
      requestPrfAtAuthentication: passkeyConfig.requestPrfAtAuthentication,
    });
    Sentry.captureMessage(
      'Passwordless Sync is on but PRF sign-in is not configured',
      'warning'
    );
  }
  const passkeyManager = new PasskeyManager(
    accountDatabase,
    passkeyConfig,
    statsd,
    log
  );
  const challengeManager = new PasskeyChallengeManager(
    passkeyRedis,
    passkeyConfig,
    log,
    statsd
  );
  const passkeyService = new PasskeyService(
    passkeyManager,
    challengeManager,
    passkeyConfig,
    statsd,
    log
  );
  Container.set(PasskeyService, passkeyService);

  const profile = new ProfileClient(log, statsd, {
    ...config.profileServer,
    serviceName: 'subhub',
  });
  Container.set(ProfileClient, profile);

  if (freeAccessConfigurationManager && freeAccessJournalManagerConfig) {
    const freeAccessNotifier = new FreeAccessInProcessNotifier(
      database,
      profile,
      log
    );
    const freeAccessJournalManager = new FreeAccessProgramJournalManager(
      freeAccessJournalManagerConfig,
      Container.get(AuthFirestore)
    );
    const freeAccessService = new FreeAccessProgramService(
      freeAccessConfigurationManager,
      accountManager,
      statsd,
      log,
      freeAccessJournalManager,
      freeAccessNotifier
    );
    Container.set(FreeAccessProgramService, freeAccessService);
  }

  const bounces = new Bounces(config.smtp.bounces, {
    // libs expectation for db is a bit simpler so we just pass through the
    // existing function
    emailBounces: { findByEmail: (email) => database.emailBounces(email) },
  });
  const senders = await require('../lib/senders')(log, config, bounces, statsd);
  const glean = gleanMetrics(config);

  // Fxa Mailer Setup. Note, this should be done before anything that might
  // issue Container.get(FxaMailer) in it's constructor! We've been bit by this
  // service locator pattern before, so tread carefully.
  const emailSender = new EmailSender(config.smtp, bounces, statsd, log);
  const linkBuilderConfig = {
    baseUri: config.contentServer.url,
    ...config.smtp,
  };
  const linkBuilder = new EmailLinkBuilder(linkBuilderConfig);
  const fxaMailer = new FxaMailer(
    emailSender,
    linkBuilder,
    config.smtp,
    new NodeRendererBindings(),
    accountEventsManager
  );
  Container.set(FxaMailer, fxaMailer);

  // The AccountDeleteManager is dependent on some of the object set into
  // Container above.
  const accountTasks = DeleteAccountTasksFactory(config, statsd);
  Container.set(DeleteAccountTasks, accountTasks);

  const accountDeleteManager = new AccountDeleteManager({
    fxaDb: database,
    oauthDb,
    config,
    push,
    pushbox,
    mailer: senders.email,
    statsd,
    glean,
    log,
  });
  Container.set(AccountDeleteManager, accountDeleteManager);

  const emailCloudTaskManager = new EmailCloudTaskManager({
    fxaDb: database,
    oauthDb,
    mailer: senders.email,
    config,
    statsd,
    glean,
    log,
  });
  Container.set(EmailCloudTaskManager, emailCloudTaskManager);

  const serverPublicKeys = {
    primary: JWTool.JWK.fromFile(config.publicKeyFile, {
      algorithm: 'RS',
      use: 'sig',
      kty: 'RSA',
    }),
    secondary: config.oldPublicKeyFile
      ? JWTool.JWK.fromFile(config.oldPublicKeyFile, {
          algorithm: 'RS',
          use: 'sig',
          kty: 'RSA',
        })
      : null,
  };
  const signer = require('../lib/signer').default(
    config.secretKeyFile,
    config.domain
  );
  const Password = require('../lib/crypto/password')(log, config);
  const customs = new Customs(log, error, statsd, rateLimit);
  const { ZendeskClientProvider } = require('../lib/zendesk-client');
  const zendeskClientProvider = new ZendeskClientProvider(config);

  const oauthClientInfo = require('../lib/senders/oauth_client_info');
  const { OAuthClientInfoServiceName } = oauthClientInfo;
  Container.set({
    id: OAuthClientInfoServiceName,
    factory: () => oauthClientInfo(log, config),
  });

  const routes = require('../lib/routes')(
    log,
    serverPublicKeys,
    signer,
    database,
    senders.email,
    Password,
    config,
    customs,
    zendeskClientProvider,
    statsd,
    profile,
    stripeHelper,
    sessionTokensRedis,
    glean,
    push,
    pushbox,
    authServerCacheRedis
  );

  const Server = require('../lib/server');
  const server = await Server.create(
    log,
    error,
    config,
    routes,
    database,
    statsd,
    glean,
    customs,
    oauthDb
  );

  try {
    await server.start();
    log.info('server.start.1', {
      msg: `running on ${server.info.uri}`,
    });
    Sentry.captureMessage('Auth server started', {
      level: 'info',
      tags: {
        service: 'fxa-auth-server',
        env: config.env,
      },
    });
  } catch (err) {
    log.error('server.start.1', {
      msg: 'failed startup with error',
      err: { message: err.message },
    });
  }

  return {
    server,
    log: log,
    async close() {
      log.info('shutdown');

      try {
        await server.stop();
      } catch (e) {
        log.warn('shutdown', {
          message: 'Server did not shut down cleanly. ' + e.message,
        });
      }

      // Drain before statsd closes — a failed flush increments a statsd metric.
      try {
        await bqWriter?.shutdown();
      } catch (e) {
        log.warn('shutdown', {
          message:
            'Rate limit BQ writer did not shut down cleanly. ' + e.message,
        });
      }

      try {
        statsd.close();
      } catch (e) {
        log.warn('shutdown', {
          message: 'Statsd did not shut down cleanly. ' + e.message,
        });
      }

      try {
        senders.email.stop();
      } catch (e) {
        // XXX: simplesmtp module may quit early and set socket to `false`, stopping it may fail
        log.warn('shutdown', {
          message: 'senders.email did not shut down cleanly. ' + e.message,
        });
      }

      try {
        await database.close();
      } catch (e) {
        log.warn('shutdown', {
          message: 'Database connection did not shutdown cleanly. ' + e.message,
        });
      }

      try {
        await accountDatabase.destroy();
      } catch (e) {
        log.warn('shutdown', {
          message:
            'Account database connection did not shutdown cleanly. ' +
            e.message,
        });
      }
    },
  };
}

async function main() {
  try {
    const server = await run(config.getProperties());

    process.on('uncaughtException', (err) => {
      server.log.fatal('uncaughtException', err);
      process.exit(8);
    });
    process.on('unhandledRejection', (reason, promise) => {
      server.log.fatal('promise.unhandledRejection', { error: reason });
    });
    const shutdown = async () => {
      await server.close();
      process.exit(); //XXX: because of openid dep ಠ_ಠ
    };
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
    server.log.on('error', shutdown);

    if (config.get('env') !== 'prod') {
      server.log.info('startConfig', { config: config.toString() });
    }
  } catch (err) {
    console.error(err); // eslint-disable-line no-console
    process.exit(8);
  }
}

if (require.main === module) {
  main();
}

export = run;
