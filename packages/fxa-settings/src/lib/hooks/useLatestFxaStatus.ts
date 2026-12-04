/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useSyncExternalStore } from 'react';
import { firefox, FirefoxCommand } from '../channels/firefox';

const subscribe = (onChange: () => void) => {
  firefox.addEventListener(FirefoxCommand.FxAStatus, onChange);
  return () => firefox.removeEventListener(FirefoxCommand.FxAStatus, onChange);
};

const getSnapshot = () => firefox.latestFxaStatus;

/** The browser's latest fxa_status answer, re-rendering when a new one arrives. */
export function useLatestFxaStatus() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
