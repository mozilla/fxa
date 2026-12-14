/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { randomBytes } from 'crypto';
import { verifyRegistrationResponse } from '@simplewebauthn/server';
import type { RegistrationResponseJSON } from '@simplewebauthn/server';
import {
  generateWebauthnRegistrationOptions,
  verifyWebauthnRegistrationResponse,
  generateWebauthnAuthenticationOptions,
  verifyWebauthnAuthenticationResponse,
  extractPrfEnabled,
  RegistrationVerificationError,
  UserVerificationRequiredError,
  shouldRequestPrfAtAuth,
} from './webauthn-adapter';
import { PasskeyConfig } from './passkey.config';
import { VirtualAuthenticator } from './virtual-authenticator';

// The virtual authenticator's "none" attestation always verifies, so a spy is
// the only way to get a verified: false result from the library.
jest.mock('@simplewebauthn/server', () => {
  const actual = jest.requireActual('@simplewebauthn/server');
  return {
    ...actual,
    verifyRegistrationResponse: jest.fn(actual.verifyRegistrationResponse),
  };
});

const TEST_RP_ID = 'accounts.firefox.com';
const TEST_ORIGIN = 'https://accounts.firefox.com';
// base64url of "test-prf-salt" — a stand-in, not the production salt.
const TEST_PRF_SALT = 'dGVzdC1wcmYtc2FsdA';

function testConfig(overrides: Partial<PasskeyConfig> = {}): PasskeyConfig {
  return new PasskeyConfig({
    enabled: true,
    rpId: TEST_RP_ID,
    allowedOrigins: [TEST_ORIGIN],
    residentKey: 'preferred',
    maxPasskeysPerUser: 10,
    challengeTimeout: 30_000,
    requestPrfAtRegistration: false,
    prfSalt: '',
    requestPrfAtAuthentication: 'off',
    ...overrides,
  });
}

/**
 * Full registration roundtrip returning the virtual credential (retains
 * the private key for subsequent assertions) and the stored data from
 * verifyWebauthnRegistrationResponse.
 */
async function registerCredential(config: PasskeyConfig) {
  const cred = VirtualAuthenticator.createCredential();
  const challenge = randomBytes(32).toString('base64url');

  const options = await generateWebauthnRegistrationOptions(config, {
    uid: Buffer.alloc(16, 0xaa).toString('hex'),
    email: 'test@example.com',
    challenge,
  });

  const attestation = VirtualAuthenticator.createAttestationResponse(cred, {
    challenge: options.challenge,
    origin: config.allowedOrigins[0],
    rpId: config.rpId,
  });

  const result = await verifyWebauthnRegistrationResponse(config, {
    response: attestation,
    challenge,
  });

  return { cred, stored: result.data };
}

