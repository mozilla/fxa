/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * Maps rate-limit actions to the auth-server routes that check them.
 *
 * The generated file only feeds the admin panel's Rate Limit Rules page. It
 * does not affect rate limiting itself.
 *
 * Finds every `customs.check*(…, 'action')` call, walks up to the enclosing
 * function, and follows callers until it reaches a hapi route definition
 * (`{ method, path, handler }`).
 *
 *   node -r ts-node/register/transpile-only -r tsconfig-paths/register \
 *     src/scripts/generate-rate-limit-routes.ts [--check]
 *
 * `--check` exits 1 if the checked-in file is stale instead of writing it.
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { Node, Project, SyntaxKind, type CallExpression } from 'ts-morph';

/** Position of the `action` argument for each customs method. */
const ACTION_ARG: Record<string, number> = {
  check: 2,
  checkAuthenticated: 3,
  checkIpOnly: 1,
  checkToken: 1,
  checkPhone: 3,
};

const MAX_DEPTH = 5;

export type ActionRoutes = {
  /** action -> "METHOD /path" for actions written as string literals. */
  actions: Record<string, string[]>;
  /** Actions built as `${prefix}${runtime value}`; prefix -> routes. */
  actionPrefixes: Record<string, string[]>;
  /** Actions checked outside any route handler (e.g. inside customs.js). */
  internal: string[];
  /** Files with a customs check whose action could not be determined. */
  unresolved: string[];
};

type ActionValues = { values: string[]; prefixes: string[] };

