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
  });

  it('selects BigQuery when a connection is configured', async () => {
    mockConfigOverrides['relay'] = {
      bigQuery: { projectId: '', connectionId: 'proj.US.relay-bq-conn' },
    };

    await expect(resolve()).resolves.toBeInstanceOf(BigQueryRelayProvider);
  });

  it('falls back to the stub when no connection is configured', async () => {
    mockConfigOverrides['relay'] = {
      bigQuery: { projectId: '', connectionId: '' },
    };

    await expect(resolve()).resolves.toBeInstanceOf(StubRelayProvider);
  });

  it('falls back to the stub when the relay config is absent', async () => {
    mockConfigOverrides['relay'] = undefined;

    await expect(resolve()).resolves.toBeInstanceOf(StubRelayProvider);
  });
});
