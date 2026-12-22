CREATE TABLE `emails` (
  `id` int NOT NULL AUTO_INCREMENT,
  `normalizedEmail` varchar(255) COLLATE utf8_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8_unicode_ci NOT NULL,
  `uid` binary(16) NOT NULL,
  `emailCode` binary(16) NOT NULL,
  `isVerified` tinyint(1) NOT NULL DEFAULT '0',
  `isPrimary` tinyint(1) NOT NULL DEFAULT '0',
  `verifiedAt` bigint unsigned DEFAULT NULL,
  `createdAt` bigint unsigned NOT NULL,
  `emailDomain` varchar(255) COLLATE utf8_unicode_ci GENERATED ALWAYS AS (substring_index(`normalizedEmail`,'@',-1)) VIRTUAL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `normalizedEmail` (`normalizedEmail`),
  KEY `emails_uid` (`uid`),
  KEY `emails_domain` (`emailDomain`,`isPrimary`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8_unicode_ci;
