SET NAMES utf8mb4 COLLATE utf8mb4_bin;

CALL assertPatchLevel('205');

CREATE TABLE IF NOT EXISTS featureFlags (
  name VARCHAR(64) NOT NULL,
  enabled TINYINT(1) NOT NULL DEFAULT 0,
  description VARCHAR(255) NOT NULL DEFAULT '',
  owner VARCHAR(255) NOT NULL DEFAULT '',
  removeBy BIGINT UNSIGNED NULL,
  isPublic TINYINT(1) NOT NULL DEFAULT 1,
  rolloutPercent TINYINT UNSIGNED NOT NULL DEFAULT 100,
  -- JSON array of account uids as hex strings.
  allowlist TEXT NULL,
  createdAt BIGINT UNSIGNED NOT NULL,
  updatedAt BIGINT UNSIGNED NOT NULL,
  updatedBy VARCHAR(255) NOT NULL,
  PRIMARY KEY (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

-- One row for each create, update and delete of a flag. Rows outlive the flag.
CREATE TABLE IF NOT EXISTS featureFlagHistory (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(64) NOT NULL,
  action VARCHAR(16) NOT NULL,
  -- JSON snapshots of the flag. NULL before a create and after a delete.
  beforeState TEXT NULL,
  afterState TEXT NULL,
  changedAt BIGINT UNSIGNED NOT NULL,
  changedBy VARCHAR(255) NOT NULL,
  PRIMARY KEY (id),
  INDEX featureFlagHistory_name_changedAt (name, changedAt)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

UPDATE dbMetadata SET value = '206' WHERE name = 'schema-patch-level';
