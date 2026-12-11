/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useMemo, useState } from 'react';
import type {
  RateLimitRuleDto,
  RateLimitRulesResponse,
} from 'fxa-admin-server/src/types';
import ErrorAlert from '../ErrorAlert';
import { adminApi } from '../../lib/api';
import { filterRules, formatDurationWords } from './utils';

type Policy = RateLimitRuleDto['blockPolicy'];

const POLICY_STYLE: Record<Policy, string> = {
  block: 'bg-orange-50 text-orange-700',
  ban: 'bg-red-50 text-red-700',
  report: 'bg-blue-50 text-blue-700',
};

const POLICY_HELP: Record<Policy, string> = {
  block: 'Only this action is prohibited for the matched value.',
  ban: 'All other actions are also prohibited for the matched value.',
  report: 'Reported in metrics, but not blocked.',
};

const LIMITED_BY_HELP: Record<string, string> = {
  ip: "The user's IP address.",
  email: "The user's email address.",
  uid: "The user's account id.",
  ip_email: "The user's IP address and email together.",
  ip_uid: "The user's IP address and account id together.",
  token: 'The hash of a credential the caller presented.',
  phone: 'An E.164 phone number.',
};

const NOTE = 'text-xs italic text-grey-500 mb-2';

const RouteNote = ({
  entry,
}: {
  entry: RateLimitRulesResponse['rules'][number];
}) => {
  if (entry.routes.length) {
    return (
      <ul className="list-none p-0 m-0 mb-2 text-xs text-grey-500">
        {entry.routes.map((r) => (
          <li key={r}>
            <code>{r}</code>
          </li>
        ))}
      </ul>
    );
  }
  if (entry.action === 'default') {
    return (
      <p className="text-xs text-grey-500 mb-2">
        Applies to any action without its own rules
      </p>
    );
  }
  if (entry.checkedInternally) {
    return <p className={NOTE}>Checked internally, not tied to one route</p>;
  }
  return (
    <p
      className={NOTE}
      title="Static analysis of auth-server found no check for this action. It may be built at runtime, or the rule name may be misspelled."
    >
      Either nothing checks this action, or static analysis couldn't find it
    </p>
  );
};

export const PageRateLimitRules = () => {
  const [data, setData] = useState<RateLimitRulesResponse>();
  const [error, setError] = useState<Error>();
  const [filter, setFilter] = useState('');

  useEffect(() => {
    (async () => {
      try {
        setData(await adminApi.getRateLimitRules());
      } catch (e) {
        setError(e instanceof Error ? e : new Error(String(e)));
      }
    })();
  }, []);

  const rows = useMemo(
    () => filterRules(data?.rules ?? [], filter),
    [data, filter]
  );

  return (
    <div className="max-w-5xl">
      <h2 className="text-lg font-semibold mb-1">Rate Limit Rules</h2>
      <p className="text-sm text-grey-500 mb-4">
        Rules this service has configured. Each action is checked against every
        rule listed under it.
      </p>
      <div className="flex gap-4 text-xs mb-4">
        {(Object.keys(POLICY_HELP) as Policy[]).map((p) => (
          <span key={p}>
            <span
              className={`px-2 py-0.5 rounded font-semibold uppercase ${POLICY_STYLE[p]}`}
            >
              {p}
            </span>{' '}
            {POLICY_HELP[p]}
          </span>
        ))}
      </div>
      <h3 className="uppercase text-xs text-grey-500 mb-1">Limited by</h3>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs mb-4">
        {Object.entries(LIMITED_BY_HELP).map(([k, v]) => (
          <React.Fragment key={k}>
            <dt className="font-mono">{k}</dt>
            <dd className="m-0">{v}</dd>
          </React.Fragment>
        ))}
      </dl>
      <input
        type="search"
        aria-label="Filter by action or route"
        placeholder="Filter by action or route"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border border-grey-200 rounded px-3 py-2 mb-4 w-full max-w-md"
      />
      {error && <ErrorAlert error={error} />}
      {!data && !error && <p>Loading…</p>}
      {data && !data.rulesConfigured && (
        <p role="status" className="text-sm">
          No rate limit rules are configured for this service.
        </p>
      )}
      {rows.map((a) => (
        <section
          key={a.action}
          aria-label={a.action}
          className="mb-4 bg-white border border-grey-100 rounded-md p-4"
        >
          <h3 className="font-mono font-semibold text-base">{a.action}</h3>
          <RouteNote entry={a} />
          <div className="overflow-x-auto">
            <table className="w-full table-fixed text-sm text-left">
              <colgroup>
                <col className="w-1/5" />
                <col className="w-1/5" />
                <col className="w-1/5" />
                <col className="w-1/5" />
                <col className="w-1/5" />
              </colgroup>
              <thead className="text-grey-500 text-xs uppercase">
                <tr>
                  <th className="py-1">Limited by</th>
                  <th>Max attempts</th>
                  <th>Per window</th>
                  <th>Block lasts</th>
                  <th>Policy</th>
                </tr>
              </thead>
              <tbody>
                {a.rules.map((r, i) => (
                  <tr key={i} className="border-t border-grey-100">
                    <td className="py-1 font-mono">{r.blockingOn}</td>
                    <td>{r.maxAttempts}</td>
                    <td>{formatDurationWords(r.windowDurationInSeconds)}</td>
                    <td>{formatDurationWords(r.blockDurationInSeconds)}</td>
                    <td>
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-semibold uppercase ${POLICY_STYLE[r.blockPolicy]}`}
                      >
                        {r.blockPolicy}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      {data && data.withoutRule.length > 0 && !filter.trim() && (
        <section
          aria-label="Checked in code, no rule configured"
          className="mb-4 bg-white border border-grey-100 rounded-md p-4"
        >
          <h3 className="font-semibold text-base mb-1">
            Checked in code, no rule configured
          </h3>
          <p className="text-xs text-grey-500 mb-2">
            {data.hasDefaultRule ? (
              <>
                These actions fall back to the <code>default</code> rule.
              </>
            ) : (
              <>
                There is no <code>default</code> rule, so these actions are not
                limited.
              </>
            )}
          </p>
          <ul className="text-sm list-none p-0 m-0">
            {data.withoutRule.map((w) => (
              <li key={w.action} className="py-1 border-t border-grey-100">
                <span className="font-mono">{w.action}</span>
                <span className="text-xs text-grey-500 ml-3">
                  {w.routes.join('  ')}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default PageRateLimitRules;
