/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  BlockOn,
  BlockOnOpts,
  BlockRecord,
  BlockStatus,
  isBlockOn,
  isBlockPolicy,
  RateLimitKeyType,
  Rule,
  SearchOpts,
  TOO_MANY_ATTEMPTS,
} from './models';

export function getBanKey(blockingOn: BlockOn, blockedValue: string) {
  const sanitizedBlockedValue = sanitizeKeyValue(blockedValue);
  return `rate-limit:ban:${blockingOn}=${sanitizedBlockedValue}`;
}

/**
 * Generates a redis key
 */
export function getKey(
  type: RateLimitKeyType,
  action: string,
  rule: Rule,
  blockedValue: string
) {
  const sanitizedBlockedValue = sanitizeKeyValue(blockedValue);
  return `rate-limit:${type}:${rule.blockingOn}=${sanitizedBlockedValue}:${action}:${rule.maxAttempts}-${rule.windowDurationInSeconds}-${rule.blockDurationInSeconds}`;
}

/**
 * Extracts the policy from a redis key.
 * returns undefined if the key is not in valid format.
 */
export function getKeyType(key: string): RateLimitKeyType | undefined {
  const parts = key.split(':');
  return isBlockPolicy(parts[1]) || parts[1] === 'attempts'
    ? parts[1]
    : undefined;
}

/** Extracts `blockingOn=value` from a redis key. */
export function getKeyTarget(key: string) {
  return key.split(':')[2];
}

/**
 * Checks that a redis key holds exactly the searched identifier.
 * In ip_email and ip_uid, `*` stands for a part that was not searched.
 */
export function matchesIdentifier(
  key: string,
  attr: BlockOn,
  identifier: string
) {
  const value = getKeyTarget(key).slice(`${attr}=`.length);
  const wanted = sanitizeKeyValue(identifier);
  if (attr !== 'ip_email' && attr !== 'ip_uid') {
    return value === wanted;
  }
  // Split at the first underscore: an email can contain one, an IP cannot.
  const [ip] = wanted.split('_');
  const rest = wanted.slice(ip.length + 1);
  return (
    (ip === '*' || value.startsWith(`${ip}_`)) &&
    (rest === '*' || value.slice(value.indexOf('_') + 1) === rest)
  );
}

/**
 * Calculates the amount of time that must elapse in seconds before the action can be retried.
 * @param now The current time.
 * @param block The blocked record
 * @returns How log to wait in seconds before trying again.
 */
export function calculateRetryAfter(now: number, block: BlockRecord) {
  return block.duration * 1000 - (now - block.startTime);
}

/**
 * Ensures that value is in valid redis key format
 * @param val
 * @returns sanitized key value
 */
export function sanitizeKeyValue(val: string) {
  return val.replaceAll(':', ' ');
}

export function getLargestRetryAfter(blocks: BlockStatus[]) {
  if (blocks.length > 0) {
    return blocks.reduce((max, x) => (x.retryAfter > max.retryAfter ? x : max));
  }
  return null;
}

export function isBlockRecord(obj: any): obj is BlockRecord {
  const result =
    typeof obj.action === 'string' &&
    isBlockOn(obj.blockingOn) &&
    typeof obj.blockedValue === 'string' &&
    typeof obj.startTime === 'number' &&
    typeof obj.duration === 'number' &&
    typeof obj.reason === 'string' &&
    typeof obj.attempts === 'number' &&
    isBlockPolicy(obj.policy);
  return result;
}

export function parseBlockRecord(value: string | null): BlockRecord | null {
  if (!value) {
    return null;
  }
  const json = JSON.parse(value);

  // If the type is "attempt", then the value will be a string of integer
  // instead of a BlockRecord
  if (typeof json !== 'object' || json === null) {
    return null;
  }

  // policy was not initially present and initially all policies were 'block'
  if (json.policy == null) {
    json.policy = 'block';
  }

  if (isBlockRecord(json)) {
    return json as BlockRecord;
  }

  return null;
}

export function createBlockStatus(now: number, block: BlockRecord) {
  return {
    startTime: block.startTime,
    duration: block.duration,
    attempt: block.attempts,
    retryAfter: calculateRetryAfter(now, block),
    reason: block.reason,
    action: block.action,
    blockingOn: block.blockingOn,
    policy: block.policy,
  } satisfies BlockStatus;
}

export function createBlockRecord(
  now: number,
  action: string,
  blockedValue: string,
  attempts: number,
  rule: Rule,
  usedDefaultRule: boolean
) {
  return {
    action: action,
    startTime: now,
    duration: rule.blockDurationInSeconds,
    blockingOn: rule.blockingOn,
    blockedValue: blockedValue,
    reason: TOO_MANY_ATTEMPTS,
    attempts: attempts,
    usedDefaultRule,
    policy: rule.blockPolicy,
  } satisfies BlockRecord;
}

/** returns a set of identifiers for the given search options.
 * If one of the options in the composite key is missing, it will be replaced
 * with '*' to provide a wildcard match. if both options are missing, the
 * composite key will not be included.
 */
export function createSearchIdentifiers({
  ip,
  email,
  uid,
}: SearchOpts): BlockOnOpts {
  return {
    ip,
    email,
    uid,
    ip_email: ip || email ? `${ip || '*'}_${email || '*'}` : undefined,
    ip_uid: ip || uid ? `${ip || '*'}_${uid || '*'}` : undefined,
  };
}
