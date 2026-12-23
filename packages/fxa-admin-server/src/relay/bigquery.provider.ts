/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { BigQuery } from '@google-cloud/bigquery';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RelayTier } from '../types';
import { RelayAccountDetails, RelayProvider } from './relay.provider';

// EXTERNAL_QUERY gives no way to parameterize the inner Postgres statement, so
// the uid is interpolated and anything outside Relay's 32 character lowercase
// hex shape is rejected first.
const FXA_UID = /^[0-9a-f]{32}$/;

type TierCapabilities = Record<'unlimited' | 'phone' | 'vpn', string[]>;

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

// Masks live in two tables, random and custom-domain, so every count is summed
// over both. Subscriptions come back comma joined because EXTERNAL_QUERY maps
// Postgres arrays less predictably than text.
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

  /** Validated at boot by the relay-subscription-capabilities convict format. */
  protected get capabilities(): TierCapabilities {
    return this.config.subscriptionCapabilities;
  }

  async getRelayAccount(uid: string): Promise<RelayAccountDetails | null> {
    if (!FXA_UID.test(uid)) {
      throw new Error('Relay lookup requires a 32 character hex FxA uid');
    }

    const { connectionId, timeoutMs } = this.config.bigQuery;
    if (!connectionId) {
      throw new Error(
        'relay.bigQuery.connectionId is unset, so Relay cannot be queried'
      );
    }

    // The inner statement is a Postgres string literal to BigQuery, so it is
    // wrapped in triple quotes rather than passed as a parameter.
    const query = `SELECT * FROM EXTERNAL_QUERY('${connectionId}', """${relayAccountSql(
      uid
    )}""")`;

    const [rows] = await this.runQuery(query, timeoutMs);

    return rows.length === 0 ? null : this.toDetails(rows[0]);
  }

  /**
   * jobTimeoutMs stops the job inside BigQuery, but the client still polls for
   * the result, so the race is what actually bounds the time an account lookup
   * spends here. Either way the rejection reaches RelayService as status
   * 'error'.
   */
  protected async runQuery(query: string, timeoutMs: number) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const expired = new Promise<never>((_, reject) => {
      timer = setTimeout(
        () => reject(new Error(`Relay lookup exceeded ${timeoutMs}ms`)),
        timeoutMs
      );
    });

    try {
      return await Promise.race([
        this.bigQuery.query({ query, jobTimeoutMs: timeoutMs }),
        expired,
      ]);
    } finally {
      clearTimeout(timer);
    }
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
  ): RelayTier {
    const held = new Set((subscriptions ?? '').split(',').filter(Boolean));
    const { unlimited, phone, vpn } = this.capabilities;
    const holdsAny = (capabilities: string[]) =>
      capabilities.some((capability) => held.has(capability));

    if (!isActive || !holdsAny(unlimited)) {
      return 'free';
    }
    if (!holdsAny(phone)) {
      return 'email';
    }
    return holdsAny(vpn) ? 'bundle' : 'phone';
  }
}
