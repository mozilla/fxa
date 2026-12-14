/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useCallback, useEffect, useState } from 'react';
import { adminApi } from '../../lib/api';
import type {
  FeatureFlagDto,
  FeatureFlagListDto,
  FeatureFlagMissingDto,
  FeatureFlagUpsertDto,
} from 'fxa-admin-server/src/types';
import { FlagEditor } from './FlagEditor';
import { FlagHistory } from './FlagHistory';
import {
  ISSUE_LABELS,
  describeAudience,
  matchesSearch,
  toDateInput,
  toUpsert,
} from './helpers';

const btnClass =
  'bg-grey-10 border-2 p-1 border-grey-100 font-small leading-6 rounded';
const inputClass = 'border-2 border-grey-100 p-1 rounded';
const badgeClass = 'ml-2 px-1 rounded text-sm border border-grey-100';

const EMPTY: FeatureFlagListDto = { flags: [], missing: [] };

type Panel = { name: string; kind: 'edit' | 'history' } | null;

const errorMessage = (e: unknown) =>
  e instanceof Error ? e.message : 'Unknown error';

const PageFeatureFlags = () => {
  const [list, setList] = useState<FeatureFlagListDto>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [owner, setOwner] = useState('');
  const [search, setSearch] = useState('');
  const [panel, setPanel] = useState<Panel>(null);

  const loadFlags = useCallback(async () => {
    setError(null);
    try {
      setList(await adminApi.getFeatureFlags());
    } catch (e) {
      setError('Failed to load feature flags.');
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    loadFlags().finally(() => setLoading(false));
  }, [loadFlags]);

  const save = async (flag: FeatureFlagUpsertDto): Promise<boolean> => {
    setSubmitting(true);
    try {
      await adminApi.upsertFeatureFlag(flag);
      await loadFlags();
      return true;
    } catch (e) {
      window.alert(`Error: ${errorMessage(e)}`);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  // A new flag starts off, so that creating it changes nothing for users.
  const createOff = (fields: {
    name: string;
    description: string;
    owner: string;
  }) =>
    save({
      ...fields,
      enabled: false,
      removeBy: null,
      isPublic: true,
      rolloutPercent: 100,
      allowlist: [],
    });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim().toLowerCase();
    if (trimmedName.length === 0) return;
    const created = await createOff({
      name: trimmedName,
      description: description.trim(),
      owner: owner.trim(),
    });
    if (created) {
      setName('');
      setDescription('');
      setOwner('');
    }
  };

  const handleCreateMissing = (missing: FeatureFlagMissingDto) =>
    createOff({
      name: missing.name,
      description: missing.description,
      owner: missing.owner,
    });

  const handleToggle = async (flag: FeatureFlagDto) => {
    const question = flag.enabled
      ? `Turn "${flag.name}" OFF for every user?`
      : `Turn "${flag.name}" ON? It will reach: ${describeAudience(flag)}.`;
    if (!window.confirm(question)) return;
    await save({ ...toUpsert(flag), enabled: !flag.enabled });
  };

  const handleEdit = async (flag: FeatureFlagUpsertDto) => {
    if (await save(flag)) {
      setPanel(null);
    }
  };

  const handleDelete = async (flag: FeatureFlagDto) => {
    if (
      !window.confirm(
        `Delete the flag "${flag.name}"? Code that reads it will use the default from the code registry, which is not always off.`
      )
    )
      return;
    try {
      await adminApi.deleteFeatureFlag(flag.name);
      setPanel(null);
      await loadFlags();
    } catch {
      window.alert(`Failed to delete "${flag.name}".`);
    }
  };

  const togglePanel = (flagName: string, kind: 'edit' | 'history') =>
    setPanel((current) =>
      current?.name === flagName && current.kind === kind
        ? null
        : { name: flagName, kind }
    );

  const visibleFlags = list.flags.filter((flag) => matchesSearch(flag, search));

  return (
    <>
      <h2 className="header-page">Feature Flags</h2>
      <ul className="list-disc list-inside mb-4">
        <li>
          Public flags are served without authentication from the auth server,
          so their names, states and rollout percentages are public. Do not use
          a public flag name that reveals an unannounced feature. Mark such a
          flag as server-only.
        </li>
        <li>
          Flips are not instant. Each auth server process caches the flag set,
          so a change takes up to the configured cache TTL to reach every pod.
        </li>
        <li>
          The state is the kill switch. A flag that is OFF is off for every
          user, including users on its allowlist.
        </li>
        <li>
          Deleting a flag makes code use the default from the code registry,
          which is not always off. Turn a flag off and confirm before deleting
          it.
        </li>
      </ul>

      <form onSubmit={handleCreate} className="mb-6" aria-label="Create a flag">
        <div className="flex flex-wrap gap-2 items-center">
          <input
            className={inputClass}
            type="text"
            placeholder="flag-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Flag name"
          />
          <input
            className={`${inputClass} flex-1`}
            type="text"
            placeholder="What does this flag control?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            aria-label="Flag description"
          />
          <input
            className={inputClass}
            type="text"
            placeholder="Owner team"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            aria-label="Flag owner"
          />
          <button
            className={btnClass}
            type="submit"
            disabled={submitting || name.trim().length === 0}
          >
            Create (off)
          </button>
        </div>
      </form>

      {loading && <p>Loading…</p>}
      {error && <p className="text-red-700">{error}</p>}

      {list.missing.length > 0 && (
        <section aria-label="Flags not created" className="mb-6">
          <h3 className="font-bold">In code, not created</h3>
          <p>
            Code reads these flags and no flag exists for them, so every user
            gets the default.
          </p>
          <ul>
            {list.missing.map((missing) => (
              <li key={missing.name} className="mt-1">
                <span className="font-mono">{missing.name}</span> (default{' '}
                {missing.default ? 'ON' : 'OFF'}, owner {missing.owner}){' '}
                <button
                  className={btnClass}
                  disabled={submitting}
                  onClick={() => handleCreateMissing(missing)}
                  aria-label={`Create ${missing.name}`}
                >
                  Create (off)
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!loading && !error && list.flags.length === 0 && (
        <p>No feature flags defined.</p>
      )}

      {list.flags.length > 0 && (
        <>
          <input
            className={`${inputClass} mb-2`}
            type="search"
            placeholder="Search by name, description or owner"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search flags"
          />
          {visibleFlags.length === 0 && <p>No flags match the search.</p>}
        </>
      )}

      {visibleFlags.length > 0 && (
        <table className="w-full">
          <thead>
            <tr className="text-left">
              <th className="p-1">Name</th>
              <th className="p-1">Description</th>
              <th className="p-1">State</th>
              <th className="p-1">Audience when ON</th>
              <th className="p-1">Remove by</th>
              <th className="p-1">Last updated</th>
              <th className="p-1" />
            </tr>
          </thead>
          <tbody>
            {visibleFlags.map((flag) => (
              <React.Fragment key={flag.name}>
                <tr className="border-t border-grey-100">
                  <td className="p-1">
                    <span className="font-mono">{flag.name}</span>
                    {!flag.isPublic && (
                      <span className={badgeClass}>Server-only</span>
                    )}
                    {flag.issues.map((issue) => (
                      <span
                        key={issue}
                        className={`${badgeClass} text-red-700`}
                      >
                        {ISSUE_LABELS[issue]}
                      </span>
                    ))}
                  </td>
                  <td className="p-1">
                    {flag.description}
                    {flag.owner && (
                      <div className="text-sm">Owner: {flag.owner}</div>
                    )}
                  </td>
                  <td className="p-1">
                    <button
                      className={btnClass}
                      disabled={submitting}
                      onClick={() => handleToggle(flag)}
                      aria-label={`Toggle ${flag.name}`}
                      aria-pressed={flag.enabled}
                    >
                      {flag.enabled ? 'ON' : 'OFF'}
                    </button>
                  </td>
                  <td className="p-1">{describeAudience(flag)}</td>
                  <td className="p-1">{toDateInput(flag.removeBy) || '—'}</td>
                  <td className="p-1">
                    {new Date(flag.updatedAt).toLocaleString()} by{' '}
                    {flag.updatedBy}
                  </td>
                  <td className="p-1 whitespace-nowrap">
                    <button
                      className={btnClass}
                      onClick={() => togglePanel(flag.name, 'edit')}
                      aria-label={`Edit ${flag.name}`}
                      aria-expanded={
                        panel?.name === flag.name && panel.kind === 'edit'
                      }
                    >
                      Edit
                    </button>{' '}
                    <button
                      className={btnClass}
                      onClick={() => togglePanel(flag.name, 'history')}
                      aria-label={`History of ${flag.name}`}
                      aria-expanded={
                        panel?.name === flag.name && panel.kind === 'history'
                      }
                    >
                      History
                    </button>{' '}
                    <button
                      className={btnClass}
                      onClick={() => handleDelete(flag)}
                      aria-label={`Delete ${flag.name}`}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
                {panel?.name === flag.name && (
                  <tr>
                    <td colSpan={7} className="p-1">
                      {panel.kind === 'edit' ? (
                        <FlagEditor
                          flag={flag}
                          saving={submitting}
                          onSave={handleEdit}
                          onCancel={() => setPanel(null)}
                        />
                      ) : (
                        <FlagHistory name={flag.name} />
                      )}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
};

export default PageFeatureFlags;
