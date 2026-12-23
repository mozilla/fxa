/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { parseConfigRules } from '@fxa/accounts/rate-limit';
import type { RateLimitRulesResponse } from '../../types';

export type ActionRouteMap = {
  actions: Record<string, string[]>;
  actionPrefixes: Record<string, string[]>;
  internal: string[];
};

export function buildRulesView(
  rulesText: string,
  map: ActionRouteMap
): RateLimitRulesResponse {
  const parsed = parseConfigRules(rulesText);

  const routesFor = (action: string) => {
    if (map.actions[action]) return map.actions[action];
    const prefix = Object.keys(map.actionPrefixes)
      .filter((p) => action.startsWith(p))
      .sort((a, b) => b.length - a.length)[0];
    return prefix ? map.actionPrefixes[prefix] : [];
  };

  return {
    rulesConfigured: Object.keys(parsed).length > 0,
    hasDefaultRule: 'default' in parsed,
    rules: Object.entries(parsed).map(([action, rules]) => ({
      action,
      routes: routesFor(action),
      checkedInternally: map.internal.includes(action),
      rules,
    })),
    withoutRule: [
      ...Object.entries(map.actions),
      ...map.internal
        .filter((action) => !(action in map.actions))
        .map((action): [string, string[]] => [action, []]),
    ]
      .filter(([action]) => !(action in parsed))
      .map(([action, routes]) => ({ action, routes })),
  };
}
