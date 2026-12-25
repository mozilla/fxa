/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Schema } from 'joi';
import { Container } from 'typedi';
import { createMock, DeepMocked } from '@golevelup/ts-jest';
import type { PartialFuncReturn } from '@golevelup/ts-jest';
import { PasskeyService, V1_WIDTHS } from '@fxa/accounts/passkey';
import type { Customs, DB } from './passkeys';
import { AuthLogger, AuthRequest } from '../types';
import { AppError, ERRNO } from '@fxa/accounts/errors';
import { recordSecurityEvent } from './utils/security-event';
import {
  passkeyWrapCreateRequestSchema,
  passkeyWrapCreateResponseSchema,
} from '@fxa/accounts/dto';
import { passkeyWrapsRoutes } from './passkey-wraps';
import { ConfigType } from '../../config';
import type { GleanMetricsType } from '../metrics/glean';

jest.mock('./utils/security-event', () => ({
  recordSecurityEvent: jest.fn(),
}));

const UID = 'f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6';
const TEST_EMAIL = 'test@example.com';
const CREDENTIAL_ID = Buffer.from('credential-id-xyz').toString('base64url');

/**
 * A field value of exactly the right width, distinct per field.
 */
const field = (bytes: number, fill: number) =>
  Buffer.alloc(bytes, fill).toString('base64url');

const validEnvelope = () => ({
  kdfSalt: field(V1_WIDTHS.kdfSalt, 0x11),
  keyWrapIv: field(V1_WIDTHS.keyWrapIv, 0x22),
  wrappedKb: field(V1_WIDTHS.wrappedKb, 0x44),
});

const validPayload = (overrides: Record<string, unknown> = {}) => ({
  credentialId: CREDENTIAL_ID,
  ...validEnvelope(),
  ...overrides,
});

/**
 * A `keysChangedAt` older than the stored wrap, so staleness never fires and a
 * test about some other condition can say so.
 */
const KEYS_CHANGED_AT = 1_700_000_000_000;
const WRAP_CREATED_AT = KEYS_CHANGED_AT + 10_000;
const SESSION_CREATED_AT = KEYS_CHANGED_AT + 5_000;

/** The stored row, binary as the repository returns it. */
const storedWrap = (overrides: Record<string, unknown> = {}) => ({
  uid: Buffer.from(UID, 'hex'),
  credentialId: Buffer.from(CREDENTIAL_ID, 'base64url'),
  kdfSalt: Buffer.alloc(V1_WIDTHS.kdfSalt, 0x11),
  keyWrapIv: Buffer.alloc(V1_WIDTHS.keyWrapIv, 0x22),
  wrappedKb: Buffer.alloc(V1_WIDTHS.wrappedKb, 0x44),
  createdAt: WRAP_CREATED_AT,
  ...overrides,
});

type Route = ReturnType<typeof passkeyWrapsRoutes>[number];

const asRequest = (r: PartialFuncReturn<AuthRequest>) =>
  r as object as AuthRequest;

const config = {
  passkeys: {
    enabled: true,
    passwordlessSyncEnabled: true,
    prfSalt: 'dGVzdC1wcmYtc2FsdA',
    requestPrfAtAuthentication: 'all',
  },
} as unknown as ConfigType;

const disabledConfig = {
  passkeys: {
    enabled: true,
    passwordlessSyncEnabled: false,
    prfSalt: 'dGVzdC1wcmYtc2FsdA',
    requestPrfAtAuthentication: 'all',
  },
} as unknown as ConfigType;

