/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  getEventBrokerTfPath,
  getFormattedDuration,
  getRelativeTime,
} from './utils';

const setHost = (host: string) => {
  Object.defineProperty(window, 'location', {
    value: { host },
    writable: true,
  });
};

describe('utils', () => {
  describe('getRelativeTime', () => {
    const NOW = Date.parse('2026-12-20T12:00:00Z');

    it.each([
      ['2026-12-20T11:59:30Z', '0 minutes ago'],
      ['2026-12-20T10:00:00Z', '2 hours ago'],
      ['2026-12-19T10:00:00Z', '1 day ago'],
      ['2026-10-01T12:00:00Z', '2 months ago'],
    ])('formats %s as "%s"', (at, expected) => {
      expect(getRelativeTime(Date.parse(at), NOW)).toBe(expected);
    });
  });

  describe('formatDuration', () => {
    it('should format seconds only when less than 60', () => {
      expect(getFormattedDuration(0)).toBe('0s');
      expect(getFormattedDuration(59)).toBe('59s');
    });

    it('should format minutes and seconds when less than an hour', () => {
      expect(getFormattedDuration(60)).toBe('1m 0s');
      expect(getFormattedDuration(60 * 60 - 1)).toBe('59m 59s');
    });

    it('should format hours, minutes, and seconds when more than an hour', () => {
      expect(getFormattedDuration(60 * 60)).toBe('1h 0m 0s');
      expect(getFormattedDuration(60 * 60 + 60 + 1)).toBe('1h 1m 1s');
      expect(getFormattedDuration(25 * 60 * 60 + 59 * 60 + 59)).toBe(
        '25h 59m 59s'
      );
    });
  });

  describe('getEventBrokerTfPath', () => {
    const originalLocation = window.location;

    afterEach(() => {
      Object.defineProperty(window, 'location', {
        value: originalLocation,
        writable: true,
      });
    });

    it.each([
      {
        host: 'fxa-admin-panel.prod.mozaws.net',
        expected: 'fxa-legacy/tf/prod/locals.tf',
      },
      {
        host: 'fxa-admin-panel.prod.mozgcp.net',
        expected: 'fxa-legacy/tf/prod/locals.tf',
      },
      {
        host: 'fxa-admin-panel.stage.mozaws.net',
        expected: 'fxa-legacy/tf/stage/locals.tf',
      },
    ])('should return $expected on $host', ({ host, expected }) => {
      setHost(host);
      expect(getEventBrokerTfPath()).toBe(expected);
    });
  });
});
