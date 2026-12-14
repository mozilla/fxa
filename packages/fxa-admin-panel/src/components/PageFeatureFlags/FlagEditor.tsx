/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useState } from 'react';
import type {
  FeatureFlagDto,
  FeatureFlagUpsertDto,
} from 'fxa-admin-server/src/types';
import {
  fromDateInput,
  parseAllowlist,
  toDateInput,
  toUpsert,
} from './helpers';

const btnClass =
  'bg-grey-10 border-2 p-1 border-grey-100 font-small leading-6 rounded';
const inputClass = 'border-2 border-grey-100 p-1 rounded';

export interface FlagEditorProps {
  flag: FeatureFlagDto;
  saving: boolean;
  onSave: (flag: FeatureFlagUpsertDto) => void;
  onCancel: () => void;
}

export const FlagEditor = ({
  flag,
  saving,
  onSave,
  onCancel,
}: FlagEditorProps) => {
  const [description, setDescription] = useState(flag.description);
  const [owner, setOwner] = useState(flag.owner);
  const [removeBy, setRemoveBy] = useState(toDateInput(flag.removeBy));
  const [serverOnly, setServerOnly] = useState(!flag.isPublic);
  const [rolloutPercent, setRolloutPercent] = useState(
    String(flag.rolloutPercent)
  );
  const [allowlist, setAllowlist] = useState(flag.allowlist.join('\n'));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...toUpsert(flag),
      description: description.trim(),
      owner: owner.trim(),
      removeBy: fromDateInput(removeBy),
      isPublic: !serverOnly,
      rolloutPercent: Number(rolloutPercent),
      allowlist: parseAllowlist(allowlist),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={`Edit ${flag.name}`}
      className="flex flex-col gap-2 p-2 bg-grey-10"
    >
      <label className="flex flex-col">
        Description
        <input
          className={inputClass}
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>
      <label className="flex flex-col">
        Owner
        <input
          className={inputClass}
          type="text"
          placeholder="Team to ask before a change"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
        />
      </label>
      <label className="flex flex-col">
        Remove by
        <input
          className={inputClass}
          type="date"
          value={removeBy}
          onChange={(e) => setRemoveBy(e.target.value)}
        />
      </label>
      <label className="flex flex-col">
        Rollout percentage
        <input
          className={inputClass}
          type="number"
          min={0}
          max={100}
          step={1}
          required
          value={rolloutPercent}
          onChange={(e) => setRolloutPercent(e.target.value)}
        />
        <span className="text-sm">
          The share of signed-in users for whom the flag is on while its state
          is ON. A user stays in the rollout when the percentage grows. Below
          100%, the flag is off where the user is not known.
        </span>
      </label>
      <label className="flex flex-col">
        Allowlist
        <textarea
          className={`${inputClass} font-mono`}
          rows={3}
          placeholder="One account uid per line"
          value={allowlist}
          onChange={(e) => setAllowlist(e.target.value)}
        />
        <span className="text-sm">
          The flag is on for these accounts at any rollout percentage while its
          state is ON. At most 100 uids.
        </span>
      </label>
      <label className="flex gap-2 items-center">
        <input
          type="checkbox"
          checked={serverOnly}
          onChange={(e) => setServerOnly(e.target.checked)}
        />
        Server-only (hidden from the public endpoint and from browsers)
      </label>
      <div className="flex gap-2">
        <button className={btnClass} type="submit" disabled={saving}>
          Save
        </button>
        <button className={btnClass} type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default FlagEditor;
