/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RelayAccountDto } from '../types';

/** The detail fields of a Relay account, without the lookup status. */
export type RelayAccountDetails = Omit<RelayAccountDto, 'status'>;

export const RELAY_PROVIDER = 'RELAY_PROVIDER';

/**
 * A source of Relay account data.
 *
 * Implementations take a raw FxA uid. Relay stores it as 32 character
 * lowercase hex in socialaccount_socialaccount.uid, so it joins directly
 * against the Relay database with no hashing step.
 */
export interface RelayProvider {
  getRelayAccount(uid: string): Promise<RelayAccountDetails | null>;
}

/**
 * uid that reports no Relay account. Every other uid gets fixture details, so
 * a freshly seeded local account shows a populated section without having to
 * match a magic value.
 */
export const STUB_NO_RELAY_UID = '00000000000000000000000000000000';

const STUB_RELAY_ACCOUNT: RelayAccountDetails = {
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

/**
 * Fixture provider used until the BigQuery connection is built. Both UI
 * states are reachable locally: STUB_NO_RELAY_UID reports no Relay account,
 * anything else returns details.
 */
@Injectable()
export class StubRelayProvider implements RelayProvider {
  constructor(protected readonly configService: ConfigService) {}

  async getRelayAccount(uid: string): Promise<RelayAccountDetails | null> {
    // These details are invented. Outside development they would reach support
    // staff as real account data, so fail instead and let RelayService report
    // the section as unavailable.
    if (this.configService.get('env') !== 'development') {
      throw new Error(
        'StubRelayProvider serves fixture data and is development only. ' +
          'Disable featureFlags.relay.enabled, or configure a real Relay provider.'
      );
    }

    return uid === STUB_NO_RELAY_UID ? null : { ...STUB_RELAY_ACCOUNT };
  }
}
