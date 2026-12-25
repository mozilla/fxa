/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { createRequire } from 'module';
import { RuleTester } from 'eslint';
import rule from '../lib/rules/auth-client-dto-types.ts';

const ruleTester = new RuleTester({
  parser: createRequire(import.meta.url).resolve('@typescript-eslint/parser'),
});

const keysError = {
  message:
    'GET /account/keys has a response DTO: use its type from @fxa/accounts/dto, not a hand-written type.',
};

ruleTester.run('auth-client-dto-types', rule, {
  valid: [
    `class C {
      async keys(): Promise<AccountKeysResponse> {
        return this.sessionGet('/account/keys', token);
      }
    }`,
    // Client-side data built from the DTO response.
    `class C {
      async emails(): Promise<{ primary: string }> {
        const result: AccountEmailsResponse = await this.sessionGet('/account/emails', token);
        return { primary: result.primaryEmail };
      }
    }`,
    // No response DTO for this route.
    `class C {
      async status(): Promise<{ exists: boolean }> {
        return this.request('GET', \`/account/status?uid=\${uid}\`);
      }
    }`,
  ],
  invalid: [
    {
      code: `class C {
        async keys(): Promise<{ bundle: string }> {
          return this.request('GET', '/account/keys');
        }
      }`,
      errors: [keysError],
    },
    {
      code: `class C {
        async keys(): Promise<{ bundle: string }> {
          return this.authedRequest('GET', '/account/keys', token, kind, null, headers);
        }
      }`,
      errors: [keysError],
    },
    {
      code: `class C {
        async keys() {
          const result: Keys = await this.sessionGet('/account/keys', token);
          return result;
        }
      }
      interface Keys { bundle: string }`,
      errors: [keysError],
    },
    {
      code: `class C {
        async wrap(): Promise<Wrap> {
          return this.jwtGet(\`/passkey/wraps/\${encodeURIComponent(id)}\`, jwt);
        }
      }
      type Wrap = { createdAt: number };`,
      errors: [
        {
          message:
            'GET /passkey/wraps/{credentialId} has a response DTO: use its type from @fxa/accounts/dto, not a hand-written type.',
        },
      ],
    },
    {
      code: `class C {
        keys() {
          const result: Promise<{ bundle: string }> = this.sessionGet('/account/keys', token);
          return result;
        }
      }`,
      errors: [keysError],
    },
    {
      code: `class C {
        async keys(): Promise<Keys[]> {
          return this.sessionGet('/account/keys', token);
        }
      }
      interface Keys { bundle: string }`,
      errors: [keysError],
    },
    {
      code: `class C {
        keys = async (): Promise<{ bundle: string }> =>
          this.sessionGet('/account/keys', token);
      }`,
      errors: [keysError],
    },
  ],
});
