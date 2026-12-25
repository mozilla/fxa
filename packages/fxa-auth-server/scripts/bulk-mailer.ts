#!/usr/bin/env node

/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/*
 * If you want to use this script, for example, to send an email to a group of
 * people who just got their accounts reset (with the must-reset.ts script)
 * try:
 *
 *   node scripts/bulk-mailer.ts --input ./input.json --method sendPasswordChangeRequiredEmail
 *
 * And when you're ready to actually send, add `--send`.  It's critical the
 * json file ends in .json and is actual json.  The input of this script comes
 * from the output of `dump-users.ts` (because we need the locale in addition
 * to the email).
 */

// HACK: Prevent config falling over due to missing secrets
(process.env as Record<string, string>).NODE_ENV = 'dev';

const { program } = require('commander');
const path = require('path');

program
  .option(
    '-b, --batchsize [size]',
    'Number of emails to send in a batch. Defaults to 10',
    parseInt
  )
  .option(
    '-d, --delay [seconds]',
    'Delay in seconds between batches. Defaults to 5',
    parseInt
  )
  .option('-i, --input <filename>', 'JSON user input file. Must end in .json.')
  .option('-m, --method <method>', 'Sender method to call')
  .option('-v, --verbose', 'Verbose logging')
  .option('-w, --write [directory]', 'Directory where emails should be stored')
  .option('--send', 'Send emails, for real. *** THIS REALLY SENDS ***')
  .parse(process.argv);
const options = program.opts();

const BATCH_DELAY_MS =
  typeof options.delay === 'undefined' ? 5000 : options.delay * 1000;
const BATCH_SIZE = options.batchsize || 10;

const requiredOptions = ['input', 'method'];

requiredOptions.forEach(checkRequiredOption);

// Loading the bulk-mailer is slow, only do
// so after checking all the required options.
const bulkMailer = require('./bulk-mailer/index');

bulkMailer(
  path.resolve(options.input),
  options.method,
  BATCH_SIZE,
  BATCH_DELAY_MS,
  options.send,
  options.write,
  options.verbose
).then(
  () => {
    console.log('done');
    process.exit(0);
  },
  (err) => {
    if (/InvalidMethodName/.test(err.message)) {
      console.error(options.method, 'is not a valid method. Can be one of:\n');
      console.error(` * ${err.validNames.sort().join('\n * ')}`);
    } else {
      console.error('Error', String(err));
    }
    process.exit(1);
  }
);

function checkRequiredOption(optionName) {
  if (!options[optionName]) {
    console.error(`--${optionName} is required`);
    process.exit(1);
  }
}

// Gives the file module scope.
export {};