describe('generateWebauthnRegistrationOptions', () => {
  it('returns the original base64url challenge unchanged', async () => {
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnRegistrationOptions(testConfig(), {
      uid: Buffer.alloc(16, 0xaa).toString('hex'),
      email: 'test@example.com',
      challenge,
    });

    expect(options.challenge).toBe(challenge);
  });

  it('sets rp info from config', async () => {
    const options = await generateWebauthnRegistrationOptions(
      testConfig({ rpId: 'example.com' }),
      {
        uid: Buffer.alloc(16).toString('hex'),
        email: 'alice@example.com',
        challenge: randomBytes(32).toString('base64url'),
      }
    );

    expect(options.rp.id).toBe('example.com');
    expect(options.rp.name).toBe('example.com');
  });

  it('maps authenticatorSelection from config', async () => {
    const options = await generateWebauthnRegistrationOptions(
      testConfig({
        residentKey: 'required',
        authenticatorAttachment: 'platform',
      }),
      {
        uid: Buffer.alloc(16).toString('hex'),
        email: 'alice@example.com',
        challenge: randomBytes(32).toString('base64url'),
      }
    );

    expect(options.authenticatorSelection).toEqual(
      expect.objectContaining({
        residentKey: 'required',
        userVerification: 'required',
        authenticatorAttachment: 'platform',
      })
    );
  });

  it('sets user name from email', async () => {
    const options = await generateWebauthnRegistrationOptions(testConfig(), {
      uid: Buffer.alloc(16, 0xbb).toString('hex'),
      email: 'bob@example.com',
      challenge: randomBytes(32).toString('base64url'),
    });

    expect(options.user.name).toBe('bob@example.com');
  });

  it('sets the ceremony timeout to the configured challenge timeout', async () => {
    const options = await generateWebauthnRegistrationOptions(testConfig(), {
      uid: Buffer.alloc(16, 0xbb).toString('hex'),
      email: 'bob@example.com',
      challenge: randomBytes(32).toString('base64url'),
    });

    expect(options.timeout).toBe(30_000);
  });

  it('omits excludeCredentials when input is not provided', async () => {
    const options = await generateWebauthnRegistrationOptions(testConfig(), {
      uid: Buffer.alloc(16, 0xbb).toString('hex'),
      email: 'bob@example.com',
      challenge: randomBytes(32).toString('base64url'),
    });

    expect(options.excludeCredentials).toEqual([]);
  });

  it('forwards excludeCredentials as base64url with type and transports', async () => {
    const credId = Buffer.from('existing-credential').toString('base64url');

    const options = await generateWebauthnRegistrationOptions(testConfig(), {
      uid: Buffer.alloc(16, 0xbb).toString('hex'),
      email: 'bob@example.com',
      challenge: randomBytes(32).toString('base64url'),
      excludeCredentials: [{ id: credId, transports: ['internal', 'hybrid'] }],
    });

    expect(options.excludeCredentials).toEqual([
      {
        id: credId,
        type: 'public-key',
        transports: ['internal', 'hybrid'],
      },
    ]);
  });

  it('forwards excludeCredentials without transports when not provided', async () => {
    const credId = Buffer.from('existing-credential').toString('base64url');

    const options = await generateWebauthnRegistrationOptions(testConfig(), {
      uid: Buffer.alloc(16, 0xbb).toString('hex'),
      email: 'bob@example.com',
      challenge: randomBytes(32).toString('base64url'),
      excludeCredentials: [{ id: credId }],
    });

    expect(options.excludeCredentials).toEqual([
      { id: credId, type: 'public-key' },
    ]);
  });

  it('requests the PRF extension with the configured salt when requestPrfAtRegistration is enabled and a salt is set', async () => {
    const options = await generateWebauthnRegistrationOptions(
      testConfig({ requestPrfAtRegistration: true, prfSalt: TEST_PRF_SALT }),
      {
        uid: Buffer.alloc(16, 0xbb).toString('hex'),
        email: 'bob@example.com',
        challenge: randomBytes(32).toString('base64url'),
      }
    );

    // credProps is added by SimpleWebAuthn itself; we only own the PRF eval.
    // An empty eval (`prf: {}`) is rejected by Windows Hello (FXA-13991), so
    // the salt must be present.
    expect(options.extensions).toEqual(
      expect.objectContaining({ prf: { eval: { first: TEST_PRF_SALT } } })
    );
  });

  it('omits the PRF extension when requestPrfAtRegistration is enabled but no salt is configured', async () => {
    const options = await generateWebauthnRegistrationOptions(
      testConfig({ requestPrfAtRegistration: true, prfSalt: '' }),
      {
        uid: Buffer.alloc(16, 0xbb).toString('hex'),
        email: 'bob@example.com',
        challenge: randomBytes(32).toString('base64url'),
      }
    );

    // Without a salt we never emit the broken empty `prf: {}`.
    expect(options.extensions).not.toHaveProperty('prf');
  });

  it('omits the PRF extension when requestPrfAtRegistration is disabled', async () => {
    const options = await generateWebauthnRegistrationOptions(
      testConfig({ requestPrfAtRegistration: false, prfSalt: TEST_PRF_SALT }),
      {
        uid: Buffer.alloc(16, 0xbb).toString('hex'),
        email: 'bob@example.com',
        challenge: randomBytes(32).toString('base64url'),
      }
    );

    // SimpleWebAuthn still sets credProps; we only assert our PRF eval is absent.
    expect(options.extensions).not.toHaveProperty('prf');
  });
});

