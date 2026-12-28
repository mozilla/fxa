/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useCallback, useEffect, useRef, useState } from 'react';
import * as Sentry from '@sentry/browser';
import { ERRNO } from '@fxa/accounts/errors';
import type { PasskeyWrapEnvelope } from 'fxa-auth-client/browser';
import {
  AuthUiErrors,
  isAuthUiError,
  type AuthUiError,
} from '../../auth-errors/auth-errors';
import { sessionToken } from '../../cache';
import { isIncorrectPassword } from '../../error-utils';
import { useMounted } from '../../hooks/useMounted';
import { useAuthClient } from '../../../models';
import type { PrfEvalInput } from '../webauthn';
import {
  categorizeWebAuthnError,
  WebAuthnErrorCategory,
} from '../webauthn-errors';
import {
  createPasskeyWrap,
  retryPasskeyWrapStore,
  verifyPasskeyWithPrf,
  type CreatePasskeyWrapResult,
  type PasskeyWrapClientFailure,
} from './creation';
import { kbFromPassword } from './kb-from-password';

export type WrapCreationOutcome =
  /** Includes a differing wrap already stored: either opens with the current kB. */
  | { status: 'stored' }
  /** A sealed envelope is held; the next call resubmits it and ignores its key arguments. */
  | { status: 'retryable'; error?: AuthUiError }
  | { status: 'wrong_password' }
  /** Nothing was sealed, so the next attempt needs the password again. */
  | { status: 'prompt_dismissed' }
  | {
      status: 'failed';
      error?: AuthUiError;
      failure?: PasskeyWrapClientFailure;
    };

type Attempt = (
  session: hexstring | null | undefined
) => Promise<CreatePasskeyWrapResult | WrapCreationOutcome>;

const KEEPS_THE_OFFER_UP = new Set<WrapCreationOutcome['status']>([
  'retryable',
  'wrong_password',
  'prompt_dismissed',
]);

function toOutcome(result: CreatePasskeyWrapResult): WrapCreationOutcome {
  if (result.ok) {
    return { status: 'stored' };
  }
  if ('retryable' in result) {
    return { status: 'retryable', error: result.error };
  }
  if ('failure' in result) {
    return { status: 'failed', failure: result.failure };
  }
  return result.error.errno === ERRNO.PASSKEY_WRAP_CONFLICT
    ? { status: 'stored' }
    : { status: 'failed', error: result.error };
}

/**
 * Stores a passkey wrap for a page that offers passwordless sync. Both
 * functions resolve to `undefined` for a call made while another is in flight,
 * and when the page unmounted before the result arrived.
 *
 * `isCreating` stays true after an outcome that ends the offer, so the button
 * does not come back while the page leaves. `onStart` runs once per attempt
 * that gets past the in-flight guard.
 */
