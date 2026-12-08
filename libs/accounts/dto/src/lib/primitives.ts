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

// Same sets as DISPLAY_SAFE_UNICODE and the EMAIL_* regexes in the auth
// server's lib/routes/validators.js.
const DISPLAY_SAFE_UNICODE =
  /^(?:[^\u0000-\u001F\u007F\u0080-\u009F\u2028-\u2029\uD800-\uDFFF\uE000-\uF8FF\uFFF9-\uFFFC\uFFFE-\uFFFF])*$/;
const EMAIL_USER = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}$/i;
const EMAIL_DOMAIN =
  /^[A-Z0-9](?:[A-Z0-9-]{0,253}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,253}[A-Z0-9])?)+$/i;

/** Port of the auth server's `validators.email()`. */
export const email = z
  .string()
  .min(1)
  .max(255)
  .regex(DISPLAY_SAFE_UNICODE)
  .refine((value) => {
    const parts = value.split('@');
    if (parts.length !== 2 || parts[1].length > 255) return false;
    const [user, domain] = parts;
    // The auth server checks a non-ASCII domain after punycode, which this
    // lib cannot import, so it accepts that domain as is.
    return (
      EMAIL_USER.test(user) &&
      (/[^\x00-\x7F]/.test(domain) || EMAIL_DOMAIN.test(domain))
    );
  });

/** Port of the auth server's `validators.clientId()`. OAuth routes use oauthClientId. */
export const clientIdHex = z
  .string()
  .regex(/^(?:[a-fA-F0-9]{2})+$/)
  .length(16);
