/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as Sentry from '@sentry/node';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MozLoggerService } from '@fxa/shared/mozlog';
import { RelayAccountDto } from '../types';
import { RELAY_PROVIDER, RelayProvider } from './relay.provider';

/**
 * Reads a user's Firefox Relay account details.
 */
@Injectable()
export class RelayService {
  /** Indicates Relay should be queried for account details. */
  protected get isRelayEnabled() {
    return this.configService.get('featureFlags.relay.enabled');
  }

  constructor(
    protected readonly configService: ConfigService,
    protected readonly logger: MozLoggerService,
    @Inject(RELAY_PROVIDER) protected readonly provider: RelayProvider | null
  ) {}

  /**
   * Provides Relay account details for a given account id.
   *
   * Resolves rather than rejects on provider failure: this runs inside the
   * account lookup's Promise.all, where a rejection would fail the whole
   * lookup and leave support staff with no account page at all.
   *
   * @returns a result whose status distinguishes disabled, found, none and
   *          error. A disabled result means no data source was reached.
   */
  async getRelayAccount(uid: string): Promise<RelayAccountDto> {
    if (!this.isRelayEnabled || !this.provider) {
      return { status: 'disabled' };
    }

    try {
      const details = await this.provider.getRelayAccount(uid);
      if (!details) {
        return { status: 'none' };
      }
      return { status: 'found', ...details };
    } catch (err) {
      this.logger.error('getRelayAccount', { err });
      Sentry.captureException(err);
      return { status: 'error' };
    }
  }
}
