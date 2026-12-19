/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import TAGS from './swagger-tags';
import swaggerText from './shared/swagger-text';

const TAGS_THIRD_PARTY_AUTH = {
  tags: TAGS.THIRD_PARTY_AUTH,
};

const LINKED_ACCOUNT_LOGIN_POST = {
  ...TAGS_THIRD_PARTY_AUTH,
  description: '/linked_account/login',
  notes: [
    swaggerText`
      Signs in with, or creates an account from, a third-party provider: \`google\`, \`apple\` or \`oidc\` (a deployment's own OpenID Connect provider, see \`oidcAuthConfig\`). For \`oidc\`, \`codeVerifier\` is the PKCE code_verifier of the flow and is required, and \`iss\` is the authorization response's iss parameter (RFC 9207) when the provider sends one.
    `,
  ],
};

const LINKED_ACCOUNT_UNLINK_POST = {
  ...TAGS_THIRD_PARTY_AUTH,
  description: '/linked_account/unlink',
  notes: [
    '🔒 Authenticated with verified session token (requires a verified account and a verified session)',
    'Unlinks the provider `google`, `apple` or `oidc` from the account.',
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 104\` - Unverified account
            - \`errno: 138\` - Unverified session
            - \`errno: 222\` - Insufficient AAL
          `,
        },
      },
    },
  },
};

const LINKED_ACCOUNT_WEBHOOK_GOOGLE_EVENT_RECEIVER_POST = {
  ...TAGS_THIRD_PARTY_AUTH,
  description: '/linked_account/webhook/google_event_receiver',
};

const API_DOCS = {
  LINKED_ACCOUNT_LOGIN_POST,
  LINKED_ACCOUNT_UNLINK_POST,
  LINKED_ACCOUNT_WEBHOOK_GOOGLE_EVENT_RECEIVER_POST,
};

export default API_DOCS;
