/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { entrySlice } from './entry-slice';
import { resetSlice } from './reset-slice';
import { signinSlice } from './signin-slice';
import { signupSlice } from './signup-slice';
import type { AuthMachineSlice } from './types';

export const AUTH_MACHINE_SLICES: AuthMachineSlice[] = [
  resetSlice,
  signupSlice,
  signinSlice,
  entrySlice,
];
