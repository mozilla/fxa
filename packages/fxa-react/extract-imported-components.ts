/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import { readdirSync, readFileSync, statSync } from 'fs';
import { resolve } from 'path';

const FXA_REACT_IMPORT_REGEX =
  /import(?:["'\s]*[\w*{}\n\r\t, ]+from\s*)?["'\s].*(fxa-react\/components\/[\w\\/.]+)["'\s].*$/gm;

function eligibleFile(file: string) {
  return (
    ['.jsx', '.tsx', '.js', '.ts'].some((ext) => file.endsWith(ext)) &&
    !file.includes('.test')
  );
}

function getExtractableFiles(dir: string): string[] {
  const subdirs = readdirSync(dir);
  return subdirs
    .flatMap((subdir) => {
      const res = resolve(dir, subdir);
      return statSync(res).isDirectory() ? getExtractableFiles(res) : res;
    })
    .filter(eligibleFile);
}

function parseForImports(
  paths: string[],
  prefix = '../',
  suffix = '/**/*.tsx'
) {
  return paths.flatMap((path) => {
    const contents = readFileSync(path, { encoding: 'utf-8' });
    const matches: string[] = [];
    let match = FXA_REACT_IMPORT_REGEX.exec(contents);
    while (match != null) {
      matches.push(prefix + match[1] + suffix);
      match = FXA_REACT_IMPORT_REGEX.exec(contents);
    }
    return matches;
  });
}

function extractImportedComponents(
  dirToScan: string,
  prefix?: string,
  suffix?: string
) {
  console.log('Extracting externally imported component paths...');
  const filePaths = getExtractableFiles(dirToScan);
  return parseForImports(filePaths, prefix, suffix);
}

export default extractImportedComponents;
