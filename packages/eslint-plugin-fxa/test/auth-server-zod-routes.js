/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

'use strict';

const RuleTester = require('eslint').RuleTester;
const rule = require('../lib/rules/auth-server-zod-routes');

const ruleTester = new RuleTester({ parserOptions: { ecmaVersion: 2022 } });

const joiError = {
  message:
    'GET /jwks is an in-scope route: use zodValidator() with a DTO from @fxa/accounts/dto, not a Joi schema.',
};

ruleTester.run('auth-server-zod-routes', rule, {
  valid: [
    `({ method: 'GET', path: '/jwks', config: { response: { schema: zodValidator(s) } } })`,
    // A const that holds a Zod validator.
    `const r = zodValidator(s);
     ({ method: 'GET', path: '/jwks', config: { response: { schema: r } } })`,
    // Out of scope: stays on Joi.
    `({ method: 'POST', path: '/newsletters', config: { validate: { payload: isA.object() } } })`,
    // Allow list: no schema on purpose.
    `({ method: 'GET', path: '/authorization', config: { handler() {} } })`,
    // A const that holds the response object.
    `const response = { schema: zodValidator(s) };
     ({ method: 'GET', path: '/jwks', config: { response } })`,
  ],
  invalid: [
    {
      code: `({ method: 'GET', path: '/jwks', config: { response: { schema: isA.object() } } })`,
      errors: [joiError],
    },
    {
      code: `const r = isA.object();
        ({ method: 'GET', path: '/jwks', options: { response: { schema: r } } })`,
      errors: [joiError],
    },
    {
      code: `let r = zodValidator(s);
        r = isA.object();
        ({ method: 'GET', path: '/jwks', config: { response: { schema: r } } })`,
      errors: [joiError],
    },
    {
      code: `({ method: 'GET', path: '/jwks', config: { response: { schema: zodValidator(s), status: { 200: isA.object() } } } })`,
      errors: [joiError],
    },
    {
      code: `({ method: 'GET', path: '/jwks', config: { handler() {} } })`,
      errors: [
        {
          message:
            'GET /jwks is an in-scope route with no schema. Add a Zod schema, or add the route to NO_SCHEMA_ROUTES in eslint-plugin-fxa/lib/zod-routes.js with a reason.',
        },
        {
          message:
            'Set GET /jwks to false in eslint-plugin-fxa/lib/zod-routes.js: the value tells if the route has a response DTO.',
        },
      ],
    },
    {
      code: `({ method: 'POST', path: '/session/destroy', config: { response: { schema: zodValidator(s) } } })`,
      errors: [
        {
          message:
            'Set POST /session/destroy to true in eslint-plugin-fxa/lib/zod-routes.js: the value tells if the route has a response DTO.',
        },
      ],
    },
  ],
});
