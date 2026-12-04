/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Test, TestingModule } from '@nestjs/testing';
import { AppleIapClient } from './apple-iap.client';
import {
  AppleIapClientBundleError,
  AppleIapMissingCredentialsError,
  AppleIapServiceUnavailableError,
} from './apple-iap.error';
import {
  AppStoreError,
  Environment,
  StatusResponse,
} from 'app-store-server-api';
import {
  AppleIapClientConfig,
  MockAppleIapClientConfig,
} from './apple-iap.client.config';
import assert from 'assert';
import { StatsDService, type StatsD } from '@fxa/shared/metrics/statsd';
import { faker } from '@faker-js/faker';

jest.mock('app-store-server-api', () => {
  const actual = jest.requireActual('app-store-server-api');
  return {
    Environment: actual.Environment,
    AppStoreError: actual.AppStoreError,
    AppStoreServerAPI: jest.fn().mockImplementation(() => ({
      getSubscriptionStatuses: jest.fn(),
    })),
  };
});

describe('AppleIapClient', () => {
  let appleIapClient: AppleIapClient;
  let appleIapClientConfig: AppleIapClientConfig;
  let mockStatsd: jest.Mocked<Pick<StatsD, 'increment' | 'timing'>>;

  beforeEach(async () => {
    mockStatsd = { increment: jest.fn(), timing: jest.fn() };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: AppleIapClientConfig,
          useValue: {
            ...MockAppleIapClientConfig,
            credentials: [
              {
                key: faker.string.uuid(),
                keyId: faker.string.uuid(),
                issuerId: faker.string.uuid(),
                bundleId: faker.string.uuid(),
              },
            ],
          },
        },
        { provide: StatsDService, useValue: mockStatsd },
        AppleIapClient,
      ],
    }).compile();

    appleIapClient = module.get(AppleIapClient);
    appleIapClientConfig = module.get(AppleIapClientConfig);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('getSubscriptionStatuses', () => {
    it('should return subscription status', async () => {
      const mockTransactionId = faker.string.uuid();
      const mockStatusResponse = {
        environment: Environment.Sandbox,
      } as StatusResponse;
      const mockApiInstance = appleIapClient.appStoreServerApiClients
        .values()
        .next().value;
      assert(mockApiInstance);

      jest
        .spyOn(mockApiInstance, 'getSubscriptionStatuses')
        .mockResolvedValue(mockStatusResponse);

      const result = await appleIapClient.getSubscriptionStatuses(
        appleIapClientConfig.credentials[0].bundleId,
        mockTransactionId
      );

      expect(result).toEqual(mockStatusResponse);
      expect(mockApiInstance.getSubscriptionStatuses).toHaveBeenCalledWith(
        mockTransactionId
      );
    });

    // Apple reports internal errors in the 5xxxxxx range — 5000001 is the one
    // it marks retryable, 5000000 is not — and rate limiting as 4290000.
    it.each([
      {
        description: 'a retryable internal error',
        errorCode: 5000001,
        errorMessage: 'An unknown error occurred. Please try again.',
      },
      {
        description: 'an internal error Apple does not mark retryable',
        errorCode: 5000000,
        errorMessage: 'An unknown error occurred.',
      },
      {
        description: 'rate limiting',
        errorCode: 4290000,
        errorMessage: 'Rate limit exceeded.',
      },
    ])(
      'throws AppleIapServiceUnavailableError for $description',
      async ({ errorCode, errorMessage }) => {
        const mockApiInstance = appleIapClient.appStoreServerApiClients
          .values()
          .next().value;
        assert(mockApiInstance);

        jest
          .spyOn(mockApiInstance, 'getSubscriptionStatuses')
          .mockRejectedValue(new AppStoreError(errorCode, errorMessage));

        await expect(
          appleIapClient.getSubscriptionStatuses(
            appleIapClientConfig.credentials[0].bundleId,
            faker.string.uuid()
          )
        ).rejects.toThrow(AppleIapServiceUnavailableError);
      }
    );

    it('throws AppleIapClientBundleError for an App Store error Apple does not want retried', async () => {
      const mockApiInstance = appleIapClient.appStoreServerApiClients
        .values()
        .next().value;
      assert(mockApiInstance);

      jest.spyOn(mockApiInstance, 'getSubscriptionStatuses').mockRejectedValue(
        // 4000006 InvalidTransactionIdError — a caller bug, not a retry.
        new AppStoreError(4000006, 'Invalid transaction id.')
      );

      await expect(
        appleIapClient.getSubscriptionStatuses(
          appleIapClientConfig.credentials[0].bundleId,
          faker.string.uuid()
        )
      ).rejects.toThrow(AppleIapClientBundleError);
    });

    it('should throw AppleIapMissingCredentialsError if no credentials exist for bundleId', async () => {
      const mockTransactionId = faker.string.uuid();
      const mockBundleId = faker.string.uuid();

      await expect(
        appleIapClient.getSubscriptionStatuses(mockBundleId, mockTransactionId)
      ).rejects.toThrow(AppleIapMissingCredentialsError);
    });

    it('does not count a call when no credentials exist for the bundleId', async () => {
      await expect(
        appleIapClient.getSubscriptionStatuses('unknown.bundle', 'txn')
      ).rejects.toThrow(AppleIapMissingCredentialsError);

      expect(mockStatsd.increment).not.toHaveBeenCalled();
      expect(mockStatsd.timing).not.toHaveBeenCalled();
    });

    it('counts a successful call', async () => {
      const mockApiInstance = appleIapClient.appStoreServerApiClients
        .values()
        .next().value;
      assert(mockApiInstance);
      jest
        .spyOn(mockApiInstance, 'getSubscriptionStatuses')
        .mockResolvedValue({} as StatusResponse);

      await appleIapClient.getSubscriptionStatuses(
        appleIapClientConfig.credentials[0].bundleId,
        'txn'
      );

      expect(mockStatsd.increment).toHaveBeenCalledTimes(1);
      expect(mockStatsd.increment).toHaveBeenCalledWith('apple_iap_call', {
        error: 'false',
        reason: 'success',
      });
      expect(mockStatsd.timing).toHaveBeenCalledTimes(1);
      expect(mockStatsd.timing).toHaveBeenCalledWith(
        'apple_iap_request',
        expect.any(Number),
        { error: 'false' }
      );
    });

    it.each([
      { errorCode: 4040010, error: 'false', reason: 'not_found' },
      { errorCode: 4000006, error: 'false', reason: 'invalid_token' },
      { errorCode: 5000000, error: 'true', reason: 'unavailable' },
      { errorCode: 4000001, error: 'true', reason: 'unknown' },
    ])(
      'counts App Store error $errorCode as error=$error, reason=$reason',
      async ({ errorCode, error, reason }) => {
        const mockApiInstance = appleIapClient.appStoreServerApiClients
          .values()
          .next().value;
        assert(mockApiInstance);
        jest
          .spyOn(mockApiInstance, 'getSubscriptionStatuses')
          .mockRejectedValue(new AppStoreError(errorCode, 'App Store error'));

        await expect(
          appleIapClient.getSubscriptionStatuses(
            appleIapClientConfig.credentials[0].bundleId,
            'txn'
          )
        ).rejects.toThrow();

        expect(mockStatsd.increment).toHaveBeenCalledTimes(1);
        expect(mockStatsd.increment).toHaveBeenCalledWith('apple_iap_call', {
          error,
          reason,
        });
        expect(mockStatsd.timing).toHaveBeenCalledTimes(1);
        expect(mockStatsd.timing).toHaveBeenCalledWith(
          'apple_iap_request',
          expect.any(Number),
          { error }
        );
      }
    );
  });
});
