/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import VerificationMethods from '../../constants/verification-methods';
import VerificationReasons from '../../constants/verification-reasons';
import { AuthUiErrors } from '../auth-errors/auth-errors';
import { OAUTH_ERRORS } from '../oauth/oauth-errors';
import {
  SIGNIN_DONE,
  SigninSliceFacts,
  SigninStateName,
  isSigninAuthenticating,
  signinSlice,
} from './signin-slice';
import { AUTH_MACHINE_SLICES } from './slices';
import type { AuthEffect, AuthMachineEvent, Transition } from './types';
import type { EffectEnv } from './effects';
import { createMockSigninWebIntegration } from '../../pages/Signin/mocks';
import { toSigninFacts } from '../../pages/Signin/routeSignin';
import { executeSigninDecision } from '../../pages/Signin/utils';
import { NavigationOptions } from '../../pages/Signin/interfaces';
import { MOCK_SESSION_TOKEN, MOCK_UID } from '../../pages/mocks';

jest.mock('../../pages/Signin/utils', () => ({
  ...jest.requireActual('../../pages/Signin/utils'),
  executeSigninDecision: jest.fn(),
}));
const mockExecuteDecision = executeSigninDecision as jest.Mock;

const QP = '?client_id=abc';

const facts = (
  overrides: Partial<SigninSliceFacts> = {}
): SigninSliceFacts => ({
  integrationKind: 'web',
  isSync: false,
  isFirefoxNonSync: false,
  wantsKeys: false,
  wantsTwoStepAuthentication: false,
  cmsHidePromoAfterLogin: false,
  isSendTabEntrypoint: false,
  offersPasswordlessSyncSetup: false,
  emailVerified: true,
  sessionVerified: true,
  verificationMethod: VerificationMethods.EMAIL,
  verificationReason: VerificationReasons.SIGN_IN,
  hasSessionToken: true,
  isSessionAALUpgrade: false,
  isServiceWithEmailVerification: false,
  queryParams: QP,
  isPromptNoneRequest: false,
  handleFxaLogin: false,
  performNavigation: true,
  showInlineRecoveryKeySetup: false,
  showSignupConfirmedSync: false,
  isSignInWithThirdPartyAuth: false,
  isPasswordlessOtpSignin: false,
  isPasskeySession: false,
  syncHidePromoAfterLogin: false,
  handleFxaOAuthLogin: false,
  thirdPartyAuthNeedsPassword: false,
  canRelayPromptNoneError: false,
  promptNoneNeedsConsent: false,
  isVpnService: false,
  requiresPasswordForLogin: false,
  ...overrides,
});

const unverified = (overrides: Partial<SigninSliceFacts> = {}) =>
  facts({
    sessionVerified: false,
    verificationMethod: VerificationMethods.EMAIL_OTP,
    ...overrides,
  });

const totpRequired = unverified({
  verificationMethod: VerificationMethods.TOTP_2FA,
});
const oauthWeb = facts({ integrationKind: 'oauthWeb' });
const sync = facts({ isSync: true });

function reduce(
  name: SigninStateName,
  event: AuthMachineEvent,
  f: SigninSliceFacts = facts(),
  context: Record<string, unknown> = {}
): Transition | null {
  return signinSlice.reduce({ name, context }, event, f);
}

function nav(
  to: string,
  state?: unknown,
  replace?: boolean,
  withQuery = true
): AuthEffect {
  return { type: 'NAVIGATE', to, state, replace, withQuery };
}

function summary(t: Transition | null): Record<string, unknown> | null {
  if (!t) return null;
  const { decision, nav, ...rest } = (t.state.context ?? {}) as Record<
    string,
    any
  >;
  return {
    name: t.state.name,
    category: nav?.category ?? decision?.nav?.category,
    ...rest,
    effects: t.effects,
    errno: t.error?.errno,
  };
}

