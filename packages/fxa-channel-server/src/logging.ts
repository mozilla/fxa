import mozlog from 'mozlog';

export type Logger = Record<
  'debug' | 'info' | 'warn' | 'error',
  (type: string, fields?: unknown) => void
>;

export function createLogger(human: boolean): Logger {
  return mozlog({
    app: 'fxa-channel-server',
    level: 'debug',
    fmt: human ? 'pretty' : 'heka',
  })(undefined) as Logger;
}
