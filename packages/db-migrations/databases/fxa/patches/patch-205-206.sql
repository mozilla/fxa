-- Add the accountRiskBands table. It holds the current risk band of each
-- account that isn't clean, written by the fraud scoring sync.

SET NAMES utf8mb4 COLLATE utf8mb4_bin;

CALL assertPatchLevel('205');

-- Creating the foreign key locks accounts. Give up after 5 seconds instead of
-- holding up sign-ins behind a long-running query; the patch can be rerun.
SET SESSION lock_wait_timeout = 5;

CREATE TABLE accountRiskBands (
  uid BINARY(16) NOT NULL,
  band VARCHAR(16) NOT NULL,
  breakdown JSON NOT NULL,
  weightsVersion SMALLINT UNSIGNED NOT NULL,
  computedAt BIGINT UNSIGNED NOT NULL,
  overriddenAt BIGINT UNSIGNED NULL,
  overrideBy VARCHAR(255) NULL,
  PRIMARY KEY (uid),
  FOREIGN KEY (uid) REFERENCES accounts(uid) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

SET SESSION lock_wait_timeout = DEFAULT;

UPDATE dbMetadata SET value = '206' WHERE name = 'schema-patch-level';
