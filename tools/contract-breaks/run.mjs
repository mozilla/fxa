#!/usr/bin/env node
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Seeded contract break test. For each case in cases.mjs: apply the break, run
// every check layer, record pass/fail and seconds, restore the files.
//
// Usage (from repo root):
//   node tools/contract-breaks/run.mjs [--dry-run] [--cases id,id] [--out dir]
//
// Needs MySQL and Redis up for the integration layer (yarn start infrastructure).

import { spawn, execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { cases as allCases } from './cases.mjs';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'])
  .toString()
  .trim();
const AUTH = join(ROOT, 'packages/fxa-auth-server');
const CLIENT = join(ROOT, 'packages/fxa-auth-client');
const SETTINGS = join(ROOT, 'packages/fxa-settings');

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const DRY = flag('--dry-run');
const only = opt('--cases')?.split(',');
const unknown = only?.filter((id) => !allCases.some((c) => c.id === id)) ?? [];
if (unknown.length) {
  console.error(
    `Unknown case id(s): ${unknown.join(', ')}. Known: ${allCases.map((c) => c.id).join(', ')}`
  );
  process.exit(1);
}
const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
const OUT = resolve(
  opt('--out') ?? join(ROOT, 'artifacts/contract-breaks', stamp)
);
mkdirSync(OUT, { recursive: true });

const cases = only ? allCases.filter((c) => only.includes(c.id)) : allCases;
const TIMEOUT_MS = 20 * 60 * 1000;
const AUTH_ENV = {
  NODE_ENV: 'dev',
  VERIFIER_VERSION: '0',
  CORS_ORIGIN: 'http://foo,http://bar',
};

const LAYERS = ['typecheck', 'provider-unit', 'consumer-unit', 'integration'];

const running = new Set();
function killGroup(child) {
  try {
    process.kill(-child.pid, 'SIGKILL');
  } catch {} // the group can be gone already
}

function run(name, cmd, cwd, logDir, env = {}) {
  const start = Date.now();
  return new Promise((done) => {
    // detached gives the shell its own process group, so killGroup() also stops its children.
    const child = spawn(cmd, {
      cwd,
      shell: true,
      detached: true,
      env: { ...process.env, CI: 'true', FORCE_COLOR: '0', ...env },
    });
    let out = '';
    let settled = false;
    const settle = (pass) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      running.delete(child);
      const log = join(logDir, `${name}.log`);
      writeFileSync(log, `$ ${cmd}\n(cwd ${cwd})\n\n${out}`);
      done({
        name,
        pass,
        seconds: Math.round((Date.now() - start) / 100) / 10,
        log,
      });
    };
    running.add(child);
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    const timer = setTimeout(() => {
      killGroup(child);
      out += `\nTimed out after ${TIMEOUT_MS / 1000}s`;
      settle(false);
    }, TIMEOUT_MS);
    child.on('error', (err) => {
      out += `\n${err.message}`;
      settle(false);
    });
    child.on('close', (code) => settle(code === 0));
  });
}

function settingsTestsMatching(pattern) {
  if (!pattern) return [];
  try {
    return execFileSync(
      'grep',
      ['-rlE', pattern, 'src', '--include=*.test.ts', '--include=*.test.tsx'],
      { cwd: SETTINGS }
    )
      .toString()
      .trim()
      .split('\n')
      .filter(Boolean);
  } catch {
    return []; // grep exits 1 on no match
  }
}

// POSIX sh single-quoting, because run() spawns with shell: true.
const shQuote = (s) => `'${s.replaceAll("'", "'\\''")}'`;

function checksFor(c, logDir) {
  const edited = [...new Set(c.edits.map((e) => join(ROOT, e.file)))];
  const settingsTests = settingsTestsMatching(c.consumerGrep);
  const integration = c.integration;
  return {
    typecheck: () =>
      Promise.all([
        run(
          'tsc-auth-server',
          'npx tsc --noEmit -p tsconfig.build.json',
          AUTH,
          logDir
        ),
        run(
          'tsc-auth-client',
          'npx tsc --noEmit -p tsconfig.json',
          CLIENT,
          logDir
        ),
        run('tsc-settings', 'npx tsc --noEmit', SETTINGS, logDir),
      ]),
    'provider-unit': () =>
      edited.length
        ? Promise.all([
            run(
              'jest-auth-server-related',
              `npx jest --selectProjects unit --ci --silent --passWithNoTests --findRelatedTests ${edited.map(shQuote).join(' ')}`,
              AUTH,
              logDir,
              AUTH_ENV
            ),
          ])
        : Promise.resolve([]),
    'consumer-unit': () =>
      Promise.all([
        run(
          'mocha-auth-client',
          'npx mocha -r ts-node/register/transpile-only test/*',
          CLIENT,
          logDir,
          { TS_NODE_PROJECT: 'tsconfig.cjs.json' }
        ),
        ...(settingsTests.length
          ? [
              run(
                `jest-settings-${settingsTests.length}-files`,
                `node scripts/test.js --watchAll=false --ci ${settingsTests.join(' ')}`,
                SETTINGS,
                logDir,
                { SKIP_PREFLIGHT_CHECK: 'true' }
              ),
            ]
          : []),
      ]),
    integration: () =>
      integration.length
        ? Promise.all([
            run(
              'jest-auth-server-integration',
              `npx jest --selectProjects integration --forceExit --ci --runInBand ${integration.join(' ')}`,
              AUTH,
              logDir,
              AUTH_ENV
            ),
          ])
        : Promise.resolve([]),
  };
}

