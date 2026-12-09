/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  accountCreateRequestSchema,
  accountCreateResponseSchema,
  accountEmailsResponseSchema,
  accountKeysResponseSchema,
  accountLoginResponseSchema,
  accountMetricsOptRequestSchema,
  accountMetricsOptResponseSchema,
  accountProfileResponseSchema,
  accountResetQuerySchema,
  accountResetRequestSchema,
  accountResponseSchema,
  accountStatusQuerySchema,
  accountStatusRequestSchema,
  accountStatusResponseSchema,
} from './account.dto';

const FULL_RESPONSE = {
  createdAt: 1700000000000,
  passwordCreatedAt: 1700000000000,
  metricsOptOutAt: null,
  hasPassword: true,
  emails: [{ email: 'user@example.com', isPrimary: true, verified: true }],
  linkedAccounts: [{ providerId: 1, authAt: 1700000000000, enabled: true }],
  totp: { exists: true, verified: true },
  backupCodes: { hasBackupCodes: true, count: 8 },
  recoveryKey: { exists: true, estimatedSyncDeviceCount: 2 },
  recoveryPhone: {
    exists: true,
    phoneNumber: '+*******1234',
    nationalFormat: '(***) ***-1234',
    available: true,
  },
  securityEvents: [
    { name: 'account.login', createdAt: 1700000000000, verified: true },
  ],
  passkeys: [
    {
      credentialId: 'A_z-09Aa',
      name: 'Work laptop',
      createdAt: 1700000000000,
      lastUsedAt: null,
      transports: ['internal'],
      aaguid: 'adce0002-35bc-c60a-648b-0b25f1f05503',
      backupEligible: true,
      backupState: true,
      prfEnabled: false,
    },
  ],
};

describe('accountResponseSchema', () => {
  it('accepts a full response', () => {
    expect(accountResponseSchema.safeParse(FULL_RESPONSE).success).toBe(true);
  });

  it('accepts an account with no TOTP, recovery phone or passkeys', () => {
    expect(accountResponseSchema.safeParse({}).success).toBe(true);
  });

  it('accepts a recovery phone with null numbers', () => {
    const result = accountResponseSchema.safeParse({
      recoveryPhone: {
        exists: false,
        phoneNumber: null,
        nationalFormat: null,
        available: true,
      },
    });
    expect(result.success).toBe(true);
  });

  it.each([
    [[], { ...FULL_RESPONSE, extra: 1 }],
    [['emails', 0], { emails: [{ ...FULL_RESPONSE.emails[0], extra: 1 }] }],
    [
      ['linkedAccounts', 0],
      { linkedAccounts: [{ ...FULL_RESPONSE.linkedAccounts[0], extra: 1 }] },
    ],
    [['totp'], { totp: { ...FULL_RESPONSE.totp, extra: 1 } }],
    [
      ['backupCodes'],
      { backupCodes: { ...FULL_RESPONSE.backupCodes, extra: 1 } },
    ],
    [
      ['recoveryKey'],
      { recoveryKey: { ...FULL_RESPONSE.recoveryKey, extra: 1 } },
    ],
    [
      ['recoveryPhone'],
      { recoveryPhone: { ...FULL_RESPONSE.recoveryPhone, extra: 1 } },
    ],
    [
      ['securityEvents', 0],
      { securityEvents: [{ ...FULL_RESPONSE.securityEvents[0], extra: 1 }] },
    ],
    [
      ['passkeys', 0],
      { passkeys: [{ ...FULL_RESPONSE.passkeys[0], extra: 1 }] },
    ],
  ])('rejects an unknown key at %j', (path, response) => {
    const result = accountResponseSchema.safeParse(response);
    expect(result.error?.issues).toEqual([
      expect.objectContaining({ code: 'unrecognized_keys', path }),
    ]);
  });

  it.each(['phoneNumber', 'nationalFormat'])(
    'rejects a %s with 5 digits',
    (field) => {
      const result = accountResponseSchema.safeParse({
        recoveryPhone: { ...FULL_RESPONSE.recoveryPhone, [field]: '+*12345' },
      });
      expect(result.error?.issues).toEqual([
        expect.objectContaining({ path: ['recoveryPhone', field] }),
      ]);
    }
  );

  it.each([
    [
      ['emails', 0, 'email'],
      { emails: [{ ...FULL_RESPONSE.emails[0], email: '' }] },
    ],
    [
      ['securityEvents', 0, 'name'],
      { securityEvents: [{ ...FULL_RESPONSE.securityEvents[0], name: '' }] },
    ],
    [
      ['passkeys', 0, 'name'],
      { passkeys: [{ ...FULL_RESPONSE.passkeys[0], name: '' }] },
    ],
    [
      ['passkeys', 0, 'transports', 0],
      { passkeys: [{ ...FULL_RESPONSE.passkeys[0], transports: [''] }] },
    ],
    [
      ['recoveryPhone', 'phoneNumber'],
      { recoveryPhone: { ...FULL_RESPONSE.recoveryPhone, phoneNumber: '' } },
    ],
    [
      ['recoveryPhone', 'nationalFormat'],
      { recoveryPhone: { ...FULL_RESPONSE.recoveryPhone, nationalFormat: '' } },
    ],
  ])('rejects an empty string at %j', (path, response) => {
    const result = accountResponseSchema.safeParse(response);
    expect(result.error?.issues).toEqual([
      expect.objectContaining({ code: 'too_small', path }),
    ]);
  });
});

