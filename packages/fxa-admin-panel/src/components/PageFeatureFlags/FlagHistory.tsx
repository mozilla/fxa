/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useState } from 'react';
import type { FeatureFlagHistoryDto } from 'fxa-admin-server/src/types';
import { adminApi } from '../../lib/api';
import { describeChange } from './helpers';

function summarize(entry: FeatureFlagHistoryDto): string[] {
  if (entry.action === 'create') {
    return ['Created'];
  }
  if (entry.action === 'delete') {
    return ['Deleted'];
  }
  if (!entry.before || !entry.after) {
    return ['Updated'];
  }
  const changes = describeChange(entry.before, entry.after);
  return changes.length > 0 ? changes : ['Saved with no change'];
}

export const FlagHistory = ({ name }: { name: string }) => {
  const [entries, setEntries] = useState<FeatureFlagHistoryDto[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    setEntries(null);
    setFailed(false);
    adminApi
      .getFeatureFlagHistory(name)
      .then((history) => current && setEntries(history))
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [name]);

  if (failed) {
    return <p className="text-red-700">Failed to load the history.</p>;
  }
  if (entries === null) {
    return <p>Loading history…</p>;
  }
  if (entries.length === 0) {
    return <p>No recorded changes.</p>;
  }
  return (
    <ol aria-label={`History of ${name}`} className="p-2 bg-grey-10">
      {entries.map((entry) => (
        <li key={entry.id} className="mb-1">
          <span className="font-mono">
            {new Date(entry.changedAt).toLocaleString()}
          </span>{' '}
          {entry.changedBy}: {summarize(entry).join('; ')}
        </li>
      ))}
    </ol>
  );
};

export default FlagHistory;