describe('extractPrfEnabled', () => {
  it.each([
    {
      label: 'prf.enabled is true',
      input: { prf: { enabled: true } },
      expected: true,
    },
    {
      label: 'prf.enabled is false',
      input: { prf: { enabled: false } },
      expected: false,
    },
    {
      label: 'prf is present without enabled',
      input: { prf: {} },
      expected: false,
    },
    {
      label: 'prf.enabled is a non-boolean truthy value',
      input: { prf: { enabled: 'false' } },
      expected: false,
    },
    { label: 'prf is absent', input: {}, expected: false },
    {
      label: 'client extension results are undefined',
      input: undefined,
      expected: false,
    },
  ])('returns $expected when $label', ({ input, expected }) => {
    expect(extractPrfEnabled(input)).toBe(expected);
  });
});

describe('verifyWebauthnRegistrationResponse', () => {
  const config = testConfig();

  it('succeeds with a valid attestation and extracts credential data', async () => {
    const cred = VirtualAuthenticator.createCredential();
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnRegistrationOptions(config, {
      uid: Buffer.alloc(16, 0xaa).toString('hex'),
      email: 'test@example.com',
      challenge,
    });

    const attestation = VirtualAuthenticator.createAttestationResponse(cred, {
      challenge: options.challenge,
      origin: TEST_ORIGIN,
      rpId: TEST_RP_ID,
    });

    const result = await verifyWebauthnRegistrationResponse(config, {
      response: attestation,
      challenge,
    });

    expect(result.verified).toBe(true);

    expect(typeof result.data?.credentialId).toBe('string');
    expect(result.data?.credentialId).toBe(cred.id.toString('base64url'));
    expect(result.data?.publicKey).toBeInstanceOf(Buffer);
    expect(result.data?.signCount).toBe(0);
    expect(result.data?.transports).toEqual(['internal']);
    expect(typeof result.data?.aaguid).toBe('string');
    expect(result.data?.aaguid).toBe('00000000-0000-0000-0000-000000000000');
    expect(result.data?.backupEligible).toBe(false);
    expect(result.data?.backupState).toBe(false);
    // No prf in clientExtensionResults → not PRF-enabled.
    expect(result.data?.prfEnabled).toBe(false);
  });

  it('records prfEnabled when the browser reports PRF support', async () => {
    // A config that actually requests PRF, so the ceremony carries the eval
    // salt and the authenticator reports the capability on its own.
    const prfConfig = testConfig({
      requestPrfAtRegistration: true,
      prfSalt: TEST_PRF_SALT,
    });
    const cred = VirtualAuthenticator.createCredential();
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnRegistrationOptions(prfConfig, {
      uid: Buffer.alloc(16, 0xaa).toString('hex'),
      email: 'test@example.com',
      challenge,
    });

    const attestation = VirtualAuthenticator.createAttestationResponse(cred, {
      challenge: options.challenge,
      origin: TEST_ORIGIN,
      rpId: TEST_RP_ID,
      extensions: options.extensions,
    });

    const result = await verifyWebauthnRegistrationResponse(prfConfig, {
      response: attestation,
      challenge,
    });

    expect(result.verified).toBe(true);
    expect(result.data?.prfEnabled).toBe(true);
  });

  it('records prfEnabled as false when the authenticator cannot do PRF', async () => {
    const prfConfig = testConfig({
      requestPrfAtRegistration: true,
      prfSalt: TEST_PRF_SALT,
    });
    const cred = VirtualAuthenticator.createCredential({ prfSupported: false });
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnRegistrationOptions(prfConfig, {
      uid: Buffer.alloc(16, 0xaa).toString('hex'),
      email: 'test@example.com',
      challenge,
    });

    const attestation = VirtualAuthenticator.createAttestationResponse(cred, {
      challenge: options.challenge,
      origin: TEST_ORIGIN,
      rpId: TEST_RP_ID,
      extensions: options.extensions,
    });

    const result = await verifyWebauthnRegistrationResponse(prfConfig, {
      response: attestation,
      challenge,
    });

    expect(result.verified).toBe(true);
    expect(result.data?.prfEnabled).toBe(false);
  });

  it('rejects a mismatched challenge', async () => {
    const cred = VirtualAuthenticator.createCredential();
    const realChallenge = randomBytes(32).toString('base64url');
    const wrongChallenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnRegistrationOptions(config, {
      uid: Buffer.alloc(16, 0xaa).toString('hex'),
      email: 'test@example.com',
      challenge: realChallenge,
    });

    const attestation = VirtualAuthenticator.createAttestationResponse(cred, {
      challenge: options.challenge,
      origin: TEST_ORIGIN,
      rpId: TEST_RP_ID,
    });

    await expect(
      verifyWebauthnRegistrationResponse(config, {
        response: attestation,
        challenge: wrongChallenge,
      })
    ).rejects.toThrow();
  });

  it('rejects a wrong origin', async () => {
    const cred = VirtualAuthenticator.createCredential();
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnRegistrationOptions(config, {
      uid: Buffer.alloc(16, 0xaa).toString('hex'),
      email: 'test@example.com',
      challenge,
    });

    const attestation = VirtualAuthenticator.createAttestationResponse(cred, {
      challenge: options.challenge,
      origin: 'https://evil.example.com',
      rpId: TEST_RP_ID,
    });

    await expect(
      verifyWebauthnRegistrationResponse(config, {
        response: attestation,
        challenge,
      })
    ).rejects.toThrow();
  });

  it('rejects a wrong rpId', async () => {
    const cred = VirtualAuthenticator.createCredential();
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnRegistrationOptions(config, {
      uid: Buffer.alloc(16, 0xaa).toString('hex'),
      email: 'test@example.com',
      challenge,
    });

    const attestation = VirtualAuthenticator.createAttestationResponse(cred, {
      challenge: options.challenge,
      origin: TEST_ORIGIN,
      rpId: 'evil.example.com',
    });

    await expect(
      verifyWebauthnRegistrationResponse(config, {
        response: attestation,
        challenge,
      })
    ).rejects.toThrow();
  });

  it('throws UserVerificationRequiredError for an attestation without user verification', async () => {
    const cred = VirtualAuthenticator.createCredential();
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnRegistrationOptions(config, {
      uid: Buffer.alloc(16, 0xaa).toString('hex'),
      email: 'test@example.com',
      challenge,
    });

    const attestation = VirtualAuthenticator.createAttestationResponse(
      cred,
      { challenge: options.challenge, origin: TEST_ORIGIN, rpId: TEST_RP_ID },
      { userVerified: false }
    );

    await expect(
      verifyWebauthnRegistrationResponse(config, {
        response: attestation,
        challenge,
      })
    ).rejects.toBeInstanceOf(UserVerificationRequiredError);
  });

  it('does not classify a non-UV failure (wrong rpId) as UserVerificationRequiredError', async () => {
    const cred = VirtualAuthenticator.createCredential();
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnRegistrationOptions(config, {
      uid: Buffer.alloc(16, 0xaa).toString('hex'),
      email: 'test@example.com',
      challenge,
    });

    const attestation = VirtualAuthenticator.createAttestationResponse(cred, {
      challenge: options.challenge,
      origin: TEST_ORIGIN,
      rpId: 'evil.example.com',
    });

    const attempt = verifyWebauthnRegistrationResponse(config, {
      response: attestation,
      challenge,
    });
    // Still rejects (for the rpId mismatch) — just not classified as a UV failure.
    await expect(attempt).rejects.toBeInstanceOf(RegistrationVerificationError);
    await expect(attempt).rejects.not.toBeInstanceOf(
      UserVerificationRequiredError
    );
  });

  it('throws RegistrationVerificationError when the library returns verified: false', async () => {
    jest
      .mocked(verifyRegistrationResponse)
      .mockResolvedValueOnce({ verified: false });

    const attempt = verifyWebauthnRegistrationResponse(config, {
      response: {} as RegistrationResponseJSON,
      challenge: randomBytes(32).toString('base64url'),
    });
    await expect(attempt).rejects.toBeInstanceOf(RegistrationVerificationError);
    await expect(attempt).rejects.toThrow('Attestation signature not verified');
  });
});

