/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Rule } from 'eslint';
import type { AstNode } from '../util/ast.ts';
import { resolveInit } from '../util/scope.ts';

const SERVERS = ['auth', 'oauth', 'profile'];

function propertyName(node: AstNode) {
  return node.computed ? node.property.value : node.property.name;
}

// Matches `<x>.servers.auth.url`, also through `?.` and local consts.
function targetsServer(
  context: Rule.RuleContext,
  node: AstNode,
  seen = new Set<AstNode>()
): boolean {
  // `var u = u || x` is valid, so guard against a loop.
  if (!node || seen.has(node)) return false;
  seen.add(node);
  switch (node.type) {
    case 'ChainExpression':
      return targetsServer(context, node.expression, seen);
    case 'MemberExpression': {
      const server = node.object;
      if (
        propertyName(node) === 'url' &&
        server.type === 'MemberExpression' &&
        SERVERS.includes(propertyName(server)) &&
        server.object.type === 'MemberExpression' &&
        propertyName(server.object) === 'servers'
      ) {
        return true;
      }
      return targetsServer(context, node.object, seen);
    }
    case 'Identifier':
      return targetsServer(context, resolveInit(context, node, true), seen);
    case 'TemplateLiteral':
      // A relative path is same-origin, whatever its query holds.
      if (/^\/[^/]/.test(node.quasis[0].value.cooked)) return false;
      return node.expressions.some((e: AstNode) =>
        targetsServer(context, e, seen)
      );
    case 'ConditionalExpression':
      return (
        targetsServer(context, node.consequent, seen) ||
        targetsServer(context, node.alternate, seen)
      );
    case 'BinaryExpression':
    case 'LogicalExpression':
      return (
        targetsServer(context, node.left, seen) ||
        targetsServer(context, node.right, seen)
      );
    case 'NewExpression':
    case 'CallExpression':
      return [node.callee, ...node.arguments].some((n) =>
        targetsServer(context, n, seen)
      );
    default:
      return false;
  }
}

export default {
  create(context) {
    return {
      CallExpression(node) {
        const callee: AstNode = node.callee;
        const isFetch =
          (callee.type === 'Identifier' && callee.name === 'fetch') ||
          (callee.type === 'MemberExpression' &&
            ['window', 'globalThis'].includes(callee.object.name) &&
            propertyName(callee) === 'fetch');
        if (isFetch && targetsServer(context, node.arguments[0])) {
          context.report({
            node,
            message:
              'Use typedFetch() from src/lib/typed-fetch.ts for auth-server and profile-server calls, not a raw fetch().',
          });
        }
      },
    };
  },
} satisfies Rule.RuleModule;
