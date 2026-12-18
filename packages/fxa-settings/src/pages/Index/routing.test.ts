/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { decideEmailFirstDestination, EmailFirstFacts } from './routing';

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
