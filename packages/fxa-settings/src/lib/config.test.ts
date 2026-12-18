/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import config, {
  getDefault,
  readConfigMeta,
  decode,
  reset,
  update,
} from './config';

beforeEach(reset);

describe('readConfigMeta', () => {
  it('throws an error when the meta tag element cannot be found', () => {
    expect(() =>
      readConfigMeta(() => {
        return null;
      })
    ).toThrowError('<meta name="fxa-config"> is missing');
  });

  it('throws an error when the content of the meta tag is not decodable', () => {
    expect(() =>
      readConfigMeta(() => {
        return {
          getAttribute() {
            return null;
          },
        };
      })
    ).toThrowError();
  });

  it('merges the returned meta tag content value with the config', () => {
    const data = {
      widow: 'marches',
    };

    readConfigMeta(() => {
      return {
        getAttribute() {
          return encodeURIComponent(JSON.stringify(data));
        },
      };
    });

    expect((config as any).widow).toBeDefined();
    expect((config as any).widow).toStrictEqual(data.widow);
  });

  it('keeps the auth state machine flags and replaces the flow list whole', () => {
    update({ featureFlags: { authStateMachineFlows: ['reset', 'signup'] } });
    const featureFlags = {
      authStateMachineFlows: ['signin'],
      authStateMachineUrlOverride: true,
    };

    readConfigMeta(() => {
      return {
        getAttribute() {
          return encodeURIComponent(JSON.stringify({ featureFlags }));
        },
      };
    });

    expect(config.featureFlags?.authStateMachineFlows).toStrictEqual([
      'signin',
    ]);
    expect(config.featureFlags?.authStateMachineUrlOverride).toBe(true);
  });
});

describe('getDefault', () => {
  it('turns the auth state machine flows and the URL override off', () => {
    expect(getDefault().featureFlags).toMatchObject({
      authStateMachineFlows: [],
      authStateMachineUrlOverride: false,
    });
  });
});

describe('decode', () => {
  it('converts a JSON-stringified, URI-encoded string to a proper object', () => {
    const data = {
      decimated: 'dreams',
    };

    const encodedData = encodeURIComponent(JSON.stringify(data));
    const decodedData = decode(encodedData);

    expect(decodedData).toStrictEqual(data);
  });

  describe('development', () => {
    beforeAll(() => {
      Object.defineProperty(process.env, 'NODE_ENV', { value: 'development' });
      window.console.warn = jest.fn();
    });

    it('warns when server config is missing', () => {
      decode(null);
      expect(window.console.warn).toHaveBeenCalledWith(
        'fxa-settings is missing server config'
      );
    });

    it('warns when an invalid server config is supplied', () => {
      decode('thou shalt not decode');
      expect(window.console.warn).toHaveBeenCalledWith(
        'fxa-settings server config is invalid'
      );
    });
  });

  describe('production', () => {
    beforeAll(() => {
      Object.defineProperty(process.env, 'NODE_ENV', { value: 'production' });
    });

    it('warns when server config is missing', () => {
      expect(() => decode(null)).toThrowError('Configuration is empty');
    });

    it('warns when an invalid server config is supplied', () => {
      const decodingValue = 'not gonna happen';
      expect(() => decode(decodingValue)).toThrowError(
        `Invalid configuration "${decodingValue}": ${decodingValue}`
      );
    });
  });
});

describe('update', () => {
  it('recursively updates the config', () => {
    expect(config.sentry.dsn).toBeDefined();
    const oldSentryDsn = config.sentry.dsn;

    const newData = {
      sentry: {
        dsn: 'http://sentry-rulez.net',
      },
    };
    update(newData);

    expect(config.sentry.dsn).not.toStrictEqual(oldSentryDsn);
    expect(config.sentry.dsn).toStrictEqual(newData.sentry.dsn);
  });

  it('can update existing items', () => {
    expect(config.version).toStrictEqual('');

    const newData = {
      version: '0.1.0',
    };
    update(newData);

    expect(config.version).toStrictEqual(newData.version);
  });
});

