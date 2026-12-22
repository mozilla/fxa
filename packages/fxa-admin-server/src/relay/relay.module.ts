/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Module, Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BigQueryRelayProvider } from './bigquery.provider';
import { RELAY_PROVIDER, StubRelayProvider } from './relay.provider';
import { RelayService } from './relay.service';

/**
 * Selects the Relay data source: a configured connection selects BigQuery,
 * and development with no connection gets the stub.
 *
 * Anything else yields null, which RelayService reports as disabled. Relay is
 * one section of an account page that has to keep working, so a missing or
 * half-finished Relay config must never prevent the server from starting.
 */
export const RelayProviderFactory: Provider = {
  provide: RELAY_PROVIDER,
  useFactory: (configService: ConfigService) => {
    if (configService.get('relay')?.bigQuery?.connectionId) {
      return new BigQueryRelayProvider(configService);
    }

    return configService.get('env') === 'development'
      ? new StubRelayProvider(configService)
      : null;
  },
  inject: [ConfigService],
};

@Module({
  providers: [RelayService, RelayProviderFactory],
  exports: [RelayService],
})
export class RelayModule {}
