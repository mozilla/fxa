/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Firestore } from '@google-cloud/firestore';
import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
  Provider,
} from '@nestjs/common';
import * as Sentry from '@sentry/node';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { Request } from 'express';
import { createMock, DeepMocked } from '@golevelup/ts-jest';
import * as authDb from '@fxa/shared/db/mysql/legacy/models/auth';
import { Account, Email } from '@fxa/shared/db/mysql/legacy/models/auth';
import { CartManager } from '@fxa/payments/cart';
import { ProfileClient } from '@fxa/profile/client';
import { NotifierService } from '@fxa/shared/notifier';
import { MozLoggerService } from '@fxa/shared/mozlog';
import {
  AdminPanelFeature,
  AdminPanelGroup,
  USER_GROUP_HEADER,
} from '@fxa/shared/guards';
import { SecurityEventNames } from '@fxa/shared/db/mysql/legacy/models/auth/security-event';
import { AuditLogInterceptor } from '../../auth/audit-log.interceptor';
import { FEATURE_KEY } from '../../auth/user-group-header.decorator';
import { EmailService } from '../../backend/email.service';
import {
  CloudTasks,
  CloudTasksService,
} from '../../backend/cloud-tasks.service';
import { FirestoreService } from '../../backend/firestore.service';
import { FidoMdsService } from '../../backend/fido-mds.service';
import { DatabaseService } from '../../database/database.service';
import {
  EventLoggingService,
  EventNames,
} from '../../event-logging/event-logging.service';
import { BasketService } from '../../newsletters/basket.service';
import { SubscriptionsService } from '../../subscriptions/subscriptions.service';
import { RelayService } from '../../relay/relay.service';
import {
  AccountDeleteStatus,
  AccountDisableStatus,
  AccountResetStatus,
} from '../../types';
import { uuidTransformer } from '../../database/transformers';
import { AccountController } from './account.controller';
import { AccountStateService } from './account-state.service';

// AccountController imports SentryTraced from @sentry/nestjs, whose module init
// does not run under Jest; stub the decorator to a no-op.
jest.mock('@sentry/nestjs', () => ({ SentryTraced: () => () => undefined }));
// The ESM namespace is not spyable, so replace captureException at the module.
jest.mock('@sentry/node', () => ({
  ...jest.requireActual('@sentry/node'),
  captureException: jest.fn(),
}));

