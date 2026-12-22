/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  decideEmailFirstDestination,
  decideIndexMount,
  EmailFirstFacts,
  IndexMountFacts,
} from './routing';

const base: EmailFirstFacts = {
  exists: true,
  hasPassword: false,
  hasLinkedAccount: false,
  passwordlessSupported: true,
  hasCachedSession: false,
  passwordlessFlag: true,
  forcePasswordless: undefined,
  isOAuthWeb: false,
  isSync: false,
  email: 'user@example.com',
  service: 'sync',
  hasPasskey: true,
  canLinkAccountOk: true,
};

describe('decideEmailFirstDestination', () => {
  describe('existing account', () => {
    it.each`
      isOAuthWeb | to
      ${false}   | ${'/signin_passwordless_code'}
      ${true}    | ${'/oauth/signin_passwordless_code'}
    `(
      'passwordless account, isOAuthWeb=$isOAuthWeb -> $to',
      ({ isOAuthWeb, to }) => {
        expect(decideEmailFirstDestination({ ...base, isOAuthWeb })).toEqual({
          kind: 'passwordless-code',
          to,
          state: {
            hasPasskey: true,
            email: 'user@example.com',
            service: 'sync',
          },
        });
      }
    );

    // The flag and forcePasswordless do not gate this branch.
    it.each`
      passwordlessFlag | forcePasswordless
      ${false}         | ${undefined}
      ${true}          | ${false}
    `(
      'passwordless account ignores passwordlessFlag=$passwordlessFlag, forcePasswordless=$forcePasswordless',
      (overrides) => {
        expect(
          decideEmailFirstDestination({ ...base, ...overrides }).kind
        ).toBe('passwordless-code');
      }
    );

    it.each`
      isOAuthWeb | hasPassword  | hasLinkedAccount | passwordlessSupported | hasCachedSession | to
      ${false}   | ${true}      | ${false}         | ${true}               | ${false}         | ${'/signin'}
      ${false}   | ${false}     | ${true}          | ${true}               | ${false}         | ${'/signin'}
      ${false}   | ${false}     | ${false}         | ${false}              | ${false}         | ${'/signin'}
      ${false}   | ${false}     | ${false}         | ${undefined}          | ${false}         | ${'/signin'}
      ${false}   | ${false}     | ${false}         | ${true}               | ${true}          | ${'/signin'}
      ${true}    | ${true}      | ${false}         | ${true}               | ${false}         | ${'/oauth/signin'}
      ${true}    | ${false}     | ${true}          | ${true}               | ${false}         | ${'/oauth/signin'}
      ${true}    | ${false}     | ${false}         | ${false}              | ${false}         | ${'/oauth/signin'}
      ${true}    | ${false}     | ${false}         | ${true}               | ${true}          | ${'/oauth/signin'}
      ${true}    | ${undefined} | ${undefined}     | ${undefined}          | ${false}         | ${'/oauth/signin'}
    `(
      'isOAuthWeb=$isOAuthWeb, hasPassword=$hasPassword, hasLinkedAccount=$hasLinkedAccount, passwordlessSupported=$passwordlessSupported, hasCachedSession=$hasCachedSession -> $to',
      ({ to, ...overrides }) => {
        const facts = { ...base, ...overrides };
        expect(decideEmailFirstDestination(facts)).toEqual({
          kind: 'signin',
          to,
          state: {
            email: 'user@example.com',
            hasLinkedAccount: facts.hasLinkedAccount,
            hasPassword: facts.hasPassword,
            hasPasskey: true,
            canLinkAccountOk: true,
          },
        });
      }
    );
  });

  describe('new account', () => {
    const newAccount = { ...base, exists: false };

    it.each`
      isOAuthWeb | passwordlessFlag | forcePasswordless | to
      ${false}   | ${true}          | ${undefined}      | ${'/signin_passwordless_code'}
      ${true}    | ${true}          | ${undefined}      | ${'/oauth/signin_passwordless_code'}
      ${false}   | ${false}         | ${true}           | ${'/signin_passwordless_code'}
      ${true}    | ${undefined}     | ${true}           | ${'/oauth/signin_passwordless_code'}
    `(
      'isOAuthWeb=$isOAuthWeb, passwordlessFlag=$passwordlessFlag, forcePasswordless=$forcePasswordless -> $to',
      ({ to, ...overrides }) => {
        expect(
          decideEmailFirstDestination({ ...newAccount, ...overrides })
        ).toEqual({
          kind: 'passwordless-code',
          to,
          state: { isSignup: true, email: 'user@example.com', service: 'sync' },
        });
      }
    );

    // isSync gates this branch.
    it.each`
      isOAuthWeb | passwordlessFlag | forcePasswordless | passwordlessSupported | isSync   | to
      ${false}   | ${true}          | ${false}          | ${true}               | ${false} | ${'/signup'}
      ${true}    | ${true}          | ${false}          | ${true}               | ${false} | ${'/oauth/signup'}
      ${false}   | ${false}         | ${undefined}      | ${true}               | ${false} | ${'/signup'}
      ${true}    | ${undefined}     | ${undefined}      | ${true}               | ${false} | ${'/oauth/signup'}
      ${false}   | ${true}          | ${undefined}      | ${false}              | ${false} | ${'/signup'}
      ${true}    | ${true}          | ${true}           | ${undefined}          | ${false} | ${'/oauth/signup'}
      ${false}   | ${true}          | ${undefined}      | ${true}               | ${true}  | ${'/signup'}
      ${true}    | ${true}          | ${true}           | ${true}               | ${true}  | ${'/oauth/signup'}
    `(
      'isOAuthWeb=$isOAuthWeb, passwordlessFlag=$passwordlessFlag, forcePasswordless=$forcePasswordless, passwordlessSupported=$passwordlessSupported, isSync=$isSync -> $to',
      ({ to, ...overrides }) => {
        expect(
          decideEmailFirstDestination({ ...newAccount, ...overrides })
        ).toEqual({
          kind: 'signup',
          to,
          state: {
            email: 'user@example.com',
            emailStatusChecked: true,
            canLinkAccountOk: true,
          },
        });
      }
    );

    it('ignores hasPassword, hasLinkedAccount and hasCachedSession', () => {
      expect(
        decideEmailFirstDestination({
          ...newAccount,
          hasPassword: true,
          hasLinkedAccount: true,
          hasCachedSession: true,
        }).kind
      ).toBe('passwordless-code');
    });
  });
});