describe('accountEmailsResponseSchema', () => {
  const RESPONSE = {
    originalEmail: 'user@example.com',
    primaryEmail: 'user+1@example.com',
  };

  it('accepts both emails', () => {
    expect(accountEmailsResponseSchema.safeParse(RESPONSE).success).toBe(true);
  });

  it.each(['originalEmail', 'primaryEmail'] as const)('requires %s', (key) => {
    const partial: Partial<typeof RESPONSE> = { ...RESPONSE };
    delete partial[key];
    expect(accountEmailsResponseSchema.safeParse(partial).success).toBe(false);
  });

  it('rejects an undeclared key', () => {
    expect(
      accountEmailsResponseSchema.safeParse({ ...RESPONSE, uid: 'x' }).success
    ).toBe(false);
  });
});

describe('accountProfileResponseSchema', () => {
  const FULL_PROFILE = {
    email: 'user@example.com',
    additionalEmails: ['user+1@example.com'],
    locale: 'en-US',
    authenticationMethods: ['pwd', 'email'],
    authenticatorAssuranceLevel: 1,
    subscriptionsByClientId: { abc123: ['capability'] },
    profileChangedAt: 1700000000000,
    metricsEnabled: true,
    accountLockedAt: null,
    accountDisabledAt: null,
    keysChangedAt: 1700000000000,
  };

  it('accepts a full profile', () => {
    expect(accountProfileResponseSchema.safeParse(FULL_PROFILE).success).toBe(
      true
    );
  });

  it('accepts an empty profile, sent when no scope matches', () => {
    expect(accountProfileResponseSchema.safeParse({}).success).toBe(true);
  });

  it('accepts a null locale', () => {
    expect(
      accountProfileResponseSchema.safeParse({ locale: null }).success
    ).toBe(true);
  });

  it.each([
    ['a negative assurance level', { authenticatorAssuranceLevel: -1 }],
    ['an empty authentication method', { authenticationMethods: [''] }],
    ['an undeclared key', { uid: 'x' }],
    ['subscriptions that are not an object', { subscriptionsByClientId: [] }],
  ])('rejects %s', (_, value) => {
    expect(accountProfileResponseSchema.safeParse(value).success).toBe(false);
  });
});

describe('accountMetricsOptRequestSchema', () => {
  it.each(['in', 'out'])('accepts %s and strips unknown keys', (state) => {
    expect(accountMetricsOptRequestSchema.parse({ state, extra: 1 })).toEqual({
      state,
    });
  });

  it.each([{}, { state: 'maybe' }, { state: '' }, { state: 1 }])(
    'rejects %j',
    (value) => {
      expect(accountMetricsOptRequestSchema.safeParse(value).success).toBe(
        false
      );
    }
  );
});

describe('accountMetricsOptResponseSchema', () => {
  it('accepts an empty object and rejects any key', () => {
    expect(accountMetricsOptResponseSchema.safeParse({}).success).toBe(true);
    expect(accountMetricsOptResponseSchema.safeParse({ x: 1 }).success).toBe(
      false
    );
  });
});

