/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Test, TestingModule } from '@nestjs/testing';
import { MockConfig, mockConfigOverrides } from '../mocks';
import { BigQueryRelayProvider } from './bigquery.provider';
import { RelayProviderFactory } from './relay.module';
import { RELAY_PROVIDER, StubRelayProvider } from './relay.provider';

jest.mock('@google-cloud/bigquery', () => ({
  BigQuery: jest.fn().mockImplementation(() => ({ query: jest.fn() })),
}));

describe('RelayProviderFactory', () => {
  const resolve = async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MockConfig, RelayProviderFactory],
    }).compile();
    return module.get(RELAY_PROVIDER);
  };

  afterEach(() => {
    delete mockConfigOverrides['relay'];
    delete mockConfigOverrides['featureFlags.relay.enabled'];
    delete mockConfigOverrides['env'];
  });

  it('starts without a provider when the feature is on with no connection', async () => {
    mockConfigOverrides['relay'] = { bigQuery: { connectionId: '' } };
    mockConfigOverrides['featureFlags.relay.enabled'] = true;
    mockConfigOverrides['env'] = 'production';

    await expect(resolve()).resolves.toBeNull();
  });

  it('falls back to the stub in development', async () => {
    mockConfigOverrides['relay'] = { bigQuery: { connectionId: '' } };
    mockConfigOverrides['env'] = 'development';

    await expect(resolve()).resolves.toBeInstanceOf(StubRelayProvider);
  });

  it('does not serve the stub outside development', async () => {
    mockConfigOverrides['relay'] = { bigQuery: { connectionId: '' } };
    mockConfigOverrides['env'] = 'production';

    await expect(resolve()).resolves.not.toBeInstanceOf(StubRelayProvider);
  });

  it('selects BigQuery when a connection is configured', async () => {
    mockConfigOverrides['relay'] = {
      bigQuery: { projectId: '', connectionId: 'proj.US.relay-bq-conn' },
    };

    await expect(resolve()).resolves.toBeInstanceOf(BigQueryRelayProvider);
  });

  it('resolves without a provider when the relay config is absent', async () => {
    mockConfigOverrides['relay'] = undefined;

    await expect(resolve()).resolves.toBeNull();
  });

  it('resolves rather than throwing however Relay is configured', async () => {
    for (const relay of [undefined, {}, { bigQuery: {} }]) {
      mockConfigOverrides['relay'] = relay;

      await expect(resolve()).resolves.not.toThrow();
    }
  });
});
