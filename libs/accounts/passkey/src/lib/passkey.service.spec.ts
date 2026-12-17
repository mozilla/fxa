/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Test, TestingModule } from '@nestjs/testing';
import type { AuthenticationResponseJSON } from '@simplewebauthn/server';
import { LOGGER_PROVIDER } from '@fxa/shared/log';
import { StatsDService } from '@fxa/shared/metrics/statsd';
import type {
  AuthenticatorTransportFuture,
  PublicKeyCredentialCreationOptionsJSON,
  RegistrationResponseJSON,
  VerifiedRegistrationResponse,
} from '@simplewebauthn/server';
import { PasskeyConfig, MAX_PASSKEY_NAME_LENGTH } from './passkey.config';
import { PasskeyService, isWrapStale } from './passkey.service';
import { PasskeyManager } from './passkey.manager';
import type { PasskeyRecord } from './passkey.repository';
import { PasskeyChallengeManager } from './passkey.challenge.manager';
import type { PasskeyWrapEnvelope } from './passkey.wrap.repository';
import type { PasskeyWrap } from '@fxa/shared/db/mysql/account';
import { AppError, ERRNO } from '@fxa/accounts/errors';
import * as Sentry from '@sentry/nestjs';

// Registration verification runs the real adapter against a mocked library
// call, so the adapter's error mapping is covered too.
jest.mock('@simplewebauthn/server', () => ({
  ...jest.requireActual('@simplewebauthn/server'),
  verifyRegistrationResponse: jest.fn(),
}));

jest.mock('./webauthn-adapter', () => ({
  ...jest.requireActual('./webauthn-adapter'),
  generateWebauthnRegistrationOptions: jest.fn(),
  generateWebauthnAuthenticationOptions: jest.fn(),
  verifyWebauthnAuthenticationResponse: jest.fn(),
}));

// Stub only captureException so we can assert what does/doesn't reach Sentry.
// The service uses no other Sentry export, so the real module is not needed.
jest.mock('@sentry/nestjs', () => ({
  captureException: jest.fn(),
}));

import { verifyRegistrationResponse } from '@simplewebauthn/server';
import * as webauthnAdapter from './webauthn-adapter';
import { UserVerificationRequiredError } from './webauthn-adapter';

const mockCaptureException = Sentry.captureException as jest.Mock;

const mockGenerateWebauthnRegistrationOptions =
  webauthnAdapter.generateWebauthnRegistrationOptions as jest.Mock;
const mockVerifyRegistrationResponse = jest.mocked(verifyRegistrationResponse);

