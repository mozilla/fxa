/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Rule } from 'eslint';
import type { AstNode } from '../util/ast.ts';
import { ZOD_ROUTES } from '../zod-routes.ts';

// Keyed with each route param as '{}', to match any template expression.
const ROUTES_WITH_DTO = new Map(
  Object.keys(ZOD_ROUTES)
    .filter((route) => ZOD_ROUTES[route])
    .map((route) => [route.replace(/\{[^}]+\}/g, '{}'), route])
);

const HELPER = /^(session|jwt)(Get|Post|Put|Delete|Patch)$/;

function staticPath(node: AstNode) {
  let path: string;
  if (node && node.type === 'Literal' && typeof node.value === 'string') {
    path = node.value;
  } else if (node && node.type === 'TemplateLiteral') {
    path = node.quasis.map((q: AstNode) => q.value.cooked).join('{}');
  } else {
    return null;
  }
  return path.split('?')[0];
}

// 'GET /account' for this.request('GET', '/account') or this.sessionGet('/account').
function routeOf(call: AstNode) {
  const callee = call.callee;
  if (
    callee.type !== 'MemberExpression' ||
    callee.object.type !== 'ThisExpression'
  ) {
    return null;
  }
  const name = callee.property.name;
  const helper = HELPER.exec(name);
  let method;
  let path;
  if ((name === 'request' || name === 'authedRequest') && call.arguments[0]) {
    method = call.arguments[0].value;
    path = staticPath(call.arguments[1]);
  } else if (helper) {
    method = helper[2].toUpperCase();
    path = staticPath(call.arguments[0]);
  }
  return typeof method === 'string' && path ? `${method} ${path}` : null;
}

// The T of a Promise<T> annotation, or the annotation itself.
function unwrapPromise(type: AstNode) {
  // typeParameters is the name before @typescript-eslint v6.
  const args = type && (type.typeArguments || type.typeParameters);
  const isPromise =
    args && type.type === 'TSTypeReference' && type.typeName.name === 'Promise';
  return isPromise ? args.params[0] : type || null;
}

// The annotated type that receives the response, or null.
function receivingType(call: AstNode) {
  let node = call.parent.type === 'AwaitExpression' ? call.parent : call;
  const parent = node.parent;
  if (parent.type === 'VariableDeclarator') {
    return unwrapPromise(
      parent.id.typeAnnotation && parent.id.typeAnnotation.typeAnnotation
    );
  }
  const isArrowBody =
    parent.type === 'ArrowFunctionExpression' && parent.body === node;
  if (!isArrowBody && parent.type !== 'ReturnStatement') return null;
  for (node = parent; node; node = node.parent) {
    if (node.type.includes('Function')) {
      return unwrapPromise(node.returnType && node.returnType.typeAnnotation);
    }
  }
  return null;
}

export default {
  create(context) {
    // Interfaces and object type aliases declared in this file.
    const handWritten = new Set<string>();
    const responses: Array<{ route: string; type: AstNode }> = [];
    const isHandWritten = (type: AstNode): boolean =>
      type.type === 'TSTypeLiteral' ||
      (type.type === 'TSArrayType' && isHandWritten(type.elementType)) ||
      (type.type === 'TSTypeReference' && handWritten.has(type.typeName.name));

    return {
      TSInterfaceDeclaration(node: AstNode) {
        handWritten.add(node.id.name);
      },
      TSTypeAliasDeclaration(node: AstNode) {
        if (node.typeAnnotation.type === 'TSTypeLiteral') {
          handWritten.add(node.id.name);
        }
      },
      CallExpression(node) {
        const route = ROUTES_WITH_DTO.get(routeOf(node) ?? '');
        const type = route && receivingType(node);
        if (type) responses.push({ route, type });
      },
      // At the end, so types declared below their use are known.
      'Program:exit'() {
        for (const { route, type } of responses) {
          if (isHandWritten(type)) {
            context.report({
              node: type,
              message: `${route} has a response DTO: use its type from @fxa/accounts/dto, not a hand-written type.`,
            });
          }
        }
      },
    };
  },
} satisfies Rule.RuleModule;
