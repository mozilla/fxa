/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { SecurityEvents } from 'fxa-admin-server/src/types';
import { buildEvents, buildLanes, networkOf } from './events';

const fromSecurity = (...securityEvents: SecurityEvents[]) =>
  buildEvents({ securityEvents, accountEvents: [], emailBounces: [] });

describe('buildEvents', () => {
  it('merges security events, emails and bounces with the newest first', () => {
    const events = buildEvents({
      securityEvents: [{ name: 'account.login', createdAt: 2 }],
      accountEvents: [
        { name: 'emailSent', template: 'verifyLoginCode', createdAt: 1 },
      ],
      emailBounces: [
        {
          email: 'user@example.com',
          templateName: 'verifyLoginCode',
          bounceType: 'Permanent',
          bounceSubType: 'General',
          createdAt: 3,
        },
      ],
    });

    expect(events.map(({ label }) => label)).toEqual([
      'Email to user@example.com bounced',
      'Signed in',
      'Sent email: Verify login code',
    ]);
  });

  it.each([
    ['account.login.failure', true],
    ['account.recovery_phone_signin_failed', true],
    ['account.login', false],
  ])('sets failed for %s to %s', (name, failed) => {
    expect(fromSecurity({ name })[0].failed).toBe(failed);
  });

  it.each([
    ['emailSent', 'Sent email: Verify login code', false],
    ['emailDelivered', 'Delivered email: Verify login code', false],
    ['emailBounced', 'Bounced email: Verify login code', true],
    ['emailComplaint', 'Email marked as spam: Verify login code', true],
  ])('labels a stored %s event as "%s"', (name, label, failed) => {
    const [event] = buildEvents({
      securityEvents: [],
      emailBounces: [],
      accountEvents: [{ name, template: 'verifyLoginCode', createdAt: 1 }],
    });
    expect(event).toMatchObject({ label, failed });
  });

  it('shows a bounce once when both stores have it', () => {
    const events = buildEvents({
      securityEvents: [],
      accountEvents: [
        { name: 'emailBounced', template: 'verifyLoginCode', createdAt: 1000 },
      ],
      emailBounces: [
        {
          email: 'user@example.com',
          templateName: 'verifyLoginCode',
          bounceType: 'Complaint',
          bounceSubType: 'Abuse',
          createdAt: 1500,
        },
      ],
    });
    expect(events.map(({ label }) => label)).toEqual([
      'Email to user@example.com marked as spam',
    ]);
  });

  it.each([
    ['another template', { templateName: 'recovery', createdAt: 1000 }],
    ['another time', { templateName: 'verifyLoginCode', createdAt: 62000 }],
  ])('keeps a stored bounce when the bounce row has %s', (_, row) => {
    const events = buildEvents({
      securityEvents: [],
      accountEvents: [
        { name: 'emailBounced', template: 'verifyLoginCode', createdAt: 1000 },
      ],
      emailBounces: [
        {
          email: 'user@example.com',
          bounceType: 'Permanent',
          bounceSubType: 'General',
          ...row,
        },
      ],
    });
    expect(events.map(({ label }) => label)).toContain(
      'Bounced email: Verify login code'
    );
  });

  it('says that the session of an unverified event is not confirmed', () => {
    const [event] = fromSecurity({ name: 'account.login', verified: false });
    expect(event.facts).toEqual(['Session not confirmed']);
  });

  it('makes a label from the name of an event it does not know', () => {
    const [event] = fromSecurity({ name: 'account.brand_new_thing' });
    expect(event.label).toBe('Brand new thing');
  });

  it('flattens the additional info into named fields', () => {
    const [event] = fromSecurity({
      name: 'account.login',
      additionalInfo: JSON.stringify({
        service: 'sync',
        location: { city: 'Toronto', country: 'Canada' },
      }),
    });

    expect(event.place).toBe('Toronto, Canada');
    expect(event.facts).toEqual(['Service: sync']);
    expect(event.record).toContainEqual(['location.city', 'Toronto']);
  });

  it('keeps additional info that is not JSON', () => {
    const [event] = fromSecurity({
      name: 'account.login',
      additionalInfo: '{not json',
    });
    expect(event.record).toContainEqual(['info', '{not json']);
  });

  it('does not count the IP address of an admin as a user network', () => {
    const [event] = fromSecurity({
      name: 'account.disable',
      ipAddr: '192.0.2.1',
      additionalInfo: JSON.stringify({ adminPanelAction: true }),
    });

    expect(event.source).toBe('admin');
    expect(event.facts).toEqual(['Done in the admin panel']);
  });
});

describe('networkOf', () => {
  it.each([
    ['192.0.2.1', '192.0.2.1'],
    ['::ffff:192.0.2.1', '192.0.2.1'],
    ['2001:db8:1:2:3:4:5:6', '2001:db8:1:2::/64'],
    ['2001:db8:1:2::9', '2001:db8:1:2::/64'],
    ['2001:db8::9', '2001:db8:0:0::/64'],
  ])('maps %s to %s', (ip, network) => {
    expect(networkOf(ip)).toBe(network);
  });
});

describe('buildLanes', () => {
  it('names a network by its city and address', () => {
    const events = fromSecurity({
      name: 'account.login',
      ipAddr: '192.0.2.1',
      additionalInfo: JSON.stringify({ location: { city: 'Toronto' } }),
    });
    expect(buildLanes(events)[0].label).toBe('Toronto, 192.0.2.1');
  });

  it('gives the 4 busiest networks a lane and puts the rest in one', () => {
    const events = fromSecurity(
      ...[1, 2, 3, 4, 5, 6].flatMap((host) =>
        Array.from({ length: host }, () => ({
          name: 'account.login',
          ipAddr: `192.0.2.${host}`,
        }))
      )
    );

    expect(buildLanes(events)).toEqual([
      { key: '192.0.2.6', label: '192.0.2.6', count: 6 },
      { key: '192.0.2.5', label: '192.0.2.5', count: 5 },
      { key: '192.0.2.4', label: '192.0.2.4', count: 4 },
      { key: '192.0.2.3', label: '192.0.2.3', count: 3 },
      { key: 'other', label: 'Other networks', count: 3 },
    ]);
  });
});