function countOf(haystack, needle) {
  return haystack.split(needle).length - 1;
}

// Returns the original contents so restore() works on a dirty working tree.
function applyEdits(c) {
  const originals = new Map();
  const byFile = new Map();
  for (const e of c.edits) {
    const path = join(ROOT, e.file);
    if (!originals.has(path)) originals.set(path, readFileSync(path, 'utf8'));
    const src = byFile.get(path) ?? originals.get(path);
    const want = e.count ?? 1;
    const got = countOf(src, e.find);
    if (got !== want) {
      throw new Error(
        `${c.id}: expected ${want} match(es) in ${e.file}, found ${got}:\n${e.find}`
      );
    }
    byFile.set(path, src.split(e.find).join(e.replace));
  }
  for (const [path, src] of byFile) writeFileSync(path, src);
  return originals;
}

function restore(originals) {
  for (const [path, src] of originals) writeFileSync(path, src);
}

let touched = new Map();
for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    running.forEach(killGroup);
    restore(touched);
    process.exit(130);
  });
}

async function runCase(c) {
  const id = c.id;
  const logDir = join(OUT, id);
  mkdirSync(logDir, { recursive: true });
  const checks = checksFor(c, logDir);
  const layers = {};
  for (const layer of LAYERS) {
    const results = await checks[layer]();
    layers[layer] = {
      pass: results.every((r) => r.pass),
      seconds: Math.max(0, ...results.map((r) => r.seconds)),
      checks: results,
    };
    console.log(
      `  ${id} ${layer}: ${layers[layer].pass ? 'pass' : 'FAIL'} (${layers[layer].seconds}s)`
    );
  }
  let elapsed = 0;
  let firstCatch = null;
  for (const layer of LAYERS) {
    elapsed += layers[layer].seconds;
    if (!layers[layer].pass) {
      firstCatch = { layer, cumulativeSeconds: Math.round(elapsed) };
      break;
    }
  }
  // Consumer = a package other than the provider (auth-server).
  const consumerChecks = [
    ...layers.typecheck.checks.filter((r) => r.name !== 'tsc-auth-server'),
    ...layers['consumer-unit'].checks,
  ];
  return {
    id,
    route: c.route,
    kind: c.kind,
    firstCatch,
    consumerCaught: consumerChecks.some((r) => !r.pass),
    layers,
  };
}

const results = [];

if (DRY) {
  for (const c of cases) {
    touched = applyEdits(c);
    restore(touched);
    touched = new Map();
    console.log(`ok ${c.id}`);
  }
  process.exit(0);
}

// Control: the union of every case's checks, with no edits applied.
const controlCase = {
  id: 'control',
  edits: cases.flatMap((c) => c.edits),
  integration: [...new Set(cases.flatMap((c) => c.integration))],
  consumerGrep: cases
    .map((c) => c.consumerGrep)
    .filter(Boolean)
    .join('|'),
};
console.log(`Output: ${OUT}\ncontrol (no edits)`);
const control = await runCase(controlCase);
results.push(control);
if (control.firstCatch) {
  console.error(
    `Control run failed at ${control.firstCatch.layer}. Fix main or the check first. Logs: ${OUT}/control`
  );
  writeFileSync(join(OUT, 'results.json'), JSON.stringify(results, null, 2));
  process.exit(1);
}

for (const c of cases) {
  console.log(c.id);
  touched = applyEdits(c);
  try {
    results.push(await runCase(c));
  } finally {
    restore(touched);
    touched = new Map();
  }
  writeFileSync(join(OUT, 'results.json'), JSON.stringify(results, null, 2));
}

const breaks = results.filter((r) => r.id !== 'control');
const rows = breaks.map((r) => {
  const cell = (l) => (r.layers[l].pass ? 'pass' : '**fail**');
  return `| ${r.id} | ${r.kind} | ${LAYERS.map(cell).join(' | ')} | ${r.firstCatch ? `${r.firstCatch.layer} (${r.firstCatch.cumulativeSeconds}s)` : '**escaped**'} | ${r.consumerCaught ? 'yes' : 'no'} |`;
});
const n = breaks.length;
const by = (pred) => breaks.filter(pred).length;
const summary = `# Contract break baseline, ${stamp}

Commit: ${execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT }).toString().trim()}

| Metric | Value |
|---|---|
| Cases | ${n} |
| Caught by typecheck | ${by((r) => r.firstCatch?.layer === 'typecheck')} |
| Caught first by provider unit tests | ${by((r) => r.firstCatch?.layer === 'provider-unit')} |
| Caught first by consumer unit tests | ${by((r) => r.firstCatch?.layer === 'consumer-unit')} |
| Caught first by integration | ${by((r) => r.firstCatch?.layer === 'integration')} |
| Escaped all layers | ${by((r) => !r.firstCatch)} |
| Caught by any consumer check | ${by((r) => r.consumerCaught)} |

| Case | Kind | ${LAYERS.join(' | ')} | First catch (cumulative s) | Consumer caught |
|---|---|${LAYERS.map(() => '---').join('|')}|---|---|
${rows.join('\n')}

Control run (no edits) layer times: ${LAYERS.map((l) => `${l} ${control.layers[l].seconds}s`).join(', ')}.
`;
writeFileSync(join(OUT, 'summary.md'), summary);
console.log(`\n${summary}`);
