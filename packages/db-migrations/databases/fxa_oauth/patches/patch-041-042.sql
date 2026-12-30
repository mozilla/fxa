/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

-- Records when a WAF bypass token was last created or rotated, so the admin
-- panel can show it. Existing rows start at their createdAt.
--
-- The DEFAULT stays so the release in production, which inserts without
-- updatedAt, keeps working. The admin server shows createdAt for a 0.
-- A rotate by that release does not change updatedAt.
-- INSTANT adds the column without a table copy.
ALTER TABLE wafBypassTokens
  ADD COLUMN updatedAt BIGINT UNSIGNED NOT NULL DEFAULT 0,
  ALGORITHM = INSTANT;

UPDATE wafBypassTokens SET updatedAt = createdAt WHERE updatedAt = 0;

UPDATE dbMetadata SET value = '42' WHERE name = 'schema-patch-level';
