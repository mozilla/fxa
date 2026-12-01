import { Test, TestingModule } from '@nestjs/testing';
import { GoogleIapClient } from './google-iap.client';
import {
  GoogleIapClientUnknownError,
  GoogleIapSubscriptionNotFoundError,
} from './google-iap.error';
import { StatsDService, type StatsD } from '@fxa/shared/metrics/statsd';
import { MockGoogleIapClientConfigProvider } from './google-iap.client.config';
import { faker } from '@faker-js/faker';

jest.mock('@googleapis/androidpublisher', () => ({
  androidpublisher: jest.fn().mockReturnValue({
    purchases: {
      subscriptions: {
        get: jest.fn(),
      },
    },
  }),
  auth: {
    GoogleAuth: jest.fn(),
  },
}));

describe('GoogleIapClient', () => {
  let googleIapClient: GoogleIapClient;
  let mockStatsd: jest.Mocked<Pick<StatsD, 'increment' | 'timing'>>;

  beforeEach(async () => {
    mockStatsd = { increment: jest.fn(), timing: jest.fn() };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MockGoogleIapClientConfigProvider,
        { provide: StatsDService, useValue: mockStatsd },
        GoogleIapClient,
      ],
    }).compile();

    googleIapClient = module.get(GoogleIapClient);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('getSubscription', () => {
    it('should return subscription data', async () => {
      const mockPackageName = faker.string.uuid();
      const mockSku = faker.string.uuid();
      const mockPurchaseToken = faker.string.uuid();
      const mockResponseData = {
        kind: 'androidpublisher#subscriptionPurchase',
      };

      jest
        .spyOn(
          googleIapClient.playDeveloperApiClient.purchases.subscriptions as any,
          'get'
        )
        .mockResolvedValue({ data: mockResponseData });

      const result = await googleIapClient.getSubscription(
        mockPackageName,
        mockSku,
        mockPurchaseToken
      );

      expect(result).toEqual(mockResponseData);
      expect(
        googleIapClient.playDeveloperApiClient.purchases.subscriptions.get
      ).toHaveBeenCalledWith({
        packageName: mockPackageName,
        subscriptionId: mockSku,
        token: mockPurchaseToken,
      });
    });

    it('should throw GoogleIapClientUnknownError on failure', async () => {
      const mockPackageName = faker.string.uuid();
      const mockSku = faker.string.uuid();
      const mockPurchaseToken = faker.string.uuid();
      const error = new Error('Google API error');

      jest
        .spyOn(
          googleIapClient.playDeveloperApiClient.purchases.subscriptions as any,
          'get'
        )
        .mockRejectedValue(error);

      await expect(
        googleIapClient.getSubscription(
          mockPackageName,
          mockSku,
          mockPurchaseToken
        )
      ).rejects.toThrow(new GoogleIapClientUnknownError(error));
    });

    it('throws GoogleIapSubscriptionNotFoundError on a 404', async () => {
      jest
        .spyOn(
          googleIapClient.playDeveloperApiClient.purchases.subscriptions as any,
          'get'
        )
        .mockRejectedValue(
          Object.assign(new Error('Not found'), { code: 404 })
        );

      await expect(
        googleIapClient.getSubscription('pkg', 'sku', 'token')
      ).rejects.toBeInstanceOf(GoogleIapSubscriptionNotFoundError);
    });

    it('counts a successful call', async () => {
      jest
        .spyOn(
          googleIapClient.playDeveloperApiClient.purchases.subscriptions as any,
          'get'
        )
        .mockResolvedValue({ data: {} });

      await googleIapClient.getSubscription('pkg', 'sku', 'token');

      expect(mockStatsd.increment).toHaveBeenCalledTimes(1);
      expect(mockStatsd.increment).toHaveBeenCalledWith('google_iap_call', {
        error: 'false',
        reason: 'success',
      });
      expect(mockStatsd.timing).toHaveBeenCalledTimes(1);
      expect(mockStatsd.timing).toHaveBeenCalledWith(
        'google_iap_request',
        expect.any(Number),
        { error: 'false' }
      );
    });

    it.each([
      { code: 404, error: 'false', reason: 'not_found' },
      { code: 410, error: 'false', reason: 'invalid_token' },
      { code: 503, error: 'true', reason: 'unavailable' },
      { code: undefined, error: 'true', reason: 'unknown' },
    ])(
      'counts a failed call with code $code as error=$error, reason=$reason',
      async ({ code, error, reason }) => {
        jest
          .spyOn(
            googleIapClient.playDeveloperApiClient.purchases
              .subscriptions as any,
            'get'
          )
          .mockRejectedValue(Object.assign(new Error('Google API'), { code }));

        await expect(
          googleIapClient.getSubscription('pkg', 'sku', 'token')
        ).rejects.toThrow();

        expect(mockStatsd.increment).toHaveBeenCalledTimes(1);
        expect(mockStatsd.increment).toHaveBeenCalledWith('google_iap_call', {
          error,
          reason,
        });
        expect(mockStatsd.timing).toHaveBeenCalledTimes(1);
        expect(mockStatsd.timing).toHaveBeenCalledWith(
          'google_iap_request',
          expect.any(Number),
          { error }
        );
      }
    );
  });
});
