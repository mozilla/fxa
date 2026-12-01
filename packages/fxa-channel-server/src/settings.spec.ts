import { loadSettings } from './settings';

describe('loadSettings', () => {
  const original = { ...process.env };

  beforeEach(() => {
    for (const key of Object.keys(process.env)) {
      if (key.startsWith('PAIR_')) delete process.env[key];
    }
  });

  afterEach(() => {
    process.env = { ...original };
  });

  it('returns the defaults when no PAIR_ variable is set', () => {
    expect(loadSettings()).toEqual({
      hostname: '0.0.0.0',
      port: 8000,
      max_channel_connections: 3,
      conn_lifespan: 300,
      client_timeout: 60,
      heartbeat_interval: 5,
      max_exchanges: 10,
      max_data: 0,
      resume_window: 60,
      resume_buffer: 10,
      debug: false,
      verbose: false,
      mmdb_loc: 'mmdb/latest/GeoLite2-City.mmdb',
      statsd_host: 'localhost:8125',
      trusted_proxy_list: '',
      human_logs: false,
      default_lang: 'en',
      metric_name: 'channelserver',
      sentry_dsn: '',
      sentry_env: 'local',
    });
  });

  it.each([
    { env: 'PAIR_HOSTNAME', key: 'hostname', value: '127.0.0.1' },
    { env: 'PAIR_MMDB_LOC', key: 'mmdb_loc', value: '/db/city.mmdb' },
    { env: 'PAIR_STATSD_HOST', key: 'statsd_host', value: 'statsd:9125' },
    {
      env: 'PAIR_TRUSTED_PROXY_LIST',
      key: 'trusted_proxy_list',
      value: '192.0.2.0/24',
    },
    { env: 'PAIR_DEFAULT_LANG', key: 'default_lang', value: 'fr' },
    { env: 'PAIR_METRIC_NAME', key: 'metric_name', value: 'pairing' },
    { env: 'PAIR_SENTRY_DSN', key: 'sentry_dsn', value: 'YOUR_DSN_HERE' },
    { env: 'PAIR_SENTRY_ENV', key: 'sentry_env', value: 'stage' },
  ] as const)('reads the string $key from $env', ({ env, key, value }) => {
    process.env[env] = value;
    expect(loadSettings()[key]).toBe(value);
  });

  it.each([
    { env: 'PAIR_PORT', key: 'port' },
    { env: 'PAIR_MAX_CHANNEL_CONNECTIONS', key: 'max_channel_connections' },
    { env: 'PAIR_CONN_LIFESPAN', key: 'conn_lifespan' },
    { env: 'PAIR_CLIENT_TIMEOUT', key: 'client_timeout' },
    { env: 'PAIR_HEARTBEAT_INTERVAL', key: 'heartbeat_interval' },
    { env: 'PAIR_MAX_EXCHANGES', key: 'max_exchanges' },
    { env: 'PAIR_MAX_DATA', key: 'max_data' },
    { env: 'PAIR_RESUME_WINDOW', key: 'resume_window' },
    { env: 'PAIR_RESUME_BUFFER', key: 'resume_buffer' },
  ] as const)('reads the number $key from $env', ({ env, key }) => {
    process.env[env] = '4242';
    expect(loadSettings()[key]).toBe(4242);
  });

  it('keeps the default for a number that does not parse', () => {
    process.env.PAIR_PORT = 'eighty';
    expect(loadSettings().port).toBe(8000);
  });

  it.each([
    { env: 'PAIR_DEBUG', key: 'debug' },
    { env: 'PAIR_VERBOSE', key: 'verbose' },
    { env: 'PAIR_HUMAN_LOGS', key: 'human_logs' },
  ] as const)('reads the flag $key from $env', ({ env, key }) => {
    process.env[env] = 'true';
    expect(loadSettings()[key]).toBe(true);
  });

  it.each([
    { value: 'true', expected: true },
    { value: '1', expected: true },
    { value: 'false', expected: false },
    { value: '0', expected: false },
    { value: 'yes', expected: false },
  ])('reads the flag value "$value" as $expected', ({ value, expected }) => {
    process.env.PAIR_DEBUG = value;
    expect(loadSettings().debug).toBe(expected);
  });
});
