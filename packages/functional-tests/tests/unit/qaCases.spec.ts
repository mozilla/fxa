/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { expect, test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { cases } from '../../qa/cases';

const REPO_ROOT = path.resolve(__dirname, '../../../..');
const TESTS_DIR = path.resolve(__dirname, '..');

const read = (file: string) =>
  fs.readFileSync(path.join(REPO_ROOT, file), 'utf8');

const tagsIn = (source: string) =>
  [...source.matchAll(/'@C(\d+)'/g)].map((match) => Number(match[1]));

test.describe('QA case list', () => {
  test('lists each case once', () => {
    const ids = cases.map(({ id }) => id);
    expect(ids).toEqual([...new Set(ids)]);
  });

  test('lists only files that exist', () => {
    const missing = cases
      .flatMap(({ files = [] }) => files)
      .filter((file) => !fs.existsSync(path.join(REPO_ROOT, file)));
    expect(missing).toEqual([]);
  });

  test('has the tag of each Playwright case in each listed spec', () => {
    const untagged = cases
      .filter(({ check }) => check === 'playwright')
      .flatMap(({ id, files = [] }) =>
        files
          .filter((file) => file.endsWith('.spec.ts'))
          .filter((file) => !tagsIn(read(file)).includes(id))
          .map((file) => `@C${id} in ${file}`)
      );
    expect(untagged).toEqual([]);
  });

  test('lists each tag that a spec uses', () => {
    const listed = cases
      .filter(({ check }) => check === 'playwright')
      .flatMap(({ id, files = [] }) => files.map((file) => `@C${id} ${file}`));
    const used = fs
      .readdirSync(TESTS_DIR, { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.spec.ts'))
      .map((file) => path.relative(REPO_ROOT, path.join(TESTS_DIR, file)))
      .flatMap((file) => tagsIn(read(file)).map((id) => `@C${id} ${file}`));
    expect(used.filter((tag) => !listed.includes(tag))).toEqual([]);
  });
});