describe('signinSlice', () => {
  it('is a registered sign-in slice', () => {
    expect(signinSlice.name).toBe('signin');
    expect(signinSlice.flows).toEqual(['signin', 'signinSync', 'signinOAuth']);
    expect(AUTH_MACHINE_SLICES).toContain(signinSlice);
  });

  describe('stateFromRoute', () => {
    it.each<[string, string | null]>([
      ['/signin', 'authenticating'],
      ['/oauth/signin', 'authenticating'],
      ['/force_auth', 'authenticating'],
      ['/oauth/force_auth/', 'authenticating'],
      ['/post_verify/third_party_auth/callback', 'authenticating'],
      ['/authorization', 'authenticating'],
      ['/signin_permissions', 'authenticating'],
      ['/signin_unblock', 'unblock'],
      ['/signin_token_code', 'verify.tokenCode'],
      ['/signin_totp_code', 'verify.totp'],
      ['/signin_recovery_choice', 'verify.recoveryChoice'],
      ['/signin_recovery_code', 'verify.recoveryCode'],
      ['/signin_recovery_phone', 'verify.recoveryPhone'],
      ['/settings', null],
      ['/reset_password', null],
    ])('%s gives %s and copies no location state', (path, name) => {
      expect(
        signinSlice.stateFromRoute(path, { sessionToken: 'sessionToken' }, [
          'signin',
        ])
      ).toEqual(name ? { name, context: {} } : null);
    });

    it.each<[string, string | null]>([
      ['/signin', null],
      ['/oauth/signin/', null],
      ['/force_auth', null],
      ['/oauth/force_auth', null],
      ['/signin_passkey_fallback', 'authenticating'],
      ['/authorization', null],
      ['/post_verify/third_party_auth/callback', null],
      ['/signin_unblock', 'unblock'],
    ])('%s gives %s when the entry flow is on', (path, name) => {
      expect(
        signinSlice.stateFromRoute(path, null, ['entry', 'signin'])?.name ??
          null
      ).toBe(name);
    });

    it.each<[string, Record<string, unknown>]>([
      ['/signin_totp_code', { aalUpgrade: true }],
      ['/signin_recovery_choice', { aalUpgrade: true }],
      ['/signin_recovery_code', { aalUpgrade: true }],
      ['/signin_recovery_phone', { aalUpgrade: true }],
      ['/signin_token_code', {}],
      ['/signin', {}],
    ])('%s with isSessionAALUpgrade gives context %j', (path, context) => {
      expect(
        signinSlice.stateFromRoute(path, { isSessionAALUpgrade: true }, [
          'signin',
        ])?.context
      ).toEqual(context);
    });

    it.each([
      ['/signin_totp_code', 'verify.totp'],
      ['/signin_recovery_code', 'verify.recoveryCode'],
      ['/signin_recovery_phone', 'verify.recoveryPhone'],
    ])('%s reads isSessionAALUpgrade nested in signinState', (path, name) => {
      expect(
        signinSlice.stateFromRoute(
          path,
          {
            signinState: { isSessionAALUpgrade: true, sessionToken: 'x' },
            lastFourPhoneDigits: '1234',
          },
          ['signin']
        )
      ).toEqual({ name, context: { aalUpgrade: true } });
    });

    it('needs isSessionAALUpgrade to be exactly true', () => {
      expect(
        signinSlice.stateFromRoute(
          '/signin_totp_code',
          { isSessionAALUpgrade: 'true' },
          ['signin']
        )?.context
      ).toEqual({});
    });
  });

  describe('reduce', () => {
    it('reads the facts the event carries over the provider facts', () => {
      const t = signinSlice.reduce(
        { name: 'authenticating' },
        { type: 'SIGNIN_OK', facts: totpRequired },
        { queryParams: QP }
      );
      expect(t?.state.name).toBe('verify.totp');
    });

    it.each<
      [
        string,
        SigninStateName,
        AuthMachineEvent,
        SigninSliceFacts,
        Record<string, unknown>,
        Record<string, unknown>,
      ]
    >([
      [
        'SIGNIN_OK to the token code page',
        'authenticating',
        { type: 'SIGNIN_OK' },
        unverified(),
        {},
        {
          name: 'verify.tokenCode',
          category: 'verify-token-code',
          effects: [],
        },
      ],
      [
        'CACHED_SIGNIN_OK to the TOTP page',
        'authenticating',
        { type: 'CACHED_SIGNIN_OK' },
        totpRequired,
        {},
        { name: 'verify.totp', category: 'verify-totp', effects: [] },
      ],
      [
        'SIGNIN_OK to OAuth resolve',
        'authenticating',
        { type: 'SIGNIN_OK' },
        oauthWeb,
        {},
        {
          name: 'resolving',
          returnTo: 'authenticating',
          mode: 'verified',
          effects: [],
        },
      ],
      [
        'SIGNIN_OK leaves for settings',
        'authenticating',
        { type: 'SIGNIN_OK' },
        facts(),
        {},
        { name: SIGNIN_DONE, category: 'settings', effects: [] },
      ],
      [
        'SIGNIN_OK leaves for the signup code page',
        'authenticating',
        { type: 'SIGNIN_OK' },
        unverified({ emailVerified: false }),
        {},
        { name: SIGNIN_DONE, category: 'verify-signup-code', effects: [] },
      ],
      [
        'SIGNIN_BLOCKED to unblock',
        'authenticating',
        { type: 'SIGNIN_BLOCKED', state: { hasPassword: true } },
        facts(),
        {},
        {
          name: 'unblock',
          effects: [nav('/signin_unblock', { hasPassword: true })],
        },
      ],
      [
        'UNBLOCK_OK routes as SIGNIN_OK',
        'unblock',
        { type: 'UNBLOCK_OK' },
        oauthWeb,
        {},
        {
          name: 'resolving',
          returnTo: 'unblock',
          mode: 'verified',
          effects: [],
        },
      ],
      [
        'UNBLOCK_REJECTED back to authenticating',
        'unblock',
        { type: 'UNBLOCK_REJECTED', state: { hasPassword: true } },
        facts(),
        {},
        {
          name: 'authenticating',
          effects: [nav('/signin', { hasPassword: true })],
        },
      ],
      [
        'token code CODE_VERIFIED routes as verified',
        'verify.tokenCode',
        { type: 'CODE_VERIFIED' },
        unverified(),
        {},
        { name: SIGNIN_DONE, category: 'settings', effects: [] },
      ],
      [
        'token code CODE_VERIFIED to OAuth resolve',
        'verify.tokenCode',
        { type: 'CODE_VERIFIED' },
        unverified({ integrationKind: 'oauthNative' }),
        {},
        {
          name: 'resolving',
          returnTo: 'verify.tokenCode',
          mode: 'verified',
          effects: [],
        },
      ],
      [
        'TOTP_DETECTED to the TOTP page',
        'verify.tokenCode',
        { type: 'TOTP_DETECTED' },
        facts(),
        {},
        {
          name: 'verify.totp',
          effects: [nav('/signin_totp_code')],
        },
      ],
      [
        'TOTP CODE_VERIFIED routes as verified',
        'verify.totp',
        { type: 'CODE_VERIFIED' },
        totpRequired,
        {},
        { name: SIGNIN_DONE, category: 'settings', effects: [] },
      ],
      [
        'TOTP CODE_VERIFIED to OAuth resolve',
        'verify.totp',
        { type: 'CODE_VERIFIED' },
        unverified({ integrationKind: 'oauthNative' }),
        {},
        {
          name: 'resolving',
          returnTo: 'verify.totp',
          mode: 'verified',
          effects: [],
        },
      ],
      [
        'TROUBLE to recovery choice, keeping aalUpgrade',
        'verify.totp',
        { type: 'TROUBLE' },
        facts(),
        { aalUpgrade: true },
        {
          name: 'verify.recoveryChoice',
          aalUpgrade: true,
          effects: [nav('/signin_recovery_choice')],
        },
      ],
      [
        'USE_DIFFERENT_ACCOUNT leaves for the index with prefillEmail',
        'verify.totp',
        { type: 'USE_DIFFERENT_ACCOUNT', email: 'user@example.com' },
        facts(),
        {},
        {
          name: SIGNIN_DONE,
          to: '/',
          state: { prefillEmail: 'user@example.com' },
          effects: [nav('/', { prefillEmail: 'user@example.com' })],
        },
      ],
      [
        'SIGNED_OUT leaves for the index',
        'verify.totp',
        { type: 'SIGNED_OUT' },
        facts(),
        {},
        { name: SIGNIN_DONE, to: '/', effects: [nav('/')] },
      ],
      [
        'CHOOSE_RECOVERY_CODE to the recovery code page',
        'verify.recoveryChoice',
        { type: 'CHOOSE_RECOVERY_CODE' },
        facts(),
        { aalUpgrade: true },
        {
          name: 'verify.recoveryCode',
          aalUpgrade: true,
          effects: [nav('/signin_recovery_code')],
        },
      ],
      [
        'CHOOSE_RECOVERY_PHONE to the recovery phone page',
        'verify.recoveryChoice',
        { type: 'CHOOSE_RECOVERY_PHONE' },
        facts(),
        { aalUpgrade: true },
        {
          name: 'verify.recoveryPhone',
          aalUpgrade: true,
          effects: [nav('/signin_recovery_phone')],
        },
      ],
      [
        'BACK to the sign-in page',
        'verify.recoveryChoice',
        { type: 'BACK' },
        facts(),
        { aalUpgrade: true },
        { name: 'authenticating', effects: [nav('/signin')] },
      ],
      [
        'recovery code CODE_VERIFIED routes as TOTP',
        'verify.recoveryCode',
        { type: 'CODE_VERIFIED' },
        unverified({ isSync: true }),
        {},
        { name: SIGNIN_DONE, category: 'pair', effects: [] },
      ],
      [
        'USE_RECOVERY_PHONE to the recovery phone page',
        'verify.recoveryCode',
        { type: 'USE_RECOVERY_PHONE' },
        facts(),
        { aalUpgrade: true },
        {
          name: 'verify.recoveryPhone',
          aalUpgrade: true,
          effects: [nav('/signin_recovery_phone')],
        },
      ],
      [
        'recovery phone CODE_VERIFIED routes as TOTP',
        'verify.recoveryPhone',
        { type: 'CODE_VERIFIED' },
        unverified({ redirectTo: 'https://example.com/next' }),
        {},
        { name: SIGNIN_DONE, category: 'web-redirect', effects: [] },
      ],
      [
        'USE_RECOVERY_CODE to the recovery code page, without the query',
        'verify.recoveryPhone',
        { type: 'USE_RECOVERY_CODE' },
        facts(),
        { aalUpgrade: true },
        {
          name: 'verify.recoveryCode',
          aalUpgrade: true,
          effects: [nav('/signin_recovery_code', undefined, undefined, false)],
        },
      ],
      [
        'OAUTH_RESOLVED with errno 138 to the token code page',
        'resolving',
        {
          type: 'OAUTH_RESOLVED',
          result: { ok: false, errno: AuthUiErrors.UNVERIFIED_SESSION.errno },
        },
        oauthWeb,
        { mode: 'verified', returnTo: 'authenticating' },
        {
          name: 'verify.tokenCode',
          category: 'verify-token-code',
          effects: [],
        },
      ],
      [
        'OAUTH_RESOLVED with TOTP required to the TOTP page',
        'resolving',
        {
          type: 'OAUTH_RESOLVED',
          result: { ok: false, errno: AuthUiErrors.TOTP_REQUIRED.errno },
        },
        facts({
          integrationKind: 'oauthWeb',
          verificationMethod: VerificationMethods.TOTP_2FA,
        }),
        { mode: 'verified', returnTo: 'authenticating' },
        { name: 'verify.totp', category: 'verify-totp', effects: [] },
      ],
      [
        'OAUTH_RESOLVED ok leaves for the RP',
        'resolving',
        {
          type: 'OAUTH_RESOLVED',
          result: { ok: true, redirect: 'https://rp.example.com/cb' },
        },
        oauthWeb,
        { mode: 'verified', returnTo: 'authenticating' },
        { name: SIGNIN_DONE, category: 'rp-redirect', effects: [] },
      ],
      [
        'OAUTH_FAILED back to returnTo with the error',
        'resolving',
        { type: 'OAUTH_FAILED', errno: AuthUiErrors.INVALID_TOKEN.errno },
        oauthWeb,
        { mode: 'verified', returnTo: 'unblock' },
        {
          name: 'unblock',
          effects: [],
          errno: AuthUiErrors.INVALID_TOKEN.errno,
        },
      ],
      [
        'OAUTH_FAILED with OAuth errno 1000 gives TRY_AGAIN',
        'resolving',
        { type: 'OAUTH_FAILED', errno: OAUTH_ERRORS.TRY_AGAIN.errno },
        oauthWeb,
        { mode: 'verified', returnTo: 'authenticating' },
        {
          name: 'authenticating',
          effects: [],
          errno: OAUTH_ERRORS.TRY_AGAIN.errno,
        },
      ],
      [
        'OAUTH_FAILED with an unknown errno gives the unexpected error',
        'resolving',
        { type: 'OAUTH_FAILED', errno: -1 },
        oauthWeb,
        { mode: 'verified', returnTo: 'verify.totp' },
        {
          name: 'verify.totp',
          effects: [],
          errno: AuthUiErrors.UNEXPECTED_ERROR.errno,
        },
      ],
    ])('%s', (_title, name, event, f, context, expected) => {
      expect(summary(reduce(name, event, f, context))).toEqual({
        category: undefined,
        errno: undefined,
        ...expected,
      });
    });

    it.each<SigninStateName>([
      'verify.tokenCode',
      'verify.totp',
      'verify.recoveryChoice',
      'verify.recoveryCode',
      'verify.recoveryPhone',
    ])('STATE_LOST in %s leaves for the given page', (name) => {
      expect(reduce(name, { type: 'STATE_LOST', to: '/' })).toEqual({
        state: { name: SIGNIN_DONE, context: { to: '/' } },
        effects: [nav('/')],
      });
      const state = { localizedErrorMessage: 'Sign in again' };
      expect(
        reduce(name, { type: 'STATE_LOST', to: '/signin', state })
      ).toEqual({
        state: { name: SIGNIN_DONE, context: { to: '/signin', state } },
        effects: [nav('/signin', state)],
      });
    });

    it('STATE_LOST passes replace', () => {
      expect(
        reduce('verify.recoveryPhone', {
          type: 'STATE_LOST',
          to: '/signin',
          replace: true,
        })?.effects
      ).toEqual([nav('/signin', undefined, true)]);
    });

    it.each<SigninStateName>(['authenticating', 'unblock', 'resolving'])(
      'STATE_LOST in %s returns null',
      (name) => {
        expect(reduce(name, { type: 'STATE_LOST', to: '/' })).toBeNull();
      }
    );

    it.each<SigninStateName>([
      'authenticating',
      'unblock',
      'verify.tokenCode',
      'verify.totp',
      'verify.recoveryChoice',
      'verify.recoveryCode',
      'verify.recoveryPhone',
      'resolving',
    ])('an unlisted event in %s returns null', (name) => {
      expect(reduce(name, { type: 'NOT_AN_EVENT' })).toBeNull();
      expect(
        reduce(name, { type: 'PASSWORD_RESET_OK' }, facts(), {
          returnTo: 'authenticating',
        })
      ).toBeNull();
    });

    it('STATE_LOST with an unlisted page returns null', () => {
      expect(
        reduce('verify.totp', { type: 'STATE_LOST', to: '/settings' })
      ).toBeNull();
    });

    it('puts the routeSignin decision in context.decision', () => {
      const t = reduce('authenticating', { type: 'SIGNIN_OK' }, unverified());
      expect(t?.state.context?.decision).toMatchObject({
        kind: 'navigate',
        nav: { to: `/signin_token_code${QP}` },
      });
    });

    describe('post-2FA set-password rule', () => {
      it.each<SigninStateName>([
        'verify.totp',
        'verify.recoveryCode',
        'verify.recoveryPhone',
      ])('%s CODE_VERIFIED leaves for set-password', (name) => {
        const t = reduce(
          name,
          { type: 'CODE_VERIFIED' },
          unverified({
            isPasswordlessOtpSignin: true,
            requiresPasswordForLogin: true,
          })
        );
        const state = { passwordCreationReason: 'otp' };
        expect(t).toEqual({
          state: {
            name: SIGNIN_DONE,
            context: { to: '/post_verify/set_password', state },
          },
          effects: [nav('/post_verify/set_password', state, true)],
        });
      });

      it('runs before the AAL return, as the TOTP page does', () => {
        const t = reduce(
          'verify.totp',
          { type: 'CODE_VERIFIED' },
          facts({
            isSignInWithThirdPartyAuth: true,
            requiresPasswordForLogin: true,
          }),
          { aalUpgrade: true }
        );
        expect(t?.state.context?.to).toBe('/post_verify/set_password');
      });

      it('routes without the third-party flag when no password is needed', () => {
        const t = reduce(
          'verify.totp',
          { type: 'CODE_VERIFIED' },
          unverified({ isSync: true, isSignInWithThirdPartyAuth: true })
        );
        expect(summary(t)?.category).toBe('pair');
      });

      it('is skipped in the token code state', () => {
        const t = reduce(
          'verify.tokenCode',
          { type: 'CODE_VERIFIED' },
          unverified({
            isPasswordlessOtpSignin: true,
            requiresPasswordForLogin: true,
          })
        );
        expect(summary(t)?.category).toBe('settings');
      });
    });

    describe('AAL upgrade', () => {
      it.each<[string, SigninSliceFacts]>([
        ['web', facts()],
        ['Sync', sync],
        ['OAuth', oauthWeb],
      ])(
        'CODE_VERIFIED in verify.totp returns to settings for %s facts',
        (_kind, f) => {
          const t = reduce('verify.totp', { type: 'CODE_VERIFIED' }, f, {
            aalUpgrade: true,
          });
          expect(t?.state.name).toBe(SIGNIN_DONE);
          expect(t?.state.context?.nav).toMatchObject({
            category: 'settings-aal-return',
            to: '/settings',
          });
          expect(t?.effects).toEqual([]);
        }
      );

      it.each<SigninStateName>(['verify.recoveryCode', 'verify.recoveryPhone'])(
        'CODE_VERIFIED in %s returns to settings',
        (name) => {
          const t = reduce(name, { type: 'CODE_VERIFIED' }, facts(), {
            aalUpgrade: true,
          });
          expect(t?.state.context?.nav).toMatchObject({
            category: 'settings-aal-return',
          });
        }
      );
    });

    describe.each([
      'authenticating.cached',
      'authenticating.password',
      'authenticating.alternativeAuth',
      'identifying.checkingAccount',
    ])('from the entry state %s', (name) => {
      const context = { pathname: '/oauth/signin' };
      const entryState = { name, context };

      it.each<[string, SigninSliceFacts]>([
        ['SIGNIN_OK', facts()],
        ['SIGNIN_OK', unverified()],
        ['CACHED_SIGNIN_OK', totpRequired],
        ['SIGNIN_BLOCKED', facts()],
      ])('%s gives the transition of authenticating', (type, f) => {
        const event = { type, state: { email: 'user@example.com' } };
        const t = signinSlice.reduce(entryState, event, f);
        expect(t).not.toBeNull();
        expect(t).toEqual(reduce('authenticating', event, f));
      });

      it.each<AuthMachineEvent>([
        { type: 'OAUTH_FAILED', errno: AuthUiErrors.INVALID_TOKEN.errno },
        {
          type: 'OAUTH_RESOLVED',
          result: { ok: false, errno: AuthUiErrors.INVALID_TOKEN.errno },
        },
      ])('comes back with its pathname after $type', (event) => {
        const resolving = signinSlice.reduce(
          entryState,
          { type: 'SIGNIN_OK' },
          oauthWeb
        );
        expect(resolving?.state.name).toBe('resolving');
        const t = signinSlice.reduce(resolving!.state, event, oauthWeb);
        expect(t?.state).toMatchObject(entryState);
        expect(t?.error).toEqual(AuthUiErrors.INVALID_TOKEN);
      });

      it('keeps the state and its context after an error decision', () => {
        const t = signinSlice.reduce(
          entryState,
          { type: 'SIGNIN_OK' },
          unverified({ wantsKeys: true, isPromptNoneRequest: true })
        );
        expect(t?.state).toMatchObject(entryState);
        expect(t?.error?.errno).toBe(OAUTH_ERRORS.PROMPT_NONE_UNVERIFIED.errno);
      });
    });

    describe.each([
      'authenticating.promptNone',
      'authenticating.thirdPartyCallback',
    ])('from the entry state %s', (name) => {
      const entryState = { name, context: {} };

      it.each<[string, SigninSliceFacts]>([
        ['navigates', facts()],
        ['needs a second factor', totpRequired],
        [
          'refuses the session',
          unverified({ wantsKeys: true, isPromptNoneRequest: true }),
        ],
      ])('SIGNIN_OK that %s gives the result of authenticating', (_, f) => {
        const event = { type: 'SIGNIN_OK' };
        const expected = reduce('authenticating', event, f)!;
        const { state, ...rest } = signinSlice.reduce(entryState, event, f)!;
        expect(rest).toEqual({
          effects: expected.effects,
          error: expected.error,
        });
        expect(state).toEqual({
          ...expected.state,
          name:
            expected.state.name === 'authenticating'
              ? name
              : expected.state.name,
        });
      });

      it('comes back after a failed OAuth finish', () => {
        const resolving = signinSlice.reduce(
          entryState,
          { type: 'SIGNIN_OK' },
          oauthWeb
        );
        expect(resolving?.state.name).toBe('resolving');
        const t = signinSlice.reduce(
          resolving!.state,
          { type: 'OAUTH_FAILED', errno: AuthUiErrors.INVALID_TOKEN.errno },
          oauthWeb
        );
        expect(t?.state).toEqual(entryState);
      });
    });

    it('identifying.checkingAccount on email-first is not a sign-in state', () => {
      const state = { name: 'identifying.checkingAccount', context: {} };
      expect(isSigninAuthenticating(state)).toBe(false);
      expect(signinSlice.reduce(state, { type: 'SIGNIN_OK' }, facts())).toBe(
        null
      );
    });

    describe('error decisions', () => {
      it('prompt=none on an unverified session', () => {
        const t = reduce(
          'authenticating',
          { type: 'SIGNIN_OK' },
          unverified({ wantsKeys: true, isPromptNoneRequest: true })
        );
        expect(t?.state.name).toBe('authenticating');
        expect(t?.state.context?.decision).toMatchObject({
          kind: 'error',
          error: 'PROMPT_NONE_UNVERIFIED',
        });
        expect(t?.error?.errno).toBe(OAUTH_ERRORS.PROMPT_NONE_UNVERIFIED.errno);
        expect(t?.effects).toEqual([]);
      });

      it('OAUTH_RESOLVED passthrough returns to returnTo with the server error', () => {
        const t = reduce(
          'resolving',
          {
            type: 'OAUTH_RESOLVED',
            result: { ok: false, errno: AuthUiErrors.INVALID_TOKEN.errno },
          },
          oauthWeb,
          { mode: 'verified', returnTo: 'authenticating' }
        );
        expect(t?.state).toEqual({
          name: 'authenticating',
          context: {
            decision: expect.objectContaining({ error: 'passthrough' }),
          },
        });
        expect(t?.error).toEqual(AuthUiErrors.INVALID_TOKEN);
      });

      it('OAUTH_RESOLVED with OAuth errno 1000 gives TRY_AGAIN', () => {
        const t = reduce(
          'resolving',
          {
            type: 'OAUTH_RESOLVED',
            result: { ok: false, errno: OAUTH_ERRORS.TRY_AGAIN.errno },
          },
          oauthWeb,
          { mode: 'verified', returnTo: 'verify.totp' }
        );
        expect(t?.state.name).toBe('verify.totp');
        expect(t?.error).toEqual(OAUTH_ERRORS.TRY_AGAIN);
      });

      it('OAUTH_RESOLVED errno 170 with a relayable error', () => {
        const t = reduce(
          'resolving',
          {
            type: 'OAUTH_RESOLVED',
            result: {
              ok: false,
              errno: AuthUiErrors.INSUFFICIENT_ACR_VALUES.errno,
            },
          },
          facts({ integrationKind: 'oauthWeb', canRelayPromptNoneError: true }),
          { mode: 'verified', returnTo: 'unblock' }
        );
        expect(t?.state).toEqual({
          name: 'unblock',
          context: { decision: expect.objectContaining({ kind: 'error' }) },
        });
        expect(t?.error?.errno).toBe(
          OAUTH_ERRORS.UNMET_AUTHENTICATION_REQUIREMENTS.errno
        );
      });
    });
  });

  describe('execute', () => {
    const finishOAuthFlowHandler = jest.fn();
    const secrets = {
      integration: createMockSigninWebIntegration(),
      signinData: {
        uid: MOCK_UID,
        sessionToken: MOCK_SESSION_TOKEN,
        emailVerified: true,
        sessionVerified: true,
      },
      finishOAuthFlowHandler,
      queryParams: QP,
    } as unknown as NavigationOptions;

    function execute(event: AuthMachineEvent, decision?: unknown) {
      return signinSlice.execute!(
        { state: { name: 'any', context: { decision } }, effects: [] },
        event,
        secrets as unknown as Record<string, unknown>,
        {} as EffectEnv
      );
    }

    beforeEach(() => {
      mockExecuteDecision.mockReset();
      finishOAuthFlowHandler.mockReset();
    });

    it('runs the decision with the secrets and their facts, and returns its error', async () => {
      const decision = { kind: 'error', error: 'TRY_AGAIN' };
      const error = OAUTH_ERRORS.TRY_AGAIN;
      mockExecuteDecision.mockResolvedValueOnce({ error });

      expect(await execute({ type: 'SIGNIN_OK' }, decision)).toEqual({ error });
      expect(mockExecuteDecision).toHaveBeenCalledWith(
        expect.objectContaining({ signinData: secrets.signinData }),
        toSigninFacts(secrets),
        decision
      );
    });

    it('follows oauth-resolve with OAUTH_RESOLVED and the finish result', async () => {
      finishOAuthFlowHandler.mockResolvedValueOnce({ redirect: 'https://rp' });
      mockExecuteDecision.mockImplementationOnce(async (options) => {
        await options.finishOAuthFlowHandler(MOCK_UID, MOCK_SESSION_TOKEN);
        return { error: undefined };
      });

      expect(
        await execute({ type: 'SIGNIN_OK' }, { kind: 'oauth-resolve' })
      ).toEqual({
        followUp: {
          type: 'OAUTH_RESOLVED',
          result: { ok: true, redirect: 'https://rp' },
          facts: toSigninFacts(secrets),
        },
      });
      expect(finishOAuthFlowHandler).toHaveBeenCalledWith(
        MOCK_UID,
        MOCK_SESSION_TOKEN
      );
    });

    it('follows a failed oauth-resolve with OAUTH_FAILED and its error', async () => {
      const error = AuthUiErrors.UNVERIFIED_SESSION;
      mockExecuteDecision.mockResolvedValueOnce({ error });

      expect(
        await execute({ type: 'SIGNIN_OK' }, { kind: 'oauth-resolve' })
      ).toEqual({
        followUp: { type: 'OAUTH_FAILED', errno: error.errno, error },
      });
    });

    it.each(['CODE_VERIFIED', 'CACHED_SIGNIN_OK', 'UNBLOCK_OK'])(
      'runs %s decisions as SIGNIN_OK',
      async (type) => {
        const decision = { kind: 'navigate' };
        mockExecuteDecision.mockResolvedValueOnce({ error: undefined });

        expect(await execute({ type }, decision)).toEqual({ error: undefined });
        expect(mockExecuteDecision).toHaveBeenCalledWith(
          expect.anything(),
          toSigninFacts(secrets),
          decision
        );
      }
    );

    it('runs the transition effects, giving verify routes the signinState secret', async () => {
      const navigateWithQuery = jest.fn();
      const signinState = { sessionToken: MOCK_SESSION_TOKEN };
      await signinSlice.execute!(
        {
          state: { name: 'verify.totp', context: {} },
          effects: [
            nav('/signin_totp_code'),
            nav('/', { prefillEmail: 'user@example.com' }),
          ],
        },
        { type: 'TOTP_DETECTED' },
        { signinState },
        { navigateWithQuery } as unknown as EffectEnv
      );
      expect(navigateWithQuery.mock.calls).toEqual([
        ['/signin_totp_code', { state: signinState, replace: undefined }],
        [
          '/',
          { state: { prefillEmail: 'user@example.com' }, replace: undefined },
        ],
      ]);
      expect(mockExecuteDecision).not.toHaveBeenCalled();
    });

    it('gives a verify route the locationState secret when there is one', async () => {
      const navigateWithQuery = jest.fn();
      const locationState = {
        signinState: { sessionToken: MOCK_SESSION_TOKEN },
        lastFourPhoneDigits: '1234',
      };
      await signinSlice.execute!(
        {
          state: { name: 'verify.recoveryPhone', context: {} },
          effects: [nav('/signin_recovery_phone')],
        },
        { type: 'CHOOSE_RECOVERY_PHONE' },
        { locationState },
        { navigateWithQuery } as unknown as EffectEnv
      );
      expect(navigateWithQuery.mock.calls).toEqual([
        [
          '/signin_recovery_phone',
          { state: locationState, replace: undefined },
        ],
      ]);
    });

    it('returns the carried error on a follow-up without running effects again', async () => {
      const error = AuthUiErrors.UNVERIFIED_SESSION;
      expect(await execute({ type: 'OAUTH_FAILED', error })).toEqual({
        error,
      });
      expect(mockExecuteDecision).not.toHaveBeenCalled();
    });
  });
});
