/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AppStoreError } from 'app-store-server-api';
import type { StatsD } from '@fxa/shared/metrics/statsd';

export type IapPlatform = 'google' | 'apple';

export type IapCallReason =
  | 'success'
  | 'not_found'
  | 'invalid_token'
  | 'unavailable'
  | 'unknown';

/**
 * `error` is true only when the failure counts against the store's health;
 * an unknown purchase token is a successful round trip.
 */
export interface IapCallOutcome {
  error: boolean;
  reason: IapCallReason;
}

export const IAP_CALL_SUCCESS: IapCallOutcome = {
  error: false,
  reason: 'success',
};

const APPLE_INVALID_TRANSACTION_ID = 4000006;
const APPLE_TRANSACTION_ID_NOT_FOUND = 4040010;

/**
 * Apple's error codes are range-structured, so 5xxxxxx identifies a failure on
 * Apple's side rather than a problem with our request.
 * See https://developer.apple.com/documentation/appstoreserverapi/error-codes
 */
export const isAppStoreServerErrorCode = (errorCode: number) =>
  Math.floor(errorCode / 1_000_000) === 5;

export function classifyGoogleIapCallError(e: unknown): IapCallOutcome {
  const code =
    typeof e === 'object' && e !== null && 'code' in e
      ? Number(e.code)
      : undefined;

  if (code === 404) {
    return { error: false, reason: 'not_found' };
  }
  if (code === 410) {
    return { error: false, reason: 'invalid_token' };
  }
  if (code !== undefined && (code === 429 || code >= 500)) {
    return { error: true, reason: 'unavailable' };
  }
  return { error: true, reason: 'unknown' };
}

export function classifyAppleIapCallError(e: unknown): IapCallOutcome {
  if (!(e instanceof AppStoreError)) {
    return { error: true, reason: 'unknown' };
  }
  if (e.errorCode === APPLE_TRANSACTION_ID_NOT_FOUND) {
    return { error: false, reason: 'not_found' };
  }
  if (e.errorCode === APPLE_INVALID_TRANSACTION_ID) {
    return { error: false, reason: 'invalid_token' };
  }
  if (
    isAppStoreServerErrorCode(e.errorCode) ||
    e.isRetryable ||
    e.isRateLimitExceeded
  ) {
    return { error: true, reason: 'unavailable' };
  }
  return { error: true, reason: 'unknown' };
}

export function recordIapCall(
  statsd: Pick<StatsD, 'increment' | 'timing'>,
  platform: IapPlatform,
  outcome: IapCallOutcome,
  elapsedMs: number
) {
  const error = outcome.error ? 'true' : 'false';
  statsd.timing(`${platform}_iap_request`, elapsedMs, { error });
  statsd.increment(`${platform}_iap_call`, { error, reason: outcome.reason });
}
