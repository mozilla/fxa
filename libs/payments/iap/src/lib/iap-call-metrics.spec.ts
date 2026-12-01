/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AppStoreError } from 'app-store-server-api';
import type { StatsD } from '@fxa/shared/metrics/statsd';
import {
  classifyAppleIapCallError,
  classifyGoogleIapCallError,
  IAP_CALL_SUCCESS,
  recordIapCall,
} from './iap-call-metrics';

const withCode = (code: number | string) =>
  Object.assign(new Error('google error'), { code });

describe('classifyGoogleIapCallError', () => {
  it.each([
    {
      name: '404',
      input: withCode(404),
      expected: { error: false, reason: 'not_found' },
    },
    {
      name: '410',
      input: withCode(410),
      expected: { error: false, reason: 'invalid_token' },
    },
    {
      name: 'string 404',
      input: withCode('404'),
      expected: { error: false, reason: 'not_found' },
    },
    {
      name: '429',
      input: withCode(429),
      expected: { error: true, reason: 'unavailable' },
    },
    {
      name: '503',
      input: withCode(503),
      expected: { error: true, reason: 'unavailable' },
    },
    {
      name: '401',
      input: withCode(401),
      expected: { error: true, reason: 'unknown' },
    },
    {
      name: 'network error without code',
      input: new Error('ECONNRESET'),
      expected: { error: true, reason: 'unknown' },
    },
    {
      name: 'non-Error value',
      input: 'boom',
      expected: { error: true, reason: 'unknown' },
    },
  ])('classifies $name', ({ input, expected }) => {
    expect(classifyGoogleIapCallError(input)).toEqual(expected);
  });
});

describe('classifyAppleIapCallError', () => {
  it.each([
    {
      name: 'transaction not found',
      input: new AppStoreError(4040010, 'x'),
      expected: { error: false, reason: 'not_found' },
    },
    {
      name: 'invalid transaction id',
      input: new AppStoreError(4000006, 'x'),
      expected: { error: false, reason: 'invalid_token' },
    },
    {
      name: 'internal error',
      input: new AppStoreError(5000000, 'x'),
      expected: { error: true, reason: 'unavailable' },
    },
    {
      name: 'rate limited',
      input: new AppStoreError(4290000, 'x'),
      expected: { error: true, reason: 'unavailable' },
    },
    {
      name: 'other client error',
      input: new AppStoreError(4000001, 'x'),
      expected: { error: true, reason: 'unknown' },
    },
    {
      name: 'non-AppStoreError',
      input: new Error('socket hang up'),
      expected: { error: true, reason: 'unknown' },
    },
  ])('classifies $name', ({ input, expected }) => {
    expect(classifyAppleIapCallError(input)).toEqual(expected);
  });
});

describe('recordIapCall', () => {
  let statsd: jest.Mocked<Pick<StatsD, 'increment' | 'timing'>>;

  beforeEach(() => {
    statsd = { increment: jest.fn(), timing: jest.fn() };
  });

  it.each([
    {
      platform: 'apple' as const,
      outcome: IAP_CALL_SUCCESS,
      error: 'false',
      reason: 'success',
    },
    {
      platform: 'google' as const,
      outcome: { error: true, reason: 'unavailable' as const },
      error: 'true',
      reason: 'unavailable',
    },
  ])(
    'emits one $platform call counter and one request timing tagged error=$error',
    ({ platform, outcome, error, reason }) => {
      recordIapCall(statsd, platform, outcome, 42);

      expect(statsd.increment).toHaveBeenCalledTimes(1);
      expect(statsd.increment).toHaveBeenCalledWith(`${platform}_iap_call`, {
        error,
        reason,
      });
      expect(statsd.timing).toHaveBeenCalledTimes(1);
      expect(statsd.timing).toHaveBeenCalledWith(
        `${platform}_iap_request`,
        42,
        {
          error,
        }
      );
    }
  );
});