describe('AccountController', () => {
  let controller: AccountController;
  let eventLogging: DeepMocked<EventLoggingService>;
  let emailService: DeepMocked<EmailService>;
  let cloudTask: DeepMocked<CloudTasks>;
  let notifier: DeepMocked<NotifierService>;

  // The account-lookup query builder (resetAccounts/deleteAccounts). `first`
  // (email locator) and `findOne` (uid locator) are the terminal calls that
  // decide whether an account was found; the `givenAccount` helper below points
  // both at a test-defined value. Chain methods return `this`, so they can't be
  // typed against the builder without a circular reference — plain jest.Mocks
  // keep it simple.
  let accountQuery: {
    select: jest.Mock;
    innerJoin: jest.Mock;
    update: jest.Mock;
    where: jest.Mock;
    findOne: jest.Mock;
    first: jest.Mock;
  };

  // Table query mocks. db.knex(table) returns the mock for that table, and
  // each is awaited directly (no terminal call), so it is thenable and
  // resolves to the table's `*Result` value.
  let knexMock: jest.Mock;
  let passkeyQuery: {
    select: jest.Mock;
    delete: jest.Mock;
    join: jest.Mock;
    leftJoin: jest.Mock;
    where: jest.Mock;
    andWhere: jest.Mock;
    orderBy: jest.Mock;
    then: jest.Mock;
  };
  let passkeyWrapQuery: typeof passkeyQuery;
  let passkeyResult: unknown;
  let passkeyWrapResult: unknown;
  let securityEvents: { create: jest.Mock };
  let emailQuery: {
    select: jest.Mock;
    where: jest.Mock;
    update: jest.Mock;
    first: jest.Mock;
  };
  let basketService: { getUserToken: jest.Mock; unsubscribeAll: jest.Mock };
  let riskBandsEnabled: boolean;
  let riskBandQuery: {
    select: jest.Mock;
    findOne: jest.Mock;
    patch: jest.Mock;
    where: jest.Mock;
    whereNull: jest.Mock;
    whereNotNull: jest.Mock;
    then: jest.Mock;
  };
  let riskBandPatchResult: number;
  let relayService: { getRelayAccount: jest.Mock };

  const MOCK_UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';
  const MOCK_CREDENTIAL_ID = 'AQIDBAUGBwgJCg';
  const EMAIL_LOCATOR = 'user@example.com';
  const NO_ACCOUNT_LOCATOR = 'nobody@example.com';
  const MOCK_USER = 'admin@mozilla.com';
  const COMPUTED_AT = 1797246000000;
  const NOTIFICATION_EMAIL = 'notify@mozilla.com';
  let db: DeepMocked<DatabaseService>;
  let profileClient: DeepMocked<ProfileClient>;

  const mockAccount = { uid: MOCK_UID, email: EMAIL_LOCATOR } as Account;
  const mockRequest = { headers: {}, ip: '127.0.0.1' } as unknown as Request;

  /**
   * Helper to set the db mock state to return a given account.
   * @param account
   */
  const givenAccount = (account?: Account) => {
    accountQuery.first.mockResolvedValue(account);
    accountQuery.findOne.mockResolvedValue(account);
  };

  beforeEach(async () => {
    eventLogging = createMock<EventLoggingService>();
    emailService = createMock<EmailService>();
    cloudTask = createMock<CloudTasks>();
    notifier = createMock<NotifierService>();

    accountQuery = {
      select: jest.fn().mockReturnThis(),
      innerJoin: jest.fn().mockReturnThis(),
      update: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      findOne: jest.fn(),
      first: jest.fn(),
    };
    profileClient = createMock<ProfileClient>();
    givenAccount(undefined); // default: no account found

    // Deletes resolve to a row count; default both tables to a hit.
    passkeyResult = 2;
    passkeyWrapResult = 1;
    const tableQuery = (result: () => unknown) => ({
      select: jest.fn().mockReturnThis(),
      delete: jest.fn().mockReturnThis(),
      join: jest.fn().mockReturnThis(),
      leftJoin: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      then: jest.fn((resolve, reject) =>
        Promise.resolve().then(result).then(resolve, reject)
      ),
    });
    passkeyQuery = tableQuery(() => passkeyResult);
    passkeyWrapQuery = tableQuery(() => passkeyWrapResult);
    knexMock = jest.fn((table: string) =>
      table === 'passkeyWraps' ? passkeyWrapQuery : passkeyQuery
    );
    securityEvents = { create: jest.fn().mockResolvedValue({}) };
    emailQuery = {
      select: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      update: jest.fn(),
      first: jest.fn(),
    };
    basketService = {
      getUserToken: jest.fn(),
      unsubscribeAll: jest.fn().mockResolvedValue(true),
    };
    riskBandsEnabled = true;
    riskBandPatchResult = 1;
    riskBandQuery = {
      select: jest.fn().mockReturnThis(),
      findOne: jest.fn().mockResolvedValue(undefined),
      patch: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      whereNull: jest.fn().mockReturnThis(),
      whereNotNull: jest.fn().mockReturnThis(),
      then: jest.fn((resolve, reject) =>
        Promise.resolve(riskBandPatchResult).then(resolve, reject)
      ),
    };
    relayService = {
      getRelayAccount: jest.fn().mockResolvedValue({ status: 'disabled' }),
    };

    db = createMock<DatabaseService>({
      account: { query: jest.fn().mockReturnValue(accountQuery) } as any,
      emails: { query: jest.fn().mockReturnValue(emailQuery) } as any,
      knex: knexMock as any,
      securityEvents: securityEvents as any,
      accountRiskBands: {
        query: jest.fn().mockReturnValue(riskBandQuery),
      } as any,
    });

    const stub = (provide: any): Provider => ({ provide, useValue: {} });

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AccountController,
        AccountStateService,
        { provide: EventLoggingService, useValue: eventLogging },
        { provide: EmailService, useValue: emailService },
        { provide: CloudTasksService, useValue: cloudTask },
        { provide: NotifierService, useValue: notifier },
        { provide: MozLoggerService, useValue: createMock<MozLoggerService>() },
        { provide: DatabaseService, useValue: db },
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn((key: string) =>
              key === 'featureFlags'
                ? { accountRiskBands: riskBandsEnabled }
                : 'test'
            ),
          },
        },
        stub(CartManager),
        stub(SubscriptionsService),
        { provide: BasketService, useValue: basketService },
        stub(FirestoreService),
        { provide: ProfileClient, useValue: profileClient },
        stub(FidoMdsService),
        { provide: RelayService, useValue: relayService },
        { provide: Firestore, useValue: {} },
      ],
    }).compile();

    controller = module.get<AccountController>(AccountController);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('accountByEmail', () => {
    const otherAccount = {
      uid: 'a4c3e0b2d8f94f6e9b7d1c2a3e4f5061',
      email: 'other@example.com',
    } as Account;
    let resolveAccountData: jest.SpyInstance;

    beforeEach(() => {
      // Hydration fans out to a dozen tables; this test is about which
      // accounts are looked up, not what hangs off them.
      resolveAccountData = jest
        .spyOn(controller as any, 'resolveAccountData')
        .mockImplementation(async (account) => account);
    });

    it('returns an empty list when neither emails nor accounts match', async () => {
      await expect(
        controller.accountByEmail(NO_ACCOUNT_LOCATOR, 'false', MOCK_USER)
      ).resolves.toEqual([]);
    });

    it('returns the current-email account first and the signup-only account second', async () => {
      accountQuery.first
        .mockResolvedValueOnce(mockAccount)
        .mockResolvedValueOnce(otherAccount);

      await expect(
        controller.accountByEmail(EMAIL_LOCATOR, 'false', MOCK_USER)
      ).resolves.toEqual([mockAccount, otherAccount]);
    });

    it('returns a single account when both lookups resolve to the same uid', async () => {
      // Distinct row objects, as the two queries return in production.
      accountQuery.first
        .mockResolvedValueOnce({ ...mockAccount })
        .mockResolvedValueOnce({ ...mockAccount });

      await expect(
        controller.accountByEmail(EMAIL_LOCATOR, 'false', MOCK_USER)
      ).resolves.toEqual([mockAccount]);
      expect(resolveAccountData).toHaveBeenCalledTimes(1);
    });

    it('rejects when either lookup fails', async () => {
      accountQuery.first
        .mockResolvedValueOnce(mockAccount)
        .mockRejectedValueOnce(new Error('ECONNREFUSED'));

      await expect(
        controller.accountByEmail(EMAIL_LOCATOR, 'false', MOCK_USER)
      ).rejects.toThrow('ECONNREFUSED');
    });

    it('returns the signup-only account when the address is no longer in emails', async () => {
      accountQuery.first
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce(otherAccount);

      await expect(
        controller.accountByEmail(EMAIL_LOCATOR, 'false', MOCK_USER)
      ).resolves.toEqual([otherAccount]);
    });

    it('looks the address up lower-cased in both tables', async () => {
      await controller.accountByEmail('User@Example.com', 'false', MOCK_USER);

      expect(accountQuery.where).toHaveBeenCalledWith(
        'emails.normalizedEmail',
        'user@example.com'
      );
      expect(accountQuery.where).toHaveBeenCalledWith(
        'accounts.normalizedEmail',
        'user@example.com'
      );
    });
  });

  describe('resetAccounts', () => {
    it('logs the resetAccounts admin-panel event', async () => {
      await controller.resetAccounts(
        NO_ACCOUNT_LOCATOR,
        '',
        MOCK_USER,
        mockRequest
      );

      expect(eventLogging.onEvent).toHaveBeenCalledWith(
        EventNames.ResetAccounts
      );
    });

    it('returns a NoAccount result for a locator that resolves to no account', async () => {
      const result = await controller.resetAccounts(
        NO_ACCOUNT_LOCATOR,
        '',
        MOCK_USER,
        mockRequest
      );

      expect(result).toEqual([
        { locator: NO_ACCOUNT_LOCATOR, status: AccountResetStatus.NoAccount },
      ]);
    });

    describe('when the account is found', () => {
      let result: Awaited<ReturnType<AccountController['resetAccounts']>>;

      beforeEach(async () => {
        givenAccount(mockAccount);
        // Static ORM methods the controller calls outside DI.
        jest.spyOn(Account, 'reset').mockResolvedValue(undefined as never);
        jest.spyOn(Email, 'findByUid').mockResolvedValue([]);

        result = await controller.resetAccounts(
          EMAIL_LOCATOR,
          '',
          MOCK_USER,
          mockRequest
        );
      });

      it('resets the account credentials', () => {
        expect(Account.reset).toHaveBeenCalledWith(
          expect.objectContaining({ uid: MOCK_UID })
        );
      });

      it('sends the password-change-required email', () => {
        expect(emailService.sendPasswordChangeRequired).toHaveBeenCalledWith(
          mockAccount
        );
      });

      it('returns a Success result', () => {
        expect(result).toEqual([
          { locator: EMAIL_LOCATOR, status: AccountResetStatus.Success },
        ]);
      });
    });

    it('sends a notification when a notification email is provided', async () => {
      await controller.resetAccounts(
        NO_ACCOUNT_LOCATOR,
        NOTIFICATION_EMAIL,
        MOCK_USER,
        mockRequest
      );

      expect(emailService.sendPasswordResetNotification).toHaveBeenCalledWith(
        NOTIFICATION_EMAIL,
        [{ locator: NO_ACCOUNT_LOCATOR, status: AccountResetStatus.NoAccount }]
      );
    });

    it('does not send a notification when no notification email is provided', async () => {
      await controller.resetAccounts(
        NO_ACCOUNT_LOCATOR,
        '',
        MOCK_USER,
        mockRequest
      );

      expect(emailService.sendPasswordResetNotification).not.toHaveBeenCalled();
    });
  });

  describe('deleteAccounts', () => {
    it('logs the deleteAccounts admin-panel event', async () => {
      await controller.deleteAccounts(NO_ACCOUNT_LOCATOR, MOCK_USER);

      expect(eventLogging.onEvent).toHaveBeenCalledWith(
        EventNames.DeleteAccounts
      );
    });

    it('returns NoAccount for a locator that resolves to no account', async () => {
      const result = await controller.deleteAccounts(
        NO_ACCOUNT_LOCATOR,
        MOCK_USER
      );

      expect(result).toEqual([
        {
          taskName: '',
          locator: NO_ACCOUNT_LOCATOR,
          status: AccountDeleteStatus.NoAccount,
        },
      ]);
    });

    describe('when the account is found', () => {
      let result: Awaited<ReturnType<AccountController['deleteAccounts']>>;

      beforeEach(async () => {
        givenAccount(mockAccount);
        jest
          .spyOn(authDb, 'getAccountCustomerByUid')
          .mockResolvedValue({ stripeCustomerId: 'cus_123' } as never);
        (cloudTask.accountTasks.deleteAccount as jest.Mock).mockResolvedValue(
          'task-123'
        );

        result = await controller.deleteAccounts(EMAIL_LOCATOR, MOCK_USER);
      });

      it('enqueues an account-delete cloud task', () => {
        expect(cloudTask.accountTasks.deleteAccount).toHaveBeenCalledWith(
          expect.objectContaining({ uid: MOCK_UID, customerId: 'cus_123' })
        );
      });

      it('returns a Success result with the task name', () => {
        expect(result).toEqual([
          {
            taskName: 'task-123',
            locator: EMAIL_LOCATOR,
            status: AccountDeleteStatus.Success,
          },
        ]);
      });
    });
  });

  // The update chain resolves to the affected row count.
  const givenAccountUpdated = (rows: number) =>
    accountQuery.where.mockReturnValueOnce(Promise.resolve(rows));

  describe('disableAccount', () => {
    it('sets disabledAt on the account', async () => {
      givenAccountUpdated(1);
      await controller.disableAccount(MOCK_UID, mockRequest);
      expect(accountQuery.update).toHaveBeenCalledWith({
        disabledAt: expect.any(Number),
      });
      expect(accountQuery.where).toHaveBeenCalledWith(
        'uid',
        uuidTransformer.to(MOCK_UID)
      );
    });

    it('revokes every session and token for the account', async () => {
      givenAccountUpdated(1);
      await controller.disableAccount(MOCK_UID, mockRequest);
      expect(db.revokeAccountTokens).toHaveBeenCalledWith(MOCK_UID);
    });

    it('revokes tokens before marking the account disabled', async () => {
      givenAccountUpdated(1);
      await controller.disableAccount(MOCK_UID, mockRequest);
      expect(db.revokeAccountTokens.mock.invocationCallOrder[0]).toBeLessThan(
        accountQuery.update.mock.invocationCallOrder[0]
      );
    });

    it('rejects with the revocation error when revocation fails', async () => {
      givenAccountUpdated(1);
      db.revokeAccountTokens.mockRejectedValue(new Error('oauth db down'));

      await expect(
        controller.disableAccount(MOCK_UID, mockRequest)
      ).rejects.toThrow('oauth db down');
    });

    it('clears the profile cache and notifies attached services', async () => {
      givenAccountUpdated(1);
      await controller.disableAccount(MOCK_UID, mockRequest);
      expect(profileClient.deleteCache).toHaveBeenCalledWith(MOCK_UID);
      expect(notifier.send).toHaveBeenCalledWith({
        event: 'profileDataChange',
        data: { ts: expect.any(Number), uid: MOCK_UID },
      });
    });

    it('records an account.disable security event attributed to the admin request', async () => {
      givenAccountUpdated(1);
      await controller.disableAccount(MOCK_UID, mockRequest);
      expect(db.securityEvents.create).toHaveBeenCalledWith({
        uid: MOCK_UID,
        name: 'account.disable',
        ipAddr: '127.0.0.1',
        ipHmacKey: 'test',
        additionalInfo: { userAgent: undefined, adminPanelAction: true },
      });
    });

    it('returns true when the account was disabled', async () => {
      givenAccountUpdated(1);
      expect(await controller.disableAccount(MOCK_UID, mockRequest)).toBe(true);
    });

    it('still reports success and notifies when the security event write fails', async () => {
      givenAccountUpdated(1);
      (db.securityEvents.create as jest.Mock).mockRejectedValue(
        new Error('events table down')
      );

      expect(await controller.disableAccount(MOCK_UID, mockRequest)).toBe(true);
      expect(notifier.send).toHaveBeenCalledWith({
        event: 'profileDataChange',
        data: { ts: expect.any(Number), uid: MOCK_UID },
      });
      expect(Sentry.captureException).toHaveBeenCalledWith(expect.any(Error), {
        extra: { uid: MOCK_UID, event: 'account.disable' },
      });
    });

    it('still reports success when the profile cache clear fails', async () => {
      givenAccountUpdated(1);
      profileClient.deleteCache.mockRejectedValue(
        new Error('profile server unavailable')
      );
      expect(await controller.disableAccount(MOCK_UID, mockRequest)).toBe(true);
      expect(Sentry.captureException).toHaveBeenCalledWith(expect.any(Error), {
        extra: { uid: MOCK_UID, event: 'account.disable' },
      });
    });

    it('returns false when no account matches the uid', async () => {
      givenAccountUpdated(0);
      expect(await controller.disableAccount(MOCK_UID, mockRequest)).toBe(
        false
      );
    });
  });

  describe('disableAccounts', () => {
    it('logs the disableAccounts admin-panel event', async () => {
      await controller.disableAccounts(
        NO_ACCOUNT_LOCATOR,
        MOCK_USER,
        mockRequest
      );
      expect(eventLogging.onEvent).toHaveBeenCalledWith(
        EventNames.DisableAccounts
      );
    });

    it('disables an account found by email', async () => {
      givenAccount(mockAccount);
      // The email lookup's where() chains; the disable update's where() resolves.
      accountQuery.where
        .mockReturnValueOnce(accountQuery)
        .mockReturnValueOnce(Promise.resolve(1));

      const result = await controller.disableAccounts(
        [EMAIL_LOCATOR],
        MOCK_USER,
        mockRequest
      );

      expect(accountQuery.innerJoin).toHaveBeenCalledWith(
        'emails',
        'emails.uid',
        'accounts.uid'
      );
      expect(db.revokeAccountTokens).toHaveBeenCalledWith(MOCK_UID);
      expect(accountQuery.update).toHaveBeenCalledWith({
        disabledAt: expect.any(Number),
      });
      expect(result).toEqual([
        { locator: EMAIL_LOCATOR, status: AccountDisableStatus.Success },
      ]);
    });

    it('disables an account found by uid and records the security event', async () => {
      givenAccount(mockAccount);
      givenAccountUpdated(1);

      const result = await controller.disableAccounts(
        [MOCK_UID],
        MOCK_USER,
        mockRequest
      );

      expect(accountQuery.findOne).toHaveBeenCalledWith({
        uid: uuidTransformer.to(MOCK_UID),
      });
      expect(db.revokeAccountTokens).toHaveBeenCalledWith(MOCK_UID);
      expect(db.securityEvents.create).toHaveBeenCalledWith(
        expect.objectContaining({ uid: MOCK_UID, name: 'account.disable' })
      );
      expect(result).toEqual([
        { locator: MOCK_UID, status: AccountDisableStatus.Success },
      ]);
    });

    it('sends no email to the user', async () => {
      givenAccount(mockAccount);
      givenAccountUpdated(1);

      await controller.disableAccounts([MOCK_UID], MOCK_USER, mockRequest);

      expect(emailService.sendPasswordChangeRequired).not.toHaveBeenCalled();
      expect(emailService.sendPasswordResetNotification).not.toHaveBeenCalled();
    });

    it('returns NoAccount for a malformed uid without a lookup', async () => {
      const result = await controller.disableAccounts(
        ['not-a-uid'],
        MOCK_USER,
        mockRequest
      );

      expect(accountQuery.findOne).not.toHaveBeenCalled();
      expect(result).toEqual([
        { locator: 'not-a-uid', status: AccountDisableStatus.NoAccount },
      ]);
    });

    it('returns NoAccount for a locator that resolves to no account', async () => {
      const result = await controller.disableAccounts(
        [NO_ACCOUNT_LOCATOR],
        MOCK_USER,
        mockRequest
      );

      expect(db.revokeAccountTokens).not.toHaveBeenCalled();
      expect(result).toEqual([
        { locator: NO_ACCOUNT_LOCATOR, status: AccountDisableStatus.NoAccount },
      ]);
    });

    it('returns Failure for a row whose revocation fails and continues with the next row', async () => {
      givenAccount(mockAccount);
      db.revokeAccountTokens
        .mockRejectedValueOnce(new Error('oauth db down'))
        .mockResolvedValueOnce(undefined as never);
      givenAccountUpdated(1);

      const result = await controller.disableAccounts(
        [MOCK_UID, 'not-a-uid', MOCK_UID],
        MOCK_USER,
        mockRequest
      );

      expect(accountQuery.update).toHaveBeenCalledTimes(1);
      expect(result).toEqual([
        { locator: MOCK_UID, status: AccountDisableStatus.Failure },
        { locator: 'not-a-uid', status: AccountDisableStatus.NoAccount },
        { locator: MOCK_UID, status: AccountDisableStatus.Success },
      ]);
    });

    it('rejects more than 1000 locators', async () => {
      await expect(
        controller.disableAccounts(
          Array(1001).fill(MOCK_UID),
          MOCK_USER,
          mockRequest
        )
      ).rejects.toThrow(
        new BadRequestException('Provide at most 1000 account locators.')
      );
      expect(db.revokeAccountTokens).not.toHaveBeenCalled();
    });
  });

  describe('unverifyEmail', () => {
    it('matches the lowercased address exactly', async () => {
      emailQuery.update.mockResolvedValue(1);
      await controller.unverifyEmail('User@Example.com');
      expect(emailQuery.where).toHaveBeenCalledWith(
        'normalizedEmail',
        'user@example.com'
      );
    });

    it('does not use a like match', async () => {
      emailQuery.update.mockResolvedValue(1);
      await controller.unverifyEmail('user@example.com');
      expect(emailQuery.where.mock.calls.flat()).not.toContain('like');
    });

    it('clears isVerified and verifiedAt', async () => {
      emailQuery.update.mockResolvedValue(1);
      await controller.unverifyEmail(EMAIL_LOCATOR);
      expect(emailQuery.update).toHaveBeenCalledWith({
        isVerified: false,
        verifiedAt: null,
      });
    });

    it('returns true when one email was updated', async () => {
      emailQuery.update.mockResolvedValue(1);
      expect(await controller.unverifyEmail(EMAIL_LOCATOR)).toBe(true);
    });

    it('returns false when no email matches', async () => {
      emailQuery.update.mockResolvedValue(0);
      expect(await controller.unverifyEmail(NO_ACCOUNT_LOCATOR)).toBe(false);
    });
  });

  describe('unlinkAccount', () => {
    let linkedAccountQuery: { delete: jest.Mock; where: jest.Mock };

    beforeEach(() => {
      linkedAccountQuery = {
        delete: jest.fn().mockReturnThis(),
        where: jest.fn().mockResolvedValue(1),
      };
      (db as any).linkedAccounts = {
        query: jest.fn().mockReturnValue(linkedAccountQuery),
      };
    });

    it.each([1, 2, 3])(
      'deletes the link of provider %i',
      async (providerId) => {
        expect(
          await controller.unlinkAccount(MOCK_UID, providerId, MOCK_USER)
        ).toBe(true);
        expect(linkedAccountQuery.where).toHaveBeenCalledWith({
          uid: expect.any(Buffer),
          providerId,
        });
      }
    );

    it('returns false when there was no such link', async () => {
      linkedAccountQuery.where.mockResolvedValue(0);
      expect(await controller.unlinkAccount(MOCK_UID, 3, MOCK_USER)).toBe(
        false
      );
    });

    it.each([undefined, 0, 4, '1'])(
      'refuses the provider %p',
      async (providerId) => {
        await expect(
          controller.unlinkAccount(MOCK_UID, providerId as any, MOCK_USER)
        ).rejects.toThrow('Unknown linked account provider');
        expect(linkedAccountQuery.delete).not.toHaveBeenCalled();
      }
    );
  });

  describe('unsubscribeFromMailingLists', () => {
    const PRIMARY_EMAIL = 'primary@example.com';

    it('returns false when the account is not found', async () => {
      expect(await controller.unsubscribeFromMailingLists(MOCK_UID)).toBe(
        false
      );
      expect(basketService.getUserToken).not.toHaveBeenCalled();
    });

    it('looks up the token once when the primary is the signup email', async () => {
      givenAccount(mockAccount);
      emailQuery.first.mockResolvedValue({ email: EMAIL_LOCATOR });
      basketService.getUserToken.mockResolvedValue('token');

      expect(await controller.unsubscribeFromMailingLists(MOCK_UID)).toBe(true);
      expect(emailQuery.where).toHaveBeenCalledWith(
        expect.objectContaining({ isPrimary: true })
      );
      expect(basketService.getUserToken.mock.calls).toEqual([[EMAIL_LOCATOR]]);
      expect(basketService.unsubscribeAll).toHaveBeenCalledWith('token');
      expect(eventLogging.onEvent).toHaveBeenCalledWith(
        EventNames.UnsubscribeFromMailingLists
      );
    });

    it('uses the signup email when no primary email row exists', async () => {
      givenAccount(mockAccount);
      emailQuery.first.mockResolvedValue(undefined);
      basketService.getUserToken.mockResolvedValue('token');

      expect(await controller.unsubscribeFromMailingLists(MOCK_UID)).toBe(true);
      expect(basketService.getUserToken.mock.calls).toEqual([[EMAIL_LOCATOR]]);
    });

    it('looks up the primary email first after a swap', async () => {
      givenAccount(mockAccount);
      emailQuery.first.mockResolvedValue({ email: PRIMARY_EMAIL });
      basketService.getUserToken.mockResolvedValue('token');

      expect(await controller.unsubscribeFromMailingLists(MOCK_UID)).toBe(true);
      expect(basketService.getUserToken.mock.calls).toEqual([[PRIMARY_EMAIL]]);
      expect(basketService.unsubscribeAll).toHaveBeenCalledWith('token');
    });

    it('falls back to the signup email when the primary has no token', async () => {
      givenAccount(mockAccount);
      emailQuery.first.mockResolvedValue({ email: PRIMARY_EMAIL });
      basketService.getUserToken
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce('token');

      expect(await controller.unsubscribeFromMailingLists(MOCK_UID)).toBe(true);
      expect(basketService.getUserToken.mock.calls).toEqual([
        [PRIMARY_EMAIL],
        [EMAIL_LOCATOR],
      ]);
      expect(basketService.unsubscribeAll).toHaveBeenCalledWith('token');
    });

    it('returns false when neither email has a basket record', async () => {
      givenAccount(mockAccount);
      emailQuery.first.mockResolvedValue({ email: PRIMARY_EMAIL });
      basketService.getUserToken.mockResolvedValue(undefined);

      expect(await controller.unsubscribeFromMailingLists(MOCK_UID)).toBe(
        false
      );
      expect(basketService.getUserToken).toHaveBeenCalledTimes(2);
      expect(basketService.unsubscribeAll).not.toHaveBeenCalled();
      expect(eventLogging.onEvent).not.toHaveBeenCalled();
    });
  });

  describe('enableAccount', () => {
    it('clears disabledAt on the account', async () => {
      givenAccountUpdated(1);
      await controller.enableAccount(MOCK_UID, mockRequest);
      expect(accountQuery.update).toHaveBeenCalledWith({ disabledAt: null });
    });

    it('records an account.enable security event attributed to the admin request', async () => {
      givenAccountUpdated(1);
      await controller.enableAccount(MOCK_UID, mockRequest);
      expect(db.securityEvents.create).toHaveBeenCalledWith({
        uid: MOCK_UID,
        name: 'account.enable',
        ipAddr: '127.0.0.1',
        ipHmacKey: 'test',
        additionalInfo: { userAgent: undefined, adminPanelAction: true },
      });
    });

    it('clears the profile cache and notifies attached services', async () => {
      givenAccountUpdated(1);
      await controller.enableAccount(MOCK_UID, mockRequest);
      expect(profileClient.deleteCache).toHaveBeenCalledWith(MOCK_UID);
      expect(notifier.send).toHaveBeenCalledWith({
        event: 'profileDataChange',
        data: { ts: expect.any(Number), uid: MOCK_UID },
      });
    });

    it('returns true when the account was enabled', async () => {
      givenAccountUpdated(1);
      expect(await controller.enableAccount(MOCK_UID, mockRequest)).toBe(true);
    });

    it('returns false when no account matches the uid', async () => {
      givenAccountUpdated(0);
      expect(await controller.enableAccount(MOCK_UID, mockRequest)).toBe(false);
    });
  });

  describe('removePasskeys', () => {
    it('deletes from the passkeys table scoped to the given uid', async () => {
      await controller.removePasskeys(MOCK_UID);
      expect(knexMock).toHaveBeenCalledWith('passkeys');
      expect(passkeyQuery.delete).toHaveBeenCalled();
      expect(passkeyQuery.where).toHaveBeenCalledWith(
        'uid',
        uuidTransformer.to(MOCK_UID)
      );
    });

    it('returns true when passkeys were removed', async () => {
      expect(await controller.removePasskeys(MOCK_UID)).toBe(true);
    });

    it('logs a remove-passkeys event', async () => {
      await controller.removePasskeys(MOCK_UID);
      expect(eventLogging.onEvent).toHaveBeenCalledWith(
        EventNames.RemovePasskeys
      );
    });

    it('emits a profileDataChange notification when passkeys were removed', async () => {
      await controller.removePasskeys(MOCK_UID);
      expect(notifier.send).toHaveBeenCalledWith({
        event: 'profileDataChange',
        data: { ts: expect.any(Number), uid: MOCK_UID },
      });
    });

    it('returns false when the account has no passkeys', async () => {
      passkeyResult = 0;
      expect(await controller.removePasskeys(MOCK_UID)).toBe(false);
    });

    it('does not notify when the account has no passkeys', async () => {
      passkeyResult = 0;
      await controller.removePasskeys(MOCK_UID);
      expect(notifier.send).not.toHaveBeenCalled();
    });
  });

  describe('removePasskey', () => {
    it('deletes a single passkey scoped to uid and credentialId', async () => {
      await controller.removePasskey(MOCK_UID, MOCK_CREDENTIAL_ID);
      expect(knexMock).toHaveBeenCalledWith('passkeys');
      expect(passkeyQuery.where).toHaveBeenCalledWith(
        'uid',
        uuidTransformer.to(MOCK_UID)
      );
      expect(passkeyQuery.andWhere).toHaveBeenCalledWith(
        'credentialId',
        Buffer.from(MOCK_CREDENTIAL_ID, 'base64url')
      );
    });

    it('returns true when the passkey was removed', async () => {
      expect(await controller.removePasskey(MOCK_UID, MOCK_CREDENTIAL_ID)).toBe(
        true
      );
    });

    it('notifies when the passkey was removed', async () => {
      await controller.removePasskey(MOCK_UID, MOCK_CREDENTIAL_ID);
      expect(notifier.send).toHaveBeenCalledWith({
        event: 'profileDataChange',
        data: { ts: expect.any(Number), uid: MOCK_UID },
      });
    });

    it('returns false and skips notification when no matching passkey exists', async () => {
      passkeyResult = 0;
      expect(await controller.removePasskey(MOCK_UID, MOCK_CREDENTIAL_ID)).toBe(
        false
      );
      expect(notifier.send).not.toHaveBeenCalled();
    });
  });

  describe('removePasskeyWrap', () => {
    it('deletes only the wrap row scoped to uid and credentialId', async () => {
      await controller.removePasskeyWrap(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        mockRequest
      );
      expect(knexMock).toHaveBeenCalledWith('passkeyWraps');
      expect(knexMock).not.toHaveBeenCalledWith('passkeys');
      expect(passkeyWrapQuery.delete).toHaveBeenCalled();
      expect(passkeyWrapQuery.where).toHaveBeenCalledWith(
        'uid',
        uuidTransformer.to(MOCK_UID)
      );
      expect(passkeyWrapQuery.andWhere).toHaveBeenCalledWith(
        'credentialId',
        Buffer.from(MOCK_CREDENTIAL_ID, 'base64url')
      );
    });

    it('logs the admin-panel event', async () => {
      await controller.removePasskeyWrap(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        mockRequest
      );
      expect(eventLogging.onEvent).toHaveBeenCalledWith(
        EventNames.RemovePasskeyWrap
      );
    });

    it('returns true when the wrap was removed', async () => {
      expect(
        await controller.removePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          mockRequest
        )
      ).toBe(true);
    });

    it('records the wrap-deleted security event on delete', async () => {
      await controller.removePasskeyWrap(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        mockRequest
      );
      expect(securityEvents.create).toHaveBeenCalledWith(
        expect.objectContaining({
          uid: MOCK_UID,
          name: 'account.passkey.wrap_deleted',
          additionalInfo: expect.objectContaining({ adminPanelAction: true }),
        })
      );
    });

    it('still returns true when the security event write fails', async () => {
      securityEvents.create.mockRejectedValue(new Error('db down'));
      expect(
        await controller.removePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          mockRequest
        )
      ).toBe(true);
    });

    it('does not send profileDataChange since the passkey is unchanged', async () => {
      await controller.removePasskeyWrap(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        mockRequest
      );
      expect(notifier.send).not.toHaveBeenCalled();
    });

    it('returns false and records no event when no wrap exists', async () => {
      passkeyWrapResult = 0;
      expect(
        await controller.removePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          mockRequest
        )
      ).toBe(false);
      expect(securityEvents.create).not.toHaveBeenCalled();
    });
  });

  describe('recordAdminSecurityEvent', () => {
    const requestFrom = (group: AdminPanelGroup) =>
      ({
        ...mockRequest,
        get: (header: string) =>
          header === USER_GROUP_HEADER ? group : undefined,
      }) as unknown as Request;

    it('requires a feature from the 2FA, bounce or passkey actions', () => {
      expect(
        Reflect.getMetadata(
          FEATURE_KEY,
          AccountController.prototype.recordAdminSecurityEvent
        )
      ).toEqual([
        AdminPanelFeature.Remove2FA,
        AdminPanelFeature.ClearEmailBounces,
        AdminPanelFeature.RemovePasskeys,
      ]);
    });

    it('uses the audit log interceptor', () => {
      expect(
        Reflect.getMetadata(
          '__interceptors__',
          AccountController.prototype.recordAdminSecurityEvent
        )
      ).toContain(AuditLogInterceptor);
    });

    it('rejects a name that the admin panel does not send', async () => {
      await expect(
        controller.recordAdminSecurityEvent(
          MOCK_UID,
          'account.login',
          requestFrom(AdminPanelGroup.AdminProd)
        )
      ).rejects.toThrow(BadRequestException);
      expect(securityEvents.create).not.toHaveBeenCalled();
    });

    it('rejects a name whose feature the group lacks', async () => {
      await expect(
        controller.recordAdminSecurityEvent(
          MOCK_UID,
          'account.passkey.removed',
          requestFrom(AdminPanelGroup.SupportAgentProd)
        )
      ).rejects.toThrow(ForbiddenException);
      expect(securityEvents.create).not.toHaveBeenCalled();
    });

    it.each<[SecurityEventNames, AdminPanelGroup]>([
      ['account.passkey.removed', AdminPanelGroup.AdminProd],
      ['account.two_factor_removed', AdminPanelGroup.SupportAgentProd],
      ['emails.clearBounces', AdminPanelGroup.SupportAgentProd],
    ])('records the %s event for %s', async (name, group) => {
      expect(
        await controller.recordAdminSecurityEvent(
          MOCK_UID,
          name,
          requestFrom(group)
        )
      ).toBe(true);
      expect(securityEvents.create).toHaveBeenCalledTimes(1);
      expect(securityEvents.create).toHaveBeenCalledWith(
        expect.objectContaining({
          uid: MOCK_UID,
          name,
          additionalInfo: expect.objectContaining({ adminPanelAction: true }),
        })
      );
    });
  });

  describe('passkeys', () => {
    const KEYS_CHANGED_AT = 1000;
    // All-zero AAGUID skips the FIDO MDS lookup, which is stubbed out here.
    const passkeyRow = (
      credentialId: string,
      overrides: Partial<{
        prfEnabled: boolean;
        wrapCreatedAt: number | null;
        keysChangedAt: number | null;
        verifierSetAt: number;
      }> = {}
    ) => ({
      name: `key-${credentialId}`,
      credentialId: Buffer.from(credentialId, 'base64url'),
      createdAt: 1,
      lastUsedAt: null,
      aaguid: Buffer.alloc(16),
      backupState: false,
      prfEnabled: true,
      wrapCreatedAt: null,
      keysChangedAt: KEYS_CHANGED_AT,
      verifierSetAt: 1,
      accountCreatedAt: 1,
      ...overrides,
    });
    const wrapRow = (credentialId: string, createdAt = KEYS_CHANGED_AT) =>
      passkeyRow(credentialId, { wrapCreatedAt: createdAt });

    it('marks passwordless sync from the joined wrap per passkey', async () => {
      passkeyResult = [wrapRow('AAAA'), passkeyRow('BBBB')];

      const result = await controller.passkeys(mockAccount);

      expect(
        result.map((p) => [p.credentialId, p.hasPasswordlessSync])
      ).toEqual([
        ['AAAA', true],
        ['BBBB', false],
      ]);
    });

    it('loads passkeys, wraps, and account timestamps in one query', async () => {
      passkeyResult = [wrapRow('AAAA')];

      await controller.passkeys(mockAccount);

      expect(knexMock).toHaveBeenCalledTimes(1);
      expect(passkeyQuery.leftJoin).toHaveBeenCalledWith(
        'passkeyWraps',
        expect.any(Function)
      );
      expect(passkeyQuery.select).toHaveBeenCalledWith(
        'passkeys.name',
        'passkeys.credentialId',
        'passkeys.createdAt',
        'passkeys.lastUsedAt',
        'passkeys.aaguid',
        'passkeys.backupState',
        'passkeys.prfEnabled',
        'passkeyWraps.createdAt as wrapCreatedAt',
        'accounts.keysChangedAt',
        'accounts.verifierSetAt',
        'accounts.createdAt as accountCreatedAt'
      );
    });

    it('falls back to verifierSetAt when keysChangedAt is null', async () => {
      passkeyResult = [
        passkeyRow('AAAA', {
          wrapCreatedAt: 5,
          keysChangedAt: null,
          verifierSetAt: 10,
        }),
      ];

      const [passkey] = await controller.passkeys(mockAccount);

      expect(passkey.passwordlessSyncStale).toBe(true);
    });

    it('flags a wrap sealed before the account keys last changed as stale', async () => {
      passkeyResult = [wrapRow('AAAA', KEYS_CHANGED_AT - 1)];

      const [passkey] = await controller.passkeys(mockAccount);

      expect(passkey.hasPasswordlessSync).toBe(true);
      expect(passkey.passwordlessSyncStale).toBe(true);
    });

    it('does not flag a fresh wrap as stale', async () => {
      passkeyResult = [wrapRow('AAAA')];

      const [passkey] = await controller.passkeys(mockAccount);

      expect(passkey.passwordlessSyncStale).toBe(false);
    });

    it('does not flag a passkey without a wrap as stale', async () => {
      passkeyResult = [passkeyRow('AAAA')];

      const [passkey] = await controller.passkeys(mockAccount);

      expect(passkey.passwordlessSyncStale).toBe(false);
    });

    it('returns an empty list when the account has no passkeys', async () => {
      passkeyResult = [];

      expect(await controller.passkeys(mockAccount)).toEqual([]);
    });

    it('reports passwordless sync when a wrap exists even if prfEnabled is stale', async () => {
      // prfEnabled is written best-effort after an assertion and can lag
      // behind a wrap that was already stored.
      passkeyResult = [
        passkeyRow('AAAA', {
          prfEnabled: false,
          wrapCreatedAt: KEYS_CHANGED_AT,
        }),
      ];

      const [passkey] = await controller.passkeys(mockAccount);

      expect(passkey.hasPasswordlessSync).toBe(true);
    });

    it('does not expose wrap data beyond the two flags', async () => {
      passkeyResult = [wrapRow('AAAA')];

      const [passkey] = await controller.passkeys(mockAccount);

      expect(Object.keys(passkey).sort()).toEqual([
        'aaguid',
        'authenticatorName',
        'backupState',
        'createdAt',
        'credentialId',
        'hasPasswordlessSync',
        'lastUsedAt',
        'name',
        'passwordlessSyncStale',
        'prfEnabled',
      ]);
    });
  });

  describe('riskBand', () => {
    const row = {
      band: 'high',
      breakdown: [
        {
          key: 'attacker_domain',
          points: 50,
          source: 'fraud_bot_findings',
          time: '2026-12-14T10:00:00Z',
        },
      ],
      computedAt: COMPUTED_AT,
      overriddenAt: null,
      overrideBy: null,
    };

    it('returns the row for a group with ViewRiskBand', async () => {
      riskBandQuery.findOne.mockResolvedValue(row);

      expect(
        await controller.riskBand(mockAccount, AdminPanelGroup.SupportAgentProd)
      ).toEqual(row);
      expect(riskBandQuery.findOne).toHaveBeenCalledWith({
        uid: uuidTransformer.to(MOCK_UID),
      });
    });

    it('returns null when the account has no row', async () => {
      expect(
        await controller.riskBand(mockAccount, AdminPanelGroup.SupportAgentProd)
      ).toBeNull();
    });

    it('returns undefined without querying when the flag is off', async () => {
      riskBandsEnabled = false;

      expect(
        await controller.riskBand(mockAccount, AdminPanelGroup.SupportAgentProd)
      ).toBeUndefined();
      expect(riskBandQuery.findOne).not.toHaveBeenCalled();
    });

    it('returns undefined without querying for a group without ViewRiskBand', async () => {
      expect(
        await controller.riskBand(mockAccount, AdminPanelGroup.ReadOnlyProd)
      ).toBeUndefined();
      expect(riskBandQuery.findOne).not.toHaveBeenCalled();
    });

    it('returns undefined and reports to Sentry when the lookup fails', async () => {
      const err = new Error('ER_NO_SUCH_TABLE');
      riskBandQuery.findOne.mockRejectedValue(err);

      expect(
        await controller.riskBand(mockAccount, AdminPanelGroup.SupportAgentProd)
      ).toBeUndefined();
      expect(Sentry.captureException).toHaveBeenCalledWith(err);
    });
  });

  describe.each([
    {
      handler: 'setRiskBandOverride' as const,
      call: () =>
        controller.setRiskBandOverride(MOCK_UID, COMPUTED_AT, MOCK_USER),
      event: EventNames.SetRiskBandOverride,
    },
    {
      handler: 'removeRiskBandOverride' as const,
      call: () => controller.removeRiskBandOverride(MOCK_UID),
      event: EventNames.RemoveRiskBandOverride,
    },
  ])('$handler', ({ handler, call, event }) => {
    it('requires OverrideRiskBand and uses the audit log', () => {
      const method = AccountController.prototype[handler];
      expect(Reflect.getMetadata(FEATURE_KEY, method)).toEqual([
        AdminPanelFeature.OverrideRiskBand,
      ]);
      expect(Reflect.getMetadata('__interceptors__', method)).toContain(
        AuditLogInterceptor
      );
    });

    it('logs the event when a row changed', async () => {
      expect(await call()).toBe(true);
      expect(eventLogging.onEvent).toHaveBeenCalledWith(event);
    });

    it('returns false without logging the event when no row changed', async () => {
      riskBandPatchResult = 0;

      expect(await call()).toBe(false);
      expect(eventLogging.onEvent).not.toHaveBeenCalled();
    });

    it('rejects when the update fails', async () => {
      riskBandQuery.then.mockImplementation((resolve, reject) =>
        Promise.reject(new Error('ECONNREFUSED')).then(resolve, reject)
      );

      await expect(call()).rejects.toThrow('ECONNREFUSED');
      expect(eventLogging.onEvent).not.toHaveBeenCalled();
    });

    it('throws NotFound when the flag is off', async () => {
      riskBandsEnabled = false;

      await expect(call()).rejects.toThrow(NotFoundException);
      expect(riskBandQuery.patch).not.toHaveBeenCalled();
    });
  });

  describe('setRiskBandOverride', () => {
    it('records when and by whom', async () => {
      jest.spyOn(Date, 'now').mockReturnValue(1234);

      await controller.setRiskBandOverride(MOCK_UID, COMPUTED_AT, MOCK_USER);

      expect(riskBandQuery.patch).toHaveBeenCalledWith({
        overriddenAt: 1234,
        overrideBy: MOCK_USER,
      });
    });

    it('updates only the reviewed, un-overridden band', async () => {
      await controller.setRiskBandOverride(MOCK_UID, COMPUTED_AT, MOCK_USER);

      expect(riskBandQuery.where).toHaveBeenCalledWith(
        'uid',
        uuidTransformer.to(MOCK_UID)
      );
      expect(riskBandQuery.where).toHaveBeenCalledWith(
        'computedAt',
        COMPUTED_AT
      );
      expect(riskBandQuery.whereNull).toHaveBeenCalledWith('overriddenAt');
    });
  });

  describe('removeRiskBandOverride', () => {
    it('clears both override columns on an overridden row', async () => {
      await controller.removeRiskBandOverride(MOCK_UID);

      expect(riskBandQuery.patch).toHaveBeenCalledWith({
        overriddenAt: null,
        overrideBy: null,
      });
      expect(riskBandQuery.whereNotNull).toHaveBeenCalledWith('overriddenAt');
    });
  });

  describe('relay', () => {
    const MOCK_RELAY_ACCOUNT = {
      status: 'found' as const,
      totalMasks: 14,
      tier: 'phone' as const,
    };

    it('returns the Relay account for the uid', async () => {
      relayService.getRelayAccount.mockResolvedValue(MOCK_RELAY_ACCOUNT);

      await expect(controller.relay(mockAccount)).resolves.toEqual(
        MOCK_RELAY_ACCOUNT
      );
    });

    it('looks the account up by uid', async () => {
      await controller.relay(mockAccount);

      expect(relayService.getRelayAccount).toHaveBeenCalledWith(MOCK_UID);
    });

    it('passes a disabled result through unchanged', async () => {
      relayService.getRelayAccount.mockResolvedValue({ status: 'disabled' });

      await expect(controller.relay(mockAccount)).resolves.toEqual({
        status: 'disabled',
      });
    });
  });
});
