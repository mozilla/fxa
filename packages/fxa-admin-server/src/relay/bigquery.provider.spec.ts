/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Test, TestingModule } from '@nestjs/testing';
import { MockConfig, mockConfigOverrides } from '../mocks';
import { BigQueryRelayProvider, RelayRow } from './bigquery.provider';

const mockQuery = jest.fn();

jest.mock('@google-cloud/bigquery', () => ({
  BigQuery: jest.fn().mockImplementation(() => ({ query: mockQuery })),
}));

const MOCK_UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';
const CONNECTION_ID = 'moz-fx-relay-prod.US.relay-bq-connection-prod';

const FULL_ROW: RelayRow = {
  date_joined: { value: '2026-01-15T00:00:00.000Z' },
  is_active: true,
  random_masks: 11,
  domain_masks: 3,
  forwarded_count: 482,
  blocked_count: 97,
  replied_count: 6,
  has_phone_mask: true,
  subscriptions: 'premium-relay,relay-phones',
};

const relayConfig = (overrides = {}) => ({
  bigQuery: { projectId: 'moz-fx-fxa-prod', connectionId: CONNECTION_ID },
  subscriptionCapabilities: {
    unlimited: ['premium-relay'],
    phone: ['relay-phones'],
    vpn: ['guardian_vpn'],
  },
  ...overrides,
});

