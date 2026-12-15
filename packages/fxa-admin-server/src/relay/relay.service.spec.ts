/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Provider } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import {
  logger,
  MockConfig,
  mockConfigOverrides,
  MockLogService,
} from '../mocks';
import {
  RELAY_PROVIDER,
  RelayAccountDetails,
  RelayProvider,
} from './relay.provider';
import { RelayService } from './relay.service';

jest.mock('@sentry/node');

const RELAY_FLAG = 'featureFlags.relay.enabled';
const MOCK_UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';

const MOCK_DETAILS: RelayAccountDetails = {
  createdAt: 1700000000000,
  state: 'active',
  totalMasks: 14,
  randomMasks: 11,
  domainMasks: 3,
  forwardedCount: 482,
  blockedCount: 97,
  repliedCount: 6,
  tier: 'phone',
  hasPhoneMask: true,
};

describe('RelayService', () => {
  let service: RelayService;

  const mockGetRelayAccount = jest.fn() as jest.MockedFunction<
    RelayProvider['getRelayAccount']
  >;
  const MockRelayProvider: Provider = {
    provide: RELAY_PROVIDER,
    useValue: { getRelayAccount: mockGetRelayAccount },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    mockConfigOverrides[RELAY_FLAG] = true;

    const module: TestingModule = await Test.createTestingModule({
      providers: [MockConfig, MockLogService, MockRelayProvider, RelayService],
    }).compile();

    service = module.get<RelayService>(RelayService);
  });

  afterEach(() => {
    delete mockConfigOverrides[RELAY_FLAG];
  });

  it('reports disabled when the Relay feature flag is off', async () => {
    mockConfigOverrides[RELAY_FLAG] = false;

    await expect(service.getRelayAccount(MOCK_UID)).resolves.toEqual({
      status: 'disabled',
    });
  });

  it('does not query the provider when the Relay feature flag is disabled', async () => {
    mockConfigOverrides[RELAY_FLAG] = false;

    await service.getRelayAccount(MOCK_UID);

    expect(mockGetRelayAccount).not.toHaveBeenCalled();
  });

  it('reports disabled when no provider was configured', async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MockConfig,
        MockLogService,
        { provide: RELAY_PROVIDER, useValue: null },
        RelayService,
      ],
    }).compile();

    await expect(
      module.get<RelayService>(RelayService).getRelayAccount(MOCK_UID)
    ).resolves.toEqual({ status: 'disabled' });
  });

  it('returns the account details with a found status', async () => {
    mockGetRelayAccount.mockResolvedValue(MOCK_DETAILS);

    await expect(service.getRelayAccount(MOCK_UID)).resolves.toEqual({
      status: 'found',
      ...MOCK_DETAILS,
    });
  });

  it('queries the provider with the raw uid', async () => {
    mockGetRelayAccount.mockResolvedValue(MOCK_DETAILS);

    await service.getRelayAccount(MOCK_UID);

    expect(mockGetRelayAccount).toHaveBeenCalledWith(MOCK_UID);
  });

  it('returns a none status when the user has no Relay account', async () => {
    mockGetRelayAccount.mockResolvedValue(null);

    await expect(service.getRelayAccount(MOCK_UID)).resolves.toEqual({
      status: 'none',
    });
  });

  it('returns an error status when the provider fails', async () => {
    mockGetRelayAccount.mockRejectedValue(new Error('ECONNREFUSED'));

    await expect(service.getRelayAccount(MOCK_UID)).resolves.toEqual({
      status: 'error',
    });
  });

  it('logs the failure when the provider fails', async () => {
    const err = new Error('ECONNREFUSED');
    mockGetRelayAccount.mockRejectedValue(err);

    await service.getRelayAccount(MOCK_UID);

    expect(logger.error).toHaveBeenCalledWith('getRelayAccount', { err });
  });

  it('keeps the uid out of the failure log', async () => {
    mockGetRelayAccount.mockRejectedValue(new Error('ECONNREFUSED'));

    await service.getRelayAccount(MOCK_UID);

    expect(JSON.stringify(logger.error.mock.calls)).not.toContain(MOCK_UID);
  });
});
