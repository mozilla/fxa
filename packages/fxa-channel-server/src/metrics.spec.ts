import StatsD from 'hot-shots';

import type { Logger } from './logging';
import { createMetrics } from './metrics';
import { loadSettings } from './settings';

jest.mock('hot-shots', () => jest.fn());

const MockStatsD = StatsD as unknown as jest.Mock;

describe('createMetrics', () => {
  let log: jest.Mocked<Logger>;

  beforeEach(() => {
    MockStatsD.mockClear();
    log = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };
  });

  function options(statsd_host: string) {
    createMetrics(
      { ...loadSettings(), statsd_host, metric_name: 'pairing' },
      log
    );
    return MockStatsD.mock.calls[0][0];
  }

  it('connects to the host and port in statsd_host', () => {
    expect(options('statsd.example:9125')).toMatchObject({
      host: 'statsd.example',
      port: 9125,
    });
  });

  it('defaults to port 8125 when statsd_host names only a host', () => {
    expect(options('statsd.example')).toMatchObject({
      host: 'statsd.example',
      port: 8125,
    });
  });

  it('defaults to localhost when statsd_host is empty', () => {
    expect(options('')).toMatchObject({ host: 'localhost', port: 8125 });
  });

  it('prefixes every metric with metric_name', () => {
    expect(options('localhost:8125').prefix).toBe('pairing.');
  });

  it('logs a StatsD error instead of throwing', () => {
    const err = new Error('ECONNREFUSED');
    options('localhost:8125').errorHandler(err);
    expect(log.warn).toHaveBeenCalledWith('statsd.error', { err });
  });
});
