/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

// Caps a phone number in a response at 4 digits, so one that would leak the
// full value fails validation instead of shipping.
export const maskedPhoneNumber = z
  .string()
  .min(1)
  .regex(/^(?:\D*\d){0,4}\D*$/)
  .nullable()
  .optional();
