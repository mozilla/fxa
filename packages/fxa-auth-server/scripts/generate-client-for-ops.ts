#!/usr/bin/env node

/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

if (process.argv.length < 4 || process.argv.length > 5) {
  console.error(
    `Usage:
  node generate-client-for-ops.ts "client-name" "client-redirect-url"
OR:
  node generate-client-for-ops.ts "client-name" "client-redirect-url" "space-separated-scopes"`
  );
  process.exit(1);
}

import crypto from 'crypto';

const id = crypto.randomBytes(8).toString('hex');
let secret: Buffer | string = crypto.randomBytes(32);
const hashedSecret = crypto.createHash('sha256').update(secret).digest('hex');
secret = secret.toString('hex');

const client: Record<string, any> = {
  id: id,
  name: process.argv[2],
  hashedSecret: hashedSecret,
  redirectUri: process.argv[3],
  imageUri: '',
  canGrant: false,
  termsUri: '',
  privacyUri: '',
  trusted: true,
};

if (process.argv.length === 5) {
  client['allowedScopes'] = process.argv[4];
}

console.log('# Secret to GPG encrypt and send to requestor #');
console.log(secret);
console.log();

const sql = `\
INSERT INTO clients (id, name, hashedSecret, redirectUri, imageUri, canGrant, trusted${
  client['allowedScopes'] ? ', allowedScopes' : ''
})
VALUES (unhex('${client.id}'),\
'${client.name}',\
unhex('${client.hashedSecret}'),\
'${client.redirectUri}',\
'${client.imageUri}',\
'${client.canGrant ? 1 : 0}',\
'${client.trusted ? 1 : 0}'\
${client['allowedScopes'] ? ",'" + client.allowedScopes + "'" : ''});\
`;

console.log(`Client ID: ${client.id}`);
console.log();
console.log('# Data to insert into database #');
console.log(sql);
console.log();
