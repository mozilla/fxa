/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import unique = require('../unique');
import encrypt = require('@fxa/shared/crypto');
import { config } from '../../../config';
const MAX_TTL = config.get('oauthServer.expiration.accessToken');

import { AccessToken as SharedAccessToken } from '@fxa/shared/db/mysql/legacy/models/auth/access-token';

const AccessToken = SharedAccessToken as typeof SharedAccessToken & {
  generate: (...args: any[]) => SharedAccessToken;
};

// Tack on static function
AccessToken.generate = function (
  clientId,
  name,
  canGrant,
  publicClient,
  userId,
  scope,
  profileChangedAt,
  expiresAt,
  ttl,
  authAt,
  amr,
  aal
) {
  const token = unique.token();
  const tokenId = encrypt.hash(token);
  return new AccessToken(
    tokenId,
    clientId,
    name,
    canGrant,
    publicClient,
    userId,
    scope,
    // Truncated createdAt to the second to match mysql
    new Date(new Date().setMilliseconds(0)),
    profileChangedAt || 0,
    expiresAt || new Date(Date.now() + (ttl * 1000 || MAX_TTL)),
    // This is the one and only time the caller can get at the unhashed token.
    token,
    'bearer',
    // Authentication-event metadata for RFC 9470 step-up (undefined when the
    // grant did not carry them).
    authAt,
    amr,
    aal
  );
};

export = AccessToken;