export function collectActionRoutes(
  project: Project,
  repoRoot: string
): ActionRoutes {
  const rel = (n: Node) =>
    n.getSourceFile().getFilePath().replace(`${repoRoot}/`, '');

  function literalText(n: Node | undefined): string | undefined {
    if (!n) {
      return undefined;
    }
    if (Node.isStringLiteral(n) || Node.isNoSubstitutionTemplateLiteral(n)) {
      return n.getLiteralText();
    }
    // `const action = 'x'`, possibly imported from another file.
    if (Node.isIdentifier(n)) {
      const sym = n.getSymbol();
      const decl = (sym?.getAliasedSymbol() ?? sym)?.getValueDeclaration();
      if (decl && Node.isVariableDeclaration(decl)) {
        return literalText(decl.getInitializer());
      }
    }
    return undefined;
  }

  function actionValues(arg: Node | undefined): ActionValues | undefined {
    if (!arg) {
      return undefined;
    }
    if (Node.isConditionalExpression(arg)) {
      const a = actionValues(arg.getWhenTrue());
      const b = actionValues(arg.getWhenFalse());
      return a && b
        ? {
            values: [...a.values, ...b.values],
            prefixes: [...a.prefixes, ...b.prefixes],
          }
        : undefined;
    }
    if (Node.isTemplateExpression(arg)) {
      const head = arg.getHead().getLiteralText();
      return head ? { values: [], prefixes: [head] } : undefined;
    }
    const v = literalText(arg);
    return v ? { values: [v], prefixes: [] } : undefined;
  }

  function prop(obj: Node, name: string) {
    if (!Node.isObjectLiteralExpression(obj)) {
      return undefined;
    }
    const p = obj.getProperty(name);
    return p && Node.isPropertyAssignment(p) ? p.getInitializer() : undefined;
  }

  /** If `fn` is a route's `handler`, return its "METHOD path" strings. */
  function routeOf(fn: Node): string[] | undefined {
    const parent = fn.getParent();
    let obj: Node | undefined;
    if (Node.isPropertyAssignment(parent) && parent.getName() === 'handler') {
      obj = parent.getParent();
    } else if (Node.isMethodDeclaration(fn) && fn.getName() === 'handler') {
      obj = parent;
    } else {
      return undefined;
    }
    // hapi also accepts `handler` inside `config` / `options`.
    const holder = obj?.getParent();
    if (
      Node.isPropertyAssignment(holder) &&
      ['config', 'options'].includes(holder.getName())
    ) {
      obj = holder.getParent();
    }
    if (!obj) {
      return undefined;
    }
    const path = literalText(prop(obj, 'path'));
    const method = prop(obj, 'method');
    if (!path || !method) {
      return undefined;
    }
    const methods = Node.isArrayLiteralExpression(method)
      ? method.getElements().map(literalText)
      : [literalText(method)];
    return methods.filter(Boolean).map((m) => `${m} ${path}`);
  }

  function isFunctionLike(n: Node) {
    return (
      Node.isFunctionDeclaration(n) ||
      Node.isFunctionExpression(n) ||
      Node.isArrowFunction(n) ||
      Node.isMethodDeclaration(n)
    );
  }

  /** The declaration other code would reference to call `fn`, if it is named. */
  function nameableTarget(fn: Node) {
    if (Node.isMethodDeclaration(fn) || Node.isFunctionDeclaration(fn)) {
      return fn.getName() === 'handler' ? undefined : fn;
    }
    const p = fn.getParent();
    if (Node.isVariableDeclaration(p)) {
      return p;
    }
    if (Node.isPropertyAssignment(p) && p.getName() !== 'handler') {
      return p;
    }
    return undefined;
  }

  function referencesTo(target: Node): Node[] {
    if (
      !(
        Node.isMethodDeclaration(target) ||
        Node.isFunctionDeclaration(target) ||
        Node.isVariableDeclaration(target) ||
        Node.isPropertyAssignment(target)
      )
    ) {
      return [];
    }
    const refs = target.findReferencesAsNodes();
    if (refs.length) {
      return refs;
    }
    // Untyped JS receivers have no type info, so fall back to matching by member name
    // across all route files. This can over-match a common name.
    if (
      !(Node.isMethodDeclaration(target) || Node.isPropertyAssignment(target))
    ) {
      return [];
    }
    const name = target.getName();
    return project
      .getSourceFiles()
      .flatMap((sf) =>
        sf.getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)
      )
      .filter((pe) => pe.getName() === name)
      .map((pe) => pe.getNameNode());
  }

  function routesFromCallers(
    fn: Node,
    target: Node,
    seen: Set<Node>,
    depth: number
  ): string[] | undefined {
    if (seen.has(fn)) {
      return undefined;
    }
    seen.add(fn);

    const routes: string[] = [];
    for (const ref of referencesTo(target)) {
      const isOwnDeclaration =
        ref.getParent() === fn || ref.getParent() === fn.getParent();
      if (isOwnDeclaration) {
        continue;
      }
      routes.push(...(routesFor(ref, seen, depth + 1) ?? []));
    }
    return routes.length ? routes : undefined;
  }

  function routesFor(
    node: Node,
    seen = new Set<Node>(),
    depth = 0
  ): string[] | undefined {
    if (depth > MAX_DEPTH) {
      return undefined;
    }

    // A reference used directly as `handler: fn` or `handler: obj.fn`.
    const parent = node.getParent();
    const isMemberName =
      Node.isPropertyAccessExpression(parent) && parent.getNameNode() === node;
    const directRoutes = routeOf(isMemberName ? parent : node);
    if (directRoutes) {
      return directRoutes;
    }

    // Otherwise climb to the enclosing function: it is either a route handler,
    // or a named function whose callers we follow.
    let ancestor = parent;
    while (ancestor) {
      if (isFunctionLike(ancestor)) {
        const handlerRoutes = routeOf(ancestor);
        if (handlerRoutes) {
          return handlerRoutes;
        }
        const target = nameableTarget(ancestor);
        if (target) {
          return routesFromCallers(ancestor, target, seen, depth);
        }
      }
      ancestor = ancestor.getParent();
    }
    return undefined;
  }

  const actions: Record<string, Set<string>> = {};
  const prefixes: Record<string, Set<string>> = {};
  const internal = new Set<string>();
  const unresolved = new Set<string>();

  function record(call: CallExpression, argIdx: number) {
    const found = actionValues(call.getArguments()[argIdx]);
    if (!found) {
      unresolved.add(rel(call));
      return;
    }
    // Checks made by shared infrastructure apply to every route, so they are not mapped to any.
    if (/\/(customs|server)\.js$/.test(call.getSourceFile().getFilePath())) {
      found.values.forEach((v) => internal.add(v));
      return;
    }
    const routes = routesFor(call);
    if (!routes) {
      unresolved.add(rel(call));
      return;
    }
    for (const v of found.values) {
      actions[v] ??= new Set();
      routes.forEach((r) => actions[v].add(r));
    }
    for (const p of found.prefixes) {
      prefixes[p] ??= new Set();
      routes.forEach((r) => prefixes[p].add(r));
    }
  }

  for (const sf of project.getSourceFiles()) {
    for (const call of sf.getDescendantsOfKind(SyntaxKind.CallExpression)) {
      const callee = call.getExpression();
      if (!Node.isPropertyAccessExpression(callee)) {
        continue;
      }
      const method = callee.getName();
      const recv = callee.getExpression().getText();
      if (
        (recv === 'customs' || recv === 'this.customs') &&
        method in ACTION_ARG
      ) {
        record(call, ACTION_ARG[method]);
      } else if (recv === 'this.rateLimit' && method === 'check') {
        // customs.js calls the rate-limit library directly.
        record(call, 0);
      }
    }
  }

  const sorted = (o: Record<string, Set<string>>) =>
    Object.fromEntries(
      Object.keys(o)
        .sort()
        .map((k) => [k, [...o[k]].sort()])
    );
  return {
    actions: sorted(actions),
    actionPrefixes: sorted(prefixes),
    internal: [...internal].sort(),
    unresolved: [...unresolved].sort(),
  };
}

