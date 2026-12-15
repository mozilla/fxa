/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Module, Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BigQueryRelayProvider } from './bigquery.provider';
import { RELAY_PROVIDER, StubRelayProvider } from './relay.provider';
import { RelayService } from './relay.service';

/**
 * Selects the Relay data source. A configured connection selects BigQuery;
 * without one the stub stands in, and the stub refuses to serve fixtures
 * outside development. An environment that enables the feature but forgets
 * the connection therefore reports the section as unavailable rather than
 * showing invented data.
 */
export const RelayProviderFactory: Provider = {
  provide: RELAY_PROVIDER,
  useFactory: (configService: ConfigService) =>
    configService.get('relay')?.bigQuery?.connectionId
      ? new BigQueryRelayProvider(configService)
      : new StubRelayProvider(configService),
  inject: [ConfigService],
};

@Module({
  providers: [RelayService, RelayProviderFactory],
  exports: [RelayService],
})
export class RelayModule {}
