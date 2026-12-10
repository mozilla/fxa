/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import {
  DEFAULT_OAUTH_HEX_LENGTHS,
  lowerHexOfLength,
  OAuthHexLengths,
  responseScope,
} from './primitives';

// Joi.string() rejects ''.
const nonEmpty = z.string().min(1);
const tokenType = z.enum(['access_token', 'refresh_token']);

/** POST /introspect */
export const oauthIntrospectRequestSchema = z.object({
  token: nonEmpty,
  token_type_hint: tokenType.optional(),
});
export type OAuthIntrospectRequest = z.input<
  typeof oauthIntrospectRequestSchema
>;

/** POST /introspect, per RFC 7662 section 2.2. */
export const oauthIntrospectResponseSchemaFor = ({
  clientId,
}: OAuthHexLengths) =>
  z.strictObject({
    active: z.boolean(),
    scope: responseScope.optional(),
    client_id: lowerHexOfLength(clientId).optional(),
    token_type: tokenType.optional(),
    exp: z.number().optional(),
    iat: z.number().optional(),
    sub: nonEmpty.optional(),
    iss: nonEmpty.optional(),
    jti: nonEmpty.optional(),
    'fxa-lastUsedAt': z.number().optional(),
    // RFC 9470 §6.2 — authentication level, event time, and methods of the
    // access token. Access tokens only; refresh tokens never carry these.
    // NOTE on units: `auth_time` is SECONDS since the epoch (OIDC/RFC 9470),
    // whereas this endpoint's `iat`/`exp` are historically emitted in
    // MILLISECONDS (`.getTime()`). They therefore differ in magnitude by
    // ~1000x; this is intentional to preserve backwards compatibility for
    // RPs that already parse iat/exp as milliseconds.
    acr: nonEmpty.optional(),
    auth_time: z.number().optional(),
    amr: z.array(nonEmpty).optional(),
  });
export const oauthIntrospectResponseSchema = oauthIntrospectResponseSchemaFor(
  DEFAULT_OAUTH_HEX_LENGTHS
);
export type OAuthIntrospectResponse = z.infer<
  typeof oauthIntrospectResponseSchema
>;