describe('PasskeyService', () => {
  let service: PasskeyService;

  const MOCK_UID_BUFFER = Buffer.alloc(16, 0xaa);
  const MOCK_UID = MOCK_UID_BUFFER.toString('hex');
  const MOCK_USER_NAME = 'user@example.com';
  const MOCK_CHALLENGE = 'mock-challenge-base64url';
  const MOCK_CREDENTIAL_ID_BUFFER = Buffer.alloc(32, 0xbb);
  const MOCK_CREDENTIAL_ID = MOCK_CREDENTIAL_ID_BUFFER.toString('base64url');
  const MOCK_PUBLIC_KEY = Buffer.alloc(64, 0xcc);
  const MOCK_AAGUID_ZEROS = '00000000-0000-0000-0000-000000000000';
  const MOCK_DEFAULT_NAMES = {
    passkey: 'test-passkey-name',
    securityKey: 'test-security-key-name',
  };

  // PasskeyRecord shape: uid is Buffer (DB-row); credentialId is base64url
  // string; aaguid is hyphenated-UUID string.
  const mockPasskey = {
    uid: MOCK_UID_BUFFER,
    credentialId: MOCK_CREDENTIAL_ID,
    publicKey: MOCK_PUBLIC_KEY,
    signCount: 5,
    backupState: false,
    backupEligible: false,
    prfEnabled: false,
    name: 'Test Passkey',
    createdAt: Date.now(),
    lastUsedAt: null,
    transports: [],
    aaguid: MOCK_AAGUID_ZEROS,
  };

  const MOCK_NOW = 1_700_000_000_000;
  // Older than every stored wrap, so staleness only fires when a test says so.
  const MOCK_KEYS_CHANGED_AT = MOCK_NOW - 1;

  /**
   * Real v1 widths, so a size regression shows up here too.
   */
  const MOCK_ENVELOPE: PasskeyWrapEnvelope = {
    kdfSalt: Buffer.alloc(32, 0x01),
    keyWrapIv: Buffer.alloc(12, 0x03),
    wrappedKb: Buffer.alloc(48, 0x05),
  };

  const storedWrap = (
    override: Partial<PasskeyWrapEnvelope> & { createdAt?: number } = {}
  ): PasskeyWrap => ({
    uid: MOCK_UID_BUFFER,
    credentialId: MOCK_CREDENTIAL_ID_BUFFER,
    ...MOCK_ENVELOPE,
    createdAt: MOCK_NOW,
    ...override,
  });

  /**
   * A full PasskeyRecord from a partial. Tests only care about a field or two,
   * but the typed manager mock needs the whole shape.
   */
  const passkeyRecord = (
    override: Partial<PasskeyRecord> = {}
  ): PasskeyRecord => ({ ...mockPasskey, ...override });

  const mockResponse: AuthenticationResponseJSON = {
    id: MOCK_CREDENTIAL_ID,
    rawId: MOCK_CREDENTIAL_ID,
    response: {
      authenticatorData: 'mock-auth-data',
      clientDataJSON: 'mock-client-data-json',
      signature: 'mock-signature',
    },
    type: 'public-key',
    clientExtensionResults: {},
  };

  const mockStoredChallenge = {
    challenge: MOCK_CHALLENGE,
    type: 'authentication' as const,
    createdAt: Date.now(),
    expiresAt: Date.now() + 60000,
  };

  /**
   * Strongly typed mock of the PasskeyManager, with only necessary methods stubbed.
   * The service is tested in isolation, so the manager is mocked to avoid hitting the database.
   */
  const mockManager: jest.Mocked<
    Pick<
      PasskeyManager,
      | 'checkPasskeyCount'
      | 'registerPasskey'
      | 'listPasskeysForUser'
      | 'listPasskeysWithWrapStateForUser'
      | 'countPasskeys'
      | 'countPasskeyWraps'
      | 'findPasskeyByCredentialId'
      | 'findPasskeyByUidAndCredentialId'
      | 'updatePasskeyAfterAuth'
      | 'renamePasskey'
      | 'setPasskeyPrfEnabled'
      | 'deletePasskey'
      | 'findPasskeyWrap'
      | 'createPasskeyWrap'
      | 'deletePasskeyWrap'
    >
  > = {
    checkPasskeyCount: jest.fn(),
    registerPasskey: jest.fn(),
    listPasskeysForUser: jest.fn(),
    listPasskeysWithWrapStateForUser: jest.fn(),
    countPasskeys: jest.fn(),
    countPasskeyWraps: jest.fn(),
    findPasskeyByCredentialId: jest.fn(),
    findPasskeyByUidAndCredentialId: jest.fn(),
    updatePasskeyAfterAuth: jest.fn(),
    renamePasskey: jest.fn(),
    setPasskeyPrfEnabled: jest.fn(),
    deletePasskey: jest.fn(),
    findPasskeyWrap: jest.fn(),
    createPasskeyWrap: jest.fn(),
    deletePasskeyWrap: jest.fn(),
  };

  const mockChallengeManager: jest.Mocked<
    Pick<
      PasskeyChallengeManager,
      | 'generateRegistrationChallenge'
      | 'consumeRegistrationChallenge'
      | 'generateAuthenticationChallenge'
      | 'consumeAuthenticationChallenge'
      | 'generateVerificationChallenge'
      | 'consumeVerificationChallenge'
    >
  > = {
    generateRegistrationChallenge: jest.fn(),
    consumeRegistrationChallenge: jest.fn(),
    generateAuthenticationChallenge: jest.fn(),
    consumeAuthenticationChallenge: jest.fn(),
    generateVerificationChallenge: jest.fn(),
    consumeVerificationChallenge: jest.fn(),
  };

  const mockMetrics = {
    increment: jest.fn(),
  };

  const mockLogger = {
    log: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
  };

  const mockConfig = new PasskeyConfig({
    enabled: true,
    rpId: 'accounts.firefox.com',
    allowedOrigins: ['https://accounts.firefox.com'],
    maxPasskeysPerUser: 10,
    challengeTimeout: 30_000,
    residentKey: 'required',
    requestPrfAtRegistration: false,
    prfSalt: '',
    requestPrfAtAuthentication: 'off',
  });

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PasskeyService,
        { provide: PasskeyManager, useValue: mockManager },
        { provide: PasskeyChallengeManager, useValue: mockChallengeManager },
        { provide: PasskeyConfig, useValue: mockConfig },
        { provide: StatsDService, useValue: mockMetrics },
        { provide: LOGGER_PROVIDER, useValue: mockLogger },
      ],
    }).compile();

    service = module.get(PasskeyService);
  });

  describe('generateRegistrationChallenge', () => {
    const mockWebAuthnOptions: PublicKeyCredentialCreationOptionsJSON = {
      rp: { name: 'accounts.firefox.com', id: 'accounts.firefox.com' },
      user: {
        id: 'mock-user-id',
        name: 'user@example.com',
        displayName: 'user@example.com',
      },
      challenge: MOCK_CHALLENGE,
      pubKeyCredParams: [],
      timeout: 60000,
      attestation: 'none',
    } as unknown as PublicKeyCredentialCreationOptionsJSON;

    beforeEach(() => {
      mockManager.checkPasskeyCount.mockResolvedValue(undefined);
      mockManager.listPasskeysForUser.mockResolvedValue([]);
      mockChallengeManager.generateRegistrationChallenge.mockResolvedValue(
        MOCK_CHALLENGE
      );
      mockGenerateWebauthnRegistrationOptions.mockResolvedValue(
        mockWebAuthnOptions
      );
    });

    it('returns PublicKeyCredentialCreationOptionsJSON from the adapter', async () => {
      const result = await service.generateRegistrationChallenge(
        MOCK_UID,
        MOCK_USER_NAME
      );
      expect(result).toBe(mockWebAuthnOptions);
    });

    it('calls passkeyManager.checkPasskeyCount with uid before generating challenge', async () => {
      await service.generateRegistrationChallenge(MOCK_UID, MOCK_USER_NAME);
      expect(mockManager.checkPasskeyCount).toHaveBeenCalledWith(MOCK_UID);

      const [checkCallOrder] =
        mockManager.checkPasskeyCount.mock.invocationCallOrder;
      const [generateChallengeCallOrder] =
        mockChallengeManager.generateRegistrationChallenge.mock
          .invocationCallOrder;
      expect(checkCallOrder).toBeLessThan(generateChallengeCallOrder);
    });

    it('passes correct arguments to challengeManager and adapter', async () => {
      await service.generateRegistrationChallenge(MOCK_UID, MOCK_USER_NAME);

      expect(
        mockChallengeManager.generateRegistrationChallenge
      ).toHaveBeenCalledWith(MOCK_UID);

      expect(
        webauthnAdapter.generateWebauthnRegistrationOptions
      ).toHaveBeenCalledWith(
        mockConfig,
        expect.objectContaining({
          uid: MOCK_UID,
          email: MOCK_USER_NAME,
          challenge: MOCK_CHALLENGE,
        })
      );
    });

    it('passes empty excludeCredentials when user has no existing passkeys', async () => {
      mockManager.listPasskeysForUser.mockResolvedValue([]);

      await service.generateRegistrationChallenge(MOCK_UID, MOCK_USER_NAME);

      expect(mockManager.listPasskeysForUser).toHaveBeenCalledWith(MOCK_UID);
      expect(
        webauthnAdapter.generateWebauthnRegistrationOptions
      ).toHaveBeenCalledWith(
        mockConfig,
        expect.objectContaining({ excludeCredentials: [] })
      );
    });

    it('forwards existing passkeys as excludeCredentials with id and transports', async () => {
      const otherCredentialId = Buffer.alloc(32, 0xdd);
      mockManager.listPasskeysForUser.mockResolvedValue([
        { ...mockPasskey, transports: ['internal'] },
        {
          ...mockPasskey,
          credentialId: otherCredentialId.toString('base64url'),
          transports: ['usb', 'nfc'],
        },
      ]);

      await service.generateRegistrationChallenge(MOCK_UID, MOCK_USER_NAME);

      expect(
        webauthnAdapter.generateWebauthnRegistrationOptions
      ).toHaveBeenCalledWith(
        mockConfig,
        expect.objectContaining({
          excludeCredentials: [
            { id: MOCK_CREDENTIAL_ID, transports: ['internal'] },
            {
              id: otherCredentialId.toString('base64url'),
              transports: ['usb', 'nfc'],
            },
          ],
        })
      );
    });
  });

  describe('createPasskeyFromRegistrationResponse', () => {
    const mockResponse = {
      clientExtensionResults: { prf: { enabled: true } },
    } as unknown as RegistrationResponseJSON;

    const mockVerifiedData = {
      credentialId: MOCK_CREDENTIAL_ID,
      publicKey: MOCK_PUBLIC_KEY,
      signCount: 0,
      transports: ['internal'],
      aaguid: MOCK_AAGUID_ZEROS,
      backupEligible: false,
      backupState: false,
      prfEnabled: true,
    };

    const libraryVerified = (
      transports: AuthenticatorTransportFuture[] = ['internal']
    ) =>
      ({
        verified: true,
        registrationInfo: {
          fmt: 'none',
          aaguid: MOCK_AAGUID_ZEROS,
          credential: {
            id: MOCK_CREDENTIAL_ID,
            publicKey: new Uint8Array(MOCK_PUBLIC_KEY),
            counter: 0,
            transports,
          },
          credentialType: 'public-key',
          attestationObject: new Uint8Array(0),
          userVerified: true,
          credentialDeviceType: 'singleDevice',
          credentialBackedUp: false,
          origin: 'https://accounts.firefox.com',
          rpID: 'accounts.firefox.com',
        },
      }) satisfies VerifiedRegistrationResponse;

    beforeEach(() => {
      mockChallengeManager.consumeRegistrationChallenge.mockResolvedValue({
        challenge: MOCK_CHALLENGE,
        type: 'registration',
        uid: MOCK_UID,
        createdAt: Date.now() - 1000,
        expiresAt: Date.now() + 299000,
      });
      mockVerifyRegistrationResponse.mockResolvedValue(libraryVerified());
      mockManager.registerPasskey.mockResolvedValue(undefined);
      mockManager.listPasskeysForUser.mockResolvedValue([]);
    });

    it('throws passkeyChallengeNotFound AppError and does not call adapter when challenge is invalid', async () => {
      mockChallengeManager.consumeRegistrationChallenge.mockResolvedValue(null);
      await expect(
        service.createPasskeyFromRegistrationResponse(
          MOCK_UID,
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_DEFAULT_NAMES
        )
      ).rejects.toMatchObject({
        errno: 229,
        message: 'Passkey challenge not found',
        code: 404,
      });
      expect(mockVerifyRegistrationResponse).not.toHaveBeenCalled();
    });

    it('throws passkeyRegistrationFailed AppError and reports to Sentry once when the library returns verified: false', async () => {
      mockVerifyRegistrationResponse.mockResolvedValue({ verified: false });
      await expect(
        service.createPasskeyFromRegistrationResponse(
          MOCK_UID,
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_DEFAULT_NAMES
        )
      ).rejects.toMatchObject({
        errno: 228,
        message: 'Passkey registration failed',
        output: { statusCode: 400 },
      });
      expect(mockCaptureException).toHaveBeenCalledTimes(1);
      expect(mockCaptureException).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Attestation signature not verified',
        }),
        { fingerprint: ['passkey.registration.verificationError'] }
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.registration.failed',
        { reason: 'verificationError' }
      );
    });

    it('returns errno 228 with status 400 when the library throws', async () => {
      mockVerifyRegistrationResponse.mockRejectedValue(
        new Error('Credential ID was not base64url-encoded')
      );
      await expect(
        service.createPasskeyFromRegistrationResponse(
          MOCK_UID,
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_DEFAULT_NAMES
        )
      ).rejects.toMatchObject({
        errno: 228,
        output: { statusCode: 400 },
      });
    });

    it('logs passkey.registration.verificationError and reports to Sentry once when the library throws', async () => {
      mockVerifyRegistrationResponse.mockRejectedValue(
        new Error('Credential ID was not base64url-encoded')
      );
      await expect(
        service.createPasskeyFromRegistrationResponse(
          MOCK_UID,
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_DEFAULT_NAMES
        )
      ).rejects.toThrow();
      expect(mockLogger.warn).toHaveBeenCalledWith(
        'passkey.registration.verificationError',
        { uid: MOCK_UID, error: 'Credential ID was not base64url-encoded' }
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.registration.failed',
        { reason: 'verificationError' }
      );
      expect(mockCaptureException).toHaveBeenCalledTimes(1);
      expect(mockCaptureException).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Credential ID was not base64url-encoded',
        }),
        { fingerprint: ['passkey.registration.verificationError'] }
      );
    });

    it('rethrows an error after verification and counts it as unexpected', async () => {
      // No registrationInfo makes the adapter's destructure throw a TypeError.
      mockVerifyRegistrationResponse.mockResolvedValue({
        verified: true,
      } as VerifiedRegistrationResponse);
      await expect(
        service.createPasskeyFromRegistrationResponse(
          MOCK_UID,
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_DEFAULT_NAMES
        )
      ).rejects.toThrow(TypeError);
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.registration.failed',
        { reason: 'unexpected' }
      );
      expect(mockLogger.warn).not.toHaveBeenCalled();
      expect(mockCaptureException).not.toHaveBeenCalled();
    });

    it('caps the logged library error at 200 characters', async () => {
      mockVerifyRegistrationResponse.mockRejectedValue(
        new Error('x'.repeat(300))
      );
      await expect(
        service.createPasskeyFromRegistrationResponse(
          MOCK_UID,
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_DEFAULT_NAMES
        )
      ).rejects.toThrow();
      expect(mockLogger.warn).toHaveBeenCalledWith(
        'passkey.registration.verificationError',
        { uid: MOCK_UID, error: 'x'.repeat(200) }
      );
    });

    it('throws passkeyUserVerificationRequired AppError when the authenticator does not verify the user', async () => {
      mockVerifyRegistrationResponse.mockRejectedValue(
        new Error(
          'User verification was required, but user could not be verified'
        )
      );
      await expect(
        service.createPasskeyFromRegistrationResponse(
          MOCK_UID,
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_DEFAULT_NAMES
        )
      ).rejects.toMatchObject(AppError.passkeyUserVerificationRequired());
    });

    it('does not capture a user-verification failure in Sentry and increments the userVerificationFailed metric', async () => {
      mockVerifyRegistrationResponse.mockRejectedValue(
        new Error(
          'User verification was required, but user could not be verified'
        )
      );
      await expect(
        service.createPasskeyFromRegistrationResponse(
          MOCK_UID,
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_DEFAULT_NAMES
        )
      ).rejects.toThrow();
      expect(mockCaptureException).not.toHaveBeenCalled();
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.registration.failed',
        { reason: 'userVerificationFailed' }
      );
    });

    it('calls challengeManager.consumeRegistrationChallenge with challenge and uid', async () => {
      await service.createPasskeyFromRegistrationResponse(
        MOCK_UID,
        mockResponse,
        MOCK_CHALLENGE,
        MOCK_DEFAULT_NAMES
      );
      expect(
        mockChallengeManager.consumeRegistrationChallenge
      ).toHaveBeenCalledWith(MOCK_CHALLENGE, MOCK_UID);
    });

    it('calls passkeyManager.registerPasskey with the uid and passkey data', async () => {
      await service.createPasskeyFromRegistrationResponse(
        MOCK_UID,
        mockResponse,
        MOCK_CHALLENGE,
        MOCK_DEFAULT_NAMES
      );

      expect(mockManager.registerPasskey).toHaveBeenCalledWith(
        MOCK_UID,
        expect.objectContaining({
          createdAt: expect.any(Number),
          lastUsedAt: null,
          ...mockVerifiedData,
        })
      );
    });

    it('returns the persisted passkey data, increments the success metric, and logs the registration', async () => {
      const result = await service.createPasskeyFromRegistrationResponse(
        MOCK_UID,
        mockResponse,
        MOCK_CHALLENGE,
        MOCK_DEFAULT_NAMES
      );
      expect(result).toEqual(
        expect.objectContaining({
          name: MOCK_DEFAULT_NAMES.passkey,
          credentialId: MOCK_CREDENTIAL_ID,
          publicKey: MOCK_PUBLIC_KEY,
          signCount: 0,
          transports: ['internal'],
          aaguid: MOCK_AAGUID_ZEROS,
          createdAt: expect.any(Number),
          lastUsedAt: null,
          backupEligible: false,
          backupState: false,
          prfEnabled: true,
        })
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.registration.success'
      );
      expect(mockLogger.log).toHaveBeenCalledWith(
        'passkey.registered',
        expect.objectContaining({ uid: MOCK_UID })
      );
    });

    it('propagates PasskeyAlreadyRegisteredError from registerPasskey without wrapping', async () => {
      mockManager.registerPasskey.mockRejectedValue(
        AppError.passkeyAlreadyRegistered()
      );

      await expect(
        service.createPasskeyFromRegistrationResponse(
          MOCK_UID,
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_DEFAULT_NAMES
        )
      ).rejects.toThrow(AppError.passkeyAlreadyRegistered());
    });

    it('propagates passkeyLimitReached AppError from registerPasskey without wrapping', async () => {
      mockManager.registerPasskey.mockRejectedValue(
        AppError.passkeyLimitReached(1)
      );

      await expect(
        service.createPasskeyFromRegistrationResponse(
          MOCK_UID,
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_DEFAULT_NAMES
        )
      ).rejects.toMatchObject(AppError.passkeyLimitReached(1));
    });

    describe('passkey name generation (via createPasskeyFromRegistrationResponse)', () => {
      async function getRegisteredPasskeyName(
        transports: AuthenticatorTransportFuture[]
      ): Promise<string> {
        mockVerifyRegistrationResponse.mockResolvedValue(
          libraryVerified(transports)
        );
        await service.createPasskeyFromRegistrationResponse(
          MOCK_UID,
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_DEFAULT_NAMES
        );
        const [, data] = mockManager.registerPasskey.mock.calls[0];
        return data.name;
      }

      it.each<{ transports: AuthenticatorTransportFuture[] }>([
        { transports: ['usb'] },
        { transports: ['nfc'] },
        { transports: ['usb', 'nfc'] },
        { transports: ['ble', 'smart-card'] },
      ])(
        'uses the security key name for roaming transports $transports',
        async ({ transports }) => {
          expect(await getRegisteredPasskeyName(transports)).toBe(
            'test-security-key-name'
          );
        }
      );

      it.each<{ transports: AuthenticatorTransportFuture[] }>([
        { transports: ['internal'] },
        { transports: ['hybrid'] },
        { transports: ['internal', 'hybrid'] },
        { transports: ['hybrid', 'usb'] },
        { transports: [] },
        { transports: ['cable'] },
        { transports: ['cable', 'usb'] },
      ])(
        'uses the passkey name for transports $transports',
        async ({ transports }) => {
          expect(await getRegisteredPasskeyName(transports)).toBe(
            'test-passkey-name'
          );
        }
      );

      it('appends " 2" when a passkey with the same base name already exists', async () => {
        mockManager.listPasskeysForUser.mockResolvedValue([
          passkeyRecord({ name: 'test-passkey-name' }),
        ]);
        expect(await getRegisteredPasskeyName(['internal'])).toBe(
          'test-passkey-name 2'
        );
      });

      it('appends " 3" when base name and " 2" both exist', async () => {
        mockManager.listPasskeysForUser.mockResolvedValue([
          passkeyRecord({ name: 'test-passkey-name' }),
          passkeyRecord({ name: 'test-passkey-name 2' }),
        ]);
        expect(await getRegisteredPasskeyName(['internal'])).toBe(
          'test-passkey-name 3'
        );
      });

      it('does not enumerate when existing passkeys have a different base name', async () => {
        mockManager.listPasskeysForUser.mockResolvedValue([
          passkeyRecord({ name: 'test-security-key-name' }),
          passkeyRecord({ name: 'test-security-key-name 2' }),
        ]);
        expect(await getRegisteredPasskeyName(['internal'])).toBe(
          'test-passkey-name'
        );
      });

      it('increments past the highest suffix, never reuses a gap left by a rename', async () => {
        mockManager.listPasskeysForUser.mockResolvedValue([
          passkeyRecord({ name: 'test-passkey-name' }),
          passkeyRecord({ name: 'test-passkey-name 3' }),
        ]);
        expect(await getRegisteredPasskeyName(['internal'])).toBe(
          'test-passkey-name 4'
        );
      });

      it('ignores user-renamed passkeys when computing the next suffix', async () => {
        mockManager.listPasskeysForUser.mockResolvedValue([
          passkeyRecord({ name: 'test-passkey-name' }),
          passkeyRecord({ name: 'My Yubikey' }),
        ]);
        expect(await getRegisteredPasskeyName(['internal'])).toBe(
          'test-passkey-name 2'
        );
      });
    });
  });

  describe('generateAuthenticationChallenge', () => {
    const mockOptions = {
      challenge: MOCK_CHALLENGE,
      allowCredentials: [],
      timeout: 60000,
      rpId: 'accounts.firefox.com',
      userVerification: 'required',
    };

    beforeEach(() => {
      mockChallengeManager.generateAuthenticationChallenge.mockResolvedValue(
        MOCK_CHALLENGE
      );
      (
        webauthnAdapter.generateWebauthnAuthenticationOptions as jest.Mock
      ).mockResolvedValue(mockOptions);
    });

    it('returns WebAuthn authentication options', async () => {
      const result = await service.generateAuthenticationChallenge();
      expect(result).toBe(mockOptions);
    });

    it('generates a challenge via ChallengeManager', async () => {
      await service.generateAuthenticationChallenge();
      expect(
        mockChallengeManager.generateAuthenticationChallenge
      ).toHaveBeenCalledTimes(1);
    });

    it('calls generateAuthenticationOptions with empty allowCredentials when no uid', async () => {
      await service.generateAuthenticationChallenge();
      expect(
        webauthnAdapter.generateWebauthnAuthenticationOptions
      ).toHaveBeenCalledWith(mockConfig, {
        challenge: MOCK_CHALLENGE,
        allowCredentials: [],
        requestPrf: false,
      });
    });

    it('does not call listPasskeysForUser when uid is not provided', async () => {
      await service.generateAuthenticationChallenge();
      expect(mockManager.listPasskeysForUser).not.toHaveBeenCalled();
    });

    it('includes user credential IDs in allowCredentials when uid is provided', async () => {
      mockManager.listPasskeysForUser.mockResolvedValue([mockPasskey]);

      await service.generateAuthenticationChallenge({ uid: MOCK_UID });

      expect(mockManager.listPasskeysForUser).toHaveBeenCalledWith(MOCK_UID);
      expect(
        webauthnAdapter.generateWebauthnAuthenticationOptions
      ).toHaveBeenCalledWith(mockConfig, {
        challenge: MOCK_CHALLENGE,
        allowCredentials: [MOCK_CREDENTIAL_ID],
        requestPrf: false,
      });
    });

    it('passes empty allowCredentials when user has no passkeys', async () => {
      mockManager.listPasskeysForUser.mockResolvedValue([]);

      await service.generateAuthenticationChallenge({ uid: MOCK_UID });

      expect(
        webauthnAdapter.generateWebauthnAuthenticationOptions
      ).toHaveBeenCalledWith(mockConfig, {
        challenge: MOCK_CHALLENGE,
        allowCredentials: [],
        requestPrf: false,
      });
    });

    it('requests PRF and increments passkey.authentication.prf.requested under the all scope', async () => {
      const configAll = new PasskeyConfig({
        ...mockConfig,
        requestPrfAtAuthentication: 'all',
        prfSalt: 'dGVzdC1wcmYtc2FsdA',
      });
      const serviceAll = new PasskeyService(
        mockManager as unknown as PasskeyManager,
        mockChallengeManager as unknown as PasskeyChallengeManager,
        configAll,
        mockMetrics as never,
        mockLogger as never
      );

      await serviceAll.generateAuthenticationChallenge({ keysRequired: false });

      expect(
        webauthnAdapter.generateWebauthnAuthenticationOptions
      ).toHaveBeenCalledWith(configAll, {
        challenge: MOCK_CHALLENGE,
        allowCredentials: [],
        requestPrf: true,
      });
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.authentication.prf.requested'
      );
    });

    it('does not request PRF (or increment the metric) when no salt is configured', async () => {
      const configNoSalt = new PasskeyConfig({
        ...mockConfig,
        requestPrfAtAuthentication: 'all',
        prfSalt: '',
      });
      const serviceNoSalt = new PasskeyService(
        mockManager as unknown as PasskeyManager,
        mockChallengeManager as unknown as PasskeyChallengeManager,
        configNoSalt,
        mockMetrics as never,
        mockLogger as never
      );

      await serviceNoSalt.generateAuthenticationChallenge({
        keysRequired: true,
      });

      expect(
        webauthnAdapter.generateWebauthnAuthenticationOptions
      ).toHaveBeenCalledWith(
        configNoSalt,
        expect.objectContaining({ requestPrf: false })
      );
      expect(mockMetrics.increment).not.toHaveBeenCalledWith(
        'passkey.authentication.prf.requested'
      );
    });

    it('requests PRF under keys-required scope only when keysRequired is true', async () => {
      const configKeysRequired = new PasskeyConfig({
        ...mockConfig,
        requestPrfAtAuthentication: 'keys-required',
        prfSalt: 'dGVzdC1wcmYtc2FsdA',
      });
      const serviceKeysRequired = new PasskeyService(
        mockManager as unknown as PasskeyManager,
        mockChallengeManager as unknown as PasskeyChallengeManager,
        configKeysRequired,
        mockMetrics as never,
        mockLogger as never
      );

      await serviceKeysRequired.generateAuthenticationChallenge({
        keysRequired: true,
      });

      expect(
        webauthnAdapter.generateWebauthnAuthenticationOptions
      ).toHaveBeenCalledWith(
        configKeysRequired,
        expect.objectContaining({ requestPrf: true })
      );
    });
  });

  describe('verifyWebauthnAuthenticationResponse', () => {
    beforeEach(() => {
      mockManager.findPasskeyByCredentialId.mockResolvedValue(mockPasskey);
      mockChallengeManager.consumeAuthenticationChallenge.mockResolvedValue(
        mockStoredChallenge
      );
      mockManager.updatePasskeyAfterAuth.mockResolvedValue(true);
      (
        webauthnAdapter.verifyWebauthnAuthenticationResponse as jest.Mock
      ).mockResolvedValue({
        verified: true,
        data: { newSignCount: 6, backupState: false },
      });
    });

    it('returns uid on successful verification', async () => {
      const result = await service.verifyAuthenticationResponse(
        mockResponse,
        MOCK_CHALLENGE
      );
      expect(result).toEqual({
        uid: MOCK_UID,
        credentialId: MOCK_CREDENTIAL_ID,
      });
    });

    it('returns the stored credentialId, not the one from the request', async () => {
      mockManager.findPasskeyByUidAndCredentialId.mockResolvedValue(
        mockPasskey
      );
      mockManager.findPasskeyByCredentialId.mockResolvedValue({
        ...mockPasskey,
        credentialId: 'stored-canonical-id',
      });

      const result = await service.verifyAuthenticationResponse(
        { ...mockResponse, id: MOCK_CREDENTIAL_ID },
        MOCK_CHALLENGE
      );

      expect(result.credentialId).toBe('stored-canonical-id');
    });

    it('looks up passkey by credential ID decoded from response.id', async () => {
      await service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE);
      expect(mockManager.findPasskeyByCredentialId).toHaveBeenCalledWith(
        MOCK_CREDENTIAL_ID
      );
    });

    it('validates the challenge as authentication type', async () => {
      await service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE);
      expect(
        mockChallengeManager.consumeAuthenticationChallenge
      ).toHaveBeenCalledWith(MOCK_CHALLENGE);
      expect(
        mockChallengeManager.consumeVerificationChallenge
      ).not.toHaveBeenCalled();
    });

    it('calls verifyWebauthnAuthenticationResponse adapter with correct passkey data', async () => {
      await service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE);
      expect(
        webauthnAdapter.verifyWebauthnAuthenticationResponse
      ).toHaveBeenCalledWith(mockConfig, {
        response: mockResponse,
        challenge: MOCK_CHALLENGE,
        credentialId: MOCK_CREDENTIAL_ID,
        publicKey: mockPasskey.publicKey,
        signCount: mockPasskey.signCount,
      });
    });

    it('updates passkey with new signCount and backupState after verification', async () => {
      await service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE);
      expect(mockManager.updatePasskeyAfterAuth).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        6,
        false
      );
    });

    it('logs a security event and increments the success metric', async () => {
      await service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE);
      expect(mockLogger.log).toHaveBeenCalledWith(
        'passkey.authenticated',
        expect.objectContaining({ uid: MOCK_UID })
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.authentication.success'
      );
    });

    it('succeeds when expectedUid matches the passkey owner', async () => {
      const result = await service.verifyAuthenticationResponse(
        mockResponse,
        MOCK_CHALLENGE,
        MOCK_UID
      );
      expect(result).toEqual({
        uid: MOCK_UID,
        credentialId: MOCK_CREDENTIAL_ID,
      });
    });

    it('throws a passkeyNotFound AppError when the credential is not registered', async () => {
      mockManager.findPasskeyByCredentialId.mockResolvedValue(undefined);

      await expect(
        service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE)
      ).rejects.toMatchObject({ errno: 224 });
    });

    it('consumes the challenge when the credential is not registered', async () => {
      mockManager.findPasskeyByCredentialId.mockResolvedValue(undefined);

      await expect(
        service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE)
      ).rejects.toMatchObject({ errno: 224 });
      expect(
        mockChallengeManager.consumeAuthenticationChallenge
      ).toHaveBeenCalledWith(MOCK_CHALLENGE);
    });

    it('throws a passkeyChallengeNotFound AppError when the challenge is not found or expired', async () => {
      mockChallengeManager.consumeAuthenticationChallenge.mockResolvedValue(
        null
      );

      await expect(
        service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE)
      ).rejects.toMatchObject({ errno: 229 });
    });

    it('throws a passkeyAuthenticationFailed AppError when the assertion is not verified', async () => {
      (
        webauthnAdapter.verifyWebauthnAuthenticationResponse as jest.Mock
      ).mockResolvedValue({ verified: false });

      await expect(
        service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE)
      ).rejects.toMatchObject({ errno: 227 });
    });

    it('throws a passkeyAuthenticationFailed AppError when the adapter throws', async () => {
      (
        webauthnAdapter.verifyWebauthnAuthenticationResponse as jest.Mock
      ).mockRejectedValue(new Error('crypto error'));

      await expect(
        service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE)
      ).rejects.toMatchObject({ errno: 227 });
    });

    it('throws a passkeyAuthenticationFailed AppError when expectedUid does not match the passkey owner', async () => {
      const wrongUid = '00'.repeat(16);

      await expect(
        service.verifyAuthenticationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          wrongUid
        )
      ).rejects.toMatchObject({ errno: 227 });
      expect(
        mockChallengeManager.consumeAuthenticationChallenge
      ).toHaveBeenCalledWith(MOCK_CHALLENGE);
    });

    it('logs a signCount rollback warning when simplewebauthn throws a counter error', async () => {
      (
        webauthnAdapter.verifyWebauthnAuthenticationResponse as jest.Mock
      ).mockRejectedValue(
        // Exact message thrown by @simplewebauthn/server
        new Error('Response counter value 2 was lower than expected 5')
      );

      await expect(
        service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE)
      ).rejects.toMatchObject({ errno: 227 });

      expect(mockLogger.warn).toHaveBeenCalledWith(
        'passkey.signCount.rollback',
        expect.objectContaining({
          uid: MOCK_UID,
          credentialId: MOCK_CREDENTIAL_ID,
          oldCount: mockPasskey.signCount,
        })
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.signCount.rollback'
      );
    });

    it('does not log a rollback warning for non-counter adapter errors', async () => {
      (
        webauthnAdapter.verifyWebauthnAuthenticationResponse as jest.Mock
      ).mockRejectedValue(new Error('Invalid signature'));

      await expect(
        service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE)
      ).rejects.toMatchObject({ errno: 227 });

      expect(mockLogger.warn).not.toHaveBeenCalledWith(
        'passkey.signCount.rollback',
        expect.anything()
      );
      expect(mockMetrics.increment).not.toHaveBeenCalledWith(
        'passkey.signCount.rollback'
      );
    });

    it('throws a passkeyAuthenticationFailed AppError and increments the userVerificationFailed metric', async () => {
      (
        webauthnAdapter.verifyWebauthnAuthenticationResponse as jest.Mock
      ).mockRejectedValue(new UserVerificationRequiredError());

      await expect(
        service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE)
      ).rejects.toMatchObject({ errno: 227 });

      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.authentication.failed',
        { reason: 'userVerificationFailed' }
      );
    });

    it('throws a passkeyAuthenticationFailed AppError and logs when updatePasskeyAfterAuth returns false', async () => {
      mockManager.updatePasskeyAfterAuth.mockResolvedValue(false);

      await expect(
        service.verifyAuthenticationResponse(mockResponse, MOCK_CHALLENGE)
      ).rejects.toMatchObject({ errno: 227 });

      expect(mockLogger.error).toHaveBeenCalledWith(
        'passkey.updateAfterAuth.failed',
        expect.objectContaining({
          uid: MOCK_UID,
          credentialId: MOCK_CREDENTIAL_ID,
          newSignCount: 6,
        })
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.authentication.failed',
        { reason: 'updateFailed' }
      );
    });

    describe('PRF roll-forward', () => {
      it('rolls prfEnabled forward when prfSupported is true and the flag is currently false', async () => {
        mockManager.setPasskeyPrfEnabled.mockResolvedValue(true);

        const result = await service.verifyAuthenticationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          undefined,
          true
        );

        expect(result).toEqual({
          uid: MOCK_UID,
          credentialId: MOCK_CREDENTIAL_ID,
        });
        expect(mockManager.setPasskeyPrfEnabled).toHaveBeenCalledWith(
          MOCK_UID,
          MOCK_CREDENTIAL_ID
        );
        expect(mockMetrics.increment).toHaveBeenCalledWith(
          'passkey.authentication.prf.update_applied'
        );
      });

      it('does not attempt a roll-forward when prfSupported is false', async () => {
        await service.verifyAuthenticationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          undefined,
          false
        );

        expect(mockManager.setPasskeyPrfEnabled).not.toHaveBeenCalled();
      });

      it('does not attempt a roll-forward when the flag is already true (in-memory guard)', async () => {
        mockManager.findPasskeyByCredentialId.mockResolvedValue({
          ...mockPasskey,
          prfEnabled: true,
        });

        await service.verifyAuthenticationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          undefined,
          true
        );

        expect(mockManager.setPasskeyPrfEnabled).not.toHaveBeenCalled();
      });

      it('increments update_noop when the row was already flipped by a concurrent write', async () => {
        mockManager.setPasskeyPrfEnabled.mockResolvedValue(false);

        await service.verifyAuthenticationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          undefined,
          true
        );

        expect(mockMetrics.increment).toHaveBeenCalledWith(
          'passkey.authentication.prf.update_noop'
        );
      });

      it('still returns uid and never fails sign-in when the roll-forward rejects', async () => {
        mockManager.setPasskeyPrfEnabled.mockRejectedValue(
          new Error('db down')
        );

        const result = await service.verifyAuthenticationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          undefined,
          true
        );

        expect(result).toEqual({
          uid: MOCK_UID,
          credentialId: MOCK_CREDENTIAL_ID,
        });
        expect(mockMetrics.increment).toHaveBeenCalledWith(
          'passkey.authentication.prf.update_failed',
          { reason: 'dbError' }
        );
      });
    });
  });

  describe('listPasskeysForUser', () => {
    const mockPasskeys = [
      { ...passkeyRecord({ name: 'Passkey' }), hasPasswordlessSync: true },
    ];

    it('returns passkeys with their wrap state and increments the success metric', async () => {
      mockManager.listPasskeysWithWrapStateForUser.mockResolvedValue(
        mockPasskeys
      );
      const result = await service.listPasskeysForUser(MOCK_UID);
      expect(result).toBe(mockPasskeys);
      expect(mockManager.listPasskeysWithWrapStateForUser).toHaveBeenCalledWith(
        MOCK_UID
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.list.success'
      );
    });
  });

  describe('hasPasskey', () => {
    it('returns true when the manager reports one or more passkeys', async () => {
      mockManager.countPasskeys.mockResolvedValue(2);
      const result = await service.hasPasskey(MOCK_UID);
      expect(result).toBe(true);
      expect(mockManager.countPasskeys).toHaveBeenCalledWith(MOCK_UID);
    });

    it('returns false when the manager reports zero passkeys', async () => {
      mockManager.countPasskeys.mockResolvedValue(0);
      const result = await service.hasPasskey(MOCK_UID);
      expect(result).toBe(false);
    });

    it('propagates manager rejections', async () => {
      mockManager.countPasskeys.mockRejectedValue(new Error('db down'));
      await expect(service.hasPasskey(MOCK_UID)).rejects.toThrow('db down');
    });
  });

  describe('hasPasskeyWraps', () => {
    it('returns true when the manager reports one or more wraps', async () => {
      mockManager.countPasskeyWraps.mockResolvedValue(1);
      const result = await service.hasPasskeyWraps(MOCK_UID);
      expect(result).toBe(true);
      expect(mockManager.countPasskeyWraps).toHaveBeenCalledWith(MOCK_UID);
    });

    it('returns false when the manager reports zero wraps', async () => {
      mockManager.countPasskeyWraps.mockResolvedValue(0);
      const result = await service.hasPasskeyWraps(MOCK_UID);
      expect(result).toBe(false);
    });

    it('propagates manager rejections', async () => {
      mockManager.countPasskeyWraps.mockRejectedValue(new Error('db down'));
      await expect(service.hasPasskeyWraps(MOCK_UID)).rejects.toThrow(
        'db down'
      );
    });
  });

  describe('renamePasskey', () => {
    beforeEach(() => {
      mockManager.renamePasskey.mockResolvedValue(true);
      mockManager.findPasskeyByCredentialId.mockResolvedValue(mockPasskey);
    });

    it('calls manager.renamePasskey and emits metrics and security log on success', async () => {
      const result = await service.renamePasskey(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        'New Name'
      );
      expect(mockManager.renamePasskey).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        'New Name'
      );
      expect(mockManager.findPasskeyByCredentialId).toHaveBeenCalledWith(
        MOCK_CREDENTIAL_ID
      );
      expect(result).toBe(mockPasskey);
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.rename.success'
      );
      expect(mockLogger.log).toHaveBeenCalledWith(
        'passkey.renamed',
        expect.objectContaining({ uid: MOCK_UID })
      );
    });

    it('trims whitespace from name before renaming', async () => {
      await service.renamePasskey(MOCK_UID, MOCK_CREDENTIAL_ID, '  My Key  ');
      expect(mockManager.renamePasskey).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        'My Key'
      );
    });

    it('throws AppError passkeyNotFound when manager returns false', async () => {
      mockManager.renamePasskey.mockResolvedValue(false);

      await expect(
        service.renamePasskey(MOCK_UID, MOCK_CREDENTIAL_ID, 'New Name')
      ).rejects.toMatchObject(AppError.passkeyNotFound());
    });

    it('throws passkeyNotFound if the passkey cannot be fetched after rename', async () => {
      mockManager.findPasskeyByCredentialId.mockResolvedValue(undefined);

      await expect(
        service.renamePasskey(MOCK_UID, MOCK_CREDENTIAL_ID, 'New Name')
      ).rejects.toMatchObject(AppError.passkeyNotFound());
    });

    it('throws AppError passkeyInvalidName when name is empty', async () => {
      await expect(
        service.renamePasskey(MOCK_UID, MOCK_CREDENTIAL_ID, '')
      ).rejects.toMatchObject(AppError.passkeyInvalidName());

      expect(mockManager.renamePasskey).not.toHaveBeenCalled();
    });

    it('throws AppError passkeyInvalidName when name is whitespace-only', async () => {
      await expect(
        service.renamePasskey(MOCK_UID, MOCK_CREDENTIAL_ID, '   ')
      ).rejects.toMatchObject(AppError.passkeyInvalidName());

      expect(mockManager.renamePasskey).not.toHaveBeenCalled();
    });

    it(`throws AppError passkeyInvalidName when name exceeds ${MAX_PASSKEY_NAME_LENGTH} characters`, async () => {
      await expect(
        service.renamePasskey(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          'a'.repeat(MAX_PASSKEY_NAME_LENGTH + 1)
        )
      ).rejects.toMatchObject(AppError.passkeyInvalidName());

      expect(mockManager.renamePasskey).not.toHaveBeenCalled();
    });

    it('throws AppError passkeyInvalidName when name contains control characters', async () => {
      await expect(
        service.renamePasskey(MOCK_UID, MOCK_CREDENTIAL_ID, 'My\x00Passkey')
      ).rejects.toMatchObject(AppError.passkeyInvalidName());

      await expect(
        service.renamePasskey(MOCK_UID, MOCK_CREDENTIAL_ID, 'Passkey\x1F')
      ).rejects.toMatchObject(AppError.passkeyInvalidName());

      expect(mockManager.renamePasskey).not.toHaveBeenCalled();
    });

    it('throws AppError passkeyInvalidName when name contains private-use-area characters', async () => {
      await expect(
        service.renamePasskey(MOCK_UID, MOCK_CREDENTIAL_ID, 'Key\uE000')
      ).rejects.toMatchObject(AppError.passkeyInvalidName());

      expect(mockManager.renamePasskey).not.toHaveBeenCalled();
    });

    it('throws AppError passkeyInvalidName when name contains line separator', async () => {
      await expect(
        service.renamePasskey(MOCK_UID, MOCK_CREDENTIAL_ID, 'Key\u2028Name')
      ).rejects.toMatchObject(AppError.passkeyInvalidName());

      expect(mockManager.renamePasskey).not.toHaveBeenCalled();
    });

    it('allows emoji in passkey name', async () => {
      await service.renamePasskey(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        'My 🔑 Passkey'
      );
      expect(mockManager.renamePasskey).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        'My 🔑 Passkey'
      );
    });

    it('allows accented characters in passkey name', async () => {
      await service.renamePasskey(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        'Clé de sécurité'
      );
      expect(mockManager.renamePasskey).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        'Clé de sécurité'
      );
    });

    it('throws AppError passkeyRenameFailed and increments failure metric when manager throws', async () => {
      mockManager.renamePasskey.mockRejectedValue(new Error('DB gone'));

      await expect(
        service.renamePasskey(MOCK_UID, MOCK_CREDENTIAL_ID, 'New Name')
      ).rejects.toMatchObject(AppError.passkeyRenameFailed());

      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.rename.failed',
        { reason: 'dbError' }
      );
    });
  });

  describe('deletePasskey', () => {
    beforeEach(() => {
      mockManager.deletePasskey.mockResolvedValue(true);
    });

    it('calls manager.deletePasskey and emits metrics and security log on success', async () => {
      await service.deletePasskey(MOCK_UID, MOCK_CREDENTIAL_ID);

      expect(mockManager.deletePasskey).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_CREDENTIAL_ID
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.delete.success'
      );
      expect(mockLogger.log).toHaveBeenCalledWith(
        'passkey.deleted',
        expect.objectContaining({ uid: MOCK_UID })
      );
    });

    it('throws AppError passkeyNotFound when manager returns false', async () => {
      mockManager.deletePasskey.mockResolvedValue(false);

      await expect(
        service.deletePasskey(MOCK_UID, MOCK_CREDENTIAL_ID)
      ).rejects.toMatchObject(AppError.passkeyNotFound());
    });

    it('throws AppError passkeyDeleteFailed and increments failure metric when manager throws', async () => {
      mockManager.deletePasskey.mockRejectedValue(new Error('DB gone'));

      await expect(
        service.deletePasskey(MOCK_UID, MOCK_CREDENTIAL_ID)
      ).rejects.toMatchObject(AppError.passkeyDeleteFailed());

      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.delete.failed',
        { reason: 'dbError' }
      );
    });
  });

  describe('storePasskeyWrap', () => {
    beforeEach(() => {
      mockManager.findPasskeyByUidAndCredentialId.mockResolvedValue(
        passkeyRecord({ prfEnabled: true })
      );
      mockManager.findPasskeyWrap.mockResolvedValue(undefined);
    });

    it('stores the envelope, reports it as created, and increments the success metric', async () => {
      const result = await service.storePasskeyWrap(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        MOCK_ENVELOPE,
        MOCK_NOW,
        MOCK_KEYS_CHANGED_AT
      );

      expect(result).toBe('created');
      expect(mockManager.createPasskeyWrap).toHaveBeenCalledWith(
        MOCK_UID,
        { credentialId: MOCK_CREDENTIAL_ID, ...MOCK_ENVELOPE },
        MOCK_NOW
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.wrap.store.success'
      );
    });

    it('throws passkeyNotFound when the user does not own the credential', async () => {
      mockManager.findPasskeyByUidAndCredentialId.mockResolvedValue(undefined);

      await expect(
        service.storePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          MOCK_ENVELOPE,
          MOCK_NOW,
          MOCK_KEYS_CHANGED_AT
        )
      ).rejects.toMatchObject({ errno: ERRNO.PASSKEY_NOT_FOUND });
      expect(mockManager.createPasskeyWrap).not.toHaveBeenCalled();
    });

    it('stores a wrap even when the prfEnabled signal is stale', async () => {
      // Since prfEnabled is written as best-effort after an assertion, an error
      // leaves it false for a passkey that could support PRF. Nothing currently checks
      // the prfEnabled flag, so this test acts as defence-in-depth against
      // accidentally adding a guard checking prfEnabled later on.
      mockManager.findPasskeyByUidAndCredentialId.mockResolvedValue(
        passkeyRecord({ prfEnabled: false })
      );
      mockManager.findPasskeyWrap.mockResolvedValue(undefined);

      await expect(
        service.storePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          MOCK_ENVELOPE,
          MOCK_NOW,
          MOCK_KEYS_CHANGED_AT
        )
      ).resolves.toBe('created');
      expect(mockManager.createPasskeyWrap).toHaveBeenCalled();
    });

    it('reports an identical payload as unchanged, without writing', async () => {
      mockManager.findPasskeyWrap.mockResolvedValue(storedWrap());

      const result = await service.storePasskeyWrap(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        MOCK_ENVELOPE,
        MOCK_NOW,
        MOCK_KEYS_CHANGED_AT
      );

      expect(result).toBe('unchanged');
      expect(mockManager.createPasskeyWrap).not.toHaveBeenCalled();
    });

    it('does not log a stored event for an unchanged payload', async () => {
      mockManager.findPasskeyWrap.mockResolvedValue(storedWrap());

      await service.storePasskeyWrap(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        MOCK_ENVELOPE,
        MOCK_NOW,
        MOCK_KEYS_CHANGED_AT
      );

      expect(mockLogger.log).not.toHaveBeenCalled();
    });

    // Every field is compared, so a difference in any one is a conflict rather
    // than a silent overwrite. These wraps are not stale, so the delete spares
    // them and the duplicate key is what refuses the insert.
    it.each(['kdfSalt', 'keyWrapIv', 'wrappedKb'] as const)(
      'throws passkeyWrapConflict when the stored %s differs',
      async (field) => {
        mockManager.findPasskeyWrap.mockResolvedValue(
          storedWrap({
            [field]: Buffer.alloc(MOCK_ENVELOPE[field].length, 0xff),
          })
        );
        mockManager.deletePasskeyWrap.mockResolvedValue(false);
        mockManager.createPasskeyWrap.mockRejectedValue({
          code: 'ER_DUP_ENTRY',
        });

        await expect(
          service.storePasskeyWrap(
            MOCK_UID,
            MOCK_CREDENTIAL_ID,
            MOCK_ENVELOPE,
            MOCK_NOW,
            MOCK_KEYS_CHANGED_AT
          )
        ).rejects.toMatchObject({ errno: ERRNO.PASSKEY_WRAP_CONFLICT });
        expect(mockMetrics.increment).not.toHaveBeenCalledWith(
          'passkey.wrap.store.replaced_stale'
        );
      }
    );

    // Mirrors registerPasskey: a duplicate becomes the domain error, not a 500.
    it('throws passkeyWrapConflict when a concurrent write stored a different envelope', async () => {
      mockManager.createPasskeyWrap.mockRejectedValue({ code: 'ER_DUP_ENTRY' });
      mockManager.findPasskeyWrap
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce(
          storedWrap({ wrappedKb: Buffer.alloc(48, 0xff) })
        );

      await expect(
        service.storePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          MOCK_ENVELOPE,
          MOCK_NOW,
          MOCK_KEYS_CHANGED_AT
        )
      ).rejects.toMatchObject({ errno: ERRNO.PASSKEY_WRAP_CONFLICT });
    });

    // Both requests carry the same envelope, so the loser gets the answer it
    // would have got had it read the row a moment later.
    it('reports unchanged when a concurrent write stored the same envelope', async () => {
      mockManager.createPasskeyWrap.mockRejectedValue({ code: 'ER_DUP_ENTRY' });
      mockManager.findPasskeyWrap
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce(storedWrap());

      await expect(
        service.storePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          MOCK_ENVELOPE,
          MOCK_NOW,
          MOCK_KEYS_CHANGED_AT
        )
      ).resolves.toBe('unchanged');
    });

    it('throws passkeyWrapConflict when the winning row cannot be re-read', async () => {
      mockManager.createPasskeyWrap.mockRejectedValue({ code: 'ER_DUP_ENTRY' });
      mockManager.findPasskeyWrap.mockResolvedValue(undefined);

      await expect(
        service.storePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          MOCK_ENVELOPE,
          MOCK_NOW,
          MOCK_KEYS_CHANGED_AT
        )
      ).rejects.toMatchObject({ errno: ERRNO.PASSKEY_WRAP_CONFLICT });
    });

    it('replaces a differing wrap stored before keysChangedAt', async () => {
      const KEYS_CHANGED_AT = MOCK_NOW - 1_000;
      mockManager.createPasskeyWrap.mockResolvedValue(undefined);
      mockManager.deletePasskeyWrap.mockResolvedValue(true);
      mockManager.findPasskeyWrap.mockResolvedValue(
        storedWrap({
          wrappedKb: Buffer.alloc(48, 0xff),
          createdAt: MOCK_NOW - 5_000,
        })
      );

      const result = await service.storePasskeyWrap(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        MOCK_ENVELOPE,
        MOCK_NOW,
        KEYS_CHANGED_AT
      );

      expect(result).toBe('replaced');
      // The staleness test travels with the delete rather than being decided here.
      expect(mockManager.deletePasskeyWrap).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        KEYS_CHANGED_AT
      );
      expect(mockManager.createPasskeyWrap).toHaveBeenCalledWith(
        MOCK_UID,
        { credentialId: MOCK_CREDENTIAL_ID, ...MOCK_ENVELOPE },
        MOCK_NOW
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.wrap.store.replaced_stale'
      );
    });

    it('refuses to replace a differing wrap when keysChangedAt is not a number', async () => {
      mockManager.findPasskeyWrap.mockResolvedValue(
        storedWrap({ wrappedKb: Buffer.alloc(48, 0xff) })
      );

      await expect(
        service.storePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          MOCK_ENVELOPE,
          MOCK_NOW,
          Number.NaN
        )
      ).rejects.toMatchObject({ errno: ERRNO.PASSKEY_WRAP_CONFLICT });
      expect(mockManager.deletePasskeyWrap).not.toHaveBeenCalled();
    });

    it('throws passkeyWrapConflict when a live wrap survives the delete', async () => {
      const live = storedWrap({ wrappedKb: Buffer.alloc(48, 0xff) });
      // The delete spares a wrap that is not stale, so the insert below hits
      // the primary key and that duplicate is the conflict.
      mockManager.deletePasskeyWrap.mockResolvedValue(false);
      mockManager.createPasskeyWrap.mockRejectedValue({ code: 'ER_DUP_ENTRY' });
      mockManager.findPasskeyWrap.mockResolvedValue(live);

      await expect(
        service.storePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          MOCK_ENVELOPE,
          MOCK_NOW,
          MOCK_NOW + 1
        )
      ).rejects.toMatchObject({ errno: ERRNO.PASSKEY_WRAP_CONFLICT });
      expect(mockMetrics.increment).not.toHaveBeenCalledWith(
        'passkey.wrap.store.replaced_stale'
      );
    });

    it('reports created without replaced_stale when another writer got there first', async () => {
      // The row was gone before our delete ran, so nothing of ours was
      // replaced even though a wrap was read a moment earlier.
      mockManager.deletePasskeyWrap.mockResolvedValue(false);
      mockManager.createPasskeyWrap.mockResolvedValue(undefined);
      mockManager.findPasskeyWrap.mockResolvedValue(
        storedWrap({ wrappedKb: Buffer.alloc(48, 0xff) })
      );

      await expect(
        service.storePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          MOCK_ENVELOPE,
          MOCK_NOW,
          MOCK_NOW + 1
        )
      ).resolves.toBe('created');
      expect(mockMetrics.increment).not.toHaveBeenCalledWith(
        'passkey.wrap.store.replaced_stale'
      );
    });

    it('reports invalidated when its delete removed the stale wrap but a concurrent identical insert won', async () => {
      mockManager.deletePasskeyWrap.mockResolvedValue(true);
      mockManager.createPasskeyWrap.mockRejectedValue({ code: 'ER_DUP_ENTRY' });
      mockManager.findPasskeyWrap
        .mockResolvedValueOnce(
          storedWrap({ wrappedKb: Buffer.alloc(48, 0xff) })
        )
        .mockResolvedValueOnce(storedWrap());

      await expect(
        service.storePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          MOCK_ENVELOPE,
          MOCK_NOW,
          MOCK_NOW + 1
        )
      ).resolves.toBe('invalidated');
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.wrap.store.replaced_stale'
      );
      expect(mockMetrics.increment).not.toHaveBeenCalledWith(
        'passkey.wrap.store.unchanged'
      );
    });

    it('leaves an identical wrap alone even when it predates keysChangedAt', async () => {
      mockManager.findPasskeyWrap.mockResolvedValue(storedWrap());

      await expect(
        service.storePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          MOCK_ENVELOPE,
          MOCK_NOW,
          MOCK_NOW + 1
        )
      ).resolves.toBe('unchanged');
      expect(mockManager.deletePasskeyWrap).not.toHaveBeenCalled();
      expect(mockMetrics.increment).not.toHaveBeenCalledWith(
        'passkey.wrap.store.replaced_stale'
      );
    });

    it('surfaces a non-duplicate write failure rather than swallowing it', async () => {
      const dbError = new Error('ECONNREFUSED');
      mockManager.createPasskeyWrap.mockRejectedValue(dbError);

      await expect(
        service.storePasskeyWrap(
          MOCK_UID,
          MOCK_CREDENTIAL_ID,
          MOCK_ENVELOPE,
          MOCK_NOW,
          MOCK_KEYS_CHANGED_AT
        )
      ).rejects.toThrow(dbError);
    });
  });

  describe('generateVerificationChallenge', () => {
    const OTHER_CREDENTIAL_ID = Buffer.alloc(32, 0xdd).toString('base64url');

    const mockOptions = {
      challenge: MOCK_CHALLENGE,
      allowCredentials: [{ id: MOCK_CREDENTIAL_ID }],
      timeout: 60000,
      rpId: 'accounts.firefox.com',
      userVerification: 'required',
    };

    beforeEach(() => {
      mockManager.listPasskeysForUser.mockResolvedValue([passkeyRecord()]);
      mockChallengeManager.generateVerificationChallenge.mockResolvedValue(
        MOCK_CHALLENGE
      );
      (
        webauthnAdapter.generateWebauthnAuthenticationOptions as jest.Mock
      ).mockResolvedValue(mockOptions);
    });

    it('returns WebAuthn authentication options', async () => {
      const result = await service.generateVerificationChallenge({
        uid: MOCK_UID,
        scope: 'passkey',
      });
      expect(result).toBe(mockOptions);
    });

    it('commits the uid and scope to the challenge', async () => {
      await service.generateVerificationChallenge({
        uid: MOCK_UID,
        scope: 'recovery_key',
      });
      expect(
        mockChallengeManager.generateVerificationChallenge
      ).toHaveBeenCalledWith({ uid: MOCK_UID, scope: 'recovery_key' });
    });

    it("allow-lists every one of the account's passkeys when unpinned", async () => {
      mockManager.listPasskeysForUser.mockResolvedValue([
        passkeyRecord(),
        passkeyRecord({ credentialId: OTHER_CREDENTIAL_ID }),
      ]);

      await service.generateVerificationChallenge({
        uid: MOCK_UID,
        scope: 'passkey',
      });

      expect(
        webauthnAdapter.generateWebauthnAuthenticationOptions
      ).toHaveBeenCalledWith(mockConfig, {
        challenge: MOCK_CHALLENGE,
        allowCredentials: [MOCK_CREDENTIAL_ID, OTHER_CREDENTIAL_ID],
        requestPrf: false,
      });
    });

    it('narrows the allow-list to the pinned credential', async () => {
      mockManager.listPasskeysForUser.mockResolvedValue([
        passkeyRecord(),
        passkeyRecord({ credentialId: OTHER_CREDENTIAL_ID }),
      ]);

      await service.generateVerificationChallenge({
        uid: MOCK_UID,
        scope: 'passkey',
        credentialId: OTHER_CREDENTIAL_ID,
      });

      expect(
        webauthnAdapter.generateWebauthnAuthenticationOptions
      ).toHaveBeenCalledWith(mockConfig, {
        challenge: MOCK_CHALLENGE,
        allowCredentials: [OTHER_CREDENTIAL_ID],
        requestPrf: false,
      });
    });

    it('commits the pinned credential to the challenge', async () => {
      await service.generateVerificationChallenge({
        uid: MOCK_UID,
        scope: 'passkey',
        credentialId: MOCK_CREDENTIAL_ID,
      });
      expect(
        mockChallengeManager.generateVerificationChallenge
      ).toHaveBeenCalledWith({
        uid: MOCK_UID,
        scope: 'passkey',
        credentialId: MOCK_CREDENTIAL_ID,
      });
    });

    it('matches a pin spelled in standard base64 and commits the stored encoding', async () => {
      // Same bytes as MOCK_CREDENTIAL_ID, in the padded standard alphabet.
      const standardBase64 = MOCK_CREDENTIAL_ID_BUFFER.toString('base64');
      expect(standardBase64).not.toBe(MOCK_CREDENTIAL_ID);

      await service.generateVerificationChallenge({
        uid: MOCK_UID,
        scope: 'passkey',
        credentialId: standardBase64,
      });

      expect(
        mockChallengeManager.generateVerificationChallenge
      ).toHaveBeenCalledWith({
        uid: MOCK_UID,
        scope: 'passkey',
        credentialId: MOCK_CREDENTIAL_ID,
      });
      expect(
        webauthnAdapter.generateWebauthnAuthenticationOptions
      ).toHaveBeenCalledWith(mockConfig, {
        challenge: MOCK_CHALLENGE,
        allowCredentials: [MOCK_CREDENTIAL_ID],
        requestPrf: false,
      });
    });

    it('never requests the PRF extension', async () => {
      const prfConfig = new PasskeyConfig({
        enabled: true,
        rpId: 'accounts.firefox.com',
        allowedOrigins: ['https://accounts.firefox.com'],
        maxPasskeysPerUser: 10,
        challengeTimeout: 30_000,
        residentKey: 'required',
        requestPrfAtRegistration: false,
        prfSalt: 'c2FsdA',
        requestPrfAtAuthentication: 'all',
      });
      const module: TestingModule = await Test.createTestingModule({
        providers: [
          PasskeyService,
          { provide: PasskeyManager, useValue: mockManager },
          { provide: PasskeyChallengeManager, useValue: mockChallengeManager },
          { provide: PasskeyConfig, useValue: prfConfig },
          { provide: StatsDService, useValue: mockMetrics },
          { provide: LOGGER_PROVIDER, useValue: mockLogger },
        ],
      }).compile();

      await module
        .get(PasskeyService)
        .generateVerificationChallenge({ uid: MOCK_UID, scope: 'passkey' });

      expect(
        webauthnAdapter.generateWebauthnAuthenticationOptions
      ).toHaveBeenCalledWith(
        prfConfig,
        expect.objectContaining({ requestPrf: false })
      );
    });

    it('throws passkeyNotFound when the account has no passkeys', async () => {
      mockManager.listPasskeysForUser.mockResolvedValue([]);

      await expect(
        service.generateVerificationChallenge({
          uid: MOCK_UID,
          scope: 'passkey',
        })
      ).rejects.toThrow(AppError.passkeyNotFound());
      expect(
        mockChallengeManager.generateVerificationChallenge
      ).not.toHaveBeenCalled();
    });

    it("throws passkeyNotFound when the pinned credential is not the account's", async () => {
      await expect(
        service.generateVerificationChallenge({
          uid: MOCK_UID,
          scope: 'passkey',
          credentialId: OTHER_CREDENTIAL_ID,
        })
      ).rejects.toThrow(AppError.passkeyNotFound());
    });

    it('increments the verification failure metric when no credential matches', async () => {
      mockManager.listPasskeysForUser.mockResolvedValue([]);

      await expect(
        service.generateVerificationChallenge({
          uid: MOCK_UID,
          scope: 'passkey',
        })
      ).rejects.toThrow();
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.verification.failed',
        { reason: 'passkeyNotFound' }
      );
    });

    it('propagates a listPasskeysForUser rejection', async () => {
      mockManager.listPasskeysForUser.mockRejectedValue(
        new Error('ECONNREFUSED')
      );

      await expect(
        service.generateVerificationChallenge({
          uid: MOCK_UID,
          scope: 'passkey',
        })
      ).rejects.toThrow('ECONNREFUSED');
    });
  });

  describe('verifyVerificationResponse', () => {
    const mockVerificationChallenge = {
      challenge: MOCK_CHALLENGE,
      type: 'verification' as const,
      uid: MOCK_UID,
      scope: 'passkey',
      createdAt: MOCK_NOW,
      expiresAt: MOCK_NOW + 60_000,
    };

    beforeEach(() => {
      mockManager.findPasskeyByCredentialId.mockResolvedValue(mockPasskey);
      mockChallengeManager.consumeVerificationChallenge.mockResolvedValue(
        mockVerificationChallenge
      );
      mockManager.updatePasskeyAfterAuth.mockResolvedValue(true);
      (
        webauthnAdapter.verifyWebauthnAuthenticationResponse as jest.Mock
      ).mockResolvedValue({
        verified: true,
        data: { newSignCount: 6, backupState: false },
      });
    });

    it('returns the scope the challenge was created with', async () => {
      const result = await service.verifyVerificationResponse(
        mockResponse,
        MOCK_CHALLENGE,
        MOCK_UID
      );

      expect(result).toEqual({
        uid: MOCK_UID,
        credentialId: MOCK_CREDENTIAL_ID,
        scope: 'passkey',
      });
    });

    it('consumes the challenge from the verification namespace', async () => {
      await service.verifyVerificationResponse(
        mockResponse,
        MOCK_CHALLENGE,
        MOCK_UID
      );

      expect(
        mockChallengeManager.consumeVerificationChallenge
      ).toHaveBeenCalledWith(MOCK_CHALLENGE, MOCK_UID);
      expect(
        mockChallengeManager.consumeAuthenticationChallenge
      ).not.toHaveBeenCalled();
    });

    it('increments the verification success metric', async () => {
      await service.verifyVerificationResponse(
        mockResponse,
        MOCK_CHALLENGE,
        MOCK_UID
      );

      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.verification.success'
      );
    });

    it('rolls the signCount forward', async () => {
      await service.verifyVerificationResponse(
        mockResponse,
        MOCK_CHALLENGE,
        MOCK_UID
      );

      expect(mockManager.updatePasskeyAfterAuth).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_CREDENTIAL_ID,
        6,
        false
      );
    });

    it('throws passkeyAuthenticationFailed when the passkey belongs to another account', async () => {
      const otherUid = Buffer.alloc(16, 0x11).toString('hex');

      await expect(
        service.verifyVerificationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          otherUid
        )
      ).rejects.toThrow(AppError.passkeyAuthenticationFailed());
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.verification.failed',
        { reason: 'uidMismatch' }
      );
    });

    it('throws passkeyNotFound when the credential is not registered', async () => {
      mockManager.findPasskeyByCredentialId.mockResolvedValue(undefined);

      await expect(
        service.verifyVerificationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_UID
        )
      ).rejects.toThrow(AppError.passkeyNotFound());
      expect(
        mockChallengeManager.consumeVerificationChallenge
      ).toHaveBeenCalledWith(MOCK_CHALLENGE, MOCK_UID);
    });

    it('throws passkeyChallengeNotFound when the challenge is unknown or expired', async () => {
      mockChallengeManager.consumeVerificationChallenge.mockResolvedValue(null);

      await expect(
        service.verifyVerificationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_UID
        )
      ).rejects.toThrow(AppError.passkeyChallengeNotFound());
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.verification.failed',
        { reason: 'challengeNotFound' }
      );
    });

    it('throws passkeyAuthenticationFailed when another credential answers a pinned ceremony', async () => {
      mockChallengeManager.consumeVerificationChallenge.mockResolvedValue({
        ...mockVerificationChallenge,
        credentialId: Buffer.alloc(32, 0xdd).toString('base64url'),
      });

      await expect(
        service.verifyVerificationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_UID
        )
      ).rejects.toThrow(AppError.passkeyAuthenticationFailed());
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.verification.failed',
        { reason: 'credentialIdMismatch' }
      );
    });

    it('accepts a pinned ceremony answered by the pinned credential', async () => {
      mockChallengeManager.consumeVerificationChallenge.mockResolvedValue({
        ...mockVerificationChallenge,
        credentialId: MOCK_CREDENTIAL_ID,
      });

      const result = await service.verifyVerificationResponse(
        mockResponse,
        MOCK_CHALLENGE,
        MOCK_UID
      );

      expect(result.credentialId).toBe(MOCK_CREDENTIAL_ID);
    });

    it('accepts an assertion whose id is a different encoding of the pinned credential', async () => {
      mockChallengeManager.consumeVerificationChallenge.mockResolvedValue({
        ...mockVerificationChallenge,
        credentialId: MOCK_CREDENTIAL_ID,
      });
      // Same bytes as MOCK_CREDENTIAL_ID, in the padded standard alphabet.
      const standardBase64 = MOCK_CREDENTIAL_ID_BUFFER.toString('base64');
      expect(standardBase64).not.toBe(MOCK_CREDENTIAL_ID);

      await expect(
        service.verifyVerificationResponse(
          { ...mockResponse, id: standardBase64 },
          MOCK_CHALLENGE,
          MOCK_UID
        )
      ).resolves.toEqual(expect.objectContaining({ scope: 'passkey' }));
      expect(mockMetrics.increment).not.toHaveBeenCalledWith(
        'passkey.verification.failed',
        expect.anything()
      );
    });

    it('throws passkeyAuthenticationFailed when the assertion does not verify', async () => {
      (
        webauthnAdapter.verifyWebauthnAuthenticationResponse as jest.Mock
      ).mockResolvedValue({ verified: false, data: {} });

      await expect(
        service.verifyVerificationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_UID
        )
      ).rejects.toThrow(AppError.passkeyAuthenticationFailed());
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.verification.failed',
        { reason: 'notVerified' }
      );
    });

    it('throws passkeyAuthenticationFailed when user verification was not performed', async () => {
      (
        webauthnAdapter.verifyWebauthnAuthenticationResponse as jest.Mock
      ).mockRejectedValue(new UserVerificationRequiredError());

      await expect(
        service.verifyVerificationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_UID
        )
      ).rejects.toThrow(AppError.passkeyAuthenticationFailed());
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.verification.failed',
        { reason: 'userVerificationFailed' }
      );
    });

    it('throws passkeyAuthenticationFailed when the signCount update does not apply', async () => {
      mockManager.updatePasskeyAfterAuth.mockResolvedValue(false);

      await expect(
        service.verifyVerificationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_UID
        )
      ).rejects.toThrow(AppError.passkeyAuthenticationFailed());
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.verification.failed',
        { reason: 'updateFailed' }
      );
    });

    it('throws passkeyAuthenticationFailed on a stored challenge with no scope', async () => {
      mockChallengeManager.consumeVerificationChallenge.mockResolvedValue({
        ...mockVerificationChallenge,
        scope: undefined,
      });

      await expect(
        service.verifyVerificationResponse(
          mockResponse,
          MOCK_CHALLENGE,
          MOCK_UID
        )
      ).rejects.toThrow(AppError.passkeyAuthenticationFailed());
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.verification.failed',
        { reason: 'missingScope' }
      );
    });

    it('does not roll prfEnabled forward', async () => {
      await service.verifyVerificationResponse(
        mockResponse,
        MOCK_CHALLENGE,
        MOCK_UID
      );

      expect(mockManager.setPasskeyPrfEnabled).not.toHaveBeenCalled();
    });
  });

  describe('getPasskeyWrap', () => {
    it('returns the stored envelope', async () => {
      const wrap = storedWrap();
      mockManager.findPasskeyByUidAndCredentialId.mockResolvedValue(
        passkeyRecord({ prfEnabled: true })
      );
      mockManager.findPasskeyWrap.mockResolvedValue(wrap);

      await expect(
        service.getPasskeyWrap(MOCK_UID, MOCK_CREDENTIAL_ID)
      ).resolves.toBe(wrap);
    });

    it('throws passkeyNotFound when the user does not own the credential', async () => {
      mockManager.findPasskeyByUidAndCredentialId.mockResolvedValue(undefined);

      await expect(
        service.getPasskeyWrap(MOCK_UID, MOCK_CREDENTIAL_ID)
      ).rejects.toMatchObject({ errno: ERRNO.PASSKEY_NOT_FOUND });
    });

    // Both are 404, so the errno is the only thing telling them apart.
    it('throws passkeyWrapNotFound when the passkey exists but has no wrap', async () => {
      mockManager.findPasskeyByUidAndCredentialId.mockResolvedValue(
        passkeyRecord({ prfEnabled: true })
      );
      mockManager.findPasskeyWrap.mockResolvedValue(undefined);

      await expect(
        service.getPasskeyWrap(MOCK_UID, MOCK_CREDENTIAL_ID)
      ).rejects.toMatchObject({
        code: 404,
        errno: ERRNO.PASSKEY_WRAP_NOT_FOUND,
      });
    });
  });

  describe('deletePasskeyWrap', () => {
    beforeEach(() => {
      mockManager.findPasskeyByUidAndCredentialId.mockResolvedValue(
        passkeyRecord({ prfEnabled: true })
      );
      mockManager.deletePasskeyWrap.mockResolvedValue(true);
    });

    it('reports a removed wrap as deleted, counting a success', async () => {
      await expect(
        service.deletePasskeyWrap(MOCK_UID, MOCK_CREDENTIAL_ID)
      ).resolves.toBe(true);

      expect(mockManager.deletePasskeyWrap).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_CREDENTIAL_ID
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.wrap.delete.success'
      );
    });

    // Idempotent by design: a client clearing a wrap it cannot unseal gets the
    // same answer however many times it asks.
    it('reports a credential with no wrap as unchanged, not an error', async () => {
      mockManager.deletePasskeyWrap.mockResolvedValue(false);

      await expect(
        service.deletePasskeyWrap(MOCK_UID, MOCK_CREDENTIAL_ID)
      ).resolves.toBe(false);

      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.wrap.delete.unchanged'
      );
    });

    // A credential the account does not own is a different state from a wrap
    // that is already gone, so it throws rather than reporting false.
    it('throws passkeyNotFound when the user does not own the credential', async () => {
      mockManager.findPasskeyByUidAndCredentialId.mockResolvedValue(undefined);

      await expect(
        service.deletePasskeyWrap(MOCK_UID, MOCK_CREDENTIAL_ID)
      ).rejects.toMatchObject({ errno: ERRNO.PASSKEY_NOT_FOUND });

      expect(mockManager.deletePasskeyWrap).not.toHaveBeenCalled();
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'passkey.wrap.delete.failed',
        { reason: 'notFound' }
      );
    });

    it('propagates a database failure', async () => {
      const dbError = new Error('db is down');
      mockManager.deletePasskeyWrap.mockRejectedValue(dbError);

      await expect(
        service.deletePasskeyWrap(MOCK_UID, MOCK_CREDENTIAL_ID)
      ).rejects.toThrow(dbError);
    });
  });
});

describe('isWrapStale', () => {
  it('is not stale when the wrap is newer than the keys', () => {
    expect(isWrapStale(1_000, 500)).toBe(false);
  });

  it('is not stale when the two are equal', () => {
    expect(isWrapStale(1_000, 1_000)).toBe(false);
  });

  it('is stale when the keys are newer than the wrap', () => {
    expect(isWrapStale(500, 1_000)).toBe(true);
  });

  it('is stale when keysChangedAt is not a number', () => {
    expect(isWrapStale(1_000, Number.NaN)).toBe(true);
  });
});