describe('accountStatusQuerySchema', () => {
  const uid = '0123456789abcdef0123456789abcdef';

  it('accepts a uid or none, and strips unknown keys', () => {
    expect(accountStatusQuerySchema.parse({ uid, extra: '1' })).toEqual({
      uid,
    });
    expect(accountStatusQuerySchema.parse({})).toEqual({});
  });

  it.each(['abc', uid + '00', 'z'.repeat(32), ''])('rejects uid=%p', (bad) => {
    expect(accountStatusQuerySchema.safeParse({ uid: bad }).success).toBe(
      false
    );
  });
});

describe('accountStatusRequestSchema', () => {
  const email = 'user@example.com';

  it('defaults thirdPartyAuthStatus to false and strips unknown keys', () => {
    expect(accountStatusRequestSchema.parse({ email, extra: 1 })).toEqual({
      email,
      thirdPartyAuthStatus: false,
    });
  });

  it('converts a string thirdPartyAuthStatus and accepts any checkDomain', () => {
    expect(
      accountStatusRequestSchema.parse({
        email,
        thirdPartyAuthStatus: 'TRUE',
        checkDomain: 'yes',
      })
    ).toEqual({ email, thirdPartyAuthStatus: true, checkDomain: 'yes' });
  });

  it.each([
    ['no email', { email: undefined }],
    ['an empty clientId', { clientId: '' }],
    ['a long service', { service: 's'.repeat(17) }],
    ['a non-boolean thirdPartyAuthStatus', { thirdPartyAuthStatus: '1' }],
  ])('rejects %s', (_, override) => {
    expect(
      accountStatusRequestSchema.safeParse({ email, ...override }).success
    ).toBe(false);
  });
});

describe('accountStatusResponseSchema', () => {
  it('requires exists and rejects unknown keys', () => {
    expect(
      accountStatusResponseSchema.safeParse({ exists: false }).success
    ).toBe(true);
    expect(accountStatusResponseSchema.safeParse({}).success).toBe(false);
    expect(
      accountStatusResponseSchema.safeParse({ exists: true, locale: 'en' })
        .success
    ).toBe(false);
  });
});

const hex64 = (c: string) => c.repeat(64);
const V2_KEYS = {
  authPWVersion2: hex64('b'),
  wrapKb: hex64('c'),
  wrapKbVersion2: hex64('d'),
  clientSalt: 'identity.mozilla.com/picl/v1/quickStretchV2:abc',
};

describe('accountCreateRequestSchema', () => {
  const base = { email: 'user@example.com', authPW: hex64('a') };

  it('strips an unknown key', () => {
    expect(accountCreateRequestSchema.parse({ ...base, extra: 1 })).toEqual(
      base
    );
  });

  it.each([
    [V2_KEYS, true],
    [{ wrapKb: hex64('c') }, false],
  ])('v2 key set %j is valid: %s', (keys, valid) => {
    expect(
      accountCreateRequestSchema.safeParse({ ...base, ...keys }).success
    ).toBe(valid);
  });
});

describe('accountResetRequestSchema', () => {
  const authPW = hex64('a');

  it.each([
    [V2_KEYS, true],
    [{ ...V2_KEYS, wrapKbVersion2: undefined }, false],
    [{ wrapKb: hex64('c'), recoveryKeyId: 'ab' }, true],
    [{ recoveryKeyId: 'ab' }, false],
  ])('keys %j are valid: %s', (keys, valid) => {
    expect(
      accountResetRequestSchema.safeParse({ authPW, ...keys }).success
    ).toBe(valid);
  });

  it('converts boolean strings', () => {
    expect(
      accountResetRequestSchema.parse({ authPW, sessionToken: 'FALSE' })
        .sessionToken
    ).toBe(false);
    expect(accountResetQuerySchema.parse({ keys: 'true' })).toEqual({
      keys: true,
    });
  });
});

describe('account create, login and keys responses', () => {
  const tokens = { uid: 'ab', sessionToken: 'cd' };
  const login = {
    ...tokens,
    emailVerified: true,
    sessionVerified: true,
    verified: true,
    metricsEnabled: true,
  };

  it.each([
    [accountCreateResponseSchema, tokens],
    [accountLoginResponseSchema, login],
    [accountKeysResponseSchema, { bundle: 'abcd' }],
  ])('accepts a handler response and rejects an extra key', (schema, body) => {
    expect(schema.parse(body)).toEqual(body);
    expect(schema.safeParse({ ...body, extra: 1 }).success).toBe(false);
  });

  it('rejects a bundle that is not hex', () => {
    expect(accountKeysResponseSchema.safeParse({ bundle: 'xyz' }).success).toBe(
      false
    );
  });
});
