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

  describe('smtp.requireTLS', () => {
    let originalEnv: Record<string, string | undefined>;

    function mockEnv(key: string, value: string) {
      originalEnv[key] = process.env[key];
      process.env[key] = value;
    }

    beforeEach(() => {
      originalEnv = {};
      jest.resetModules();
      mockEnv('NODE_ENV', 'dev');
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

    it('defaults to false', () => {
      const { config } = require('./index');
      expect(config.get('smtp.requireTLS')).toBe(false);
    });

    it('is set by SMTP_REQUIRE_TLS', () => {
      mockEnv('SMTP_REQUIRE_TLS', 'true');
      const { config } = require('./index');
      expect(config.get('smtp.requireTLS')).toBe(true);
      expect(config.getProperties().smtp.requireTLS).toBe(true);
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
