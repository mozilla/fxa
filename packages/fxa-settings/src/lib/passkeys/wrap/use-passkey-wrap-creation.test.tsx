/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, renderHook, waitFor } from '@testing-library/react';
import { ERRNO } from '@fxa/accounts/errors';
import { AuthUiErrors } from '../../auth-errors/auth-errors';
import { bytesToBase64url } from '../../base64url';
import { openWrapEnvelope } from '../../passkey-crypto';
import * as passkeyAssert from '../../passkey-crypto/assert';
import { usePasskeyWrapCreation } from './use-passkey-wrap-creation';

const mockAuthClient = {
  createPasskeyWrap: jest.fn(),
  beginPasskeyVerification: jest.fn(),
  completePasskeyVerification: jest.fn(),
};
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => mockAuthClient,
}));

const mockGetCredential = jest.fn();
jest.mock('../webauthn', () => ({
  getCredential: (...args: unknown[]) => mockGetCredential(...args),
}));

const mockKbFromPassword = jest.fn();
jest.mock('./kb-from-password', () => ({
  kbFromPassword: (...args: unknown[]) => mockKbFromPassword(...args),
}));

let mockSessionToken: string | null;
jest.mock('../../cache', () => ({
  ...jest.requireActual('../../cache'),
  sessionToken: () => mockSessionToken,
}));

jest.mock('@sentry/browser', () => ({
  ...jest.requireActual('@sentry/browser'),
  captureException: jest.fn(),
}));

const MOCK_CREDENTIAL_ID = 'Y3JlZGVudGlhbA';
const MOCK_PRF_EVAL = { first: 'c2FsdA' };
const MOCK_JWT = [
  'header',
  bytesToBase64url(
    new TextEncoder().encode(
      JSON.stringify({ sub: '11111111222222223333333344444444' })
    )
  ),
  'signature',
].join('.');
const ZEROED = new Uint8Array(32);
const serverError = (errno: number) =>
  Object.assign(new Error('nope'), { errno });

const kbArgs = () => ({
  credentialId: MOCK_CREDENTIAL_ID,
  mfaToken: MOCK_JWT,
  prfOut: new Uint8Array(32).fill(9),
  kB: new Uint8Array(32).fill(7),
});
const passwordArgs = () => ({
  credentialId: MOCK_CREDENTIAL_ID,
  prfEval: MOCK_PRF_EVAL,
  password: 'pw',
});

let kbBuffer: Uint8Array;

beforeEach(() => {
  jest.clearAllMocks();
  mockSessionToken = 'deadbeef';
  kbBuffer = new Uint8Array(32).fill(7);
  mockKbFromPassword.mockResolvedValue(kbBuffer);
  mockAuthClient.createPasskeyWrap.mockResolvedValue({ created: true });
  mockAuthClient.beginPasskeyVerification.mockResolvedValue({
    challenge: 'chal',
  });
  mockAuthClient.completePasskeyVerification.mockResolvedValue({
    mfaToken: MOCK_JWT,
  });
  mockGetCredential.mockResolvedValue({
    id: MOCK_CREDENTIAL_ID,
    clientExtensionResults: {
      prf: { results: { first: new Uint8Array(32).fill(9).buffer } },
    },
  });
});

