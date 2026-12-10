/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

-- Widens the scope columns to match the 512-char scope limit on OAuth requests
-- and responses. Token exchange can already grow a refresh token's scope past
-- 256 characters.
--
-- Both columns are utf8, so VARCHAR(256) already uses a 2-byte length prefix
-- and widening stays INPLACE with no table copy.
ALTER TABLE refreshTokens
  MODIFY COLUMN scope VARCHAR(512) COLLATE utf8_unicode_ci NOT NULL,
  ALGORITHM = INPLACE,
  LOCK = NONE;

ALTER TABLE codes
  MODIFY COLUMN scope VARCHAR(512) COLLATE utf8_unicode_ci NOT NULL,
  ALGORITHM = INPLACE,
  LOCK = NONE;

UPDATE dbMetadata SET value = '41' WHERE name = 'schema-patch-level';
