/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Rule, Scope } from 'eslint';
import type { AstNode } from './ast.ts';

// Initializer of the variable `id` refers to, or null. With `stable`, null if reassigned.
export function resolveInit(
  context: Rule.RuleContext,
  id: AstNode,
  stable = false
): AstNode {
  const sourceCode = context.sourceCode || context.getSourceCode();
  for (
    let scope: Scope.Scope | null = sourceCode.getScope(id);
    scope;
    scope = scope.upper
  ) {
    const variable = scope.set.get(id.name);
    if (variable) {
      const def = variable.defs[0];
      if (stable && variable.references.some((r) => r.isWrite() && !r.init)) {
        return null;
      }
      return (def && def.type === 'Variable' && def.node.init) || null;
    }
  }
  return null;
}