describe('BigQueryRelayProvider', () => {
  let provider: BigQueryRelayProvider;

  const build = async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MockConfig, BigQueryRelayProvider],
    }).compile();
    return module.get<BigQueryRelayProvider>(BigQueryRelayProvider);
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    mockConfigOverrides['relay'] = relayConfig();
    mockQuery.mockResolvedValue([[FULL_ROW]]);
    provider = await build();
  });

  afterEach(() => {
    delete mockConfigOverrides['relay'];
  });

  describe('uid handling', () => {
    it.each([
      ["'; DROP TABLE auth_user; --", 'an injection attempt'],
      ['F9416CE3703E4916A4CD6B1E665A3F1A', 'uppercase hex'],
      ['f9416ce3', 'a short uid'],
      ['', 'an empty uid'],
    ])('rejects %j (%s)', async (uid) => {
      await expect(provider.getRelayAccount(uid)).rejects.toThrow(
        'Relay lookup requires a 32 character hex FxA uid'
      );
    });

    it('does not reach BigQuery when the uid is rejected', async () => {
      await expect(provider.getRelayAccount('bogus')).rejects.toThrow();

      expect(mockQuery).not.toHaveBeenCalled();
    });

    it('embeds the uid in the Postgres statement', async () => {
      await provider.getRelayAccount(MOCK_UID);

      expect(mockQuery.mock.calls[0][0].query).toContain(
        `s.uid = '${MOCK_UID}'`
      );
    });

    it('queries through the configured connection', async () => {
      await provider.getRelayAccount(MOCK_UID);

      expect(mockQuery.mock.calls[0][0].query).toContain(
        `EXTERNAL_QUERY('${CONNECTION_ID}'`
      );
    });
  });

  it('throws when no connection is configured', async () => {
    mockConfigOverrides['relay'] = relayConfig({
      bigQuery: { projectId: '', connectionId: '' },
    });
    provider = await build();

    await expect(provider.getRelayAccount(MOCK_UID)).rejects.toThrow(
      'relay.bigQuery.connectionId is unset'
    );
  });

  it('returns null when the user has no Relay account', async () => {
    mockQuery.mockResolvedValue([[]]);

    await expect(provider.getRelayAccount(MOCK_UID)).resolves.toBeNull();
  });

  it('propagates a BigQuery failure so RelayService can report it', async () => {
    mockQuery.mockRejectedValue(new Error('Access Denied: Connection'));

    await expect(provider.getRelayAccount(MOCK_UID)).rejects.toThrow(
      'Access Denied: Connection'
    );
  });

  describe('mapping', () => {
    it('maps a full row onto account details', async () => {
      await expect(provider.getRelayAccount(MOCK_UID)).resolves.toEqual({
        createdAt: new Date('2026-01-15T00:00:00.000Z').getTime(),
        state: 'active',
        totalMasks: 14,
        randomMasks: 11,
        domainMasks: 3,
        forwardedCount: 482,
        blockedCount: 97,
        repliedCount: 6,
        tier: 'phone',
        hasPhoneMask: true,
      });
    });

    it('totals masks across the random and domain tables', async () => {
      mockQuery.mockResolvedValue([
        [{ ...FULL_ROW, random_masks: 4, domain_masks: 2 }],
      ]);

      await expect(provider.getRelayAccount(MOCK_UID)).resolves.toMatchObject({
        totalMasks: 6,
      });
    });

    it('coerces counts returned as strings', async () => {
      mockQuery.mockResolvedValue([
        [{ ...FULL_ROW, random_masks: '11', forwarded_count: '482' }],
      ]);

      await expect(provider.getRelayAccount(MOCK_UID)).resolves.toMatchObject({
        randomMasks: 11,
        forwardedCount: 482,
      });
    });

    it('reports an inactive user as disabled', async () => {
      mockQuery.mockResolvedValue([[{ ...FULL_ROW, is_active: false }]]);

      await expect(provider.getRelayAccount(MOCK_UID)).resolves.toMatchObject({
        state: 'disabled',
      });
    });

    it('leaves createdAt absent when the row has no join date', async () => {
      mockQuery.mockResolvedValue([[{ ...FULL_ROW, date_joined: null }]]);

      await expect(provider.getRelayAccount(MOCK_UID)).resolves.toMatchObject({
        createdAt: undefined,
      });
    });
  });

  describe('tier', () => {
    const tierFor = async (subscriptions: string, is_active = true) => {
      mockQuery.mockResolvedValue([
        [{ ...FULL_ROW, subscriptions, is_active }],
      ]);
      const details = await provider.getRelayAccount(MOCK_UID);
      return details?.tier;
    };

    it('reports free without a premium capability', async () => {
      await expect(tierFor('')).resolves.toBe('free');
    });

    it('reports email with premium alone', async () => {
      await expect(tierFor('premium-relay')).resolves.toBe('email');
    });

    it('reports phone with premium and phones', async () => {
      await expect(tierFor('premium-relay,relay-phones')).resolves.toBe(
        'phone'
      );
    });

    it('reports bundle with premium, phones and vpn', async () => {
      await expect(
        tierFor('premium-relay,relay-phones,guardian_vpn')
      ).resolves.toBe('bundle');
    });

    it('reports free for an inactive user holding premium', async () => {
      await expect(tierFor('premium-relay', false)).resolves.toBe('free');
    });

    it('ignores capabilities Relay does not map to a tier', async () => {
      await expect(tierFor('some-other-subscription')).resolves.toBe('free');
    });
  });

  describe('malformed capability config', () => {
    const withCapabilities = async (subscriptionCapabilities: unknown) => {
      mockConfigOverrides['relay'] = relayConfig({ subscriptionCapabilities });
      provider = await build();
      return provider.getRelayAccount(MOCK_UID);
    };

    it('names every missing capability key', async () => {
      await expect(withCapabilities({})).rejects.toThrow(
        'relay.subscriptionCapabilities needs an array for: unlimited, phone, vpn'
      );
    });

    it('names only the key that is missing', async () => {
      await expect(
        withCapabilities({ unlimited: ['premium-relay'], vpn: [] })
      ).rejects.toThrow(
        'relay.subscriptionCapabilities needs an array for: phone'
      );
    });

    it('rejects a key holding a bare string rather than an array', async () => {
      await expect(
        withCapabilities({
          unlimited: 'premium-relay',
          phone: [],
          vpn: [],
        })
      ).rejects.toThrow(
        'relay.subscriptionCapabilities needs an array for: unlimited'
      );
    });
  });
});
