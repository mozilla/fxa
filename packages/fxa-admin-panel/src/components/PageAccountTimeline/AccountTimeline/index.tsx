/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useMemo, useState } from 'react';
import dateFormat from 'dateformat';
import { AccountProps } from '../../PageAccountSearch/Account';
import { getFormattedDate } from '../../../lib/utils';
import AccountState from '../AccountState';
import {
  ADMIN_SOURCE,
  buildEvents,
  buildLanes,
  EMAIL_SOURCE,
  Lane,
  OTHER_SOURCE,
  TimelineEvent,
} from '../events';

const PAGE_SIZE = 50;
const LANE_WIDTH = 20;
const DAY_MS = 24 * 60 * 60 * 1000;

const NETWORK_COLORS = [
  'text-violet-600',
  'text-blue-600',
  'text-green-700',
  'text-pink-700',
];
const SHARED_COLORS: Record<string, string> = {
  [OTHER_SOURCE]: 'text-grey-500',
  [ADMIN_SOURCE]: 'text-yellow-800',
  [EMAIL_SOURCE]: 'text-grey-400',
};

const FILTERS: [string, (event: TimelineEvent) => boolean][] = [
  ['Everything', () => true],
  ['Sign-ins', ({ kind }) => kind === 'signin'],
  ['Security changes', ({ kind }) => kind === 'security'],
  ['Emails', ({ kind }) => kind === 'email'],
  ['Failures', ({ failed }) => failed],
];

const laneColor = (lanes: Lane[], index: number) =>
  SHARED_COLORS[lanes[index].key] ?? NETWORK_COLORS[index];

const laneIndex = (lanes: Lane[], { source }: TimelineEvent) => {
  const own = lanes.findIndex(({ key }) => key === source);
  return own === -1 ? lanes.findIndex(({ key }) => key === OTHER_SOURCE) : own;
};

const utcDay = (at: number) => dateFormat(at, 'UTC:yyyy-mm-dd');

const dayLabel = (at: number) => {
  const date = dateFormat(at, 'UTC:d mmmm yyyy');
  if (utcDay(at) === utcDay(Date.now())) return `Today, ${date}`;
  if (utcDay(at) === utcDay(Date.now() - DAY_MS)) return `Yesterday, ${date}`;
  return date;
};

const groupByDay = (events: TimelineEvent[]) => {
  const days: TimelineEvent[][] = [];
  events.forEach((event) => {
    const day = days[days.length - 1];
    if (day && utcDay(day[0].at) === utcDay(event.at)) day.push(event);
    else days.push([event]);
  });
  return days;
};

const ActivityByNetwork = ({
  events,
  lanes,
}: {
  events: TimelineEvent[];
  lanes: Lane[];
}) => {
  const start = events[events.length - 1].at;
  const end = events[0].at;
  // Keep the first and last marks inside the strip.
  const x = (at: number) =>
    `${end === start ? 50 : 0.5 + (99 * (at - start)) / (end - start)}%`;

  return (
    <div className="mb-4">
      <ul>
        {lanes.map((lane, index) => {
          const own = events.filter(
            (event) => laneIndex(lanes, event) === index
          );
          return (
            <li key={lane.key} className="flex items-center gap-3 text-xs">
              <span className="flex w-64 shrink-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full bg-current ${laneColor(lanes, index)}`}
                />
                <span className="truncate" title={lane.label}>
                  {lane.label}
                </span>
                <span className="ml-auto text-grey-500">
                  {own.length}
                  <span className="sr-only">
                    {own.length === 1 ? ' event' : ' events'}
                  </span>
                </span>
              </span>
              <svg
                aria-hidden="true"
                className={`h-6 min-w-0 flex-1 ${laneColor(lanes, index)}`}
              >
                <line
                  x1="0"
                  x2="100%"
                  y1="12"
                  y2="12"
                  className="stroke-grey-100"
                />
                {[...own]
                  // The last mark is on top, so draw the failures last.
                  .sort((a, b) => Number(a.failed) - Number(b.failed))
                  .map(({ id, at, failed }) => (
                    <line
                      key={id}
                      x1={x(at)}
                      x2={x(at)}
                      y1={failed ? 2 : 7}
                      y2={failed ? 22 : 17}
                      strokeWidth="2"
                      className={failed ? 'stroke-red-600' : 'stroke-current'}
                    />
                  ))}
              </svg>
            </li>
          );
        })}
      </ul>
      <p className="flex justify-between pl-[268px] text-xs text-grey-500">
        <span>{dateFormat(start, 'UTC:d mmm yyyy')}</span>
        <span>{dateFormat(end, 'UTC:d mmm yyyy')}</span>
      </p>
    </div>
  );
};

