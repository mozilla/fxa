/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

describe('Config', () => {
  describe('NODE_ENV=prod', () => {
    let originalEnv: Record<string, string | undefined>;

    function mockEnv(key: string, value: string) {
      if (!(key in originalEnv)) {
        originalEnv[key] = process.env[key];
      }
      process.env[key] = value;
    }

    function clearEnv(key: string) {
      if (!(key in originalEnv)) {
        originalEnv[key] = process.env[key];
      }
      delete process.env[key];
    }

    beforeEach(() => {
      originalEnv = {};
      jest.resetModules();
      mockEnv('NODE_ENV', 'prod');
    });

    afterEach(() => {
      for (const key in originalEnv) {
        if (originalEnv[key] === undefined) {
          delete process.env[key];
        } else {
          process.env[key] = originalEnv[key];
        }
      }
    });

    const MFA_JWT_KEY = 'production secret here, 32+ bytes long';

    // Every guarded production secret except MFA__JWT__KEY, so the MFA key
    // can be exercised on its own below.
    function mockOtherProductionSecrets() {
      mockEnv('FLOW_ID_KEY', 'production secret here');
      mockEnv('OAUTH_SERVER_SECRET_KEY', 'production secret here');
      mockEnv(
        'PROFILE_SERVER_AUTH_SECRET_BEARER_TOKEN',
        'production secret here'
      );
      mockEnv('SESSION_TOKEN_HANDLE_KEY', 'production secret here');
      mockEnv('OTP_HASH_KEY', 'production secret here, 32+ bytes long');
    }

    it('errors when secret settings have their default values', () => {
      expect(() => {
        require('./index');
      }).toThrow(/Config '[a-zA-Z._]+' must be set in production/);
    });

    it('succeeds when secret settings have all been configured', () => {
      mockOtherProductionSecrets();
      mockEnv('MFA__JWT__KEY', MFA_JWT_KEY);
      expect(() => {
        require('./index');
      }).not.toThrow();
    });

    it('masks otp.hashKey in config.toString()', () => {
      mockOtherProductionSecrets();
      mockEnv('MFA__JWT__KEY', MFA_JWT_KEY);
      mockEnv('OTP_HASH_KEY', 'otp hash key under test, 32+ bytes long');
      const { config } = require('./index');
      expect(config.toString()).not.toContain(
        'otp hash key under test, 32+ bytes long'
      );
    });

    it('errors when OTP_HASH_KEY is left at its default', () => {
      mockOtherProductionSecrets();
      mockEnv('MFA__JWT__KEY', MFA_JWT_KEY);
      clearEnv('OTP_HASH_KEY');
      expect(() => {
        require('./index');
      }).toThrow(/Config 'otp\.hashKey' must be set in production/);
    });

    it('errors when OTP_HASH_KEY is shorter than 32 bytes', () => {
      mockOtherProductionSecrets();
      mockEnv('MFA__JWT__KEY', MFA_JWT_KEY);
      mockEnv('OTP_HASH_KEY', 'short-but-not-the-default');
      expect(() => {
        require('./index');
      }).toThrow(
        /Config 'otp\.hashKey' must be at least 32 bytes in production and stage/
      );
    });

    it('errors when MFA__JWT__KEY is left at its default', () => {
      mockOtherProductionSecrets();
      expect(() => {
        require('./index');
      }).toThrow(/Config 'mfa\.jwt\.secretKey' must be set in production/);
    });

    it('errors when MFA__JWT__KEY is shorter than 32 bytes', () => {
      mockOtherProductionSecrets();
      mockEnv('MFA__JWT__KEY', 'short-but-not-the-default');
      expect(() => {
        require('./index');
      }).toThrow(
        /Config 'mfa\.jwt\.secretKey' must be at least 32 bytes in production and stage/
      );
    });

    it.each(['GOOGLE_AUTH_JWKS_URI', 'APPLE_AUTH_JWKS_URI'])(
      'errors when %s is set outside NODE_ENV=dev',
      (envVar) => {
        mockOtherProductionSecrets();
        mockEnv('MFA__JWT__KEY', MFA_JWT_KEY);
        mockEnv(envVar, 'http://localhost:9300/jwks');
        expect(() => {
          require('./index');
        }).toThrow(/jwksUri' may only be set when NODE_ENV=dev/);
      }
    );

    it('errors when AUTH_CLOUDTASKS_USE_LOCAL_EMULATOR is set', () => {
      mockOtherProductionSecrets();
      mockEnv('MFA__JWT__KEY', MFA_JWT_KEY);
      mockEnv('AUTH_CLOUDTASKS_USE_LOCAL_EMULATOR', 'true');
      expect(() => {
        require('./index');
      }).toThrow(
        /Config 'cloudTasks\.useLocalEmulator' must not be set in production or stage$/
      );
    });
  });

  describe('NODE_ENV=stage', () => {
    let originalEnv: Record<string, string | undefined>;

    function mockEnv(key: string, value: string) {
      if (!(key in originalEnv)) {
        originalEnv[key] = process.env[key];
      }
      process.env[key] = value;
    }

    function clearEnv(key: string) {
      if (!(key in originalEnv)) {
        originalEnv[key] = process.env[key];
      }
      delete process.env[key];
    }

    beforeEach(() => {
      originalEnv = {};
      jest.resetModules();
      mockEnv('NODE_ENV', 'stage');
    });

    afterEach(() => {
      for (const key in originalEnv) {
        if (originalEnv[key] === undefined) {
          delete process.env[key];
        } else {
          process.env[key] = originalEnv[key];
        }
      }
    });

    it('errors when MFA__JWT__KEY is shorter than 32 bytes', () => {
      mockEnv('MFA__JWT__KEY', 'short-but-not-the-default');
      expect(() => {
        require('./index');
      }).toThrow(
        /Config 'mfa\.jwt\.secretKey' must be at least 32 bytes in production and stage/
      );
    });

    it('errors when MFA__JWT__KEY is left at its default', () => {
      expect(() => {
        require('./index');
      }).toThrow(/Config 'mfa\.jwt\.secretKey' must be at least 32 bytes/);
    });

    it('succeeds with a 32-byte MFA__JWT__KEY', () => {
      mockEnv('MFA__JWT__KEY', 'stage secret here, 32+ bytes long!!');
      mockEnv('OTP_HASH_KEY', 'stage secret here, 32+ bytes long!!');
      expect(() => {
        require('./index');
      }).not.toThrow();
    });

    it('errors when OTP_HASH_KEY is left at its default', () => {
      mockEnv('MFA__JWT__KEY', 'stage secret here, 32+ bytes long!!');
      clearEnv('OTP_HASH_KEY');
      expect(() => {
        require('./index');
      }).toThrow(/Config 'otp\.hashKey' must be set in production and stage/);
    });

    it('errors when OTP_HASH_KEY is shorter than 32 bytes', () => {
      mockEnv('MFA__JWT__KEY', 'stage secret here, 32+ bytes long!!');
      mockEnv('OTP_HASH_KEY', 'short-but-not-the-default');
      expect(() => {
        require('./index');
      }).toThrow(
        /Config 'otp\.hashKey' must be at least 32 bytes in production and stage/
      );
    });

    it('errors when AUTH_CLOUDTASKS_USE_LOCAL_EMULATOR is set', () => {
      mockEnv('MFA__JWT__KEY', 'stage secret here, 32+ bytes long!!');
      mockEnv('OTP_HASH_KEY', 'stage secret here, 32+ bytes long!!');
      mockEnv('AUTH_CLOUDTASKS_USE_LOCAL_EMULATOR', 'true');
      expect(() => {
        require('./index');
      }).toThrow(
        /Config 'cloudTasks\.useLocalEmulator' must not be set in production or stage$/
      );
    });
  });

  describe('AUTH_CLOUDTASKS_USE_LOCAL_EMULATOR outside prod and stage', () => {
    let originalEnv: Record<string, string | undefined>;

    function mockEnv(key: string, value: string) {
      if (!(key in originalEnv)) {
        originalEnv[key] = process.env[key];
      }
      process.env[key] = value;
    }

    beforeEach(() => {
      originalEnv = {};
      jest.resetModules();
      mockEnv('AUTH_CLOUDTASKS_USE_LOCAL_EMULATOR', 'true');
    });

    afterEach(() => {
      for (const key in originalEnv) {
        if (originalEnv[key] === undefined) {
          delete process.env[key];
        } else {
          process.env[key] = originalEnv[key];
        }
      }
    });

    it('succeeds with NODE_ENV=dev', () => {
      mockEnv('NODE_ENV', 'dev');
      expect(() => {
        require('./index');
      }).not.toThrow();
    });

    it('succeeds with NODE_ENV=test', () => {
      mockEnv('NODE_ENV', 'test');
      expect(() => {
        require('./index');
      }).not.toThrow();
    });
  });

  describe('OIDC_AUTH_*', () => {
    let originalEnv: Record<string, string | undefined>;

    function mockEnv(key: string, value: string | undefined) {
      if (!(key in originalEnv)) {
        originalEnv[key] = process.env[key];
      }
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }

    // Loads the config with only the given OIDC_AUTH_* variables set
    function loadConfig(env: Record<string, string>) {
      for (const key of Object.keys(process.env)) {
        if (key.startsWith('OIDC_AUTH_')) {
          mockEnv(key, undefined);
        }
      }
      for (const [key, value] of Object.entries(env)) {
        mockEnv(key, value);
      }
      return require('./index').config;
    }

    beforeEach(() => {
      originalEnv = {};
      jest.resetModules();
      mockEnv('NODE_ENV', 'test');
      mockEnv('CONFIG_FILES', undefined);
    });

    afterEach(() => {
      for (const key in originalEnv) {
        if (originalEnv[key] === undefined) {
          delete process.env[key];
        } else {
          process.env[key] = originalEnv[key];
        }
      }
    });

    it('is off by default', () => {
      expect(loadConfig({}).get('oidcAuthConfig.enabled')).toBe(false);
    });

    it.each(['', '0', 'false', 'FALSE', ' False ', 'no', 'No', 'off', 'OFF'])(
      'is off with OIDC_AUTH_ENABLED=%j',
      (value) => {
        expect(
          loadConfig({ OIDC_AUTH_ENABLED: value }).get('oidcAuthConfig.enabled')
        ).toBe(false);
      }
    );

    it.each(['true', 'TRUE', '1', 'yes', 'on'])(
      'is on with OIDC_AUTH_ENABLED=%j',
      (value) => {
        expect(
          loadConfig({
            OIDC_AUTH_ENABLED: value,
            OIDC_AUTH_ISSUER: 'https://sso.example.org/realms/fxa',
            OIDC_AUTH_CLIENT_ID: 'fxa',
          }).get('oidcAuthConfig.enabled')
        ).toBe(true);
      }
    );

    describe('when enabled', () => {
      const enabled = {
        OIDC_AUTH_ENABLED: 'true',
        OIDC_AUTH_ISSUER: 'https://sso.example.org/realms/fxa',
        OIDC_AUTH_CLIENT_ID: 'fxa',
      };

      it.each([
        ['OIDC_AUTH_ISSUER', 'oidcAuthConfig.issuer', ''],
        ['OIDC_AUTH_ISSUER', 'oidcAuthConfig.issuer', '  '],
        ['OIDC_AUTH_CLIENT_ID', 'oidcAuthConfig.clientId', ''],
        ['OIDC_AUTH_CLIENT_ID', 'oidcAuthConfig.clientId', '  '],
      ])('refuses %s=%j', (variable, key, value) => {
        expect(() => loadConfig({ ...enabled, [variable]: value })).toThrow(
          `Config '${key}' must be set when oidcAuthConfig.enabled is on`
        );
      });

      it.each([
        ' https://sso.example.org/realms/fxa',
        'https://sso.example.org/realms/fxa ',
        'https://sso.example.org/realms/fxa/\n',
      ])('refuses the issuer %j, with surrounding whitespace', (issuer) => {
        expect(() =>
          loadConfig({ ...enabled, OIDC_AUTH_ISSUER: issuer })
        ).toThrow(
          "Config 'oidcAuthConfig.issuer' may not have leading or trailing whitespace"
        );
      });

      it("doesn't need an issuer or a client id when OIDC_AUTH_ENABLED is off", () => {
        expect(() => loadConfig({ OIDC_AUTH_ENABLED: 'off' })).not.toThrow();
      });

      it.each([
        ['OIDC_AUTH_ISSUER', 'oidcAuthConfig.issuer'],
        ['OIDC_AUTH_TOKEN_ENDPOINT', 'oidcAuthConfig.tokenEndpoint'],
        ['OIDC_AUTH_JWKS_URI', 'oidcAuthConfig.jwksUri'],
      ])(
        'refuses a %s with a user name or password, without repeating it',
        (variable, key) => {
          for (const url of [
            'https://user:secret-pw@sso.example.org/x',
            'https://secret-user@sso.example.org/x',
          ]) {
            let thrown: any;
            try {
              loadConfig({ ...enabled, [variable]: url });
            } catch (err) {
              thrown = err;
            }
            expect(thrown?.message).toContain(
              `Config '${key}' must be an https URL without a user name or password`
            );
            expect(thrown.message).not.toContain('secret');
          }
        }
      );

      it.each([
        ['OIDC_AUTH_ISSUER', 'oidcAuthConfig.issuer'],
        ['OIDC_AUTH_TOKEN_ENDPOINT', 'oidcAuthConfig.tokenEndpoint'],
        ['OIDC_AUTH_JWKS_URI', 'oidcAuthConfig.jwksUri'],
      ])('refuses an http %s outside dev', (variable, key) => {
        expect(() =>
          loadConfig({ ...enabled, [variable]: 'http://sso.example.org/x' })
        ).toThrow(`Config '${key}' must be an https URL`);
      });

      it.each([
        'https://sso.example.org/realms/fxa',
        'http://localhost:8080/realms/fxa',
        'http://127.0.0.1:8080/realms/fxa',
      ])('accepts the issuer %s', (issuer) => {
        expect(
          loadConfig({ ...enabled, OIDC_AUTH_ISSUER: issuer }).get(
            'oidcAuthConfig.issuer'
          )
        ).toBe(issuer);
      });

      it('accepts an http issuer with NODE_ENV=dev', () => {
        mockEnv('NODE_ENV', 'dev');
        expect(() =>
          loadConfig({
            ...enabled,
            OIDC_AUTH_ISSUER: 'http://sso.example.org/realms/fxa',
          })
        ).not.toThrow();
      });

      it("doesn't check the URLs when OIDC_AUTH_ENABLED is off", () => {
        expect(() =>
          loadConfig({
            OIDC_AUTH_ENABLED: 'off',
            OIDC_AUTH_ISSUER: 'http://sso.example.org/realms/fxa',
          })
        ).not.toThrow();
      });

      it('refuses an http issuer on a *.localhost name', () => {
        expect(() =>
          loadConfig({
            ...enabled,
            OIDC_AUTH_ISSUER: 'http://sso.localhost/realms/fxa',
          })
        ).toThrow(`Config 'oidcAuthConfig.issuer' must be an https URL`);
      });

      it.each(['RS256', 'RS256,ES256', 'ES256, EdDSA', ''])(
        'accepts OIDC_AUTH_ID_TOKEN_SIGNING_ALGS=%j',
        (algs) => {
          expect(() =>
            loadConfig({ ...enabled, OIDC_AUTH_ID_TOKEN_SIGNING_ALGS: algs })
          ).not.toThrow();
        }
      );

      it.each([
        ['HS256', 'HS256'],
        ['RS256, HS256', 'HS256'],
        ['none', 'none'],
        ['RS265', 'RS265'],
      ])('refuses OIDC_AUTH_ID_TOKEN_SIGNING_ALGS=%j', (algs, unusable) => {
        expect(() =>
          loadConfig({ ...enabled, OIDC_AUTH_ID_TOKEN_SIGNING_ALGS: algs })
        ).toThrow(
          new RegExp(
            `Config 'oidcAuthConfig.idTokenSigningAlgs' may only list .*, not ${unusable}$`
          )
        );
      });

      it("doesn't check the algorithms when OIDC_AUTH_ENABLED is off", () => {
        expect(() =>
          loadConfig({
            OIDC_AUTH_ENABLED: 'off',
            OIDC_AUTH_ID_TOKEN_SIGNING_ALGS: 'HS256',
          })
        ).not.toThrow();
      });
    });

    it.each(['Bad <b>', 'A & B', 'Say "hi"', 'Line\nbreak'])(
      'refuses the name %j',
      (name) => {
        expect(() => loadConfig({ OIDC_AUTH_NAME: name })).toThrow(
          /oidcAuthConfig\.name: must be plain text/
        );
      }
    );

    it('accepts a plain name', () => {
      expect(
        loadConfig({ OIDC_AUTH_NAME: 'Example SSO' }).get('oidcAuthConfig.name')
      ).toBe('Example SSO');
    });
  });

  describe('rate limit rules', () => {
    // The shipped rules file is otherwise only parsed at server boot, so a typo
    // here surfaces as a deploy-time crash rather than a failing test.
    function shippedRules() {
      const { parseConfigRules } = require('@fxa/accounts/rate-limit');
      const { config } = require('./index');
      return parseConfigRules(config.get('rateLimit.rules'));
    }

    it('parses without error', () => {
      expect(shippedRules).not.toThrow();
    });

    it.each([
      'recoveryPhoneSendSetupCode',
      'recoveryPhoneSendSigninCode',
      'recoveryPhoneSendResetPasswordCode',
    ])('limits %s on the destination phone number', (action) => {
      expect(shippedRules()[action]).toContainEqual(
        expect.objectContaining({ blockingOn: 'phone', blockPolicy: 'block' })
      );
    });

    it('limits recoveryPhoneSendResetPasswordCode on ip_uid, ip and phone', () => {
      expect(shippedRules()['recoveryPhoneSendResetPasswordCode']).toEqual([
        {
          blockingOn: 'ip_uid',
          maxAttempts: 6,
          windowDurationInSeconds: 86400,
          blockDurationInSeconds: 86400,
          blockPolicy: 'block',
        },
        {
          blockingOn: 'ip',
          maxAttempts: 100,
          windowDurationInSeconds: 86400,
          blockDurationInSeconds: 900,
          blockPolicy: 'ban',
        },
        {
          blockingOn: 'phone',
          maxAttempts: 10,
          windowDurationInSeconds: 86400,
          blockDurationInSeconds: 86400,
          blockPolicy: 'block',
        },
      ]);
    });

    it('limits tokenExchange on both the token hash and the ip', () => {
      expect(shippedRules()['tokenExchange']).toEqual([
        {
          blockingOn: 'token',
          maxAttempts: 5,
          windowDurationInSeconds: 900,
          blockDurationInSeconds: 900,
          blockPolicy: 'block',
        },
        {
          blockingOn: 'ip',
          maxAttempts: 100,
          windowDurationInSeconds: 900,
          blockDurationInSeconds: 900,
          blockPolicy: 'block',
        },
      ]);
    });

    it('blocks accountStatusCheck on the ip and reports tighter ip and email limits', () => {
      expect(shippedRules()['accountStatusCheck']).toEqual([
        {
          blockingOn: 'ip',
          maxAttempts: 100,
          windowDurationInSeconds: 900,
          blockDurationInSeconds: 900,
          blockPolicy: 'block',
        },
        {
          blockingOn: 'ip',
          maxAttempts: 20,
          windowDurationInSeconds: 900,
          blockDurationInSeconds: 900,
          blockPolicy: 'report',
        },
        {
          blockingOn: 'email',
          maxAttempts: 5,
          windowDurationInSeconds: 900,
          blockDurationInSeconds: 900,
          blockPolicy: 'report',
        },
      ]);
    });

    it('limits verifyTotpCode on the uid', () => {
      expect(shippedRules()['verifyTotpCode']).toContainEqual({
        blockingOn: 'uid',
        maxAttempts: 10,
        windowDurationInSeconds: 600,
        blockDurationInSeconds: 1800,
        blockPolicy: 'block',
      });
    });

    it('limits verifyTotpCodeFailed on the uid', () => {
      expect(shippedRules()['verifyTotpCodeFailed']).toContainEqual({
        blockingOn: 'uid',
        maxAttempts: 20,
        windowDurationInSeconds: 86400,
        blockDurationInSeconds: 14400,
        blockPolicy: 'block',
      });
    });
  });
});
