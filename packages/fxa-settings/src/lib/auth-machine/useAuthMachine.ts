/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useContext, type MouseEvent } from 'react';
import { AuthMachineContext } from './AuthMachineProvider';

/** Returns null outside an AuthMachineProvider. */
export function useAuthMachine() {
  return useContext(AuthMachineContext);
}

/** False for a modified or middle click, which a link must handle itself to open a new tab. */
export function isPlainClick(e: MouseEvent) {
  return e.button === 0 && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);
}
