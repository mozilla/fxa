/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { BigQuery } from '@google-cloud/bigquery';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RelayTier } from '../types';
import { RelayAccountDetails, RelayProvider } from './relay.provider';

/**
 * Relay stores the FxA uid as 32 character lowercase hex. The uid reaches the
 * inner Postgres statement by interpolation, which EXTERNAL_QUERY gives no way
 * to parameterize, so anything outside this shape is rejected before it is
 * embedded.
 */
const FXA_UID = /^[0-9a-f]{32}$/;

const TIER_CAPABILITY_KEYS = ['unlimited', 'phone', 'vpn'] as const;

type TierCapabilities = Record<(typeof TIER_CAPABILITY_KEYS)[number], string[]>;

/** Shape of a row returned by relayAccountSql. */
export interface RelayRow {
  date_joined?: { value: string } | string | null;
  is_active?: boolean | null;
  random_masks?: number | string | null;
  domain_masks?: number | string | null;
  forwarded_count?: number | string | null;
  blocked_count?: number | string | null;
  replied_count?: number | string | null;
  has_phone_mask?: boolean | null;
  subscriptions?: string | null;
}

/**
 * Reads one Relay account from Relay's Postgres.
 *
 * Mask totals and counters are split across the random and custom-domain mask
 * tables, so each is summed over both. Subscriptions arrive as a comma joined
 * string because EXTERNAL_QUERY's mapping of Postgres arrays is less
 * predictable than text.
 */
const relayAccountSql = (uid: string) => `
  SELECT
    u.date_joined,
    u.is_active,
    r.mask_count AS random_masks,
    d.mask_count AS domain_masks,
    r.forwarded + d.forwarded AS forwarded_count,
    r.blocked + d.blocked AS blocked_count,
    r.replied + d.replied AS replied_count,
    (pn.user_id IS NOT NULL) AS has_phone_mask,
    COALESCE((
      SELECT string_agg(sub, ',')
      FROM jsonb_array_elements_text(
        COALESCE(s.extra_data::jsonb -> 'subscriptions', '[]'::jsonb)
      ) AS sub
    ), '') AS subscriptions
  FROM socialaccount_socialaccount s
  JOIN auth_user u ON u.id = s.user_id
  LEFT JOIN LATERAL (
    SELECT
      COUNT(*) AS mask_count,
      COALESCE(SUM(num_forwarded), 0) AS forwarded,
      COALESCE(SUM(num_blocked), 0) AS blocked,
      COALESCE(SUM(num_replied), 0) AS replied
    FROM emails_relayaddress ra WHERE ra.user_id = s.user_id
  ) r ON TRUE
  LEFT JOIN LATERAL (
    SELECT
      COUNT(*) AS mask_count,
      COALESCE(SUM(num_forwarded), 0) AS forwarded,
      COALESCE(SUM(num_blocked), 0) AS blocked,
      COALESCE(SUM(num_replied), 0) AS replied
    FROM emails_domainaddress da WHERE da.user_id = s.user_id
  ) d ON TRUE
  LEFT JOIN phones_relaynumber pn ON pn.user_id = s.user_id
  WHERE s.provider = 'fxa' AND s.uid = '${uid}'
`;

const toNumber = (value?: number | string | null) =>
  value == null ? undefined : Number(value);

const toTimestamp = (value: RelayRow['date_joined']) => {
  if (value == null) {
    return undefined;
  }
  const iso = typeof value === 'string' ? value : value.value;
  const parsed = new Date(iso).getTime();
  return Number.isNaN(parsed) ? undefined : parsed;
};

@Injectable()
export class BigQueryRelayProvider implements RelayProvider {
  protected readonly bigQuery: BigQuery;

  constructor(protected readonly configService: ConfigService) {
    const { projectId } = this.config.bigQuery;
    this.bigQuery = new BigQuery(projectId ? { projectId } : {});
  }

  protected get config() {
    return this.configService.get('relay');
  }

  /**
   * The capability lists arrive as one opaque JSON object, so convict cannot
   * check its keys. Without this a missing or misspelled key surfaces as a
   * TypeError from tier derivation rather than as a config problem.
   */
  protected get capabilities(): TierCapabilities {
    const configured = this.config?.subscriptionCapabilities ?? {};
    const missing = TIER_CAPABILITY_KEYS.filter(
      (key) => !Array.isArray(configured[key])
    );

    if (missing.length > 0) {
      throw new Error(
        `relay.subscriptionCapabilities needs an array for: ${missing.join(
          ', '
        )}`
      );
    }

    return configured;
  }

  async getRelayAccount(uid: string): Promise<RelayAccountDetails | null> {
    if (!FXA_UID.test(uid)) {
      throw new Error('Relay lookup requires a 32 character hex FxA uid');
    }

    const { connectionId } = this.config.bigQuery;
    if (!connectionId) {
      throw new Error(
        'relay.bigQuery.connectionId is unset, so Relay cannot be queried'
      );
    }

    // The inner statement is a Postgres string literal to BigQuery, so it is
    // wrapped in triple quotes rather than passed as a parameter.
    const [rows] = await this.bigQuery.query({
      query: `SELECT * FROM EXTERNAL_QUERY('${connectionId}', """${relayAccountSql(
        uid
      )}""")`,
    });

    return rows.length === 0 ? null : this.toDetails(rows[0]);
  }

  protected toDetails(row: RelayRow): RelayAccountDetails {
    const randomMasks = toNumber(row.random_masks);
    const domainMasks = toNumber(row.domain_masks);
    const totalMasks =
      randomMasks === undefined && domainMasks === undefined
        ? undefined
        : (randomMasks ?? 0) + (domainMasks ?? 0);

    return {
      createdAt: toTimestamp(row.date_joined),
      state: row.is_active ? 'active' : 'disabled',
      totalMasks,
      randomMasks,
      domainMasks,
      forwardedCount: toNumber(row.forwarded_count),
      blockedCount: toNumber(row.blocked_count),
      repliedCount: toNumber(row.replied_count),
      tier: this.toTier(row.subscriptions, row.is_active ?? false),
      hasPhoneMask: row.has_phone_mask ?? undefined,
    };
  }

  /**
   * Mirrors Profile.plan in fx-private-relay, minus the waffle flag and
   * premium-email-domain overrides that live only in Relay's own process. A
   * user holding either of those reads one tier lower here than in Relay.
   */
  protected toTier(
    subscriptions: string | null | undefined,
    isActive: boolean
  ) {
    const held = new Set((subscriptions ?? '').split(',').filter(Boolean));
    const { unlimited, phone, vpn } = this.capabilities;
    const holdsAny = (capabilities: string[]) =>
      capabilities.some((capability) => held.has(capability));

    if (!isActive || !holdsAny(unlimited)) {
      return 'free' as RelayTier;
    }
    if (!holdsAny(phone)) {
      return 'email' as RelayTier;
    }
    return (holdsAny(vpn) ? 'bundle' : 'phone') as RelayTier;
  }
}
