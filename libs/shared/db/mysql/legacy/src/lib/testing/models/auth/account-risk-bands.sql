-- The foreign key on accounts is omitted, as in passkeys.sql: these files
-- load concurrently, so the constraint could race the accounts table.
CREATE TABLE `accountRiskBands` (
  `uid` binary(16) NOT NULL,
  `band` varchar(16) NOT NULL,
  `breakdown` json NOT NULL,
  `weightsVersion` smallint(5) unsigned NOT NULL,
  `computedAt` bigint(20) unsigned NOT NULL,
  `overriddenAt` bigint(20) unsigned DEFAULT NULL,
  `overrideBy` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`uid`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_bin
