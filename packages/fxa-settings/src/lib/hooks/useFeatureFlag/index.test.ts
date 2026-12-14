/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, renderHook } from '@testing-library/react';
import { FlagName, allowToken, featureFlags } from '@fxa/shared/feature-flags';
import Storage from '../../storage';
import { useFeatureFlag } from '.';

const UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';
const OTHER_UID = '0123456789abcdef0123456789abcdef';
// The code registry can be empty, so the test names its own flag.
const FLAG = 'new-checkout' as FlagName;

const allowlisted = {
  enabled: true,
  rollout: 0,
  allow: [allowToken('new-checkout', UID)],
};

describe('useFeatureFlag', () => {
  const storage = Storage.factory('localStorage');

  beforeEach(async () => {
    window.localStorage.clear();
    await featureFlags.init({ rules: { 'new-checkout': allowlisted } });
  });

  afterEach(async () => {
    window.localStorage.clear();
    await featureFlags.init({ rules: {} });
  });

  it('is off for a targeted flag when no account is signed in', () => {
    const { result } = renderHook(() => useFeatureFlag(FLAG));
    expect(result.current).toBe(false);
  });

  it('is on when the current account is on the allowlist', () => {
    storage.set('currentAccountUid', UID);
    const { result } = renderHook(() => useFeatureFlag(FLAG));
    expect(result.current).toBe(true);
  });

  it('is off when the current account is not on the allowlist', () => {
    storage.set('currentAccountUid', OTHER_UID);
    const { result } = renderHook(() => useFeatureFlag(FLAG));
    expect(result.current).toBe(false);
  });

  it('turns on when an allowlisted account signs in', () => {
    const { result } = renderHook(() => useFeatureFlag(FLAG));
    act(() => storage.set('currentAccountUid', UID));
    expect(result.current).toBe(true);
  });

  it('is on for every visitor when the flag is fully on', async () => {
    await featureFlags.init({
      rules: { 'new-checkout': { enabled: true, rollout: 100, allow: [] } },
    });
    const { result } = renderHook(() => useFeatureFlag(FLAG));
    expect(result.current).toBe(true);
  });
});
