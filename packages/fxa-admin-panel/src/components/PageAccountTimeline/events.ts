/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  Account,
  AccountEvent,
  EmailBounce,
  SecurityEvents,
} from 'fxa-admin-server/src/types';

export type EventKind = 'signin' | 'security' | 'email';

export type TimelineEvent = {
  id: string;
  at: number;
  kind: EventKind;
  label: string;
  failed: boolean;
  /** Matches a `Lane` key, unless the network has too few events for its own lane. */
  source: string;
  place?: string;
  facts: string[];
  /** Every stored field we show, flattened to `location.city` style names. */
  record: [string, string][];
};

export type Lane = { key: string; label: string; count: number };

export const ADMIN_SOURCE = 'admin';
export const EMAIL_SOURCE = 'email';
export const OTHER_SOURCE = 'other';
export const MAX_NETWORK_LANES = 4;

const EVENT_LABELS: Record<string, [EventKind, string]> = {
  'account.create': ['security', 'Created the account'],
  'account.login': ['signin', 'Signed in'],
  'account.login.failure': ['signin', 'Failed to sign in'],
  'account.reset': ['security', 'Reset the account'],
  'account.enable': ['security', 'Account enabled'],
  'account.disable': ['security', 'Account disabled'],
  'account.must_reset': ['security', 'Password reset required'],
  'emails.clearBounces': ['security', 'Email bounces cleared'],
  'session.destroy': ['signin', 'Signed out'],
  'account.two_factor_added': ['security', 'Added two-step authentication'],
  'account.two_factor_removed': ['security', 'Removed two-step authentication'],
  'account.two_factor_requested': [
    'signin',
    'Asked for a two-step authentication code',
  ],
  'account.two_factor_challenge_success': [
    'signin',
    'Passed two-step authentication',
  ],
  'account.two_factor_challenge_failure': [
    'signin',
    'Failed two-step authentication',
  ],
  'account.two_factor_replace_success': [
    'security',
    'Replaced the authenticator app',
  ],
  'account.two_factor_replace_failure': [
    'security',
    'Failed to replace the authenticator app',
  ],
  'account.password_added': ['security', 'Added a password'],
  'account.password_changed': ['security', 'Changed the password'],
  'account.password_reset_requested': [
    'security',
    'Asked for a password reset',
  ],
  'account.password_reset_success': ['security', 'Reset the password'],
  'account.password_reset_otp_sent': [
    'security',
    'Asked for a password reset code',
  ],
  'account.password_reset_otp_verified': [
    'security',
    'Entered the correct password reset code',
  ],
  'account.recovery_key_added': ['security', 'Added a recovery key'],
  'account.recovery_key_removed': ['security', 'Removed the recovery key'],
  'account.recovery_key_challenge_success': [
    'security',
    'Entered the correct recovery key',
  ],
  'account.recovery_key_challenge_failure': [
    'security',
    'Entered a wrong recovery key',
  ],
  'account.secondary_email_added': ['security', 'Added a secondary email'],
  'account.secondary_email_removed': ['security', 'Removed a secondary email'],
  'account.primary_secondary_swapped': [
    'security',
    'Changed the primary email',
  ],
  'account.recovery_phone_signin_complete': [
    'signin',
    'Signed in with the recovery phone',
  ],
  'account.recovery_phone_signin_failed': [
    'signin',
    'Failed to sign in with the recovery phone',
  ],
  'account.recovery_codes_signin_complete': [
    'signin',
    'Signed in with a backup code',
  ],
  'account.signin_confirm_bypass_known_ip': [
    'signin',
    'Skipped the sign-in code, known IP address',
  ],
  'account.signin_confirm_bypass_new_account': [
    'signin',
    'Skipped the sign-in code, new account',
  ],
  'account.signin_confirm_bypass_known_device': [
    'signin',
    'Skipped the sign-in code, known device',
  ],
  'account.passkey.registration_success': ['security', 'Added a passkey'],
  'account.passkey.registration_failure': [
    'security',
    'Failed to add a passkey',
  ],
  'account.passkey.removed': ['security', 'Removed a passkey'],
  'account.passkey.authentication_success': [
    'signin',
    'Signed in with a passkey',
  ],
  'account.passkey.authentication_failure': [
    'signin',
    'Failed to sign in with a passkey',
  ],
  'account.passwordless_login_otp_sent': [
    'signin',
    'Asked for a passwordless sign-in code',
  ],
  'account.passwordless_login_otp_verified': [
    'signin',
    'Entered the correct passwordless sign-in code',
  ],
  'account.passwordless_login_otp_failed': [
    'signin',
    'Entered a wrong passwordless sign-in code',
  ],
};

const EMAIL_LABELS: Record<string, string> = {
  emailSent: 'Sent email',
  emailDelivered: 'Delivered email',
  emailBounced: 'Bounced email',
  emailComplaint: 'Email marked as spam',
};

const SAME_BOUNCE_MS = 60 * 1000;

// 'account.recovery_phone_removed' -> 'Recovery phone removed'
const labelFromName = (name: string) => {
  const words = name
    .replace(/^account\./, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[._]/g, ' ')
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const parseAdditionalInfo = (raw: unknown): Record<string, any> => {
  if (!raw) return {};
  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return parsed && typeof parsed === 'object' ? parsed : { info: parsed };
  } catch {
    return { info: raw };
  }
};

const flatten = (value: object, prefix = ''): [string, string][] =>
  Object.entries(value).flatMap(([key, field]): [string, string][] => {
    if (field == null || field === '') return [];
    return typeof field === 'object'
      ? flatten(field, `${prefix}${key}.`)
      : [[`${prefix}${key}`, String(field)]];
  });

