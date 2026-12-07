/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export const formatCount = (count: number) =>
  count.toLocaleString(navigator.language);

export const formatSize = (kb: number) => {
  const [value, unit] = kb < 1024 ? [kb, 'kilobyte'] : [kb / 1024, 'megabyte'];
  return new Intl.NumberFormat(navigator.language, {
    style: 'unit',
    unit,
    unitDisplay: 'short',
    maximumFractionDigits: value < 10 ? 1 : 0,
  }).format(value);
};

/** The date of a visit in a text that fits one line of a narrow row. A visit of an earlier year shows the year in place of the time. */
export const formatVisit = (date: Date) =>
  new Intl.DateTimeFormat(
    navigator.language,
    date.getFullYear() === new Date().getFullYear()
      ? { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }
      : { dateStyle: 'medium' }
  ).format(date);

export const formatDate = (seconds: number) =>
  new Intl.DateTimeFormat(navigator.language, { dateStyle: 'medium' }).format(
    new Date(seconds * 1000)
  );
