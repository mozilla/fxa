import type { Rule } from 'eslint';
import type { AstNode } from '../util/ast.ts';

export default {
  create: function (context) {
    return {
      CallExpression(node) {
        const callee: AstNode = node.callee;
        if (
          callee.type === 'MemberExpression' &&
          callee.object.name === 'test' &&
          callee.property.name === 'slow'
        ) {
          context.report({
            node,
            message:
              'Avoid using test.slow() in your test, change the default timeout.',
          });
        }
      },
    };
  },
} satisfies Rule.RuleModule;