/** An IPv6 user gets a new address often, so group those by their /64 prefix. */
export const networkOf = (ip: string) => {
  const v4 = ip.match(/\d+\.\d+\.\d+\.\d+$/);
  if (v4) return v4[0];
  if (!ip.includes(':')) return ip;
  const [head, tail] = ip
    .split('::')
    .map((half) => half.split(':').filter(Boolean));
  const groups = tail
    ? [...head, ...Array(8 - head.length - tail.length).fill('0'), ...tail]
    : head;
  return `${groups.slice(0, 4).join(':')}::/64`;
};

const fromSecurityEvent = (
  event: SecurityEvents,
  index: number
): TimelineEvent => {
  const name = event.name ?? 'unknown';
  const info = parseAdditionalInfo(event.additionalInfo);
  const [kind, label] = EVENT_LABELS[name] ?? ['security', labelFromName(name)];
  const { city, state, country } = info.location ?? {};
  // The stored IP address of an admin action is the admin's, not the user's.
  const byAdmin = !!info.adminPanelAction;

  return {
    id: `security-${index}`,
    at: event.createdAt ?? 0,
    kind,
    label,
    failed: /(failure|failed)$/.test(name),
    source: byAdmin
      ? ADMIN_SOURCE
      : event.ipAddr
        ? networkOf(event.ipAddr)
        : OTHER_SOURCE,
    place: byAdmin
      ? undefined
      : [city, state, country].filter(Boolean).join(', ') || undefined,
    facts: [
      byAdmin ? 'Done in the admin panel' : event.ipAddr,
      event.verified === false && 'Session not confirmed',
      info.method && `Method: ${info.method}`,
      info.service && `Service: ${info.service}`,
      info.reason && `Reason: ${info.reason}`,
      info.userAgent,
    ].filter(Boolean),
    record: flatten({
      name,
      ipAddr: event.ipAddr,
      verified: event.verified,
      ...info,
    }),
  };
};

// A bounce is stored twice. Its emailBounces row says more, but an admin can clear it.
const hasBounceRow = (event: AccountEvent, bounces: EmailBounce[] = []) =>
  event.name === 'emailBounced' &&
  bounces.some(
    ({ templateName, createdAt }) =>
      templateName === event.template &&
      Math.abs(createdAt - (event.createdAt ?? 0)) < SAME_BOUNCE_MS
  );

export const buildEvents = ({
  securityEvents,
  accountEvents,
  emailBounces,
}: Pick<
  Account,
  'securityEvents' | 'accountEvents' | 'emailBounces'
>): TimelineEvent[] =>
  [
    ...(securityEvents ?? []).map(fromSecurityEvent),
    ...(accountEvents ?? [])
      .filter((event) => !hasBounceRow(event, emailBounces))
      .map(
        (
          { name = 'unknown', template, service, createdAt },
          index
        ): TimelineEvent => ({
          id: `email-${index}`,
          at: createdAt ?? 0,
          kind: 'email',
          label: `${EMAIL_LABELS[name] ?? labelFromName(name)}: ${labelFromName(template ?? 'unknown template')}`,
          failed: name === 'emailBounced' || name === 'emailComplaint',
          source: EMAIL_SOURCE,
          facts: service ? [`Service: ${service}`] : [],
          record: flatten({ name, template, service }),
        })
      ),
    ...(emailBounces ?? []).map(
      (bounce, index): TimelineEvent => ({
        id: `bounce-${index}`,
        at: bounce.createdAt,
        kind: 'email',
        label: `Email to ${bounce.email} ${
          bounce.bounceType === 'Complaint' ? 'marked as spam' : 'bounced'
        }`,
        failed: true,
        source: EMAIL_SOURCE,
        facts: [
          `${bounce.bounceType}, ${bounce.bounceSubType}`,
          labelFromName(bounce.templateName ?? 'unknown template'),
          bounce.diagnosticCode ?? '',
        ].filter(Boolean),
        record: flatten({ ...bounce, createdAt: undefined }),
      })
    ),
  ].sort((a, b) => b.at - a.at);

/** The busiest networks get a lane each. The rest share one. */
export const buildLanes = (events: TimelineEvent[]): Lane[] => {
  const counts = new Map<string, number>();
  const places = new Map<string, string>();
  events.forEach(({ source, place }) => {
    counts.set(source, (counts.get(source) ?? 0) + 1);
    if (place && !places.has(source)) places.set(source, place.split(',')[0]);
  });

  const shared = [ADMIN_SOURCE, EMAIL_SOURCE, OTHER_SOURCE];
  const networks = [...counts]
    .filter(([key]) => !shared.includes(key))
    .sort((a, b) => b[1] - a[1]);
  const rest = networks
    .slice(MAX_NETWORK_LANES)
    .reduce((sum, [, count]) => sum + count, counts.get(OTHER_SOURCE) ?? 0);

  return [
    ...networks.slice(0, MAX_NETWORK_LANES).map(([key, count]) => ({
      key,
      label: [places.get(key), key].filter(Boolean).join(', '),
      count,
    })),
    { key: OTHER_SOURCE, label: 'Other networks', count: rest },
    {
      key: ADMIN_SOURCE,
      label: 'Admin panel',
      count: counts.get(ADMIN_SOURCE) ?? 0,
    },
    {
      key: EMAIL_SOURCE,
      label: 'Email we sent',
      count: counts.get(EMAIL_SOURCE) ?? 0,
    },
  ].filter(({ count }) => count > 0);
};