export function usePasskeyWrapCreation() {
  const authClient = useAuthClient();
  const mounted = useMounted();
  const [isCreating, setIsCreating] = useState(false);
  const [hasPendingRetry, setHasPendingRetry] = useState(false);
  // Synchronous guard: the buffers are zeroed in place, so a second click
  // before `isCreating` renders would seal zeroes.
  const inFlight = useRef(false);
  const pendingRetry = useRef<
    { envelope: PasskeyWrapEnvelope; credentialId: string } | undefined
  >(undefined);

  // The device prompt and the verification call can outlast the page, so kB
  // and the PRF output are zeroed at unmount and not when they settle.
  const liveKb = useRef<Uint8Array | undefined>(undefined);
  const livePrfOut = useRef<Uint8Array | undefined>(undefined);
  useEffect(
    () => () => {
      liveKb.current?.fill(0);
      livePrfOut.current?.fill(0);
    },
    []
  );

  const run = useCallback(
    async (
      credentialId: string,
      attempt: Attempt,
      onStart?: () => void
    ): Promise<WrapCreationOutcome | undefined> => {
      if (inFlight.current) {
        return undefined;
      }
      inFlight.current = true;
      onStart?.();
      setIsCreating(true);
      const retry = pendingRetry.current;
      const session = sessionToken();
      let outcome: WrapCreationOutcome;
      try {
        const result =
          retry && session
            ? await retryPasskeyWrapStore(
                authClient,
                { credentialId: retry.credentialId, sessionToken: session },
                retry.envelope
              )
            : await attempt(session);
        if ('status' in result) {
          outcome = result;
        } else {
          if (!result.ok && 'retryable' in result) {
            pendingRetry.current = {
              envelope: result.envelope,
              credentialId: retry?.credentialId ?? credentialId,
            };
          }
          outcome = toOutcome(result);
        }
      } catch (err) {
        // Synthetic Error: backend error bodies may carry identifiers.
        Sentry.captureException(new Error('passkey-wrap-store error'), {
          tags: { errno: String((err as { errno?: number })?.errno ?? 'none') },
        });
        outcome = { status: 'failed', error: AuthUiErrors.UNEXPECTED_ERROR };
      }
      if (!mounted.current) {
        return undefined;
      }
      if (KEEPS_THE_OFFER_UP.has(outcome.status)) {
        inFlight.current = false;
        setIsCreating(false);
        setHasPendingRetry(!!pendingRetry.current);
      }
      return outcome;
    },
    [authClient, mounted]
  );

  const createFromKb = useCallback(
    (
      {
        credentialId,
        mfaToken,
        prfOut,
        kB,
      }: {
        credentialId: string;
        mfaToken: string;
        prfOut: Uint8Array;
        kB: Uint8Array;
      },
      onStart?: () => void
    ) =>
      run(
        credentialId,
        async (session) => {
          // Copies: the caller may zero its buffers while the seal awaits, and
          // an envelope sealed over zeroes still passes the round-trip check.
          const copies = {
            prfOut: new Uint8Array(prfOut),
            kB: new Uint8Array(kB),
          };
          try {
            return await createPasskeyWrap(authClient, {
              credentialId,
              mfaToken,
              sessionToken: session,
              ...copies,
            });
          } finally {
            // The seal does not zero them when it refuses its arguments.
            copies.prfOut.fill(0);
            copies.kB.fill(0);
          }
        },
        onStart
      ),
    [authClient, run]
  );

  const createFromPassword = useCallback(
    (
      {
        credentialId,
        prfEval,
        password,
      }: {
        credentialId: string;
        prfEval: PrfEvalInput;
        password: string;
      },
      onStart?: () => void
    ) =>
      run(
        credentialId,
        async (session) => {
          if (!session) {
            return { status: 'failed' };
          }
          let kB: Uint8Array;
          try {
            kB = await kbFromPassword(authClient, session, password);
          } catch (err) {
            if (isIncorrectPassword((err as { errno?: number })?.errno)) {
              return { status: 'wrong_password' };
            }
            return {
              status: 'failed',
              error: isAuthUiError(err) ? err : AuthUiErrors.UNEXPECTED_ERROR,
            };
          }
          if (!mounted.current) {
            kB.fill(0);
            return { status: 'failed' };
          }
          liveKb.current = kB;
          let verified:
            | Awaited<ReturnType<typeof verifyPasskeyWithPrf>>
            | undefined;
          try {
            try {
              verified = await verifyPasskeyWithPrf(authClient, {
                sessionToken: session,
                credentialId,
                prfEval,
                onPrfOut: (prfOut) => {
                  // The unmount cleanup ran before this output existed.
                  if (!mounted.current) {
                    prfOut?.fill(0);
                  }
                  livePrfOut.current = prfOut;
                },
              });
            } catch (err) {
              if (isAuthUiError(err)) {
                return { status: 'failed', error: err };
              }
              return categorizeWebAuthnError(err, 'authentication').category ===
                WebAuthnErrorCategory.UserAction
                ? { status: 'prompt_dismissed' }
                : { status: 'failed', error: AuthUiErrors.UNEXPECTED_ERROR };
            }
            if (!mounted.current) {
              return { status: 'failed' };
            }
            // The seal owns both buffers from here and zeroes them before the
            // store. An unmount cleanup that zeroed one mid-seal would seal over zeroes.
            liveKb.current = undefined;
            livePrfOut.current = undefined;
            return await createPasskeyWrap(authClient, {
              credentialId,
              mfaToken: verified.mfaToken,
              sessionToken: session,
              prfOut: verified.prfOut,
              kB,
            });
          } finally {
            kB.fill(0);
            verified?.prfOut?.fill(0);
            liveKb.current = undefined;
            livePrfOut.current = undefined;
          }
        },
        onStart
      ),
    [authClient, mounted, run]
  );

  return { isCreating, hasPendingRetry, createFromKb, createFromPassword };
}
