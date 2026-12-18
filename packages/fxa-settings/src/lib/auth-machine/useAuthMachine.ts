/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useContext } from 'react';
import { AuthMachineContext } from './AuthMachineProvider';

/** Returns null outside an AuthMachineProvider. */
export function useAuthMachine() {
  return useContext(AuthMachineContext);
}
