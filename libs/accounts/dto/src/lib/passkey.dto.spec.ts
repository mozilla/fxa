/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  passkeyAuthenticationFinishRequestSchema,
  passkeyAuthenticationStartRequestSchema,
  passkeyAuthenticationStartResponseSchema,
  passkeyCredentialIdParamsSchema,
  passkeyDeleteResponseSchema,
  passkeyListResponseSchema,
  passkeyRegistrationFinishRequestSchema,
  passkeyRegistrationStartResponseSchema,
  passkeyRenameRequestSchema,
  passkeyVerificationFinishRequestSchema,
  passkeyVerificationFinishResponseSchema,
  passkeyVerificationStartResponseSchema,
  passkeyWrapCreateRequestSchema,
  passkeyWrapGetResponseSchema,
} from './passkey.dto';

const PASSKEY = {
  credentialId: 'A_z-09Aa',
  name: 'Work laptop',
  createdAt: 1700000000000,
  lastUsedAt: null,
  transports: ['internal'],
  aaguid: 'adce0002-35bc-c60a-648b-0b25f1f05503',
  backupEligible: true,
  backupState: true,
  prfEnabled: false,
  hasPasswordlessSync: false,
};

const bytes = (n: number) => Buffer.alloc(n, 1).toString('base64url');
const WRAP = {
  kdfSalt: bytes(32),
  keyWrapIv: bytes(12),
  wrappedKb: bytes(48),
  createdAt: 1700000000000,
};

describe('passkeyListResponseSchema', () => {
  it.each([[[]], [[PASSKEY]]])('accepts %j', (value) => {
    expect(passkeyListResponseSchema.parse(value)).toEqual(value);
  });

  it('rejects an extra property on an item', () => {
    const result = passkeyListResponseSchema.safeParse([
      { ...PASSKEY, publicKey: 'leak' },
    ]);
    expect(result.error?.issues.map((issue) => issue.path)).toEqual([[0]]);
  });
});

describe('passkeyCredentialIdParamsSchema', () => {
  it('accepts a base64url credentialId', () => {
    expect(
      passkeyCredentialIdParamsSchema.parse({ credentialId: 'A_z-09Aa' })
    ).toEqual({ credentialId: 'A_z-09Aa' });
  });

  it.each(['', 'has/slash', 'a'.repeat(1365)])('rejects %p', (credentialId) => {
    expect(
      passkeyCredentialIdParamsSchema.safeParse({ credentialId }).success
    ).toBe(false);
  });
});

describe('passkeyRenameRequestSchema', () => {
  it.each(['a', 'a'.repeat(255)])('accepts a name of %p', (name) => {
    expect(passkeyRenameRequestSchema.parse({ name })).toEqual({ name });
  });

  it.each(['', 'a'.repeat(256), undefined])('rejects a name of %p', (name) => {
    expect(passkeyRenameRequestSchema.safeParse({ name }).success).toBe(false);
  });

  it('strips an unknown key', () => {
    expect(passkeyRenameRequestSchema.parse({ name: 'a', extra: 1 })).toEqual({
      name: 'a',
    });
  });
});

describe('passkeyDeleteResponseSchema', () => {
  it('accepts an empty object', () => {
    expect(passkeyDeleteResponseSchema.parse({})).toEqual({});
  });

  it('rejects an extra property', () => {
    expect(passkeyDeleteResponseSchema.safeParse({ ok: true }).success).toBe(
      false
    );
  });
});

describe('passkeyWrapGetResponseSchema', () => {
  it('accepts a stored envelope', () => {
    expect(passkeyWrapGetResponseSchema.parse(WRAP)).toEqual(WRAP);
  });

  it.each([
    ['a short kdfSalt', { kdfSalt: bytes(31) }],
    ['a long keyWrapIv', { keyWrapIv: bytes(13) }],
    [
      'standard base64',
      { wrappedKb: Buffer.alloc(48, 0xff).toString('base64') },
    ],
    ['a missing createdAt', { createdAt: undefined }],
    ['an extra property', { extra: 1 }],
  ])('rejects %s', (_name, override) => {
    expect(
      passkeyWrapGetResponseSchema.safeParse({ ...WRAP, ...override }).success
    ).toBe(false);
  });
});

