const PREFIX = 'PAIR';

export interface Settings {
  /** Address the server listens on. */
  hostname: string;
  /** Port the server listens on. */
  port: number;
  /** Max participants in one channel. */
  max_channel_connections: number;
  /** Seconds a connection may stay open. */
  conn_lifespan: number;
  /** Seconds a connection may go without a message or pong. */
  client_timeout: number;
  /** Seconds between pings, and between sweeps for expired drops. */
  heartbeat_interval: number;
  /** Max messages through a channel before it is closed (0 for no limit). */
  max_exchanges: number;
  /** Max bytes through a channel before it is closed (0 for no limit). */
  max_data: number;
  /** Seconds a dropped participant may resume (0 disables resume). */
  resume_window: number;
  /** Max messages held for a dropped participant. */
  resume_buffer: number;
  /** Enables /__drop__/{channel}. Never set this in production. */
  debug: boolean;
  /** Currently unused. */
  verbose: boolean;
  /** Path of the MaxMind GeoIP city database. */
  mmdb_loc: string;
  /** StatsD address, as `host:port`. */
  statsd_host: string;
  /**
   * Comma separated addresses and CIDR ranges of proxies whose
   * X-Forwarded-For header is believed, besides the private networks.
   */
  trusted_proxy_list: string;
  /** Log in mozlog's pretty format instead of heka JSON. */
  human_logs: boolean;
  /** Language for place names when Accept-Language offers none we have. */
  default_lang: string;
  /** Prefix of every StatsD metric. */
  metric_name: string;
  /** Sentry DSN. Errors are not reported when it is empty. */
  sentry_dsn: string;
  /** Environment name reported to Sentry. */
  sentry_env: string;
}

const DEFAULTS: Settings = {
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
};

function envStr(key: string): string | undefined {
  return process.env[`${PREFIX}_${key.toUpperCase()}`];
}

function envNum(key: string): number | undefined {
  const v = envStr(key);
  if (v === undefined) return undefined;
  const n = Number(v);
  return Number.isNaN(n) ? undefined : n;
}

function envBool(key: string): boolean | undefined {
  const v = envStr(key);
  if (v === undefined) return undefined;
  return v === 'true' || v === '1';
}

export function loadSettings(): Settings {
  return {
    hostname: envStr('hostname') ?? DEFAULTS.hostname,
    port: envNum('port') ?? DEFAULTS.port,
    max_channel_connections:
      envNum('max_channel_connections') ?? DEFAULTS.max_channel_connections,
    conn_lifespan: envNum('conn_lifespan') ?? DEFAULTS.conn_lifespan,
    client_timeout: envNum('client_timeout') ?? DEFAULTS.client_timeout,
    heartbeat_interval:
      envNum('heartbeat_interval') ?? DEFAULTS.heartbeat_interval,
    max_exchanges: envNum('max_exchanges') ?? DEFAULTS.max_exchanges,
    max_data: envNum('max_data') ?? DEFAULTS.max_data,
    resume_window: envNum('resume_window') ?? DEFAULTS.resume_window,
    resume_buffer: envNum('resume_buffer') ?? DEFAULTS.resume_buffer,
    debug: envBool('debug') ?? DEFAULTS.debug,
    verbose: envBool('verbose') ?? DEFAULTS.verbose,
    mmdb_loc: envStr('mmdb_loc') ?? DEFAULTS.mmdb_loc,
    statsd_host: envStr('statsd_host') ?? DEFAULTS.statsd_host,
    trusted_proxy_list:
      envStr('trusted_proxy_list') ?? DEFAULTS.trusted_proxy_list,
    human_logs: envBool('human_logs') ?? DEFAULTS.human_logs,
    default_lang: envStr('default_lang') ?? DEFAULTS.default_lang,
    metric_name: envStr('metric_name') ?? DEFAULTS.metric_name,
    sentry_dsn: envStr('sentry_dsn') ?? DEFAULTS.sentry_dsn,
    sentry_env: envStr('sentry_env') ?? DEFAULTS.sentry_env,
  };
}
