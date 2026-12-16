-- Risk bands of accounts that aren't clean.

SET NAMES utf8mb4 COLLATE utf8mb4_bin;

CALL assertPatchLevel('205');

CREATE TABLE accountRiskBands (
  uid BINARY(16) NOT NULL,
  band VARCHAR(16) NOT NULL,                 -- low, medium or high
  breakdown JSON NOT NULL,                   -- signals that counted: key, points, source, time
  weightsVersion SMALLINT UNSIGNED NOT NULL, -- version of the scoring weights that produced the band
  computedAt BIGINT UNSIGNED NOT NULL,       -- epoch ms of the scoring run
  overriddenAt BIGINT UNSIGNED NULL,         -- epoch ms an admin marked "not fraud"; NULL = no override
  overrideBy VARCHAR(255) NULL,              -- admin panel user (SSO email) who set the override
  PRIMARY KEY (uid),
  FOREIGN KEY (uid) REFERENCES accounts(uid) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

UPDATE dbMetadata SET value = '206' WHERE name = 'schema-patch-level';
