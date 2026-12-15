CREATE TABLE `accountRiskBands` (
  `uid` binary(16) NOT NULL,
  `band` varchar(16) COLLATE utf8mb4_bin NOT NULL,
  `breakdown` json NOT NULL,
  `weightsVersion` smallint unsigned NOT NULL,
  `computedAt` bigint unsigned NOT NULL,
  `overriddenAt` bigint unsigned DEFAULT NULL,
  `overrideBy` varchar(255) COLLATE utf8mb4_bin DEFAULT NULL,
  PRIMARY KEY (`uid`),
  CONSTRAINT `accountRiskBands_ibfk_1` FOREIGN KEY (`uid`) REFERENCES `accounts` (`uid`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
