#!/usr/bin/env node
// Merges an auth-server's /swagger.json (Joi routes, Swagger 2.0) and
// /openapi.json (Zod routes, OpenAPI 3.0) into one OpenAPI 3.0 spec that
// oasdiff can read. oasdiff ignores Swagger 2.0 response bodies.
//
// Usage: node tools/api-contract/merge.mjs <server-url> <out.json>
//   then: oasdiff breaking base.json head.json \
//           --severity-levels tools/api-contract/severity.txt --fail-on ERR
//
// severity.txt raises removal of an optional response field to an error:
// most Joi response fields are optional, but Firefox clients still read them.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [serverUrl, out] = process.argv.slice(2);
if (!serverUrl || !out) {
  console.error('Usage: merge.mjs <server-url> <out.json>');
  process.exit(2);
}

async function getJson(path) {
  const res = await fetch(new URL(path, serverUrl));
  // A base branch from before the Zod migration has no /openapi.json.
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${path} returned ${res.status}`);
  return res.json();
}

const swagger = await getJson('/swagger.json');
const zodDoc = (await getJson('/openapi.json')) ?? { paths: {} };

const dir = mkdtempSync(join(tmpdir(), 'api-contract-'));
writeFileSync(join(dir, 'swagger.json'), JSON.stringify(swagger));
execFileSync(
  'npx',
  [
    '-y',
    'swagger2openapi@7',
    '--patch',
    'swagger.json',
    '-o',
    'converted.json',
  ],
  { cwd: dir, stdio: 'ignore' }
);
const merged = JSON.parse(readFileSync(join(dir, 'converted.json'), 'utf8'));

// hapi-swagger declares no media type, so the converter writes `*/*`. The
// auth-server only serves JSON; match the Zod routes so a migration is not
// reported as a removed media type.
for (const operations of Object.values(merged.paths)) {
  for (const operation of Object.values(operations)) {
    for (const holder of [
      operation.requestBody,
      ...Object.values(operation.responses ?? {}),
    ]) {
      if (holder?.content?.['*/*']) {
        holder.content = { 'application/json': holder.content['*/*'] };
      }
    }
  }
}

for (const [path, operations] of Object.entries(zodDoc.paths)) {
  merged.paths[path] = { ...merged.paths[path], ...operations };
}
writeFileSync(out, JSON.stringify(merged, null, 2));
console.log(`${out}: ${Object.keys(merged.paths).length} paths`);
