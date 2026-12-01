import mozlog from 'mozlog';

import { createLogger } from './logging';

const mockLogger = { debug: jest.fn(), info: jest.fn() };
const mockFactory = jest.fn(() => mockLogger);
jest.mock('mozlog', () => jest.fn(() => mockFactory));

const mockMozlog = mozlog as unknown as jest.Mock;

describe('createLogger', () => {
  beforeEach(() => {
    mockMozlog.mockClear();
  });

  it('logs heka JSON by default', () => {
    createLogger(false);
    expect(mockMozlog).toHaveBeenCalledWith({
      app: 'fxa-channel-server',
      level: 'debug',
      fmt: 'heka',
    });
  });

  it('logs in the pretty format for human_logs', () => {
    createLogger(true);
    expect(mockMozlog).toHaveBeenCalledWith({
      app: 'fxa-channel-server',
      level: 'debug',
      fmt: 'pretty',
    });
  });

  it('returns the mozlog logger', () => {
    expect(createLogger(false)).toBe(mockLogger);
  });
});