describe('passkeyWrapCreateRequestSchema', () => {
  const { createdAt, ...envelope } = WRAP;
  const payload = { credentialId: 'A_z-09Aa', ...envelope };

  it('accepts an envelope and strips an unknown key', () => {
    expect(
      passkeyWrapCreateRequestSchema.parse({ ...payload, createdAt })
    ).toEqual(payload);
  });

  it.each([
    ['a short wrappedKb', { wrappedKb: bytes(47) }],
    ['a missing credentialId', { credentialId: undefined }],
  ])('rejects %s', (_name, override) => {
    expect(
      passkeyWrapCreateRequestSchema.safeParse({ ...payload, ...override })
        .success
    ).toBe(false);
  });
});

const REGISTRATION_OPTIONS = {
  rp: { id: 'localhost', name: 'Mozilla accounts' },
  user: { id: 'dXNlcg', name: 'user@example.com', displayName: 'user' },
  challenge: 'Y2hhbGxlbmdl',
  pubKeyCredParams: [{ alg: -7, type: 'public-key' }],
  timeout: 60000,
  excludeCredentials: [
    { id: 'A_z-09Aa', type: 'public-key', transports: ['internal'] },
  ],
  authenticatorSelection: {
    residentKey: 'required',
    userVerification: 'required',
  },
  attestation: 'none',
  extensions: { credProps: true, prf: { eval: { first: 'c2FsdA' } } },
};

describe('passkeyRegistrationStartResponseSchema', () => {
  it('accepts the options SimpleWebAuthn generates', () => {
    expect(
      passkeyRegistrationStartResponseSchema.parse(REGISTRATION_OPTIONS)
    ).toEqual(REGISTRATION_OPTIONS);
  });

  it.each([
    ['an unknown top-level key', { extra: 1 }],
    ['an unknown extension', { extensions: { largeBlob: {} } }],
    [
      'a userVerification other than required',
      { authenticatorSelection: { userVerification: 'preferred' } },
    ],
  ])('rejects %s', (_name, override) => {
    expect(
      passkeyRegistrationStartResponseSchema.safeParse({
        ...REGISTRATION_OPTIONS,
        ...override,
      }).success
    ).toBe(false);
  });
});

describe('passkeyRegistrationFinishRequestSchema', () => {
  const payload = {
    response: {
      id: 'A_z-09Aa',
      type: 'public-key',
      response: {
        clientDataJSON: 'eyJ0eXBlIjoid2ViYXV0aG4uY3JlYXRlIn0',
        attestationObject: 'o2NmbXRkbm9uZQ',
      },
    },
    challenge: 'A_z-09',
  };

  it('keeps unknown attestation fields, as Joi .unknown(true) did', () => {
    const value = passkeyRegistrationFinishRequestSchema.parse({
      ...payload,
      response: {
        ...payload.response,
        response: { ...payload.response.response, transports: ['internal'] },
      },
    });
    expect(value.response.response['transports']).toEqual(['internal']);
  });

  it('strips prf.results and converts prf.enabled', () => {
    const value = passkeyRegistrationFinishRequestSchema.parse({
      ...payload,
      response: {
        ...payload.response,
        clientExtensionResults: {
          prf: { enabled: 'true', results: { first: 'AAAA' } },
        },
      },
    });
    expect(value.response.clientExtensionResults).toEqual({
      prf: { enabled: true },
    });
  });

  it.each([
    ['a challenge over 64 chars', { challenge: 'A'.repeat(65) }],
    ['a non-base64url challenge', { challenge: 'has/slash' }],
  ])('rejects %s', (_name, override) => {
    expect(
      passkeyRegistrationFinishRequestSchema.safeParse({
        ...payload,
        ...override,
      }).success
    ).toBe(false);
  });
});

