/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { buildRulesView, ActionRouteMap } from './rules-view';

const RULE = (action: string, blockOn = 'ip') =>
  `${action} : ${blockOn} : 5 : 15 minutes : 30 minutes : block`;

const MAP: ActionRouteMap = {
  actions: {
    accountLogin: ['POST /account/login'],
    unchecked: ['POST /unchecked'],
  },
  actionPrefixes: {
    mfaOtpCodeRequestFor: ['POST /mfa/otp/request'],
    mfaOtpCodeRequestForPassword: ['POST /mfa/otp/request/password'],
  },
  internal: ['unblockEmail'],
};

describe('buildRulesView', () => {
  it('returns an empty view for empty rules text', () => {
    expect(buildRulesView('', MAP)).toEqual({
      rulesConfigured: false,
      hasDefaultRule: false,
      rules: [],
      withoutRule: [
        { action: 'accountLogin', routes: ['POST /account/login'] },
        { action: 'unchecked', routes: ['POST /unchecked'] },
        { action: 'unblockEmail', routes: [] },
      ],
    });
  });

  it.each([
    { text: RULE('accountLogin'), expected: false },
    { text: `${RULE('accountLogin')}\n${RULE('default')}`, expected: true },
  ])('sets hasDefaultRule to $expected', ({ text, expected }) => {
    expect(buildRulesView(text, MAP).hasDefaultRule).toBe(expected);
  });

  it('converts durations to seconds and keeps the policy', () => {
    const [entry] = buildRulesView(RULE('accountLogin', 'ip_email'), MAP).rules;

    expect(entry.rules).toEqual([
      {
        blockingOn: 'ip_email',
        maxAttempts: 5,
        windowDurationInSeconds: 900,
        blockDurationInSeconds: 1800,
        blockPolicy: 'block',
      },
    ]);
  });

  it('groups several rules for one action under a single entry', () => {
    const text = `${RULE('accountLogin', 'ip')}\n${RULE('accountLogin', 'email')}`;

    const { rules } = buildRulesView(text, MAP);

    expect(rules).toHaveLength(1);
    expect(rules[0].rules.map((r) => r.blockingOn)).toEqual(['ip', 'email']);
  });

  it.each([
    { action: 'accountLogin', routes: ['POST /account/login'] },
    { action: 'mfaOtpCodeRequestForEmail', routes: ['POST /mfa/otp/request'] },
    {
      action: 'mfaOtpCodeRequestForPassword',
      routes: ['POST /mfa/otp/request/password'],
    },
    { action: 'misspelledAction', routes: [] },
  ])('maps $action to $routes', ({ action, routes }) => {
    expect(buildRulesView(RULE(action), MAP).rules[0].routes).toEqual(routes);
  });

  it.each([
    { action: 'unblockEmail', expected: true },
    { action: 'accountLogin', expected: false },
  ])(
    'marks $action as checked internally: $expected',
    ({ action, expected }) => {
      expect(buildRulesView(RULE(action), MAP).rules[0].checkedInternally).toBe(
        expected
      );
    }
  );

  it('lists checked actions that have no configured rule', () => {
    const { withoutRule } = buildRulesView(RULE('accountLogin'), MAP);

    expect(withoutRule).toEqual([
      { action: 'unchecked', routes: ['POST /unchecked'] },
      { action: 'unblockEmail', routes: [] },
    ]);
  });

  it('throws on a malformed rule line', () => {
    expect(() => buildRulesView('accountLogin : ip : 5', MAP)).toThrow();
  });
});
