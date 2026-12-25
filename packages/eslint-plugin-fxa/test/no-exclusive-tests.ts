/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { RuleTester } from 'eslint';
import rule from '../lib/rules/no-exclusive-tests.ts';

const ruleTester = new RuleTester();

const fromError = {
  message: 'Unexpected exclusive mocha test.',
};

ruleTester.run('no-exclusive-tests', rule, {
  valid: [`it('test', function() { });`],
  invalid: [
    {
      code: `it.only('test', function() { });`,
      errors: [fromError],
    },
    {
      // Computed access reaches the property name by `value`, not `name`.
      code: `it['only']('test', function() { });`,
      errors: [fromError],
    },
  ],
});
