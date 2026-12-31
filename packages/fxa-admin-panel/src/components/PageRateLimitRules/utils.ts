/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { RateLimitRules } from 'fxa-admin-server/src/types';

type Rule = RateLimitRules[string][number];

const UNITS: [number, string][] = [
  [86400, 'day'],
  [3600, 'hour'],
  [60, 'minute'],
  [1, 'second'],
];

/**
 * Uses the largest unit that divides `seconds` evenly, e.g. 900 -> "15 minutes".
 */
export const formatDurationWords = (seconds: number) => {
  const [size, name] =
    UNITS.find(([unit]) => seconds >= unit && seconds % unit === 0) ??
    UNITS[UNITS.length - 1];
  const count = seconds / size;
  return `${count} ${name}${count === 1 ? '' : 's'}`;
};

/**
 * 'accountLogin' -> 'Account login'
 */
export const formatAction = (action: string) => {
  if (action === 'default') return 'Any action without its own limits';
  const words = action.replace(/([a-z])([A-Z0-9])/g, '$1 $2').toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

export const COUNTED_PER: Record<Rule['blockingOn'], string> = {
  ip: 'IP address',
  email: 'Email address',
  uid: 'Account',
  ip_email: 'IP address and email address together',
  ip_uid: 'IP address and account together',
  token: 'Token',
  phone: 'Phone number',
};

export const formatAllowed = (rule: Rule) =>
  `${rule.maxAttempts} in ${formatDurationWords(rule.windowDurationInSeconds)}`;

export const formatConsequence = ({
  blockPolicy,
  blockDurationInSeconds,
}: Rule) => {
  const duration = formatDurationWords(blockDurationInSeconds);
  switch (blockPolicy) {
    case 'ban':
      return `All rate-limited actions blocked for ${duration}`;
    case 'report':
      return 'Nothing blocked, only recorded in metrics';
    default:
      return `This action blocked for ${duration}`;
  }
};

/**
 * Matches the action name with or without spaces, ignoring case.
 */
export const filterActions = (rules: RateLimitRules, query: string) => {
  const compact = (text: string) => text.replace(/\s/g, '').toLowerCase();
  return Object.entries(rules).filter(([action]) =>
    [action, formatAction(action)].some((name) =>
      compact(name).includes(compact(query))
    )
  );
};