describe('passkey wraps routes', () => {
  let log: DeepMocked<AuthLogger>;
  let db: DeepMocked<DB>;
  let customs: DeepMocked<Customs>;
  let service: DeepMocked<PasskeyService>;
  let glean: DeepMocked<GleanMetricsType>;

  const buildRoute = (cfg: ConfigType = config) =>
    passkeyWrapsRoutes(customs, db, cfg, log, glean).find(
      (r) => r.path === '/passkey/wraps' && r.method === 'POST'
    ) as Route;

  async function run(
    payload: Record<string, unknown> = validPayload(),
    // An options object so a test can pass no binding at all; a positional
    // default would swallow `undefined` and assert nothing.
    // `reauthed` drives `authAt` relative to `createdAt`; the predicate itself
    // is unit-tested in session-reauth.spec.ts.
    { cid, reauthed = true }: { cid?: string; reauthed?: boolean } = {
      cid: CREDENTIAL_ID,
    }
  ) {
    const route = buildRoute();
    const request = asRequest({
      headers: { 'user-agent': 'test-agent' },
      auth: {
        credentials: {
          uid: UID,
          id: 'session-token-id',
          cid,
          createdAt: SESSION_CREATED_AT,
          authAt: reauthed ? SESSION_CREATED_AT + 1_000 : SESSION_CREATED_AT,
        },
      },
      payload,
      app: {
        clientAddress: '127.0.0.1',
        geo: { location: { country: 'United States', countryCode: 'US' } },
      },
    });
    return route.handler(request);
  }

  beforeEach(() => {
    jest.clearAllMocks();
    log = createMock<AuthLogger>();
    db = createMock<DB>();
    db.account.mockResolvedValue({
      primaryEmail: { email: TEST_EMAIL },
      keysChangedAt: KEYS_CHANGED_AT,
    } as Awaited<ReturnType<DB['account']>>);
    customs = createMock<Customs>();
    glean = createMock<GleanMetricsType>({
      passkey: {
        wrapCreateSuccess: jest.fn(),
        wrapRetrieveSuccess: jest.fn(),
        wrapRetrieveError: jest.fn(),
      },
    });
    service = createMock<PasskeyService>();
    service.storePasskeyWrap.mockResolvedValue('created');
    service.getPasskeyWrap.mockResolvedValue(
      storedWrap() as Awaited<ReturnType<PasskeyService['getPasskeyWrap']>>
    );
    service.deletePasskeyWrap.mockResolvedValue(true);
    Container.set(PasskeyService, service);
  });

  afterEach(() => {
    Container.reset();
  });

  describe('POST /passkey/wraps', () => {
    it('stores the envelope and reports it as created', async () => {
      const result = await run();

      expect(result).toEqual({ created: true });
      expect(service.storePasskeyWrap).toHaveBeenCalledWith(
        UID,
        CREDENTIAL_ID,
        {
          kdfSalt: Buffer.alloc(V1_WIDTHS.kdfSalt, 0x11),
          keyWrapIv: Buffer.alloc(V1_WIDTHS.keyWrapIv, 0x22),
          wrappedKb: Buffer.alloc(V1_WIDTHS.wrappedKb, 0x44),
        },
        expect.any(Number),
        KEYS_CHANGED_AT
      );
    });

    it('records a wrap_created event on a new wrap', async () => {
      await run();

      expect(recordSecurityEvent).toHaveBeenCalledWith(
        'account.passkey.wrap_created',
        expect.objectContaining({ db, request: expect.any(Object) })
      );
    });

    it('emits wrap_create_success on a new wrap', async () => {
      await run();

      expect(glean.passkey.wrapCreateSuccess).toHaveBeenCalledTimes(1);
    });

    it('records only wrap_created on a plain insert', async () => {
      await run();

      expect(recordSecurityEvent).not.toHaveBeenCalledWith(
        'account.passkey.wrap_invalidated',
        expect.anything()
      );
    });

    it('records wrap_invalidated then wrap_created when a stale wrap is replaced', async () => {
      service.storePasskeyWrap.mockResolvedValue('replaced');

      const result = await run();

      expect(result).toEqual({ created: true });
      expect(
        jest.mocked(recordSecurityEvent).mock.calls.map(([name]) => name)
      ).toEqual([
        'account.passkey.wrap_invalidated',
        'account.passkey.wrap_created',
      ]);
    });

    it('still records wrap_created and reports created when the wrap_invalidated write fails', async () => {
      service.storePasskeyWrap.mockResolvedValue('replaced');
      jest
        .mocked(recordSecurityEvent)
        .mockRejectedValueOnce(new Error('db is down'));

      const result = await run();

      expect(result).toEqual({ created: true });
      expect(
        jest.mocked(recordSecurityEvent).mock.calls.map(([name]) => name)
      ).toEqual([
        'account.passkey.wrap_invalidated',
        'account.passkey.wrap_created',
      ]);
    });

    it('records only wrap_invalidated and reports not created when a concurrent request inserted the wrap', async () => {
      service.storePasskeyWrap.mockResolvedValue('invalidated');

      const result = await run();

      expect(result).toEqual({ created: false });
      expect(
        jest.mocked(recordSecurityEvent).mock.calls.map(([name]) => name)
      ).toEqual(['account.passkey.wrap_invalidated']);
      expect(glean.passkey.wrapCreateSuccess).not.toHaveBeenCalled();
    });

    // Returned bare rather than through the toolkit, so Hapi's default 200
    // applies; only the 201 needs an explicit code.
    it('reports an unchanged wrap without re-emitting the event', async () => {
      service.storePasskeyWrap.mockResolvedValue('unchanged');

      const result = await run();

      expect(result).toEqual({ created: false });
      expect(recordSecurityEvent).not.toHaveBeenCalled();
      expect(glean.passkey.wrapCreateSuccess).not.toHaveBeenCalled();
    });

    // A passkey sign-in, or a step-up on that session, mints a bound token
    // without ever checking the password.
    it('refuses a session with no password reauth since creation', async () => {
      await expect(
        run(validPayload(), { cid: CREDENTIAL_ID, reauthed: false })
      ).rejects.toMatchObject({
        output: { statusCode: 401 },
        errno: ERRNO.PASSWORD_REAUTH_REQUIRED,
      });
      expect(service.storePasskeyWrap).not.toHaveBeenCalled();
      expect(recordSecurityEvent).toHaveBeenCalledWith(
        'account.passkey.wrap_creation_failure',
        expect.objectContaining({ db, request: expect.any(Object) })
      );
    });

    it('refuses a token minted for a different credential', async () => {
      await expect(
        run(validPayload(), { cid: 'some-other-cred' })
      ).rejects.toMatchObject({ errno: ERRNO.INVALID_MFA_TOKEN });
      expect(service.storePasskeyWrap).not.toHaveBeenCalled();
    });

    it('accepts a binding that differs only in base64url encoding', async () => {
      const padded = `${Buffer.from(CREDENTIAL_ID, 'base64url').toString(
        'base64url'
      )}=`;

      await expect(run(validPayload(), { cid: padded })).resolves.toEqual({
        created: true,
      });
    });

    it('refuses a token with no credential binding', async () => {
      await expect(run(validPayload(), {})).rejects.toThrow();
      expect(service.storePasskeyWrap).not.toHaveBeenCalled();
    });

    // One token can be replayed until it expires, so the binding has to be
    // refused behind the rate limit rather than ahead of it.
    it('rate-limits a refused binding', async () => {
      await expect(
        run(validPayload(), { cid: 'some-other-cred' })
      ).rejects.toThrow();

      expect(customs.checkAuthenticated).toHaveBeenCalledWith(
        expect.any(Object),
        UID,
        TEST_EMAIL,
        'passkeyWrapsCreate'
      );
    });

    it('records no wrap_creation_failure when customs refuses first', async () => {
      customs.checkAuthenticated.mockRejectedValue(AppError.tooManyRequests(1));

      await expect(
        run(validPayload(), { cid: 'some-other-cred' })
      ).rejects.toThrow();

      expect(recordSecurityEvent).not.toHaveBeenCalled();
    });

    it('rate-limits against the current primary email', async () => {
      await run();

      expect(customs.checkAuthenticated).toHaveBeenCalledWith(
        expect.any(Object),
        UID,
        TEST_EMAIL,
        'passkeyWrapsCreate'
      );
    });

    // The handler does not branch on the error, so one case covers the rethrow.
    // Which errno belongs to which cause is PasskeyService's contract and is
    // tested there.
    it('propagates a store failure with its errno intact', async () => {
      service.storePasskeyWrap.mockRejectedValue(
        AppError.passkeyWrapConflict()
      );

      await expect(run()).rejects.toMatchObject({
        errno: ERRNO.PASSKEY_WRAP_CONFLICT,
      });
    });

    // One event for every cause, matching the other passkey routes. Which cause
    // it was lives in statsd, emitted by PasskeyService.wrapFailure.
    it('records a wrap_creation_failure event when the store throws', async () => {
      service.storePasskeyWrap.mockRejectedValue(new Error('db is down'));

      await expect(run()).rejects.toThrow('db is down');

      expect(recordSecurityEvent).toHaveBeenCalledWith(
        'account.passkey.wrap_creation_failure',
        expect.objectContaining({ db, request: expect.any(Object) })
      );
    });

    it('surfaces the store error even when the audit write fails', async () => {
      service.storePasskeyWrap.mockRejectedValue(
        AppError.passkeyWrapConflict()
      );
      (recordSecurityEvent as jest.Mock).mockRejectedValueOnce(
        new Error('audit write failed')
      );

      await expect(run()).rejects.toMatchObject({
        errno: ERRNO.PASSKEY_WRAP_CONFLICT,
      });
    });

    it('propagates a customs rejection without writing', async () => {
      customs.checkAuthenticated.mockRejectedValue(AppError.tooManyRequests(1));

      await expect(run()).rejects.toThrow();
      expect(service.storePasskeyWrap).not.toHaveBeenCalled();
    });
  });

  describe('GET /passkey/wraps/{credentialId}', () => {
    const buildGetRoute = (cfg: ConfigType = config) =>
      passkeyWrapsRoutes(customs, db, cfg, log, glean).find(
        (r) => r.path === '/passkey/wraps/{credentialId}' && r.method === 'GET'
      ) as Route;

    const runGet = (
      params = { credentialId: CREDENTIAL_ID },
      { cid }: { cid?: string } = { cid: CREDENTIAL_ID }
    ) =>
      buildGetRoute().handler(
        asRequest({
          headers: { 'user-agent': 'test-agent' },
          auth: { credentials: { uid: UID, id: 'session-token-id', cid } },
          params,
          app: { clientAddress: '127.0.0.1' },
        })
      );

    it('returns the envelope base64url-encoded, with its createdAt', async () => {
      await expect(runGet()).resolves.toEqual({
        kdfSalt: Buffer.alloc(V1_WIDTHS.kdfSalt, 0x11).toString('base64url'),
        keyWrapIv: Buffer.alloc(V1_WIDTHS.keyWrapIv, 0x22).toString(
          'base64url'
        ),
        wrappedKb: Buffer.alloc(V1_WIDTHS.wrappedKb, 0x44).toString(
          'base64url'
        ),
        createdAt: WRAP_CREATED_AT,
      });
    });

    it('never returns uid or credentialId from the stored row', async () => {
      const result = await runGet();

      expect(result).not.toHaveProperty('uid');
      expect(result).not.toHaveProperty('credentialId');
    });

    it('withholds a wrap stored before keysChangedAt', async () => {
      db.account.mockResolvedValue({
        primaryEmail: { email: TEST_EMAIL },
        keysChangedAt: WRAP_CREATED_AT + 1,
      } as Awaited<ReturnType<DB['account']>>);

      await expect(runGet()).rejects.toMatchObject({
        code: 404,
        errno: ERRNO.PASSKEY_WRAP_STALE,
      });
    });

    it('serves a wrap stored in the same millisecond as keysChangedAt', async () => {
      db.account.mockResolvedValue({
        primaryEmail: { email: TEST_EMAIL },
        keysChangedAt: WRAP_CREATED_AT,
      } as Awaited<ReturnType<DB['account']>>);

      await expect(runGet()).resolves.toHaveProperty(
        'createdAt',
        WRAP_CREATED_AT
      );
    });

    it('records a wrap_retrieved event on a returned envelope', async () => {
      await runGet();

      expect(recordSecurityEvent).toHaveBeenCalledWith(
        'account.passkey.wrap_retrieved',
        expect.objectContaining({ db, request: expect.any(Object) })
      );
    });

    it('emits wrap_retrieve_success on a returned envelope', async () => {
      await runGet();

      expect(glean.passkey.wrapRetrieveSuccess).toHaveBeenCalledTimes(1);
      expect(glean.passkey.wrapRetrieveError).not.toHaveBeenCalled();
    });

    it('does not emit wrap_retrieve_error when the passkey has no wrap', async () => {
      service.getPasskeyWrap.mockRejectedValue(AppError.passkeyWrapNotFound());

      await expect(runGet()).rejects.toMatchObject({
        errno: ERRNO.PASSKEY_WRAP_NOT_FOUND,
      });
      expect(glean.passkey.wrapRetrieveError).not.toHaveBeenCalled();
    });

    it.each([
      ['an unknown passkey', AppError.passkeyNotFound()],
      ['an unexpected error', new Error('db down')],
    ])(
      'emits wrap_retrieve_error when the fetch throws %s',
      async (_case, err) => {
        service.getPasskeyWrap.mockRejectedValue(err);

        await expect(runGet()).rejects.toBe(err);
        expect(glean.passkey.wrapRetrieveError).toHaveBeenCalledTimes(1);
      }
    );

    it('records a wrap_retrieval_failure event when the fetch throws', async () => {
      service.getPasskeyWrap.mockRejectedValue(AppError.passkeyWrapNotFound());

      await expect(runGet()).rejects.toMatchObject({
        errno: ERRNO.PASSKEY_WRAP_NOT_FOUND,
      });
      expect(recordSecurityEvent).toHaveBeenCalledWith(
        'account.passkey.wrap_retrieval_failure',
        expect.objectContaining({ db, request: expect.any(Object) })
      );
    });

    it('records a wrap_retrieval_failure event on a stale wrap', async () => {
      db.account.mockResolvedValue({
        primaryEmail: { email: TEST_EMAIL },
        keysChangedAt: WRAP_CREATED_AT + 1,
      } as Awaited<ReturnType<DB['account']>>);

      await expect(runGet()).rejects.toMatchObject({
        errno: ERRNO.PASSKEY_WRAP_STALE,
      });
      expect(recordSecurityEvent).toHaveBeenCalledWith(
        'account.passkey.wrap_retrieval_failure',
        expect.objectContaining({ db, request: expect.any(Object) })
      );
      expect(glean.passkey.wrapRetrieveError).toHaveBeenCalledTimes(1);
      expect(glean.passkey.wrapRetrieveSuccess).not.toHaveBeenCalled();
    });

    it('records a wrap_retrieval_failure event for an unbound token', async () => {
      await expect(
        runGet({ credentialId: CREDENTIAL_ID }, { cid: 'some-other-cred' })
      ).rejects.toThrow();

      expect(recordSecurityEvent).toHaveBeenCalledWith(
        'account.passkey.wrap_retrieval_failure',
        expect.objectContaining({ db, request: expect.any(Object) })
      );
      expect(glean.passkey.wrapRetrieveError).toHaveBeenCalledTimes(1);
    });

    it('surfaces the fetch error even when the audit write fails', async () => {
      service.getPasskeyWrap.mockRejectedValue(AppError.passkeyWrapNotFound());
      (recordSecurityEvent as jest.Mock).mockRejectedValueOnce(
        new Error('audit write failed')
      );

      await expect(runGet()).rejects.toMatchObject({
        errno: ERRNO.PASSKEY_WRAP_NOT_FOUND,
      });
    });

    it('returns the envelope even when the audit write fails', async () => {
      (recordSecurityEvent as jest.Mock).mockRejectedValueOnce(
        new Error('audit write failed')
      );

      await expect(runGet()).resolves.toHaveProperty(
        'createdAt',
        WRAP_CREATED_AT
      );
    });

    it('rate-limits against the current primary email', async () => {
      await runGet();

      expect(customs.checkAuthenticated).toHaveBeenCalledWith(
        expect.any(Object),
        UID,
        TEST_EMAIL,
        'passkeyWrapsGet'
      );
    });

    it('refuses a token minted for a different credential', async () => {
      await expect(
        runGet({ credentialId: CREDENTIAL_ID }, { cid: 'some-other-cred' })
      ).rejects.toMatchObject({ errno: ERRNO.INVALID_MFA_TOKEN });
      expect(service.getPasskeyWrap).not.toHaveBeenCalled();
    });

    it('refuses a token with no credential binding', async () => {
      await expect(
        runGet({ credentialId: CREDENTIAL_ID }, {})
      ).rejects.toMatchObject({ errno: ERRNO.INVALID_MFA_TOKEN });
      expect(service.getPasskeyWrap).not.toHaveBeenCalled();
    });

    it('rate-limits a refused binding', async () => {
      await expect(
        runGet({ credentialId: CREDENTIAL_ID }, { cid: 'some-other-cred' })
      ).rejects.toThrow();

      expect(customs.checkAuthenticated).toHaveBeenCalledWith(
        expect.any(Object),
        UID,
        TEST_EMAIL,
        'passkeyWrapsGet'
      );
    });

    it('accepts a binding that differs only in base64url encoding', async () => {
      const padded = `${CREDENTIAL_ID}=`;

      await expect(
        runGet({ credentialId: CREDENTIAL_ID }, { cid: padded })
      ).resolves.toHaveProperty('createdAt', WRAP_CREATED_AT);
    });

    // `payload: false` is load-bearing: the mfa scheme implements no payload
    // method, and Hapi refuses to register the route without the opt-out.
    it('requires an mfa:passkey:wraps token', () => {
      expect(buildGetRoute().options.auth).toEqual({
        strategy: 'mfa',
        scope: ['mfa:passkey:wraps'],
        payload: false,
      });
    });

    it('gates on the passwordless sync flag', () => {
      expect(() =>
        buildGetRoute(disabledConfig).options.pre[0].method()
      ).toThrow();
    });

    describe('params validation', () => {
      let schema: Schema;

      beforeEach(() => {
        schema = buildGetRoute().options.validate.params as Schema;
      });

      it('accepts a base64url credential id', () => {
        expect(schema.validate({ credentialId: CREDENTIAL_ID })).toEqual({
          credentialId: CREDENTIAL_ID,
        });
      });

      it('rejects standard base64 in place of base64url', () => {
        expect(() =>
          schema.validate({ credentialId: 'AAAA/AAAAAAAAAA+' })
        ).toThrow('"credentialId" is invalid');
      });

      it('requires a credential id', () => {
        expect(() => schema.validate({})).toThrow('"credentialId" is required');
      });
    });

    describe('response validation', () => {
      let schema: Schema;

      beforeEach(() => {
        schema = buildGetRoute().options.response.schema as Schema;
      });

      const stored = () => ({ ...validEnvelope(), createdAt: WRAP_CREATED_AT });

      it('accepts the stored envelope', () => {
        expect(schema.validate(stored())).toEqual(stored());
      });

      it.each(Object.entries(V1_WIDTHS))(
        'rejects a %s that is not %i bytes',
        (name, bytes) => {
          expect(() =>
            schema.validate({ ...stored(), [name]: field(bytes + 1, 0x01) })
          ).toThrow(`"${name}" is invalid`);
        }
      );

      it('rejects an unknown key', () => {
        expect(() => schema.validate({ ...stored(), extra: 1 })).toThrow(
          '"extra" is not allowed'
        );
      });
    });
  });

  describe('DELETE /passkey/wraps/{credentialId}', () => {
    const buildDeleteRoute = (cfg: ConfigType = config) =>
      passkeyWrapsRoutes(customs, db, cfg, log, glean).find(
        (r) =>
          r.path === '/passkey/wraps/{credentialId}' && r.method === 'DELETE'
      ) as Route;

    const runDelete = (
      params = { credentialId: CREDENTIAL_ID },
      { cid }: { cid?: string } = { cid: CREDENTIAL_ID }
    ) =>
      buildDeleteRoute().handler(
        asRequest({
          headers: { 'user-agent': 'test-agent' },
          auth: { credentials: { uid: UID, id: 'session-token-id', cid } },
          params,
          app: {
            clientAddress: '127.0.0.1',
            geo: { location: { country: 'United States', countryCode: 'US' } },
          },
        })
      );

    it('removes the wrap and reports it as deleted', async () => {
      await expect(runDelete()).resolves.toEqual({ deleted: true });
      expect(service.deletePasskeyWrap).toHaveBeenCalledWith(
        UID,
        CREDENTIAL_ID
      );
    });

    it('records a wrap_deleted event when a wrap was removed', async () => {
      await runDelete();

      expect(recordSecurityEvent).toHaveBeenCalledWith(
        'account.passkey.wrap_deleted',
        expect.objectContaining({ db, request: expect.any(Object) })
      );
    });

    it('reports a credential with no wrap as not deleted', async () => {
      service.deletePasskeyWrap.mockResolvedValue(false);

      await expect(runDelete()).resolves.toEqual({ deleted: false });
    });

    it('records no event when there was no wrap to remove', async () => {
      service.deletePasskeyWrap.mockResolvedValue(false);

      await runDelete();

      expect(recordSecurityEvent).not.toHaveBeenCalled();
    });

    it('reports the delete even when the audit write fails', async () => {
      (recordSecurityEvent as jest.Mock).mockRejectedValueOnce(
        new Error('audit write failed')
      );

      await expect(runDelete()).resolves.toEqual({ deleted: true });
    });

    it('rate-limits against the current primary email', async () => {
      await runDelete();

      expect(customs.checkAuthenticated).toHaveBeenCalledWith(
        expect.any(Object),
        UID,
        TEST_EMAIL,
        'passkeyWrapsDelete'
      );
    });

    it('propagates a customs rejection without deleting', async () => {
      customs.checkAuthenticated.mockRejectedValue(AppError.tooManyRequests(1));

      await expect(runDelete()).rejects.toThrow();
      expect(service.deletePasskeyWrap).not.toHaveBeenCalled();
    });

    // Unlike the read and the write, a delete is a management action: settings
    // must be able to turn off passwordless sign-in for one passkey from a
    // token minted by any MFA method.
    it('accepts a token with no credential binding', async () => {
      await expect(
        runDelete({ credentialId: CREDENTIAL_ID }, {})
      ).resolves.toEqual({ deleted: true });
    });

    it('accepts a token minted for a different credential', async () => {
      await expect(
        runDelete({ credentialId: CREDENTIAL_ID }, { cid: 'some-other-cred' })
      ).resolves.toEqual({ deleted: true });
      expect(service.deletePasskeyWrap).toHaveBeenCalledWith(
        UID,
        CREDENTIAL_ID
      );
    });

    // The service separates an unknown credential (errno 224) from a wrap that
    // is already gone; only the former is an error.
    it('propagates an unknown credential with its errno intact', async () => {
      service.deletePasskeyWrap.mockRejectedValue(AppError.passkeyNotFound());

      await expect(runDelete()).rejects.toMatchObject({
        code: 404,
        errno: ERRNO.PASSKEY_NOT_FOUND,
      });
    });

    it('records a wrap_deletion_failure event when the delete throws', async () => {
      service.deletePasskeyWrap.mockRejectedValue(new Error('db is down'));

      await expect(runDelete()).rejects.toThrow('db is down');

      expect(recordSecurityEvent).toHaveBeenCalledWith(
        'account.passkey.wrap_deletion_failure',
        expect.objectContaining({ db, request: expect.any(Object) })
      );
    });

    it('surfaces the delete error even when the audit write fails', async () => {
      service.deletePasskeyWrap.mockRejectedValue(AppError.passkeyNotFound());
      (recordSecurityEvent as jest.Mock).mockRejectedValueOnce(
        new Error('audit write failed')
      );

      await expect(runDelete()).rejects.toMatchObject({
        errno: ERRNO.PASSKEY_NOT_FOUND,
      });
    });

    it('requires an mfa:passkey:wraps token', () => {
      expect(buildDeleteRoute().options.auth).toEqual({
        strategy: 'mfa',
        scope: ['mfa:passkey:wraps'],
        payload: false,
      });
    });

    it('gates on the passwordless sync flag', () => {
      expect(() =>
        buildDeleteRoute(disabledConfig).options.pre[0].method()
      ).toThrow();
    });
  });

  describe('route configuration', () => {
    it('requires an mfa:passkey:wraps token', () => {
      expect(buildRoute().options.auth).toEqual({
        strategy: 'mfa',
        scope: ['mfa:passkey:wraps'],
        payload: false,
      });
    });

    it('gates on the passwordless sync flag', () => {
      expect(buildRoute().options.pre[0].method()).toBe(true);
    });

    it('refuses to serve when the passwordless sync flag is off', () => {
      const routes = passkeyWrapsRoutes(
        customs,
        db,
        disabledConfig,
        log,
        glean
      );
      const route = routes.find(
        (r) => r.path === '/passkey/wraps' && r.method === 'POST'
      ) as Route;

      expect(() => route.options.pre[0].method()).toThrow();
    });
  });

  describe('payload validation', () => {
    let schema: Schema;

    beforeEach(() => {
      schema = buildRoute().options.validate.payload as unknown as Schema;
    });

    it('validates the payload and the response with the Zod DTOs', () => {
      const { validate, response } = buildRoute().options as any;
      expect(validate.payload.zodSchema).toBe(passkeyWrapCreateRequestSchema);
      expect(response.schema.zodSchema).toBe(passkeyWrapCreateResponseSchema);
    });

    it('accepts a well-formed payload', () => {
      expect(schema.validate(validPayload())).toEqual(validPayload());
    });

    it.each(Object.keys(V1_WIDTHS))(
      'rejects %s one byte short and one byte long',
      (name) => {
        const bytes = V1_WIDTHS[name as keyof typeof V1_WIDTHS];

        expect(() =>
          schema.validate(validPayload({ [name]: field(bytes - 1, 0x01) }))
        ).toThrow(`"${name}" is invalid`);
        expect(() =>
          schema.validate(validPayload({ [name]: field(bytes + 1, 0x01) }))
        ).toThrow(`"${name}" is invalid`);
      }
    );

    it.each(['credentialId', ...Object.keys(V1_WIDTHS)])(
      'requires %s',
      (name) => {
        const payload = validPayload();
        delete (payload as Record<string, unknown>)[name];

        expect(() => schema.validate(payload)).toThrow(`"${name}" is required`);
      }
    );

    it('rejects standard base64 in place of base64url', () => {
      expect(() =>
        schema.validate(validPayload({ keyWrapIv: 'AAAA/AAAAAAAAAA+' }))
      ).toThrow('"keyWrapIv" is invalid');
    });

    it('strips an unknown field rather than rejecting it', () => {
      expect(schema.validate(validPayload({ notAField: 1 }))).toEqual(
        validPayload()
      );
    });
  });
});
