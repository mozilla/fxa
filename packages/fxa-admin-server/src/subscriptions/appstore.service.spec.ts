/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Provider } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { MockConfig, MockLogService, MockMetricsFactory } from '../mocks';
import {
  AppStoreHelperService,
  AppStorePurchaseManagerService,
  AppStoreService,
} from './appstore.service';
import { FirestoreFactory } from '../backend/firestore.service';

describe('AppStoreHelperService', () => {
  let service: AppStoreHelperService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AppStoreHelperService,
        MockConfig,
        MockLogService,
        MockMetricsFactory,
      ],
    }).compile();

    service = module.get<AppStoreHelperService>(AppStoreHelperService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

describe('PurchaseManagerService', () => {
  let service: AppStorePurchaseManagerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AppStorePurchaseManagerService,
        AppStoreHelperService,
        MockConfig,
        MockLogService,
        MockMetricsFactory,
        FirestoreFactory,
      ],
    }).compile();

    service = module.get<AppStorePurchaseManagerService>(
      AppStorePurchaseManagerService
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

describe('App Store Service', () => {
  let service: AppStoreService;

  const mockQueryCurrentSubscriptionPurchases = jest.fn();
  const MockPurchaseManagerService: Provider = {
    provide: AppStorePurchaseManagerService,
    useFactory: () => {
      return {
        queryCurrentSubscriptionPurchases:
          mockQueryCurrentSubscriptionPurchases,
      };
    },
  };

  beforeEach(async () => {
    mockQueryCurrentSubscriptionPurchases.mockClear();
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppStoreService, MockPurchaseManagerService],
    }).compile();

    service = module.get<AppStoreService>(AppStoreService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call purchase manager', async () => {
    await service.getSubscriptions('uid-123');
    expect(mockQueryCurrentSubscriptionPurchases).toHaveBeenCalledWith(
      'uid-123'
    );
  });
});
