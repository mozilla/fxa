/*
Borrowed from https://github.com/lo1tuma/eslint-plugin-mocha/tree/master/lib
We cannot directly depend on that package due to lack of support for that in ESLint: https://github.com/eslint/rfcs/pull/5
*/
import type { Rule } from 'eslint';
import { getAdditionalTestFunctions } from '../util/settings.ts';
import * as astUtils from '../util/ast.ts';

// ESLint 8 still accepts a rule that is a function, but its types do not.
const rule = function (context: Rule.RuleContext): Rule.RuleListener {
  let mochaTestFunctions = [
    'it',
    'describe',
    'suite',
    'test',
    'context',
    'specify',
  ];
  const settings = context.settings;
  const additionalTestFunctions = getAdditionalTestFunctions(settings);

  mochaTestFunctions = mochaTestFunctions.concat(additionalTestFunctions);

  function matchesMochaTestFunction(object: astUtils.AstNode) {
    const name = astUtils.getNodeName(object);

    return mochaTestFunctions.indexOf(name) !== -1;
  }

  function isPropertyNamedOnly(property: astUtils.AstNode) {
    return property && astUtils.getPropertyName(property) === 'only';
  }

  function isCallToMochasOnlyFunction(callee: astUtils.AstNode) {
    return (
      callee.type === 'MemberExpression' &&
      matchesMochaTestFunction(callee.object) &&
      isPropertyNamedOnly(callee.property)
    );
  }

  return {
    CallExpression(node) {
      const callee: astUtils.AstNode = node.callee;

      if (callee && isCallToMochasOnlyFunction(callee)) {
        context.report({
          node: callee.property,
          message: 'Unexpected exclusive mocha test.',
        });
      }
    },
  };
};

rule.schema = [
  {
    type: 'object',
    properties: {
      additionalTestFunctions: {
        type: 'array',
        items: {
          type: 'string',
        },
        minItems: 1,
        uniqueItems: true,
      },
    },
  },
];

export default rule as unknown as Rule.RuleModule;
