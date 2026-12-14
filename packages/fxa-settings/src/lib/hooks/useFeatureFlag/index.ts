/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FlagName, featureFlags } from '@fxa/shared/feature-flags';
import { useLocalStorageSync } from '../useLocalStorageSync';

/**
 * Whether an admin-managed feature flag is on for the current account. The
 * value follows the account, so a rollout or allowlist applies as soon as a
 * user signs in or switches account. Rules are fixed for the page load.
 */
export function useFeatureFlag(name: FlagName): boolean {
  const uid = useLocalStorageSync('currentAccountUid');
  return featureFlags.get(name, {
    uid: typeof uid === 'string' ? uid : undefined,
  });
}
