/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { Project } from 'ts-morph';
import {
  ACTION_ROUTES_FILE,
  collectActionRoutes,
  generateFromAuthServer,
} from './generate-rate-limit-routes';

function collect(files: Record<string, string>) {
  const project = new Project({
    useInMemoryFileSystem: true,
    compilerOptions: { allowJs: true },
  });
  for (const [name, text] of Object.entries(files)) {
    project.createSourceFile(`/repo/${name}`, text);
  }
  return collectActionRoutes(project, '/repo');
}

describe('collectActionRoutes', () => {
  it('maps a check inside an inline handler to its route', () => {
    const result = collect({
      'routes/a.js': `
        module.exports = (customs) => [{
          method: 'POST',
          path: '/a',
          handler: async function (request) {
            await customs.check(request, 'e@example.com', 'actionA');
          },
        }];`,
    });

    expect(result.actions).toEqual({ actionA: ['POST /a'] });
  });

  it('reads method and path when handler is nested in config', () => {
    const result = collect({
      'routes/a.js': `
        module.exports = (customs) => ({
          method: 'POST',
          path: '/nested',
          config: {
            handler: async function (req) {
              await customs.checkIpOnly(req, 'actionNested');
            },
          },
        });`,
    });

    expect(result.actions).toEqual({ actionNested: ['POST /nested'] });
  });

  it('maps a handler written as a method shorthand', () => {
    const result = collect({
      'routes/a.js': `
        module.exports = (customs) => ({
          method: 'POST',
          path: '/shorthand',
          async handler(request) {
            await customs.checkAuthenticated(request, 'uid', 'e@example.com', 'actionShort');
          },
        });`,
    });

    expect(result.actions).toEqual({ actionShort: ['POST /shorthand'] });
  });

  it('follows a handler into the class method that performs the check', () => {
    const result = collect({
      'routes/a.ts': `
        class Handler {
          constructor(private customs: any) {}
          async doThing(request: any) {
            await this.customs.check(request, 'e', 'actionClass');
          }
        }
        export const routes = (customs: any) => {
          const h = new Handler(customs);
          return [{ method: 'POST', path: '/class', handler: (r: any) => h.doThing(r) }];
        };`,
    });

    expect(result.actions).toEqual({ actionClass: ['POST /class'] });
  });

  it('attributes a check in a shared helper to every route that calls it', () => {
    const result = collect({
      'routes/a.ts': `
        const helper = async (customs: any, request: any) => {
          await customs.check(request, 'e', 'actionShared');
        };
        export const routes = (customs: any) => [
          { method: 'POST', path: '/one', handler: (r: any) => helper(customs, r) },
          { method: 'POST', path: '/two', handler: (r: any) => helper(customs, r) },
        ];`,
    });

    expect(result.actions).toEqual({
      actionShared: ['POST /one', 'POST /two'],
    });
  });

  it('resolves a ternary to both of its actions', () => {
    const result = collect({
      'routes/a.js': `
        module.exports = (customs) => ({
          method: 'POST',
          path: '/t',
          handler: async (req) => {
            await customs.check(req, 'e', req.x ? 'actionYes' : 'actionNo');
          },
        });`,
    });

    expect(result.actions).toEqual({
      actionYes: ['POST /t'],
      actionNo: ['POST /t'],
    });
  });

  it('resolves an action held in a const', () => {
    const result = collect({
      'routes/a.js': `
        const ACTION = 'actionConst';
        module.exports = (customs) => ({
          method: 'GET',
          path: '/c',
          handler: async (req) => { await customs.check(req, 'e', ACTION); },
        });`,
    });

    expect(result.actions).toEqual({ actionConst: ['GET /c'] });
  });

  it('records an action built from a template as a prefix', () => {
    const result = collect({
      'routes/a.ts': `
        export const routes = (customs: any) => ({
          method: 'POST',
          path: '/otp',
          handler: async (req: any) => {
            await customs.check(req, 'e', \`otpFor\${req.payload.kind}\`);
          },
        });`,
    });

    expect(result.actionPrefixes).toEqual({ otpFor: ['POST /otp'] });
    expect(result.actions).toEqual({});
  });

  it('lists a file whose action is a runtime value as unresolved', () => {
    const result = collect({
      'routes/a.js': `
        module.exports = (customs) => ({
          method: 'POST',
          path: '/d',
          handler: async (req) => { await customs.check(req, 'e', req.payload.action); },
        });`,
    });

    expect(result.unresolved).toEqual(['routes/a.js']);
    expect(result.actions).toEqual({});
  });

  it('lists a check that no route reaches as unresolved', () => {
    const result = collect({
      'routes/a.js': `
        async function orphan(customs, req) {
          await customs.check(req, 'e', 'actionOrphan');
        }
        module.exports = orphan;`,
    });

    expect(result.unresolved).toEqual(['routes/a.js']);
  });

  it('treats a check inside customs.js as internal, not tied to a route', () => {
    const result = collect({
      'customs.js': `
        class Client {
          async checkV2() { await this.rateLimit.check('unblockEmail', {}); }
        }`,
    });

    expect(result.internal).toEqual(['unblockEmail']);
    expect(result.actions).toEqual({});
  });

  it('ignores calls on receivers other than customs', () => {
    const result = collect({
      'routes/a.js': `
        module.exports = (other) => ({
          method: 'POST',
          path: '/o',
          handler: async (req) => { await other.check(req, 'e', 'notCustoms'); },
        });`,
    });

    expect(result.actions).toEqual({});
    expect(result.unresolved).toEqual([]);
  });
});

describe('checked-in action-routes.generated.json', () => {
  // Scans all of auth-server's routes, which takes several seconds.
  it('matches what the generator produces from auth-server #integration', () => {
    const generated = generateFromAuthServer(resolve(__dirname, '../../../..'));

    expect(JSON.parse(readFileSync(ACTION_ROUTES_FILE, 'utf8'))).toEqual(
      JSON.parse(generated)
    );
  }, 120_000);
});