export function renderActionRoutes(result: ActionRoutes) {
  return (
    JSON.stringify(
      {
        note: 'Generated by src/scripts/generate-rate-limit-routes.ts. Do not edit.',
        actions: result.actions,
        actionPrefixes: result.actionPrefixes,
        internal: result.internal,
        unresolved: {
          comment:
            "These are customs checks that could not be resolved by static analysis, and won't show in the admin panel.",
          files: result.unresolved,
        },
      },
      null,
      2
    ) + '\n'
  );
}

/** Scans auth-server and returns the rendered JSON. Shared by the CLI and the drift test. */
export function generateFromAuthServer(repo: string) {
  const authLib = resolve(repo, 'packages/fxa-auth-server/lib');
  const project = new Project({
    compilerOptions: { allowJs: true, checkJs: false, noEmit: true },
    skipAddingFilesFromTsConfig: true,
  });
  project.addSourceFilesAtPaths([
    `${authLib}/routes/**/*.{ts,js}`,
    `${authLib}/customs.js`,
    `${authLib}/server.js`,
    `!${authLib}/**/*.spec.ts`,
    `!${authLib}/**/*.test.*`,
  ]);
  return renderActionRoutes(collectActionRoutes(project, repo));
}

/** Compares parsed JSON, so reformatting the checked-in file doesn't count as drift. */
export function sameContent(a: string, b: string) {
  try {
    return JSON.stringify(JSON.parse(a)) === JSON.stringify(JSON.parse(b));
  } catch {
    return false;
  }
}

export const ACTION_ROUTES_FILE = resolve(
  __dirname,
  '../rest/rate-limiting/action-routes.generated.json'
);

if (require.main === module) {
  const json = generateFromAuthServer(resolve(__dirname, '../../../..'));
  if (process.argv.includes('--check')) {
    const current = existsSync(ACTION_ROUTES_FILE)
      ? readFileSync(ACTION_ROUTES_FILE, 'utf8')
      : '';
    if (!sameContent(current, json)) {
      console.error(
        'action-routes.generated.json is stale. Run: yarn generate-rate-limit-routes (in packages/fxa-admin-server)'
      );
      process.exit(1);
    }
    console.log('action-routes.generated.json is up to date');
  } else {
    writeFileSync(ACTION_ROUTES_FILE, json);
    console.log('wrote action-routes.generated.json');
  }
}
