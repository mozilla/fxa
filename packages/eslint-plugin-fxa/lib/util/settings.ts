/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Rule } from 'eslint';

function settingFor(propertyName: string) {
  return function (settings: Rule.RuleContext['settings']): string[] {
    const value = settings[`mocha/${propertyName}`];
    const mochaSettings = settings.mocha || {};

    return value || mochaSettings[propertyName] || [];
  };
}

export const getAdditionalTestFunctions = settingFor('additionalTestFunctions');
export const additionalSuiteNames = settingFor('additionalSuiteNames');
export const getAdditionalXFunctions = settingFor('additionalXFunctions');
