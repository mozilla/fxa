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

export const HEX_STRING = /^(?:[a-fA-F0-9]{2})+$/;
export const hexOfLength = (length: number) =>
  z.string().length(length).regex(HEX_STRING);
const entrypoint = z
  .string()
  .min(1)
  .max(128)
  .regex(/^[\w.:-]+$/);
const utm = z
  .string()
  .min(1)
  .max(128)
  .regex(/^[\w/.%-]+$/);

// Joi number()'s string format: decimal, optional exponent, surrounding spaces.
const JOI_NUMBER_STRING = /^\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?\s*$/i;

/**
 * Port of Joi.number() with convert: true. `schema` applies after conversion.
 * Unlike Joi, it accepts a decimal with more digits than a double keeps.
 * Do not use z.coerce.number(), which turns "" into 0.
 */
export const convertedNumber = <T extends z.ZodType<number, number>>(
  schema: T
) =>
  z
    .union([z.number(), z.string().regex(JOI_NUMBER_STRING).transform(Number)])
    .refine((value) => Math.abs(value) <= Number.MAX_SAFE_INTEGER)
    .pipe(schema);

/** Port of the auth server's `METRICS_CONTEXT_SCHEMA` (lib/metrics/context.js). */
export const metricsContext = z
  .strictObject({
    deviceId: hexOfLength(32).optional(),
    entrypoint: entrypoint.optional(),
    entrypointExperiment: entrypoint.optional(),
    entrypointVariation: entrypoint.optional(),
    flowId: hexOfLength(64).optional(),
    flowBeginTime: convertedNumber(z.number().int().positive()).optional(),
    utmCampaign: z
      .union([z.literal('page+referral+-+not+part+of+a+campaign'), utm])
      .optional(),
    utmContent: utm.optional(),
    utmMedium: utm.optional(),
    utmSource: utm.optional(),
    utmTerm: utm.optional(),
    productId: z.string().min(1).max(128).optional(),
    planId: z.string().min(1).max(128).optional(),
    clientId: hexOfLength(16).optional(),
    service: z.string().min(1).max(128).optional(),
  })
  // Joi .and('flowId', 'flowBeginTime'): both or neither.
  .refine((v) => (v.flowId === undefined) === (v.flowBeginTime === undefined))
  .optional();

/** Port of the auth server's `validators.service`. */
export const service = z
  .string()
  .min(1)
  .max(16)
  .regex(/^[a-zA-Z0-9-]*$/);

// Same sets as DISPLAY_SAFE_UNICODE and the EMAIL_* regexes in the auth
// server's lib/routes/validators.js.
export const DISPLAY_SAFE_UNICODE =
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

/**
 * Port of Joi.boolean() for query strings and payloads: Joi converts "true"
 * and "false" in any case. Do not use z.coerce.boolean(), which turns "false"
 * into true.
 */
export const convertedBoolean = z.union([
  z.boolean(),
  z
    .string()
    .regex(/^(?:true|false)$/i)
    .transform((value) => value.toLowerCase() === 'true'),
]);

/** Port of the auth server's `validators.newsletters`. */
export const newsletters = z
  .array(
    z.enum([
      'firefox-accounts-journey',
      'knowledge-is-power',
      'mozilla-foundation',
      'take-action-for-the-internet',
      'test-pilot',
      'mozilla-and-you',
      'security-privacy-news',
      'mozilla-accounts',
      'hubs',
      'mdnplus',
    ])
  )
  .default([]);
