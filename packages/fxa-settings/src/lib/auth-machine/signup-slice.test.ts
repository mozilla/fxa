/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AuthUiErrors } from '../auth-errors/auth-errors';
import { currentAccount } from '../cache';
import { OAuthError } from '../oauth/oauth-errors';
import type { EffectEnv } from './effects';
import type { AuthMachineFlow } from './flag';
import {
  SIGNUP_DONE,
  SignupFacts,
  SignupStateName,
  signupSlice,
} from './signup-slice';
import { AUTH_MACHINE_SLICES } from './slices';
import type { AuthEffect, AuthMachineEvent, Transition } from './types';

jest.mock('../cache', () => ({
  ...jest.requireActual('../cache'),
  currentAccount: jest.fn(),
}));

const email = 'user@example.com';
const uid = 'abc123';
const tokens = {
  sessionToken: 'sessionToken',
  keyFetchToken: 'keyFetchToken',
  unwrapBKey: 'unwrapBKey',
};
const signinState = {
  email,
  uid,
  verificationReason: 'signup',
  verified: true,
};
const syncQuery = 'context=oauth_webchannel_v1&service=sync';

const baseFacts: SignupFacts = {
  isSyncDesktopV3: false,
  isOAuth: false,
  wantsTwoStepAuthentication: false,
  isWeb: false,
  hasRedirectTo: false,
  isRedirectToValid: false,
  isSync: false,
  isFirefoxDesktopClient: false,
  isSendTabEntrypoint: false,
  isFirefoxNonSync: false,
  isFirefoxClientServiceVpn: false,
  isFirefoxMobileClient: false,
  queryParams: '',
};

function reduce(
  name: SignupStateName,
  event: AuthMachineEvent,
  context: Record<string, unknown> = {},
  facts: Partial<SignupFacts> = {}
) {
  return signupSlice.reduce({ name, context }, event, {
    ...baseFacts,
    ...facts,
  });
}

function navigate(to: string, state?: unknown, replace = false): AuthEffect {
  return { type: 'NAVIGATE', to, state, replace, withQuery: true };
}

const signupLogin: AuthEffect = {
  type: 'FXA_OAUTH_LOGIN',
  action: 'signup',
  withSyncEngines: true,
};
const serviceLogin: AuthEffect = { type: 'FXA_OAUTH_LOGIN', action: 'signup' };
const toSettings: AuthEffect[] = [
  {
    type: 'ALERT_SUCCESS',
    ftlId: 'confirm-signup-code-success-alert',
    fallback: 'Account confirmed successfully',
  },
  navigate('/settings', undefined, true),
];
const toSignupConfirmedSync: AuthEffect = {
  type: 'NAVIGATE',
  to: `/signup_confirmed_sync?${syncQuery}&pairReason=password_reg`,
  state: undefined,
};
const toPair: AuthEffect = {
  type: 'NAVIGATE',
  to: `/pair?${syncQuery}`,
  state: { origin: 'signup', pairReason: 'password_reg' },
};

