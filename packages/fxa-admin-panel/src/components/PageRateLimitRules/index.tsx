/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useEffect, useState } from 'react';
import type { RateLimitRules } from 'fxa-admin-server/src/types';
import ErrorAlert from '../ErrorAlert';
import { adminApi } from '../../lib/api';
import {
  COUNTED_PER,
  filterActions,
  formatAction,
  formatAllowed,
  formatConsequence,
} from './utils';

export const PageRateLimitRules = () => {
  const [rules, setRules] = useState<RateLimitRules>();
  const [error, setError] = useState<Error>();
  const [filter, setFilter] = useState('');

  useEffect(() => {
    adminApi.getRateLimitRules().then(setRules, setError);
  }, []);

  const actions = filterActions(rules ?? {}, filter);

  return (
    <div className="max-w-5xl">
      <h2 className="text-lg font-semibold mb-1">Rate Limit Rules</h2>
      <p className="text-sm text-grey-500 mb-4">
        The limits set for each action. When an action has more than one limit,
        all of them apply.
      </p>
      {error && <ErrorAlert error={error} />}
      {!rules && !error && <p>Loading…</p>}
      {rules && Object.keys(rules).length === 0 && (
        <p role="status">No rate limits are configured for this service.</p>
      )}
      {rules && Object.keys(rules).length > 0 && (
        <>
          <input
            type="search"
            aria-label="Filter by action"
            placeholder="Filter by action"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-grey-200 rounded px-3 py-2 mb-4 w-full max-w-md"
          />
          {actions.length === 0 && (
            <p role="status">No actions match this filter.</p>
          )}
        </>
      )}
      {actions.map(([action, limits]) => (
        <section
          key={action}
          aria-label={formatAction(action)}
          className="mb-4 bg-white border border-grey-100 rounded-md p-4"
        >
          <h3 className="font-semibold text-base">{formatAction(action)}</h3>
          <code className="text-xs text-grey-500">{action}</code>
          <div className="overflow-x-auto">
            <table className="mt-2 w-full table-fixed text-sm text-left">
              <thead className="text-grey-500 text-xs">
                <tr>
                  <th className="py-1 w-1/4">Allowed</th>
                  <th className="w-1/3">Counted per</th>
                  <th>Over the limit</th>
                </tr>
              </thead>
              <tbody>
                {limits.map((limit, index) => (
                  <tr key={index} className="border-t border-grey-100">
                    <td className="py-1">{formatAllowed(limit)}</td>
                    <td>{COUNTED_PER[limit.blockingOn]}</td>
                    <td>{formatConsequence(limit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
};

export default PageRateLimitRules;