describe('decideIndexMount', () => {
  // The base matches wait-fxa-status; rows override it so that later rules also match.
  const mountBase: IndexMountFacts = {
    isPairingAuthority: false,
    pairingVersion: undefined,
    browserUserChecked: true,
    isUnsupportedContext: false,
    suggestedEmail: 'user@example.com',
    prefillEmail: undefined,
    deleteSyncDataSuccess: undefined,
    canAutoSubmit: true,
    isSyncOrFirefoxNonSync: true,
    supportsCanLinkAccountUid: undefined,
  };

  it.each`
    pairingVersion | browserUserChecked | decision
    ${2}           | ${true}            | ${'pair-authority-v2'}
    ${2}           | ${false}           | ${'pair-authority-v2'}
    ${1}           | ${true}            | ${'pair-authority-v1'}
    ${1}           | ${false}           | ${'pair-authority-v1'}
    ${undefined}   | ${true}            | ${'pair-authority-v1'}
  `(
    'pairing authority, pairingVersion=$pairingVersion, browserUserChecked=$browserUserChecked -> $decision',
    ({ decision, ...overrides }) => {
      expect(
        decideIndexMount({
          ...mountBase,
          isPairingAuthority: true,
          isUnsupportedContext: true,
          ...overrides,
        })
      ).toBe(decision);
    }
  );

  it.each`
    browserUserChecked | isUnsupportedContext | suggestedEmail        | decision
    ${false}           | ${true}              | ${'user@example.com'} | ${'wait-browser-user'}
    ${false}           | ${false}             | ${undefined}          | ${'wait-browser-user'}
    ${true}            | ${true}              | ${'user@example.com'} | ${'unsupported-context'}
    ${true}            | ${true}              | ${undefined}          | ${'unsupported-context'}
  `(
    'browserUserChecked=$browserUserChecked, isUnsupportedContext=$isUnsupportedContext, suggestedEmail=$suggestedEmail -> $decision',
    ({ decision, ...overrides }) => {
      expect(decideIndexMount({ ...mountBase, ...overrides })).toBe(decision);
    }
  );

  it.each`
    isSyncOrFirefoxNonSync | supportsCanLinkAccountUid | decision
    ${true}                | ${undefined}              | ${'wait-fxa-status'}
    ${true}                | ${false}                  | ${'auto-submit'}
    ${true}                | ${true}                   | ${'auto-submit'}
    ${false}               | ${undefined}              | ${'auto-submit'}
  `(
    'isSyncOrFirefoxNonSync=$isSyncOrFirefoxNonSync, supportsCanLinkAccountUid=$supportsCanLinkAccountUid -> $decision',
    ({ decision, ...overrides }) => {
      expect(decideIndexMount({ ...mountBase, ...overrides })).toBe(decision);
    }
  );

  it.each([
    { suggestedEmail: undefined },
    { suggestedEmail: '' },
    { prefillEmail: 'other@example.com' },
    { deleteSyncDataSuccess: true },
    { canAutoSubmit: false },
  ])('%j -> show-form', (overrides) => {
    expect(decideIndexMount({ ...mountBase, ...overrides })).toBe('show-form');
  });
});
