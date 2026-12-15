-- Risk bands of accounts that aren't clean.

SET NAMES utf8mb4 COLLATE utf8mb4_bin;

CALL assertPatchLevel('205');

-- Fail fast instead of blocking queries on accounts while waiting for its lock.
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