describe('generateWebauthnAuthenticationOptions', () => {
  const config = testConfig();

  it('returns the original base64url challenge unchanged', async () => {
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnAuthenticationOptions(config, {
      challenge,
      allowCredentials: [],
    });

    expect(options.challenge).toBe(challenge);
  });

  it('sets rpId from config', async () => {
    const options = await generateWebauthnAuthenticationOptions(testConfig(), {
      challenge: randomBytes(32).toString('base64url'),
      allowCredentials: [],
    });

    expect(options.rpId).toBe(TEST_RP_ID);
  });

  it('always sets userVerification to required in generated options', async () => {
    const options = await generateWebauthnAuthenticationOptions(testConfig(), {
      challenge: randomBytes(32).toString('base64url'),
      allowCredentials: [],
    });

    expect(options.userVerification).toBe('required');
  });

  it('keeps the simplewebauthn default timeout rather than the challenge timeout', async () => {
    const options = await generateWebauthnAuthenticationOptions(testConfig(), {
      challenge: randomBytes(32).toString('base64url'),
      allowCredentials: [],
    });

    expect(options.timeout).toBe(60_000);
  });

  it('omits allowCredentials for discoverable flow (empty input)', async () => {
    const options = await generateWebauthnAuthenticationOptions(config, {
      challenge: randomBytes(32).toString('base64url'),
      allowCredentials: [],
    });

    expect(options.allowCredentials).toBeUndefined();
  });

  it('passes base64url credential IDs through to allow-list entries', async () => {
    const credId = Buffer.from('helloworld').toString('base64url');

    const options = await generateWebauthnAuthenticationOptions(config, {
      challenge: randomBytes(32).toString('base64url'),
      allowCredentials: [credId],
    });

    expect(options.allowCredentials).toEqual([
      expect.objectContaining({ id: credId }),
    ]);
  });

  it('requests the PRF extension with the configured salt when requestPrf is true and a salt is set', async () => {
    const options = await generateWebauthnAuthenticationOptions(
      testConfig({ prfSalt: TEST_PRF_SALT }),
      {
        challenge: randomBytes(32).toString('base64url'),
        allowCredentials: [],
        requestPrf: true,
      }
    );

    expect(options.extensions).toEqual(
      expect.objectContaining({ prf: { eval: { first: TEST_PRF_SALT } } })
    );
  });

  it('omits the PRF extension when requestPrf is true but no salt is configured', async () => {
    const options = await generateWebauthnAuthenticationOptions(
      testConfig({ prfSalt: '' }),
      {
        challenge: randomBytes(32).toString('base64url'),
        allowCredentials: [],
        requestPrf: true,
      }
    );

    expect(options.extensions ?? {}).not.toHaveProperty('prf');
  });

  it('omits the PRF extension when requestPrf is false even with a salt', async () => {
    const options = await generateWebauthnAuthenticationOptions(
      testConfig({ prfSalt: TEST_PRF_SALT }),
      {
        challenge: randomBytes(32).toString('base64url'),
        allowCredentials: [],
        requestPrf: false,
      }
    );

    expect(options.extensions ?? {}).not.toHaveProperty('prf');
  });
});