describe('reset', () => {
  it('resets to the default config values', () => {
    const initialConfig = getDefault();
    expect(config).toStrictEqual(initialConfig);

    const newSentryDsn = 'http://sentry-rulez.net';
    update({ sentry: { dsn: newSentryDsn } });
    expect(config.sentry.dsn).toStrictEqual(newSentryDsn);

    reset();
    expect(config.sentry.dsn).not.toStrictEqual(newSentryDsn);
    expect(config).toStrictEqual(initialConfig);
  });

  it('removes any keys that are not in the default config', () => {
    expect(config.version).toStrictEqual('');

    const newData = {
      version: '0.1.0',
    };
    update(newData);
    expect(config.version).toStrictEqual('0.1.0');

    reset();
    expect(config.version).toStrictEqual('');
  });
});

describe('passkeys', () => {
  it('can parse passkeys.maxPerUser from server config', () => {
    const data = {
      passkeys: {
        maxPerUser: 5,
      },
    };

    readConfigMeta(() => {
      return {
        getAttribute() {
          return encodeURIComponent(JSON.stringify(data));
        },
      };
    });

    expect(config.passkeys).toBeDefined();
    expect(config.passkeys.maxPerUser).toBe(5);
  });

  it('defaults passkeys.maxPerUser to 10', () => {
    expect(config.passkeys.maxPerUser).toBe(10);
  });
});

describe('featureFlags', () => {
  it('can parse passkeysEnabled feature flag', () => {
    const data = {
      featureFlags: {
        passkeysEnabled: true,
      },
    };

    readConfigMeta(() => {
      return {
        getAttribute() {
          return encodeURIComponent(JSON.stringify(data));
        },
      };
    });

    expect(config.featureFlags).toBeDefined();
    expect(config.featureFlags?.passkeysEnabled).toBe(true);
  });

  it('handles passkeysEnabled as false', () => {
    const data = {
      featureFlags: {
        passkeysEnabled: false,
      },
    };

    readConfigMeta(() => {
      return {
        getAttribute() {
          return encodeURIComponent(JSON.stringify(data));
        },
      };
    });

    expect(config.featureFlags).toBeDefined();
    expect(config.featureFlags?.passkeysEnabled).toBe(false);
  });

  it('can parse passkeyRegistrationEnabled feature flag', () => {
    const data = {
      featureFlags: {
        passkeyRegistrationEnabled: true,
      },
    };

    readConfigMeta(() => {
      return {
        getAttribute() {
          return encodeURIComponent(JSON.stringify(data));
        },
      };
    });

    expect(config.featureFlags).toBeDefined();
    expect(config.featureFlags?.passkeyRegistrationEnabled).toBe(true);
  });

  it('handles passkeyRegistrationEnabled as false', () => {
    const data = {
      featureFlags: {
        passkeyRegistrationEnabled: false,
      },
    };

    readConfigMeta(() => {
      return {
        getAttribute() {
          return encodeURIComponent(JSON.stringify(data));
        },
      };
    });

    expect(config.featureFlags).toBeDefined();
    expect(config.featureFlags?.passkeyRegistrationEnabled).toBe(false);
  });

  it('can parse passkeyAuthenticationEnabled feature flag', () => {
    const data = {
      featureFlags: {
        passkeyAuthenticationEnabled: true,
      },
    };

    readConfigMeta(() => {
      return {
        getAttribute() {
          return encodeURIComponent(JSON.stringify(data));
        },
      };
    });

    expect(config.featureFlags).toBeDefined();
    expect(config.featureFlags?.passkeyAuthenticationEnabled).toBe(true);
  });

  it('handles undefined passkey flags', () => {
    const data = {
      featureFlags: {
        keyStretchV2: true,
      },
    };

    readConfigMeta(() => {
      return {
        getAttribute() {
          return encodeURIComponent(JSON.stringify(data));
        },
      };
    });

    expect(config.featureFlags).toBeDefined();
    expect(config.featureFlags?.passkeysEnabled).toBeUndefined();
    expect(config.featureFlags?.passkeyRegistrationEnabled).toBeUndefined();
    expect(config.featureFlags?.passkeyAuthenticationEnabled).toBeUndefined();
  });
});
