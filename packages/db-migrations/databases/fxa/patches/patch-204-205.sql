-- Add the security event name recorded when a user disconnects a Sync device
-- from Settings.

SET NAMES utf8mb4 COLLATE utf8mb4_bin;

CALL assertPatchLevel('204');

INSERT INTO securityEventNames (name) VALUES ('account.sync_disconnected');

UPDATE dbMetadata SET value = '205' WHERE name = 'schema-patch-level';
