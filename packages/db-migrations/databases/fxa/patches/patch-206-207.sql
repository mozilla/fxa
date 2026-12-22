-- Indexed email domain, so domain lookups skip a full scan. The column is VIRTUAL and INSTANT; the index builds online.

SET NAMES utf8mb4 COLLATE utf8mb4_bin;

CALL assertPatchLevel('206');

-- A long transaction on emails must make the ALTER fail fast, not queue the reads and writes behind it.
SET SESSION lock_wait_timeout = 5;

ALTER TABLE emails
  ADD COLUMN emailDomain VARCHAR(255) AS (SUBSTRING_INDEX(normalizedEmail, '@', -1)) VIRTUAL,
  ALGORITHM = INSTANT;

ALTER TABLE emails ADD INDEX emails_domain (emailDomain, isPrimary), ALGORITHM=INPLACE, LOCK=NONE;

SET SESSION lock_wait_timeout = DEFAULT;

UPDATE dbMetadata SET value = '207' WHERE name = 'schema-patch-level';
