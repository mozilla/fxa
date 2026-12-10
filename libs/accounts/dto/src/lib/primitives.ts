/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// fxa-settings already bundles @fxa/accounts/oauth, so this adds no server code.
// That lib must never import this one, or the two form a cycle.
// eslint-disable-next-line no-restricted-imports
import { scopeSetHelpers } from '@fxa/accounts/oauth';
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

/** Port of the OAuth `validators.scope` in a request: the handler gets a ScopeSet. */
export const scopeSet = z
  .string()
  .max(512)
  .transform((value, ctx) => {
    try {
      return scopeSetHelpers.fromString(value);
    } catch {
      ctx.addIssue({ code: 'custom', message: 'Invalid scope' });
      return z.NEVER;
    }
  });

/** Port of the OAuth `validators.scope` in a response: checks the string and keeps it. */
export const scope = z
  .string()
  .refine((value) => scopeSet.safeParse(value).success);

/** Port of the OAuth `validators.responseScope`: stored scopes are not parsed again. */
export const responseScope = z.string().max(512);

export const lowerHexOfLength = (length: number) =>
  z
    .string()
    .length(length)
    .regex(/^(?:[0-9a-f]{2})+$/);

/** Hex lengths of OAuth ids, secrets and tokens: twice the oauthServer.unique byte sizes. */
export type OAuthHexLengths = {
  clientId: number;
  clientSecret: number;
  token: number;
};
export const DEFAULT_OAUTH_HEX_LENGTHS: OAuthHexLengths = {
  clientId: 16,
  clientSecret: 64,
  token: 64,
};

export const oauthClientId = lowerHexOfLength(
  DEFAULT_OAUTH_HEX_LENGTHS.clientId
);
export const oauthClientSecret = lowerHexOfLength(
  DEFAULT_OAUTH_HEX_LENGTHS.clientSecret
);

/** Port of the auth server's 64-character `validators.hexString` tokens and codes. */
export const hexToken = z.string().length(64).regex(HEX_STRING);

/** Port of the OAuth `validators.jwt`. */
const jwt = z
  .string()
  .max(2048)
  .regex(/^([a-zA-Z0-9\-_]+)\.([a-zA-Z0-9\-_]+)\.([a-zA-Z0-9\-_]+)$/);

/** Port of the OAuth `validators.accessToken`. */
export const oauthAccessToken = (tokenLength: number) =>
  z.union([lowerHexOfLength(tokenLength), jwt]);
export const accessToken = oauthAccessToken(DEFAULT_OAUTH_HEX_LENGTHS.token);

/** Port of the OAuth `validators.assertion`. */
export const assertion = z
  .string()
  .min(50)
  .max(10240)
  .regex(/^[a-zA-Z0-9_\-.~=]+$/);

/** Port of the OAuth `validators.jwe`. */
export const jwe = z
  .string()
  .max(1024)
  .regex(
    /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/
  );

// RFC 3986 parts, copied from the @sideway/address 4.1 regex that Joi's uri() uses.
const UNRESERVED = '\\w-\\.~';
const SUB_DELIMS = "!\\$&'\\(\\)\\*\\+,;=";
const PCT = '%\\dA-Fa-f';
const PCHAR = UNRESERVED + PCT + SUB_DELIMS + ':@';
const DEC_OCTET = '(?:0{0,2}\\d|0?[1-9]\\d|1\\d\\d|2[0-4]\\d|25[0-5])';
const IPV4 = `(?:${DEC_OCTET}\\.){3}${DEC_OCTET}`;
const H16 = '[\\dA-Fa-f]{1,4}';
const LS32 = `(?:${H16}:${H16}|${IPV4})`;
const IPV6 = [
  `(?:${H16}:){6}${LS32}`,
  `::(?:${H16}:){5}${LS32}`,
  `(?:${H16})?::(?:${H16}:){4}${LS32}`,
  `(?:(?:${H16}:){0,1}${H16})?::(?:${H16}:){3}${LS32}`,
  `(?:(?:${H16}:){0,2}${H16})?::(?:${H16}:){2}${LS32}`,
  `(?:(?:${H16}:){0,3}${H16})?::${H16}:${LS32}`,
  `(?:(?:${H16}:){0,4}${H16})?::${LS32}`,
  `(?:(?:${H16}:){0,5}${H16})?::${H16}`,
  `(?:(?:${H16}:){0,6}${H16})?::`,
].join('|');
const IP_FUTURE = `v[\\dA-Fa-f]+\\.[${UNRESERVED}${SUB_DELIMS}:]+`;
const HOST = `(?:\\[(?:${IPV6}|${IP_FUTURE})\\]|${IPV4}|[${UNRESERVED}${PCT}${SUB_DELIMS}]{1,255})`;
const AUTHORITY = `(?:[${UNRESERVED}${PCT}${SUB_DELIMS}:]*@)?${HOST}(?::\\d*)?`;
const SEGMENT = `[${PCHAR}]*`;
const PATH_AB_EMPTY = `(?:\\/${SEGMENT})*`;
const HIER_PART = [
  `(?:\\/\\/${AUTHORITY}${PATH_AB_EMPTY})`,
  `\\/(?:[${PCHAR}]+${PATH_AB_EMPTY})?`,
  `[${PCHAR}]+${PATH_AB_EMPTY}`,
  `(?:\\/\\/\\/${SEGMENT}${PATH_AB_EMPTY})`,
].join('|');
const QUERY_OR_FRAGMENT = `[${PCHAR}\\/\\?]*`;
const uriRegex = (scheme: string) =>
  new RegExp(
    `^(?=.)(?!https?:/(?:$|[^/]))(?!https?:///)(?!https?:[^/])` +
      `(?:${scheme}):(?:${HIER_PART})` +
      `(?:\\?${QUERY_OR_FRAGMENT}(?=#|$))?(?:#${QUERY_OR_FRAGMENT})?$`
  );

/** Port of Joi string().uri({ scheme }). With no schemes, any RFC 3986 scheme. */
export const uri = (schemes?: string[]) =>
  z
    .string()
    .regex(uriRegex(schemes ? schemes.join('|') : '[a-zA-Z][a-zA-Z\\d+-\\.]*'));

// Port of the auth server's isValidUrl, with no hostname check.
function isValidUrl(value: string) {
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    return false;
  }
  return (
    /^https?:$/.test(parsed.protocol) &&
    (parsed.href === value || parsed.origin === value)
  );
}

/** Port of the auth server's `validators.url()`. */
export const url = uri().refine(isValidUrl);

/** Port of the auth server's `validators.resourceUrl`: a url with no hash fragment. */
export const resourceUrl = url.refine((value) => !value.includes('#'));

/** Port of the OAuth `validators.ppidSeed`, with its default of 0. */
export const ppidSeed = convertedNumber(
  z.number().int().min(0).max(1024)
).default(0);
