/**
 * Borrowed from https://github.com/lo1tuma/eslint-plugin-mocha/tree/master/lib
 *
 * We cannot directly depend on that package due to lack of support for that in
  ESLint: https://github.com/eslint/rfcs/pull/5
 */

// Rules see nodes from several parsers, and no single AST type covers them.
export type AstNode = any;

export function getPropertyName(property: AstNode) {
  return property.name || property.value;
}

export function getNodeName(node: AstNode): string {
  if (node.type === 'MemberExpression') {
    return `${getNodeName(node.object)}.${getPropertyName(node.property)}`;
  }
  return node.name;
}