const ASSERTION = {
  id: 'A_z-09Aa',
  type: 'public-key',
  response: {
    clientDataJSON: 'eyJ0eXBlIjoid2ViYXV0aG4uZ2V0In0',
    authenticatorData: 'SZYN5YgOjGh0NBcPZHZgW4_krrmihjLHmVzzuoMdl2MFAAAAAQ',
    signature: 'MEUCIQCx',
  },
};

describe('passkeyAuthenticationStartRequestSchema', () => {
  it.each([
    [{}, {}],
    [{ keysRequired: 'TRUE' }, { keysRequired: true }],
    [{ keysRequired: false }, { keysRequired: false }],
  ])('parses %j', (input, expected) => {
    expect(passkeyAuthenticationStartRequestSchema.parse(input)).toEqual(
      expected
    );
  });
});

describe('passkeyAuthenticationFinishRequestSchema', () => {
  const payload = {
    response: ASSERTION,
    challenge: 'A_z-09',
    keysRequired: 'false',
  };

  it('converts keysRequired and strips an unknown key', () => {
    expect(
      passkeyAuthenticationFinishRequestSchema.parse({ ...payload, extra: 1 })
    ).toEqual({ ...payload, keysRequired: false });
  });

  it.each([
    ['a missing keysRequired', { keysRequired: undefined }],
    ['an invalid service', { service: 'has space' }],
    [
      'a non-base64url signature',
      {
        response: {
          ...ASSERTION,
          response: { ...ASSERTION.response, signature: 'a/b' },
        },
      },
    ],
  ])('rejects %s', (_name, override) => {
    expect(
      passkeyAuthenticationFinishRequestSchema.safeParse({
        ...payload,
        ...override,
      }).success
    ).toBe(false);
  });
});

describe('passkeyVerificationFinishRequestSchema', () => {
  it('strips a scope, so the caller cannot pick its own', () => {
    expect(
      passkeyVerificationFinishRequestSchema.parse({
        response: ASSERTION,
        challenge: 'A_z-09',
        scope: 'passkey',
      })
    ).toEqual({ response: ASSERTION, challenge: 'A_z-09' });
  });
});

describe('assertion options response schemas', () => {
  const options = {
    challenge: 'Y2hhbGxlbmdl',
    timeout: 60000,
    userVerification: 'required',
    rpId: 'localhost',
    extensions: { prf: { evalByCredential: { A_z: { first: 'c2FsdA' } } } },
  };
  const allowCredentials = [
    { id: 'A_z-09Aa', type: 'public-key', transports: ['internal', 'hybrid'] },
  ];

  it.each([
    ['authentication', passkeyAuthenticationStartResponseSchema],
    ['verification', passkeyVerificationStartResponseSchema],
  ])(
    '%s accepts an allowCredentials item with id, type and transports',
    (_name, schema) => {
      expect(schema.parse({ ...options, allowCredentials })).toEqual({
        ...options,
        allowCredentials,
      });
    }
  );

  it('authentication accepts no allowCredentials and verification does not', () => {
    expect(
      passkeyAuthenticationStartResponseSchema.safeParse(options).success
    ).toBe(true);
    expect(
      passkeyVerificationStartResponseSchema.safeParse(options).success
    ).toBe(false);
  });

  it('rejects an unknown top-level key', () => {
    expect(
      passkeyAuthenticationStartResponseSchema.safeParse({
        ...options,
        extra: 1,
      }).success
    ).toBe(false);
  });
});

describe('passkeyVerificationFinishResponseSchema', () => {
  it('rejects a response carrying more than the token', () => {
    expect(
      passkeyVerificationFinishResponseSchema.safeParse({
        mfaToken: 'a.b.c',
        scope: 'passkey',
      }).success
    ).toBe(false);
  });
});
