/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

-- Reverse of patch-041-042. Reverse patching is disabled; kept for reference.
-- Dropping the column discards the last rotate time of every token.

-- ALTER TABLE wafBypassTokens DROP COLUMN updatedAt, ALGORITHM = INSTANT;

-- UPDATE dbMetadata SET value = '41' WHERE name = 'schema-patch-level';
