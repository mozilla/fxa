/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import dateFormat from 'dateformat';

const DATE_FORMAT = 'yyyy-mm-dd @ HH:MM:ss Z';

export const getFormattedDate = (raw: Nullable<number> | undefined) =>
  dateFormat(new Date(raw || 0), DATE_FORMAT);

const RELATIVE_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 60 * 60 * 1000],
  ['month', 30 * 24 * 60 * 60 * 1000],
  ['day', 24 * 60 * 60 * 1000],
  ['hour', 60 * 60 * 1000],
  ['minute', 60 * 1000],
];

export const getRelativeTime = (at: number, now = Date.now()) => {
  const diff = at - now;
  const [unit, size] =
    RELATIVE_UNITS.find(([, ms]) => Math.abs(diff) >= ms) ??
    RELATIVE_UNITS[RELATIVE_UNITS.length - 1];
  return new Intl.RelativeTimeFormat('en').format(
    Math.trunc(diff / size),
    unit
  );
};

export const getFormattedDuration = (seconds: number) => {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hours}h ${minutes}m ${secs}s`;
};

export const getWafTfPath = () =>
  window.location.host.startsWith('fxa-admin-panel.prod.')
    ? 'fxa/tf/prod/waf.tf'
    : 'fxa/tf/stage/waf.tf';

export const getEventBrokerTfPath = () =>
  window.location.host.startsWith('fxa-admin-panel.prod.')
    ? 'fxa-legacy/tf/prod/locals.tf'
    : 'fxa-legacy/tf/stage/locals.tf';
