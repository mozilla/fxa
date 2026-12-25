/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Rule } from 'eslint';
import { ZOD_ROUTES, NO_SCHEMA_ROUTES } from '../zod-routes.ts';
import type { AstNode } from '../util/ast.ts';
import { resolveInit } from '../util/scope.ts';

const VALIDATE_KEYS = ['headers', 'params', 'query', 'payload', 'state'];

function property(node: AstNode, name: string): AstNode {
  if (!node || node.type !== 'ObjectExpression') return undefined;
  const prop = node.properties.find(
    (p: AstNode) =>
      p.type === 'Property' && (p.key.name || p.key.value) === name
  );
  return prop && prop.value;
}

function staticString(node: AstNode): string | null {
  if (!node) return null;
  if (node.type === 'Literal' && typeof node.value === 'string') {
    return node.value;
  }
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) {
    return node.quasis[0].value.cooked;
  }
  return null;
}

// zodValidator() and zodClientAuthPayloadValidator(), inline or via a const.
function isZodSchema(context: Rule.RuleContext, node: AstNode) {
  const value =
    node.type === 'Identifier' ? resolveInit(context, node, true) : node;
  return (
    !!value &&
    value.type === 'CallExpression' &&
    value.callee.type === 'Identifier' &&
    value.callee.name.startsWith('zod')
  );
}

export default {
  create(context) {
    return {
      ObjectExpression(node) {
        const method = staticString(property(node, 'method'));
        const path = staticString(property(node, 'path'));
        if (!method || !path) return;
        const route = `${method.toUpperCase()} ${path}`;
        if (!(route in ZOD_ROUTES) && !(route in NO_SCHEMA_ROUTES)) return;

        const config = property(node, 'config') || property(node, 'options');
        const validate = property(config, 'validate');
        let response = property(config, 'response');
        if (response && response.type === 'Identifier') {
          response = resolveInit(context, response, true);
        }
        const responseSchema = property(response, 'schema');
        const status = property(response, 'status');
        const statusSchemas =
          status && status.type === 'ObjectExpression'
            ? status.properties.map((p: AstNode) => p.value)
            : [];
        const schemas = VALIDATE_KEYS.map((key) => property(validate, key))
          .concat(responseSchema, statusSchemas)
          .filter(Boolean);

        for (const schema of schemas) {
          if (!isZodSchema(context, schema)) {
            context.report({
              node: schema,
              message: `${route} is an in-scope route: use zodValidator() with a DTO from @fxa/accounts/dto, not a Joi schema.`,
            });
          }
        }
        if (schemas.length === 0 && !(route in NO_SCHEMA_ROUTES)) {
          context.report({
            node,
            message: `${route} is an in-scope route with no schema. Add a Zod schema, or add the route to NO_SCHEMA_ROUTES in eslint-plugin-fxa/lib/zod-routes.ts with a reason.`,
          });
        }
        const hasResponse = !!responseSchema;
        if (route in ZOD_ROUTES && ZOD_ROUTES[route] !== hasResponse) {
          context.report({
            node,
            message: `Set ${route} to ${hasResponse} in eslint-plugin-fxa/lib/zod-routes.ts: the value tells if the route has a response DTO.`,
          });
        }
      },
    };
  },
} satisfies Rule.RuleModule;
