/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { createHash } from 'crypto';
import { DISPLAY_SAFE_UNICODE_WITH_NON_BMP } from '@fxa/accounts/dto';

/**
 * Whether a URL of the self-hosted OpenID Connect provider (its issuer, token
 * endpoint or JWKS) may be used. These carry the client secret, the code and
 * the keys the id_tokens are verified with, so they need HTTPS. Plain HTTP is
 * only allowed with NODE_ENV=dev or for a loopback host: localhost, an
 * address in 127.0.0.0/8 or [::1]. A URL with a user name or password is
 * refused: fetch won't use one, and its error message would repeat them.
 */
export function isAllowedOidcUrl(value: string, env?: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.username || url.password) {
    return false;
  }
  if (url.protocol === 'https:') {
    return true;
  }
  if (url.protocol !== 'http:') {
    return false;
  }
  return env === 'dev' || isLoopbackHost(url.hostname);
}

// Not *.localhost: browsers keep those names on loopback, but the auth server
// resolves them through the system resolver, which may send them to DNS or to
// an /etc/hosts entry for another host, and the secret would go there over
// plain HTTP. (The content server's check keeps *.localhost, since it is
// about the authorization endpoint, which the browser resolves.)
function isLoopbackHost(hostname: string): boolean {
  return (
    hostname === 'localhost' ||
    hostname === '[::1]' ||
    /^127(\.\d{1,3}){3}$/.test(hostname)
  );
}

// The id_token signature algorithms that may be used with the provider's
// JWKS: asymmetric only, never "none" or an HMAC.
export const OIDC_ASYMMETRIC_ALGS = [
  'RS256',
  'RS384',
  'RS512',
  'PS256',
  'PS384',
  'PS512',
  'ES256',
  'ES384',
  'ES512',
  'EdDSA',
];

/**
 * The configured id_token algorithms, trimmed ("RS256, ES256" in the
 * environment comes as ["RS256", " ES256"]), without empty entries.
 */
export function configuredOidcAlgs(algs: readonly string[] = []): string[] {
  return algs.map((alg) => alg.trim()).filter(Boolean);
}

/**
 * A message for the log, with the user name and password of any URL in it
 * replaced, in case one ever gets past isAllowedOidcUrl.
 */
export function withoutUrlCredentials(message: string): string {
  return message.replace(
    /\b([a-z][a-z0-9+.-]*:\/\/)[^\s/?#]*@/gi,
    '$1[redacted]@'
  );
}

function sha256Hex(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

/**
 * The id stored for a link to the OpenID Connect provider. A `sub` is only
 * unique per issuer (OpenID Connect Core 1.0, section 2), so the id starts
 * with a hash of the issuer: after a change of issuer, the old links can't
 * match the new provider's users. The sub itself is stored as its SHA-256 in
 * lowercase hex, because linkedAccounts.id has a case-insensitive, PAD SPACE
 * collation: a raw "AbC" would match the link of "abc". The id is 81
 * characters, whatever the length of the sub.
 */
export function oidcProviderUid(issuer: string, sub: string): string {
  return `${sha256Hex(issuer).slice(0, 16)}:${sha256Hex(sub)}`;
}

/** Plain text, safe in an email, a header and the UI */
export function isPlainProviderName(value: unknown): boolean {
  return (
    typeof value === 'string' &&
    // eslint-disable-next-line no-control-regex
    !/[<>&"\u0000-\u001f\u007f]/.test(value)
  );
}

// The profile server's rule for a display name (fxa-profile-server,
// lib/routes/display_name/post-from-auth-server.js): at most 256 characters,
// all matching DISPLAY_SAFE_UNICODE_WITH_NON_BMP (the same set).
const DISPLAY_NAME_MAX_LENGTH = 256;

/**
 * Whether the provider's `name` claim can be the account's display name: a
 * non-empty string that the profile server accepts. Any other name is treated
 * as absent, so the sign-in doesn't depend on it.
 */
export function isUsableOidcDisplayName(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.trim() !== '' &&
    value.length <= DISPLAY_NAME_MAX_LENGTH &&
    DISPLAY_SAFE_UNICODE_WITH_NON_BMP.test(value)
  );
}