describe('shouldRequestPrfAtAuth', () => {
  const withScope = (scope: PasskeyConfig['requestPrfAtAuthentication']) =>
    testConfig({ requestPrfAtAuthentication: scope, prfSalt: TEST_PRF_SALT });

  it('never requests PRF under the "off" scope', () => {
    expect(shouldRequestPrfAtAuth(withScope('off'), true)).toBe(false);
    expect(shouldRequestPrfAtAuth(withScope('off'), false)).toBe(false);
  });

  it('always requests PRF under the "all" scope', () => {
    expect(shouldRequestPrfAtAuth(withScope('all'), true)).toBe(true);
    expect(shouldRequestPrfAtAuth(withScope('all'), false)).toBe(true);
  });

  it('requests PRF under "keys-required" only for a keys-required sign-in', () => {
    expect(shouldRequestPrfAtAuth(withScope('keys-required'), true)).toBe(true);
    expect(shouldRequestPrfAtAuth(withScope('keys-required'), false)).toBe(
      false
    );
  });

  it('never requests PRF when no salt is configured, even under "all"', () => {
    const noSalt = testConfig({
      requestPrfAtAuthentication: 'all',
      prfSalt: '',
    });
    expect(shouldRequestPrfAtAuth(noSalt, true)).toBe(false);
  });
});

