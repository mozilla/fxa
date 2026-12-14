/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import swaggerText from './shared/swagger-text';
import TAGS from './swagger-tags';

const TAGS_MISC = {
  tags: TAGS.MISCELLANEOUS,
};

const ACCOUNT_GET = {
  ...TAGS_MISC,
  description: '/account',
  notes: [
    swaggerText`
      🔒 Authenticated with session token

      Returns account data.
    `,
  ],
};

const ACCOUNT_SESSIONS_LOCATIONS_GET = {
  ...TAGS_MISC,
  description: '/account/sessions/locations',
  notes: ['🔒 Authenticated with support panel secret'],
};

const NEWSLETTERS_POST = {
  ...TAGS_MISC,
  description: '/newsletters',
  notes: [
    '🔒 Authenticated with OAuth bearer token or authenticated with session token',
  ],
};

const SUPPORT_TICKET_POST = {
  ...TAGS_MISC,
  description: '/support/ticket',
  notes: [
    swaggerText`
      🔒 Authenticated with support secret or authenticated with OAuth bearer token

      Creates a support ticket using the Zendesk client.
    `,
  ],
};

const WELLKNOWN_PUBLIC_KEYS = {
  ...TAGS_MISC,
  description: '/.well-known/public-keys',
  notes: [
    'Used by clients to generate JSON web tokens, and allows FxA to verify those tokens.',
  ],
};

const OAUTH_ID_TOKEN_VERIFY_POST = {
  ...TAGS_MISC,
  description: '/oauth/id-token-verify',
  notes: [
    "Verifies an OIDC ID Token (FxA returns this token at the end of the OAuth flow). The id token contains the user's identification number (uid) plus [other fields](https://openid.net/specs/openid-connect-core-1_0.html#IDToken).",
  ],
};

const GEO_ELIGIBILITY_GET = {
  ...TAGS_MISC,
  description: 'geo/eligibility/{feature}',
  notes: [
    swaggerText`
      🔒 Authenticated with session token

      Returns eligibility for a given feature based on user's country.
    `,
  ],
};

const FEATURE_FLAGS_GET = {
  ...TAGS_MISC,
  description: 'feature-flags',
  notes: [
    swaggerText`
      Returns the rule of every public feature flag, keyed by flag name. A rule
      has the kill switch (enabled), the rollout percentage (rollout)
      and the hashed allowlist (allow). Clients evaluate rules with
      @fxa/shared/feature-flags. Values are cached per auth-server process,
      so a change made in the admin panel takes up to the configured cache TTL
      to appear.
    `,
  ],
};

const FEATURE_FLAGS_INTERNAL_GET = {
  ...TAGS_MISC,
  description: 'feature-flags/internal',
  notes: [
    swaggerText`
      Returns the rule of every feature flag, server-only flags included. For
      other FxA services. Requires the feature flag bearer secret.
    `,
  ],
};

const API_DOCS = {
  ACCOUNT_GET,
  ACCOUNT_SESSIONS_LOCATIONS_GET,
  GEO_ELIGIBILITY_GET,
  FEATURE_FLAGS_GET,
  FEATURE_FLAGS_INTERNAL_GET,
  NEWSLETTERS_POST,
  OAUTH_ID_TOKEN_VERIFY_POST,
  SUPPORT_TICKET_POST,
  WELLKNOWN_PUBLIC_KEYS,
};

export default API_DOCS;
