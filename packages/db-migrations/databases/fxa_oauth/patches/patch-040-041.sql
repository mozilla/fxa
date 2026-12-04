/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

-- Widens the scope columns so a refresh token can hold every browser service
-- scope, kept as requested rather than collapsed to the broadest. Desktop's
-- full set already exceeds 256 characters. codes is widened to match, so the
-- same scope string fits both a code and the refresh token it mints.
--
-- Both columns are utf8, so VARCHAR(256) already uses a 2-byte length prefix
-- and widening stays INPLACE with no table copy.
ALTER TABLE refreshTokens
  MODIFY COLUMN scope VARCHAR(1024) COLLATE utf8_unicode_ci NOT NULL,
  ALGORITHM = INPLACE,
  LOCK = NONE;

ALTER TABLE codes
  MODIFY COLUMN scope VARCHAR(1024) COLLATE utf8_unicode_ci NOT NULL,
  ALGORITHM = INPLACE,
  LOCK = NONE;

UPDATE dbMetadata SET value = '41' WHERE name = 'schema-patch-level';
