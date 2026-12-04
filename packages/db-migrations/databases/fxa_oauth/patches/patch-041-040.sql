/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

-- Reverse of patch-040-041. Reverse patching is disabled; kept for reference.
-- Fails if any row's scope is longer than 256 characters.

-- ALTER TABLE codes
--   MODIFY COLUMN scope VARCHAR(256) COLLATE utf8_unicode_ci NOT NULL;

-- ALTER TABLE refreshTokens
--   MODIFY COLUMN scope VARCHAR(256) COLLATE utf8_unicode_ci NOT NULL;

-- UPDATE dbMetadata SET value = '40' WHERE name = 'schema-patch-level';