describe('signupSlice', () => {
  it('is registered for the signup and inlineSetup flows', () => {
    expect(AUTH_MACHINE_SLICES).toContain(signupSlice);
    expect(signupSlice.flows).toEqual(['signup', 'inlineSetup']);
  });

  describe('stateFromRoute', () => {
    it.each`
      path                              | flow             | expected
      ${'/signup'}                      | ${'signup'}      | ${'provisioning.signupPassword'}
      ${'/oauth/signup'}                | ${'signup'}      | ${'provisioning.signupPassword'}
      ${'/confirm_signup_code'}         | ${'signup'}      | ${'verifying.signupCode'}
      ${'/signup_confirmed_sync'}       | ${'signup'}      | ${'finalizing.signupConfirmedSync'}
      ${'/post_verify/service_welcome'} | ${'signup'}      | ${'finalizing.serviceWelcome'}
      ${'/pair'}                        | ${'signup'}      | ${'finalizing.pair'}
      ${'/settings'}                    | ${'signup'}      | ${'finalizing.handoff'}
      ${'/inline_totp_setup'}           | ${'inlineSetup'} | ${'provisioning.inlineTotp'}
      ${'/inline_recovery_setup'}       | ${'inlineSetup'} | ${'provisioning.inlineRecovery'}
    `(
      '$path -> $expected only when $flow is enabled',
      ({ path, flow, expected }) => {
        const other: AuthMachineFlow =
          flow === 'signup' ? 'inlineSetup' : 'signup';
        expect(signupSlice.stateFromRoute(path, null, [flow])?.name).toBe(
          expected
        );
        expect(signupSlice.stateFromRoute(`${path}/`, null, [flow])?.name).toBe(
          expected
        );
        expect(signupSlice.stateFromRoute(path, null, [other])).toBeNull();
      }
    );

    it('sends an account on /oauth/signup to /oauth/signin', () => {
      expect(
        signupSlice.stateFromRoute('/oauth/signup', null, ['signup'])?.context
      ).toEqual({ signinPath: '/oauth/signin' });
    });

    it('keeps tokens and the TOTP secret out of the context', () => {
      const state = signupSlice.stateFromRoute(
        '/inline_recovery_setup',
        { ...signinState, ...tokens, totp: { secret: 's' } },
        ['inlineSetup']
      );
      expect(state?.context).toEqual(signinState);
    });

    it('falls back to the stored account on /inline_totp_setup', () => {
      jest.mocked(currentAccount).mockReturnValueOnce({
        email,
        uid,
        sessionToken: tokens.sessionToken,
        verified: true,
      } as ReturnType<typeof currentAccount>);
      expect(
        signupSlice.stateFromRoute('/inline_totp_setup', null, ['inlineSetup'])
          ?.context
      ).toEqual({ email, uid, emailVerified: true, sessionVerified: true });
    });

    it('returns null for a route outside the slice', () => {
      expect(
        signupSlice.stateFromRoute('/signin', null, ['signup', 'inlineSetup'])
      ).toBeNull();
    });
  });

  describe('reduce', () => {
    describe('signupPassword', () => {
      it('SIGNUP_ENTRY_INVALID -> exit to /', () => {
        expect(
          reduce('provisioning.signupPassword', {
            type: 'SIGNUP_ENTRY_INVALID',
          })
        ).toEqual({ state: { name: SIGNUP_DONE }, effects: [navigate('/')] });
      });

      it.each`
        context                            | to
        ${{}}                              | ${'/signin'}
        ${{ signinPath: '/oauth/signin' }} | ${'/oauth/signin'}
      `(
        'SIGNUP_ACCOUNT_EXISTS -> $to (replace) with the account facts',
        ({ context, to }) => {
          const account = { email, hasLinkedAccount: true, hasPassword: false };
          expect(
            reduce(
              'provisioning.signupPassword',
              { type: 'SIGNUP_ACCOUNT_EXISTS', ...account },
              context
            )?.effects
          ).toEqual([navigate(to, account, true)]);
        }
      );

      it('SIGNUP_PASSWORDLESS_ELIGIBLE -> /signin_passwordless_code (replace)', () => {
        expect(
          reduce('provisioning.signupPassword', {
            type: 'SIGNUP_PASSWORDLESS_ELIGIBLE',
            email,
            clientId: 'client',
          })
        ).toEqual({
          state: { name: SIGNUP_DONE },
          effects: [
            navigate(
              '/signin_passwordless_code',
              { email, clientId: 'client', isSignup: true },
              true
            ),
          ],
        });
      });

      it('SIGNUP_OK -> signupCode (replace) without the session token', () => {
        const next = {
          origin: 'signup',
          selectedNewsletterSlugs: ['news'],
          offeredSyncEngines: ['tabs'],
          declinedSyncEngines: [],
        };
        expect(
          reduce('provisioning.signupPassword', {
            type: 'SIGNUP_OK',
            uid,
            sessionToken: tokens.sessionToken,
            ...next,
          })
        ).toEqual({
          state: { name: 'verifying.signupCode', context: next },
          effects: [navigate('/confirm_signup_code', next, true)],
        });
      });

      it('CHANGE_EMAIL -> / with the email prefilled and dropped from the query', () => {
        expect(
          reduce(
            'provisioning.signupPassword',
            { type: 'CHANGE_EMAIL', email },
            {},
            { queryParams: `email=${email}&service=sync` }
          )?.effects
        ).toEqual([navigate('/?service=sync', { prefillEmail: email })]);
      });
    });

    describe('signupCode', () => {
      const context = { origin: 'signup' };

      it('ACCOUNT_MISSING -> exit to /', () => {
        expect(
          reduce('verifying.signupCode', { type: 'ACCOUNT_MISSING' }, context)
        ).toEqual({ state: { name: SIGNUP_DONE }, effects: [navigate('/')] });
      });

      it.each`
        origin       | effect
        ${'signup'}  | ${navigate('/', { hasBounced: true, prefillEmail: email })}
        ${undefined} | ${navigate('/signin_bounced')}
      `('EMAIL_BOUNCED from origin $origin', ({ origin, effect }) => {
        expect(
          reduce(
            'verifying.signupCode',
            { type: 'EMAIL_BOUNCED', email },
            {
              origin,
            }
          )?.effects
        ).toEqual([effect]);
      });

      it.each(['KEYS_LOST', 'OAUTH_RECOVERY_FAILED'])(
        '%s -> /signin with the page message',
        (type) => {
          const localizedErrorMessage = 'Please sign in again.';
          expect(
            reduce(
              'verifying.signupCode',
              { type, localizedErrorMessage },
              context
            )
          ).toEqual({
            state: { name: SIGNUP_DONE },
            effects: [navigate('/signin', { localizedErrorMessage })],
          });
        }
      );

      it('REDIRECT_INVALID -> stay; the page shows the banner', () => {
        expect(
          reduce('verifying.signupCode', { type: 'REDIRECT_INVALID' }, context)
        ).toEqual({
          state: { name: 'verifying.signupCode', context },
          effects: [],
        });
      });

      describe('SIGNUP_CODE_OK, one row per routeSignupCategory outcome', () => {
        const event = { type: 'SIGNUP_CODE_OK', email, uid };
        const stay: Transition = {
          state: { name: 'verifying.signupCode', context },
          effects: [],
        };
        it.each<[string, Partial<SignupFacts>, Transition]>([
          [
            'sync-desktop-v3',
            { isSyncDesktopV3: true, queryParams: syncQuery },
            {
              state: { name: 'finalizing.signupConfirmedSync', context: {} },
              effects: [toSignupConfirmedSync],
            },
          ],
          [
            'oauth-totp-setup',
            { isOAuth: true, wantsTwoStepAuthentication: true },
            {
              state: { name: 'provisioning.inlineTotp', context: signinState },
              effects: [navigate('/inline_totp_setup', signinState)],
            },
          ],
          [
            'oauth-resolve',
            { isOAuth: true },
            {
              state: {
                name: 'finalizing.resolvingOAuth',
                context: { ...context, returnTo: 'verifying.signupCode' },
              },
              effects: [{ type: 'RESOLVE_OAUTH' }],
            },
          ],
          [
            'web-redirect',
            {
              isWeb: true,
              hasRedirectTo: true,
              isRedirectToValid: true,
              redirectTo: 'https://rp.example.com',
            },
            {
              state: { name: 'finalizing.rpRedirect', context: {} },
              effects: [
                { type: 'HARD_NAVIGATE', to: 'https://rp.example.com' },
              ],
            },
          ],
          ['web-redirect-invalid', { isWeb: true, hasRedirectTo: true }, stay],
          [
            'web-settings',
            { isWeb: true },
            {
              state: { name: 'finalizing.handoff', context: {} },
              effects: toSettings,
            },
          ],
          ['none', {}, stay],
        ])('%s', (_category, facts, expected) => {
          expect(reduce('verifying.signupCode', event, context, facts)).toEqual(
            expected
          );
        });
      });
    });

    describe('resolvingOAuth', () => {
      const context = { origin: 'signup', returnTo: 'verifying.signupCode' };
      const event = {
        type: 'OAUTH_RESOLVED',
        redirect: 'https://rp.example.com/oauth',
        code: 'code',
        state: 'state',
      };

      describe('OAUTH_RESOLVED, one row per routeSignupOAuthResolved outcome', () => {
        const sync = { isSync: true, queryParams: syncQuery };
        const service = { isFirefoxNonSync: true };
        it.each<[string, Partial<SignupFacts>, string, string, AuthEffect[]]>([
          ['native-sync, mobile', sync, 'signup', SIGNUP_DONE, [signupLogin]],
          [
            'native-sync, send tab',
            {
              ...sync,
              isFirefoxDesktopClient: true,
              isSendTabEntrypoint: true,
            },
            'signup',
            'finalizing.pair',
            [signupLogin, toPair],
          ],
          [
            'native-sync, desktop',
            { ...sync, isFirefoxDesktopClient: true },
            'signup',
            'finalizing.signupConfirmedSync',
            [signupLogin, toSignupConfirmedSync],
          ],
          [
            'native-service, not VPN',
            service,
            'signup',
            'finalizing.handoff',
            [serviceLogin, ...toSettings],
          ],
          [
            'native-service, VPN on mobile',
            {
              ...service,
              isFirefoxClientServiceVpn: true,
              isFirefoxMobileClient: true,
            },
            'signup',
            SIGNUP_DONE,
            [serviceLogin],
          ],
          [
            'native-service, VPN on desktop',
            { ...service, isFirefoxClientServiceVpn: true },
            'signup',
            'finalizing.serviceWelcome',
            [
              serviceLogin,
              {
                type: 'NAVIGATE',
                to: '/post_verify/service_welcome',
                state: { origin: 'signup' },
              },
            ],
          ],
          [
            'rp-redirect from signup',
            {},
            'signup',
            'finalizing.rpRedirect',
            [
              {
                type: 'HARD_NAVIGATE',
                to: event.redirect,
                params: { newAccount: 'true' },
              },
            ],
          ],
          [
            'rp-redirect from signin',
            {},
            'signin',
            'finalizing.rpRedirect',
            [
              {
                type: 'HARD_NAVIGATE',
                to: event.redirect,
                params: { newAccountVerification: 'true' },
              },
            ],
          ],
        ])('%s', (_outcome, facts, origin, name, effects) => {
          const transition = reduce(
            'finalizing.resolvingOAuth',
            event,
            { ...context, origin },
            facts
          );
          expect(transition?.state.name).toBe(name);
          expect(transition?.effects).toEqual(effects);
        });
      });

      it('OAUTH_RESOLVED after inline recovery setup -> hard navigate to the redirect', () => {
        expect(
          reduce('finalizing.resolvingOAuth', event, {
            ...signinState,
            returnTo: 'provisioning.inlineRecovery',
          })
        ).toEqual({
          state: { name: 'finalizing.rpRedirect', context: {} },
          effects: [{ type: 'HARD_NAVIGATE', to: event.redirect }],
        });
      });

      it.each`
        errno                               | error
        ${AuthUiErrors.INVALID_TOKEN.errno} | ${AuthUiErrors.INVALID_TOKEN}
        ${undefined}                        | ${AuthUiErrors.UNEXPECTED_ERROR}
      `(
        'OAUTH_FAILED with errno $errno -> back to the code page with the error',
        ({ errno, error }) => {
          expect(
            reduce(
              'finalizing.resolvingOAuth',
              { type: 'OAUTH_FAILED', errno },
              context
            )
          ).toEqual({
            state: {
              name: 'verifying.signupCode',
              context: { origin: 'signup' },
            },
            effects: [],
            error,
          });
        }
      );

      it('OAUTH_FAILED after inline recovery setup -> hard navigate without a redirect', () => {
        expect(
          reduce(
            'finalizing.resolvingOAuth',
            { type: 'OAUTH_FAILED' },
            { ...signinState, returnTo: 'provisioning.inlineRecovery' }
          )
        ).toEqual({
          state: { name: 'finalizing.rpRedirect', context: {} },
          effects: [{ type: 'HARD_NAVIGATE', to: undefined }],
        });
      });
    });

    describe('inlineTotp', () => {
      const guard = {
        type: 'INLINE_TOTP_CHECKED',
        isSignedIn: true,
        hasSigninState: true,
      };

      it.each<[string, Record<string, unknown>, Transition]>([
        [
          'not signed in -> /',
          { isSignedIn: false },
          { state: { name: SIGNUP_DONE }, effects: [navigate('/')] },
        ],
        [
          'TOTP already verified -> /signin_totp_code',
          { totpVerified: true },
          {
            state: { name: SIGNUP_DONE },
            effects: [navigate('/signin_totp_code', signinState)],
          },
        ],
        [
          'no signin state -> /',
          { hasSigninState: false },
          { state: { name: SIGNUP_DONE }, effects: [navigate('/')] },
        ],
        [
          'unverified session -> /signin_token_code; the page sent the code',
          { totpVerified: false, sessionVerified: false },
          {
            state: { name: SIGNUP_DONE },
            effects: [navigate('/signin_token_code', signinState)],
          },
        ],
        [
          'session check not settled -> stay',
          { totpVerified: false },
          {
            state: { name: 'provisioning.inlineTotp', context: signinState },
            effects: [],
          },
        ],
        [
          'verified session -> stay',
          { totpVerified: false, sessionVerified: true },
          {
            state: { name: 'provisioning.inlineTotp', context: signinState },
            effects: [],
          },
        ],
      ])('INLINE_TOTP_CHECKED, %s', (_case, facts, expected) => {
        expect(
          reduce('provisioning.inlineTotp', { ...guard, ...facts }, signinState)
        ).toEqual(expected);
      });

      it('TOTP_ENROLLED -> inlineRecovery', () => {
        expect(
          reduce(
            'provisioning.inlineTotp',
            { type: 'TOTP_ENROLLED' },
            signinState
          )
        ).toEqual({
          state: { name: 'provisioning.inlineRecovery', context: signinState },
          effects: [navigate('/inline_recovery_setup', signinState)],
        });
      });

      it('TOTP_CREATE_FAILED -> exit to /', () => {
        expect(
          reduce(
            'provisioning.inlineTotp',
            { type: 'TOTP_CREATE_FAILED' },
            signinState
          )
        ).toEqual({ state: { name: SIGNUP_DONE }, effects: [navigate('/')] });
      });

      it('MFA_SESSION_INVALID -> exit to /signin', () => {
        expect(
          reduce(
            'provisioning.inlineTotp',
            { type: 'MFA_SESSION_INVALID' },
            signinState
          )
        ).toEqual({
          state: { name: SIGNUP_DONE },
          effects: [navigate('/signin')],
        });
      });
    });

    describe('inlineRecovery', () => {
      it('BACK_TO_TOTP -> inlineTotp', () => {
        expect(
          reduce(
            'provisioning.inlineRecovery',
            { type: 'BACK_TO_TOTP' },
            signinState
          )
        ).toEqual({
          state: { name: 'provisioning.inlineTotp', context: signinState },
          effects: [navigate('/inline_totp_setup', signinState)],
        });
      });

      it('RECOVERY_STATE_MISSING -> /signup', () => {
        expect(
          reduce(
            'provisioning.inlineRecovery',
            { type: 'RECOVERY_STATE_MISSING' },
            signinState
          )
        ).toEqual({
          state: { name: 'provisioning.signupPassword', context: {} },
          effects: [navigate('/signup')],
        });
      });

      it('TOTP_ALREADY_VERIFIED -> exit to /signin_totp_code', () => {
        expect(
          reduce(
            'provisioning.inlineRecovery',
            { type: 'TOTP_ALREADY_VERIFIED' },
            signinState
          )
        ).toEqual({
          state: { name: SIGNUP_DONE },
          effects: [navigate('/signin_totp_code', signinState)],
        });
      });

      it('RECOVERY_SETUP_DONE -> resolve OAuth', () => {
        expect(
          reduce(
            'provisioning.inlineRecovery',
            { type: 'RECOVERY_SETUP_DONE' },
            signinState
          )
        ).toEqual({
          state: {
            name: 'finalizing.resolvingOAuth',
            context: {
              ...signinState,
              returnTo: 'provisioning.inlineRecovery',
            },
          },
          effects: [{ type: 'RESOLVE_OAUTH' }],
        });
      });
    });

    it('returns null for an event the state does not handle', () => {
      expect(reduce('verifying.signupCode', { type: 'SIGNUP_OK' })).toBeNull();
      expect(
        reduce('finalizing.handoff', { type: 'SIGNUP_CODE_OK' })
      ).toBeNull();
    });
  });

  describe('execute', () => {
    it('writes the token secrets into history state for the token routes only', async () => {
      const navigateWithQuery = jest.fn();
      const env = { navigateWithQuery } as unknown as EffectEnv;
      const totp = { secret: 's' };
      const transition: Transition = {
        state: { name: 'provisioning.inlineRecovery', context: signinState },
        effects: [
          navigate('/inline_recovery_setup', signinState),
          navigate('/inline_totp_setup', signinState),
          navigate('/signin_token_code', signinState),
          navigate('/', { prefillEmail: email }),
          navigate('/signin_totp_code'),
        ],
      };

      await signupSlice.execute!(
        transition,
        { type: 'TOTP_ENROLLED' },
        { ...tokens, totp, kB: 'kB' },
        env
      );

      expect(navigateWithQuery.mock.calls).toEqual([
        [
          '/inline_recovery_setup',
          { state: { ...signinState, ...tokens, totp }, replace: false },
        ],
        [
          '/inline_totp_setup',
          { state: { ...signinState, ...tokens }, replace: false },
        ],
        [
          '/signin_token_code',
          { state: { ...signinState, ...tokens }, replace: false },
        ],
        ['/', { state: { prefillEmail: email }, replace: false }],
        ['/signin_totp_code', { state: undefined, replace: false }],
      ]);
      expect(transition.state.context).toEqual(signinState);
    });

    it('returns the original OAuth error, not a lookup by errno', async () => {
      const error = new OAuthError('TRY_AGAIN');
      const event = { type: 'OAUTH_FAILED', errno: error.errno };
      const transition = reduce('finalizing.resolvingOAuth', event, {
        returnTo: 'verifying.signupCode',
      })!;
      expect(
        await signupSlice.execute!(
          transition,
          event,
          { oauth: { error } },
          {} as EffectEnv
        )
      ).toEqual({ error });
    });
  });
});