describe('usePasskeyWrapCreation', () => {
  describe('createFromKb', () => {
    it('stores the wrap', async () => {
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let outcome;
      await act(async () => {
        outcome = await result.current.createFromKb(kbArgs());
      });

      expect(outcome).toEqual({ status: 'stored' });
      expect(mockAuthClient.createPasskeyWrap).toHaveBeenCalledTimes(1);
    });

    it('seals over copies of the buffers it was given', async () => {
      const { result } = renderHook(() => usePasskeyWrapCreation());
      const args = kbArgs();

      await act(async () => {
        await result.current.createFromKb(args);
      });

      expect(args.kB).toEqual(new Uint8Array(32).fill(7));
      expect(args.prfOut).toEqual(new Uint8Array(32).fill(9));
    });

    it('zeroes its copy of kB when the seal refuses the proof', async () => {
      const isZeroed = jest.spyOn(passkeyAssert, 'isZeroed');
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let outcome;
      await act(async () => {
        outcome = await result.current.createFromKb({
          ...kbArgs(),
          mfaToken: 'malformed',
        });
      });
      const [[kbCopy]] = isZeroed.mock.calls;
      isZeroed.mockRestore();

      expect(outcome).toEqual({ status: 'failed', failure: 'proof_malformed' });
      expect(kbCopy).toEqual(ZEROED);
    });

    it('treats a differing wrap already stored as stored', async () => {
      mockAuthClient.createPasskeyWrap.mockRejectedValue(
        serverError(ERRNO.PASSKEY_WRAP_CONFLICT)
      );
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let outcome;
      await act(async () => {
        outcome = await result.current.createFromKb(kbArgs());
      });

      expect(outcome).toEqual({ status: 'stored' });
    });

    it('reports a server refusal as failed', async () => {
      mockAuthClient.createPasskeyWrap.mockRejectedValue(serverError(999));
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let outcome;
      await act(async () => {
        outcome = await result.current.createFromKb(kbArgs());
      });

      expect(outcome).toMatchObject({ status: 'failed' });
    });

    it('holds the sealed envelope on a throttle and resubmits it on the next call', async () => {
      mockAuthClient.createPasskeyWrap
        .mockRejectedValueOnce(serverError(ERRNO.THROTTLED))
        .mockResolvedValueOnce({ created: true });
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let first;
      await act(async () => {
        first = await result.current.createFromKb(kbArgs());
      });
      expect(first).toMatchObject({
        status: 'retryable',
        error: { errno: ERRNO.THROTTLED },
      });
      expect(result.current.hasPendingRetry).toBe(true);
      expect(result.current.isCreating).toBe(false);

      let second;
      await act(async () => {
        second = await result.current.createFromKb(kbArgs());
      });
      expect(second).toEqual({ status: 'stored' });
      expect(mockAuthClient.createPasskeyWrap.mock.calls[1][2]).toBe(
        mockAuthClient.createPasskeyWrap.mock.calls[0][2]
      );
    });
  });

  describe('createFromPassword', () => {
    it('reauthenticates, then verifies, then stores', async () => {
      const order: string[] = [];
      mockKbFromPassword.mockImplementation(async () => {
        order.push('reauth');
        return kbBuffer;
      });
      mockGetCredential.mockImplementation(async () => {
        order.push('verify');
        return {
          id: MOCK_CREDENTIAL_ID,
          clientExtensionResults: {
            prf: { results: { first: new Uint8Array(32).fill(9).buffer } },
          },
        };
      });
      mockAuthClient.createPasskeyWrap.mockImplementation(async () => {
        order.push('store');
        return { created: true };
      });
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let outcome;
      await act(async () => {
        outcome = await result.current.createFromPassword(passwordArgs());
      });

      expect(outcome).toEqual({ status: 'stored' });
      expect(order).toEqual(['reauth', 'verify', 'store']);
    });

    it('asks the passkey for PRF with the salt it was given', async () => {
      const { result } = renderHook(() => usePasskeyWrapCreation());

      await act(async () => {
        await result.current.createFromPassword(passwordArgs());
      });

      expect(mockGetCredential).toHaveBeenCalledWith({
        challenge: 'chal',
        extensions: { prf: { eval: MOCK_PRF_EVAL } },
      });
    });

    it('zeroes kB after the wrap is stored', async () => {
      const { result } = renderHook(() => usePasskeyWrapCreation());

      await act(async () => {
        await result.current.createFromPassword(passwordArgs());
      });

      expect(kbBuffer).toEqual(ZEROED);
    });

    it('reports a wrong password and starts no verification', async () => {
      mockKbFromPassword.mockRejectedValue(AuthUiErrors.INCORRECT_PASSWORD);
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let outcome;
      await act(async () => {
        outcome = await result.current.createFromPassword(passwordArgs());
      });

      expect(outcome).toEqual({ status: 'wrong_password' });
      expect(mockAuthClient.beginPasskeyVerification).not.toHaveBeenCalled();
      expect(result.current.isCreating).toBe(false);
    });

    it('reports a reauth refusal other than the password as failed', async () => {
      mockKbFromPassword.mockRejectedValue(AuthUiErrors.THROTTLED);
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let outcome;
      await act(async () => {
        outcome = await result.current.createFromPassword(passwordArgs());
      });

      expect(outcome).toEqual({
        status: 'failed',
        error: AuthUiErrors.THROTTLED,
      });
    });

    it('reports a dismissed prompt and zeroes kB', async () => {
      mockGetCredential.mockRejectedValue(
        new DOMException('dismissed', 'NotAllowedError')
      );
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let outcome;
      await act(async () => {
        outcome = await result.current.createFromPassword(passwordArgs());
      });

      expect(outcome).toEqual({ status: 'prompt_dismissed' });
      expect(kbBuffer).toEqual(ZEROED);
      expect(mockAuthClient.createPasskeyWrap).not.toHaveBeenCalled();
      expect(result.current.isCreating).toBe(false);
    });

    it('fails without a PRF result and zeroes kB', async () => {
      mockGetCredential.mockResolvedValue({
        id: MOCK_CREDENTIAL_ID,
        clientExtensionResults: {},
      });
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let outcome;
      await act(async () => {
        outcome = await result.current.createFromPassword(passwordArgs());
      });

      expect(outcome).toEqual({ status: 'failed', failure: 'prf_unsupported' });
      expect(kbBuffer).toEqual(ZEROED);
    });

    it('fails with no network call when there is no session', async () => {
      mockSessionToken = null;
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let outcome;
      await act(async () => {
        outcome = await result.current.createFromPassword(passwordArgs());
      });

      expect(outcome).toEqual({ status: 'failed' });
      expect(mockKbFromPassword).not.toHaveBeenCalled();
    });

    it('runs once when two calls land in the same tick', async () => {
      const { result } = renderHook(() => usePasskeyWrapCreation());

      let outcomes: unknown[] = [];
      await act(async () => {
        outcomes = await Promise.all([
          result.current.createFromPassword(passwordArgs()),
          result.current.createFromPassword(passwordArgs()),
        ]);
      });

      expect(outcomes).toEqual([{ status: 'stored' }, undefined]);
      expect(mockKbFromPassword).toHaveBeenCalledTimes(1);
      expect(mockAuthClient.createPasskeyWrap).toHaveBeenCalledTimes(1);
    });

    it('calls onStart once when two calls land in the same tick', async () => {
      const onStart = jest.fn();
      const { result } = renderHook(() => usePasskeyWrapCreation());

      await act(async () => {
        await Promise.all([
          result.current.createFromPassword(passwordArgs(), onStart),
          result.current.createFromPassword(passwordArgs(), onStart),
        ]);
      });

      expect(onStart).toHaveBeenCalledTimes(1);
    });

    it('zeroes kB at unmount and stores nothing when the prompt finishes later', async () => {
      let finishPrompt: (value: unknown) => void = () => {};
      mockGetCredential.mockReturnValue(
        new Promise((resolve) => {
          finishPrompt = resolve;
        })
      );
      const slice = jest.spyOn(Uint8Array.prototype, 'slice');
      const { result, unmount } = renderHook(() => usePasskeyWrapCreation());

      let pending: Promise<unknown> = Promise.resolve();
      await act(async () => {
        pending = result.current.createFromPassword(passwordArgs());
        await Promise.resolve();
      });
      unmount();
      expect(kbBuffer).toEqual(ZEROED);
      // No copy of kB is live while the prompt is open.
      expect(slice.mock.contexts).not.toContain(kbBuffer);
      slice.mockRestore();
      const prfOut = new Uint8Array(32).fill(9);
      let prfOutAtVerification: Uint8Array | undefined;
      mockAuthClient.completePasskeyVerification.mockImplementation(
        async () => {
          prfOutAtVerification = new Uint8Array(prfOut);
          return { mfaToken: MOCK_JWT };
        }
      );
      finishPrompt({
        id: MOCK_CREDENTIAL_ID,
        clientExtensionResults: { prf: { results: { first: prfOut.buffer } } },
      });

      await expect(pending).resolves.toBeUndefined();
      // The PRF output is zeroed before the verification call starts.
      expect(prfOutAtVerification).toEqual(ZEROED);
      expect(mockAuthClient.createPasskeyWrap).not.toHaveBeenCalled();
    });

    it('zeroes the PRF output at unmount while the verification waits for the server', async () => {
      const prfOut = new Uint8Array(32).fill(9);
      mockGetCredential.mockResolvedValue({
        id: MOCK_CREDENTIAL_ID,
        clientExtensionResults: { prf: { results: { first: prfOut.buffer } } },
      });
      let finishVerification: (value: unknown) => void = () => {};
      mockAuthClient.completePasskeyVerification.mockReturnValue(
        new Promise((resolve) => {
          finishVerification = resolve;
        })
      );
      const { result, unmount } = renderHook(() => usePasskeyWrapCreation());

      let pending: Promise<unknown> = Promise.resolve();
      await act(async () => {
        pending = result.current.createFromPassword(passwordArgs());
        await waitFor(() =>
          expect(mockAuthClient.completePasskeyVerification).toHaveBeenCalled()
        );
      });
      unmount();
      expect(prfOut).toEqual(ZEROED);
      finishVerification({ mfaToken: MOCK_JWT });

      await expect(pending).resolves.toBeUndefined();
      expect(mockAuthClient.createPasskeyWrap).not.toHaveBeenCalled();
    });

    it('zeroes kB and opens no prompt when the page is gone before the password check ends', async () => {
      let finishReauth: (value: Uint8Array) => void = () => {};
      mockKbFromPassword.mockReturnValue(
        new Promise((resolve) => {
          finishReauth = resolve;
        })
      );
      const { result, unmount } = renderHook(() => usePasskeyWrapCreation());

      let pending: Promise<unknown> = Promise.resolve();
      await act(async () => {
        pending = result.current.createFromPassword(passwordArgs());
        await Promise.resolve();
      });
      unmount();
      finishReauth(kbBuffer);

      await expect(pending).resolves.toBeUndefined();
      expect(kbBuffer).toEqual(ZEROED);
      expect(mockAuthClient.beginPasskeyVerification).not.toHaveBeenCalled();
      expect(mockGetCredential).not.toHaveBeenCalled();
    });

    it('never stores a wrap of a zeroed kB when the page goes away during the seal', async () => {
      const { result, unmount } = renderHook(() => usePasskeyWrapCreation());
      const realImportKey = crypto.subtle.importKey.bind(crypto.subtle);
      // The first key import is the start of the seal.
      const importKey = jest
        .spyOn(crypto.subtle, 'importKey')
        .mockImplementationOnce((...args: unknown[]) => {
          unmount();
          return (realImportKey as (...a: unknown[]) => Promise<CryptoKey>)(
            ...args
          );
        });

      await act(async () => {
        await result.current.createFromPassword(passwordArgs());
      });
      importKey.mockRestore();

      expect(mockAuthClient.createPasskeyWrap).toHaveBeenCalledTimes(1);
      for (const [, , envelope] of mockAuthClient.createPasskeyWrap.mock
        .calls) {
        const recovered = await openWrapEnvelope({
          envelope,
          prfOut: new Uint8Array(32).fill(9),
          uid: '11111111222222223333333344444444',
          credentialId: MOCK_CREDENTIAL_ID,
        });
        expect(recovered).toEqual(new Uint8Array(32).fill(7));
      }
      expect(kbBuffer).toEqual(ZEROED);
    });

    it('zeroes kB and makes no copy when the passkey gave no PRF output', async () => {
      mockGetCredential.mockResolvedValue({
        id: MOCK_CREDENTIAL_ID,
        clientExtensionResults: {},
      });
      const slice = jest.spyOn(Uint8Array.prototype, 'slice');
      const { result } = renderHook(() => usePasskeyWrapCreation());

      await act(async () => {
        await result.current.createFromPassword(passwordArgs());
      });
      const contexts = [...slice.mock.contexts];
      slice.mockRestore();

      expect(contexts).not.toContain(kbBuffer);
      expect(kbBuffer).toEqual(ZEROED);
    });

    it('zeroes kB before the wrap goes to the server', async () => {
      let kbAtStore: Uint8Array | undefined;
      mockAuthClient.createPasskeyWrap.mockImplementation(async () => {
        kbAtStore = new Uint8Array(kbBuffer);
        return { created: true };
      });
      const { result } = renderHook(() => usePasskeyWrapCreation());

      await act(async () => {
        await result.current.createFromPassword(passwordArgs());
      });

      expect(kbAtStore).toEqual(ZEROED);
    });

    it('zeroes a PRF output it cannot use', async () => {
      const shortPrf = new Uint8Array(16).fill(9);
      mockGetCredential.mockResolvedValue({
        id: MOCK_CREDENTIAL_ID,
        clientExtensionResults: {
          prf: { results: { first: shortPrf.buffer } },
        },
      });
      const { result } = renderHook(() => usePasskeyWrapCreation());

      await act(async () => {
        await result.current.createFromPassword(passwordArgs());
      });

      expect(shortPrf).toEqual(new Uint8Array(16));
    });
  });
});