describe('verifyWebauthnAuthenticationResponse', () => {
  const config = testConfig();

  it('succeeds with a valid assertion after registration', async () => {
    const { cred, stored } = await registerCredential(config);
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnAuthenticationOptions(config, {
      challenge,
      allowCredentials: [stored.credentialId],
    });

    const assertion = VirtualAuthenticator.createAssertionResponse(cred, {
      challenge: options.challenge,
      origin: TEST_ORIGIN,
      rpId: TEST_RP_ID,
    });

    const result = await verifyWebauthnAuthenticationResponse(config, {
      response: assertion,
      challenge,
      credentialId: stored.credentialId,
      publicKey: stored.publicKey,
      signCount: stored.signCount,
    });

    expect(result.verified).toBe(true);
    expect(result.data?.newSignCount).toBe(1);
    expect(result.data?.backupState).toBe(false);
  });

  it('tracks incrementing sign counts across assertions', async () => {
    const { cred, stored } = await registerCredential(config);
    let currentSignCount = stored.signCount;

    for (const expectedCount of [1, 2, 3]) {
      const challenge = randomBytes(32).toString('base64url');
      const options = await generateWebauthnAuthenticationOptions(config, {
        challenge,
        allowCredentials: [stored.credentialId],
      });
      const assertion = VirtualAuthenticator.createAssertionResponse(cred, {
        challenge: options.challenge,
        origin: TEST_ORIGIN,
        rpId: TEST_RP_ID,
      });
      const result = await verifyWebauthnAuthenticationResponse(config, {
        response: assertion,
        challenge,
        credentialId: stored.credentialId,
        publicKey: stored.publicKey,
        signCount: currentSignCount,
      });

      expect(result.verified).toBe(true);
      expect(result.data?.newSignCount).toBe(expectedCount);
      if (!result.data) throw Error('narrowing');
      currentSignCount = result.data.newSignCount;
    }
  });

  it('rejects when sign count does not increase', async () => {
    const { cred, stored } = await registerCredential(config);
    stored.signCount += 1;
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnAuthenticationOptions(config, {
      challenge,
      allowCredentials: [stored.credentialId],
    });

    const assertion = VirtualAuthenticator.createAssertionResponse(cred, {
      challenge: options.challenge,
      origin: TEST_ORIGIN,
      rpId: TEST_RP_ID,
    });

    await expect(
      verifyWebauthnAuthenticationResponse(config, {
        response: assertion,
        challenge,
        credentialId: stored.credentialId,
        publicKey: stored.publicKey,
        signCount: stored.signCount,
      })
    ).rejects.toThrow();
  });

  it('accepts sign count 0 -> 0', async () => {
    const { cred, stored } = await registerCredential(config);

    // Set to -1 so that createAssertionResponse's pre-increment emits 0
    cred.signCount = -1;
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnAuthenticationOptions(config, {
      challenge,
      allowCredentials: [stored.credentialId],
    });

    const assertion = VirtualAuthenticator.createAssertionResponse(cred, {
      challenge: options.challenge,
      origin: TEST_ORIGIN,
      rpId: TEST_RP_ID,
    });

    const result = await verifyWebauthnAuthenticationResponse(config, {
      response: assertion,
      challenge,
      credentialId: stored.credentialId,
      publicKey: stored.publicKey,
      signCount: 0,
    });

    expect(result.verified).toBe(true);
  });

  it('rejects a mismatched challenge', async () => {
    const { cred, stored } = await registerCredential(config);
    const realChallenge = randomBytes(32).toString('base64url');
    const wrongChallenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnAuthenticationOptions(config, {
      challenge: realChallenge,
      allowCredentials: [stored.credentialId],
    });

    const assertion = VirtualAuthenticator.createAssertionResponse(cred, {
      challenge: options.challenge,
      origin: TEST_ORIGIN,
      rpId: TEST_RP_ID,
    });

    await expect(
      verifyWebauthnAuthenticationResponse(config, {
        response: assertion,
        challenge: wrongChallenge,
        credentialId: stored.credentialId,
        publicKey: stored.publicKey,
        signCount: stored.signCount,
      })
    ).rejects.toThrow();
  });

  it('rejects a wrong origin', async () => {
    const { cred, stored } = await registerCredential(config);
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnAuthenticationOptions(config, {
      challenge,
      allowCredentials: [stored.credentialId],
    });

    const assertion = VirtualAuthenticator.createAssertionResponse(cred, {
      challenge: options.challenge,
      origin: 'https://evil.example.com',
      rpId: TEST_RP_ID,
    });

    await expect(
      verifyWebauthnAuthenticationResponse(config, {
        response: assertion,
        challenge,
        credentialId: stored.credentialId,
        publicKey: stored.publicKey,
        signCount: stored.signCount,
      })
    ).rejects.toThrow();
  });

  it('rejects a wrong rpId', async () => {
    const { cred, stored } = await registerCredential(config);
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnAuthenticationOptions(config, {
      challenge,
      allowCredentials: [stored.credentialId],
    });

    const assertion = VirtualAuthenticator.createAssertionResponse(cred, {
      challenge: options.challenge,
      origin: TEST_ORIGIN,
      rpId: 'evil.example.com',
    });

    await expect(
      verifyWebauthnAuthenticationResponse(config, {
        response: assertion,
        challenge,
        credentialId: stored.credentialId,
        publicKey: stored.publicKey,
        signCount: stored.signCount,
      })
    ).rejects.toThrow();
  });

  it('throws UserVerificationRequiredError for an assertion without user verification', async () => {
    const { cred, stored } = await registerCredential(config);
    const challenge = randomBytes(32).toString('base64url');

    const options = await generateWebauthnAuthenticationOptions(config, {
      challenge,
      allowCredentials: [stored.credentialId],
    });

    const assertion = VirtualAuthenticator.createAssertionResponse(
      cred,
      { challenge: options.challenge, origin: TEST_ORIGIN, rpId: TEST_RP_ID },
      { userVerified: false }
    );

    await expect(
      verifyWebauthnAuthenticationResponse(config, {
        response: assertion,
        challenge,
        credentialId: stored.credentialId,
        publicKey: stored.publicKey,
        signCount: stored.signCount,
      })
    ).rejects.toBeInstanceOf(UserVerificationRequiredError);
  });
});
