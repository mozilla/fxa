/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import ts from 'typescript';

const SOURCE_DIR = path.join(__dirname, '../src/public-scripts');
const PUBLIC_DIR = path.join(__dirname, '../public');

// These scripts run in the browser before the app and have no bundler.
export function transpilePublicScript(name: string) {
  return ts.transpileModule(
    fs.readFileSync(path.join(SOURCE_DIR, `${name}.ts`), 'utf8'),
    { compilerOptions: { target: ts.ScriptTarget.ESNext } }
  ).outputText;
}

// Returns the hash of the compiled file, for its cache-busting query string.
export function compilePublicScript(name: string) {
  const outputText = transpilePublicScript(name);
  fs.writeFileSync(path.join(PUBLIC_DIR, `${name}.js`), outputText);
  return crypto.createHash('md5').update(outputText).digest('hex');
}