const LaneMarker = ({
  lanes,
  event,
}: {
  lanes: Lane[];
  event: TimelineEvent;
}) => {
  const index = laneIndex(lanes, event);
  const center = (lane: number) => LANE_WIDTH * (lane + 0.5);
  return (
    <span
      className="relative shrink-0"
      style={{ width: LANE_WIDTH * lanes.length }}
    >
      <svg
        aria-hidden="true"
        className={`absolute h-full w-full ${laneColor(lanes, index)}`}
      >
        {lanes.map(({ key }, lane) => (
          <line
            key={key}
            x1={center(lane)}
            x2={center(lane)}
            y1="0"
            y2="100%"
            className="stroke-grey-100"
          />
        ))}
        <circle
          cx={center(index)}
          cy="50%"
          r="5"
          strokeWidth="2.5"
          className={
            event.failed
              ? 'fill-red-600 stroke-red-600'
              : 'fill-white stroke-current'
          }
        />
      </svg>
    </span>
  );
};

const EventRow = ({
  lanes,
  event,
}: {
  lanes: Lane[];
  event: TimelineEvent;
}) => (
  <li>
    <details className="group">
      <summary
        className={`flex cursor-pointer list-none items-stretch gap-3 rounded pr-2 hover:bg-grey-50 group-open:bg-grey-50 ${
          event.failed ? 'bg-red-50' : ''
        }`}
      >
        <time
          dateTime={new Date(event.at).toISOString()}
          title={getFormattedDate(event.at)}
          className="w-12 shrink-0 self-center pl-2 text-sm text-grey-500"
        >
          {dateFormat(event.at, 'UTC:HH:MM')}
        </time>
        <LaneMarker {...{ lanes, event }} />
        <span className="min-w-0 flex-1 py-1">
          <span
            className={`block break-words ${event.failed ? 'font-semibold text-red-700' : ''}`}
          >
            {event.label}
          </span>
          <span className="block truncate text-xs text-grey-500">
            {[event.place, ...event.facts].filter(Boolean).join(' · ')}
          </span>
        </span>
      </summary>
      <dl className="mb-2 ml-14 grid grid-cols-[minmax(0,12rem)_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-b border border-grey-100 p-3 text-xs">
        <dt className="text-grey-500">time</dt>
        <dd>
          {new Date(event.at).toISOString()} ({getFormattedDate(event.at)})
        </dd>
        {event.record.map(([key, value]) => (
          <div key={key} className="contents">
            <dt className="break-words text-grey-500">{key}</dt>
            <dd className="break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </details>
  </li>
);

export const AccountTimeline = (account: AccountProps) => {
  const { securityEvents, accountEvents, emailBounces } = account;
  const [filter, setFilter] = useState(0);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const events = useMemo(
    () => buildEvents({ securityEvents, accountEvents, emailBounces }),
    [securityEvents, accountEvents, emailBounces]
  );
  const lanes = useMemo(() => buildLanes(events), [events]);
  const matching = events.filter(FILTERS[filter][1]);
  const visible = matching.slice(0, limit);

  return (
    <div
      className="mt-4 desktop:grid desktop:grid-cols-[14rem_minmax(0,1fr)] desktopXl:grid-cols-[17rem_minmax(0,1fr)] desktop:gap-6"
      data-testid="account-timeline"
    >
      <AccountState {...account} />
      <section aria-label="What happened" className="mt-6 desktop:mt-0">
        <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-2">
          <h3 className="text-lg font-semibold">What happened</h3>
          <span className="text-sm text-grey-500">Times in UTC</span>
          <div
            role="group"
            aria-label="Filter events"
            className="flex flex-wrap gap-1 desktop:ml-auto"
          >
            {FILTERS.map(([label], index) => (
              <button
                key={label}
                type="button"
                aria-pressed={index === filter}
                className={`rounded px-3 py-1 text-sm ${
                  index === filter
                    ? 'bg-grey-600 text-white'
                    : 'hover:bg-grey-100'
                }`}
                onClick={() => {
                  setFilter(index);
                  setLimit(PAGE_SIZE);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {matching.length > 0 && (
          <ActivityByNetwork events={matching} lanes={lanes} />
        )}

        <p role="status" className="text-sm text-grey-500">
          {matching.length > 0
            ? `Showing ${visible.length} of ${matching.length} events.`
            : 'No events to show.'}{' '}
          We load at most the newest 200 account events and 100 email events,
          and every bounce for the current email addresses.
        </p>

        {groupByDay(visible).map((day) => (
          <section key={day[0].id}>
            <h4 className="mb-1 mt-4 font-semibold">{dayLabel(day[0].at)}</h4>
            <ol>
              {day.map((event) => (
                <EventRow key={event.id} {...{ lanes, event }} />
              ))}
            </ol>
          </section>
        ))}

        {matching.length > visible.length && (
          <button
            type="button"
            className="mt-3 rounded border-2 border-grey-100 bg-grey-10 px-4 py-2 hover:border-grey-10 hover:bg-grey-50"
            onClick={() => setLimit(limit + PAGE_SIZE)}
          >
            Show {Math.min(PAGE_SIZE, matching.length - visible.length)} more
          </button>
        )}
      </section>
    </div>
  );
};

export default AccountTimeline;
