/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AuthUiErrors } from '../auth-errors/auth-errors';
import type { EffectEnv } from './effects';
import { RESET_DONE, ResetStateName, resetSlice } from './reset-slice';
import { AUTH_MACHINE_SLICES } from './slices';
import type { AuthMachineEvent, AuthMachineState, Transition } from './types';

const email = 'user@example.com';
const tokens = {
  code: '12345678',
  token: 'passwordForgotToken',
  accountResetToken: 'accountResetToken',
};
const context = {
  email,
  emailToHashWith: email,
  uid: 'abc123',
  estimatedSyncDeviceCount: 1,
};

function reduce(
  name: ResetStateName,
  event: AuthMachineEvent,
  stateContext: Record<string, unknown> = context,
  facts: unknown = {}
) {
  return resetSlice.reduce({ name, context: stateContext }, event, facts);
}

function fromRoute(path: string, locationState: unknown) {
  return resetSlice.stateFromRoute(path, locationState, ['reset']);
}

function navigate(to: string, state: unknown, replace = false) {
  return [{ type: 'NAVIGATE', to, state, replace, withQuery: true }];
}

describe('resetSlice', () => {
  it('is registered for the reset flow', () => {
    expect(AUTH_MACHINE_SLICES).toContain(resetSlice);
    expect(resetSlice.flows).toEqual(['reset']);
  });

  describe('stateFromRoute', () => {
    const codeState = { ...context, code: '1', token: 't' };
    it.each`
      path                                      | valid                                                    | expected
      ${'/confirm_reset_password'}              | ${{ email, metricsContext: {} }}                         | ${'resetPassword.confirmOtp'}
      ${'/confirm_totp_reset_password'}         | ${codeState}                                             | ${'resetPassword.confirmTotp'}
      ${'/reset_password_totp_recovery_choice'} | ${codeState}                                             | ${'resetPassword.recoveryChoice'}
      ${'/reset_password_recovery_phone'}       | ${codeState}                                             | ${'resetPassword.recoveryPhone'}
      ${'/confirm_backup_code_reset_password'}  | ${codeState}                                             | ${'resetPassword.confirmBackupCode'}
      ${'/account_recovery_confirm_key'}        | ${codeState}                                             | ${'resetPassword.confirmRecoveryKey'}
      ${'/complete_reset_password'}             | ${codeState}                                             | ${'resetPassword.newPassword'}
      ${'/account_recovery_reset_password'}     | ${{ email, accountResetToken: 'a', recoveryKeyId: 'k' }} | ${'resetPassword.newPasswordWithKey'}
    `(
      '$path -> $expected with state, null without',
      ({ path, valid, expected }) => {
        expect(fromRoute(path, valid)?.name).toBe(expected);
        expect(fromRoute(`${path}/`, valid)?.name).toBe(expected);
        expect(fromRoute(path, null)).toBeNull();
        expect(fromRoute(path, { email })).toBeNull();
      }
    );

    it.each<[string, Record<string, unknown>]>([
      ['/confirm_reset_password', { metricsContext: {} }],
      ['/complete_reset_password', { email, code: '1' }],
      ['/complete_reset_password', { email, token: 't' }],
      [
        '/account_recovery_reset_password',
        { accountResetToken: 'a', recoveryKeyId: 'k' },
      ],
      ['/account_recovery_reset_password', { email, accountResetToken: 'a' }],
      ['/account_recovery_reset_password', { email, recoveryKeyId: 'k' }],
    ])('%s -> null when only %j is present', (path, partial) => {
      expect(fromRoute(path, partial)).toBeNull();
    });

    it('/reset_password needs no state', () => {
      expect(fromRoute('/reset_password', null)).toEqual({
        name: 'resetPassword.enterEmail',
        context: {},
      });
    });

    it.each([
      ['/reset_password_verified', 'resetPassword.confirmed'],
      [
        '/reset_password_with_recovery_key_verified',
        'resetPassword.confirmedWithKey',
      ],
    ])('%s needs no state', (path, name) => {
      expect(fromRoute(path, null)).toEqual({ name, context: {} });
    });

    it('accepts an accountResetToken on the recovery key page', () => {
      expect(
        fromRoute('/account_recovery_confirm_key', {
          email,
          accountResetToken: 'a',
        })?.name
      ).toBe('resetPassword.confirmRecoveryKey');
    });

    it('keeps tokens, the key hint and kB out of the context', () => {
      const state = fromRoute('/complete_reset_password', {
        ...context,
        ...tokens,
        recoveryKeyHint: 'hint',
        kB: 'kB',
      });
      expect(state?.context).toEqual(context);
    });

    it('returns null for a route outside the slice', () => {
      expect(fromRoute('/signin', codeState)).toBeNull();
    });
  });

  describe('reduce', () => {
    it('enterEmail: RESET_OTP_SENT -> confirmOtp', () => {
      const metricsContext = { flowId: 'f' };
      expect(
        reduce(
          'resetPassword.enterEmail',
          { type: 'RESET_OTP_SENT', email, metricsContext },
          {}
        )
      ).toEqual({
        state: {
          name: 'resetPassword.confirmOtp',
          context: { email, metricsContext },
        },
        effects: navigate('/confirm_reset_password', { email, metricsContext }),
      });
    });

    describe('confirmOtp: RESET_OTP_VERIFIED', () => {
      it.each`
        totpExists | recoveryKeyExists | expected
        ${true}    | ${false}          | ${['resetPassword.confirmTotp', '/confirm_totp_reset_password']}
        ${false}   | ${true}           | ${['resetPassword.confirmRecoveryKey', '/account_recovery_confirm_key']}
        ${true}    | ${true}           | ${['resetPassword.confirmRecoveryKey', '/account_recovery_confirm_key']}
        ${false}   | ${false}          | ${['resetPassword.newPassword', '/complete_reset_password']}
      `(
        'totpExists=$totpExists, recoveryKeyExists=$recoveryKeyExists -> $expected.0',
        ({ totpExists, recoveryKeyExists, expected: [name, to] }) => {
          const facts = {
            uid: 'abc123',
            emailToHashWith: email,
            recoveryKeyExists,
          };
          // Only the recovery key page reads totpExists.
          const next = {
            email,
            ...facts,
            ...(to === '/account_recovery_confirm_key' && { totpExists }),
          };
          expect(
            reduce(
              'resetPassword.confirmOtp',
              { type: 'RESET_OTP_VERIFIED', ...facts, totpExists },
              { email, metricsContext: {} }
            )
          ).toEqual({
            state: { name, context: next },
            effects: navigate(to, next, true),
          });
        }
      );

      it('drops tokens a page puts in the event', () => {
        const transition = reduce(
          'resetPassword.confirmOtp',
          { type: 'RESET_OTP_VERIFIED', ...tokens, recoveryKeyHint: 'hint' },
          { email }
        );
        expect(transition?.state.context).toEqual({ email });
      });
    });

    it('confirmOtp: USE_DIFFERENT_ACCOUNT -> exit to / with the email', () => {
      expect(
        reduce('resetPassword.confirmOtp', { type: 'USE_DIFFERENT_ACCOUNT' })
      ).toEqual({
        state: { name: RESET_DONE },
        effects: [
          {
            type: 'NAVIGATE',
            to: '/',
            state: { prefillEmail: email },
            withQuery: true,
          },
        ],
      });
    });

    it.each([
      'resetPassword.confirmTotp',
      'resetPassword.recoveryPhone',
      'resetPassword.confirmBackupCode',
    ] as const)('%s: RESET_2FA_OK -> newPassword', (name) => {
      expect(reduce(name, { type: 'RESET_2FA_OK' })).toEqual({
        state: { name: 'resetPassword.newPassword', context },
        effects: navigate('/complete_reset_password', context, true),
      });
    });

    it('confirmBackupCode: RESET_2FA_OK drops the phone fields', () => {
      expect(
        reduce(
          'resetPassword.confirmBackupCode',
          { type: 'RESET_2FA_OK' },
          { ...context, lastFourPhoneDigits: '1234', numBackupCodes: 3 }
        )?.state.context
      ).toEqual(context);
    });

    it('recoveryPhone: RESET_2FA_OK keeps the phone fields', () => {
      const phoneContext = { ...context, lastFourPhoneDigits: '1234' };
      expect(
        reduce(
          'resetPassword.recoveryPhone',
          { type: 'RESET_2FA_OK' },
          phoneContext
        )?.state.context
      ).toEqual(phoneContext);
    });

    it('confirmTotp: TROUBLE_WITH_CODE -> recoveryChoice (push)', () => {
      expect(
        reduce('resetPassword.confirmTotp', { type: 'TROUBLE_WITH_CODE' })
      ).toEqual({
        state: { name: 'resetPassword.recoveryChoice', context },
        effects: navigate('/reset_password_totp_recovery_choice', context),
      });
    });

    it('confirmTotp: USE_DIFFERENT_ACCOUNT -> exit to /', () => {
      expect(
        reduce('resetPassword.confirmTotp', { type: 'USE_DIFFERENT_ACCOUNT' })
      ).toEqual({
        state: { name: RESET_DONE },
        effects: [{ type: 'NAVIGATE', to: '/', withQuery: true }],
      });
    });

    describe('recoveryChoice', () => {
      const loaded = {
        type: 'RECOVERY_METHODS_LOADED',
        hasPhone: true,
        numBackupCodes: 0,
        lastFourPhoneDigits: '1234',
      };
      const phoneContext = {
        ...context,
        lastFourPhoneDigits: '1234',
        numBackupCodes: 0,
      };

      it('RECOVERY_METHODS_LOADED with a phone and no backup codes -> stay and auto-send', () => {
        expect(reduce('resetPassword.recoveryChoice', loaded)).toEqual({
          state: {
            name: 'resetPassword.recoveryChoice',
            context: { ...phoneContext, autoSendAttempted: true },
          },
          effects: [],
        });
      });

      it('RECOVERY_METHODS_LOADED with a phone and backup codes -> stay', () => {
        expect(
          reduce('resetPassword.recoveryChoice', {
            ...loaded,
            numBackupCodes: 3,
          })
        ).toEqual({
          state: {
            name: 'resetPassword.recoveryChoice',
            context: { ...phoneContext, numBackupCodes: 3 },
          },
          effects: [],
        });
      });

      it('RECOVERY_METHODS_LOADED without a phone -> confirmBackupCode', () => {
        expect(
          reduce('resetPassword.recoveryChoice', { ...loaded, hasPhone: false })
        ).toEqual({
          state: { name: 'resetPassword.confirmBackupCode', context },
          effects: navigate(
            '/confirm_backup_code_reset_password',
            context,
            true
          ),
        });
      });

      it('RECOVERY_METHODS_FAILED with an invalid token -> enterEmail', () => {
        expect(
          reduce('resetPassword.recoveryChoice', {
            type: 'RECOVERY_METHODS_FAILED',
            errno: AuthUiErrors.INVALID_TOKEN.errno,
          })
        ).toEqual({
          state: { name: 'resetPassword.enterEmail', context: {} },
          effects: [
            { type: 'NAVIGATE', to: '/reset_password', withQuery: true },
          ],
        });
      });

      it('RECOVERY_METHODS_FAILED with another error -> confirmBackupCode', () => {
        expect(
          reduce('resetPassword.recoveryChoice', {
            type: 'RECOVERY_METHODS_FAILED',
            errno: AuthUiErrors.UNEXPECTED_ERROR.errno,
          })?.state.name
        ).toBe('resetPassword.confirmBackupCode');
      });

      it('PHONE_CODE_SENT after the auto-send -> recoveryPhone (replace)', () => {
        const sendError = { errno: 999 };
        expect(
          reduce(
            'resetPassword.recoveryChoice',
            { type: 'PHONE_CODE_SENT', sendError },
            { ...phoneContext, autoSendAttempted: true }
          )
        ).toEqual({
          state: {
            name: 'resetPassword.recoveryPhone',
            context: { ...phoneContext, sendError },
          },
          effects: navigate(
            '/reset_password_recovery_phone',
            { ...phoneContext, sendError },
            true
          ),
        });
      });

      it('PHONE_CODE_SENT from the user choice -> recoveryPhone (push)', () => {
        const next = { ...phoneContext, sendError: undefined };
        expect(
          reduce(
            'resetPassword.recoveryChoice',
            { type: 'PHONE_CODE_SENT' },
            phoneContext
          )?.effects
        ).toEqual(navigate('/reset_password_recovery_phone', next));
      });

      it('CHOOSE_BACKUP_CODE -> confirmBackupCode (push)', () => {
        expect(
          reduce(
            'resetPassword.recoveryChoice',
            { type: 'CHOOSE_BACKUP_CODE' },
            phoneContext
          )
        ).toEqual({
          state: { name: 'resetPassword.confirmBackupCode', context },
          effects: navigate('/confirm_backup_code_reset_password', context),
        });
      });
    });

    it('recoveryPhone: USE_BACKUP_CODE -> confirmBackupCode', () => {
      expect(
        reduce('resetPassword.recoveryPhone', { type: 'USE_BACKUP_CODE' })
      ).toEqual({
        state: { name: 'resetPassword.confirmBackupCode', context },
        effects: navigate('/confirm_backup_code_reset_password', context),
      });
    });

    it('confirmRecoveryKey: RECOVERY_KEY_OK -> newPasswordWithKey', () => {
      const { uid, ...rest } = context;
      const next = { ...rest, recoveryKeyId: 'keyId' };
      expect(
        reduce(
          'resetPassword.confirmRecoveryKey',
          {
            type: 'RECOVERY_KEY_OK',
            recoveryKeyId: 'keyId',
            accountResetToken: 'accountResetToken',
          },
          { ...context, recoveryKeyExists: true, totpExists: true }
        )
      ).toEqual({
        state: { name: 'resetPassword.newPasswordWithKey', context: next },
        effects: navigate('/account_recovery_reset_password', next, true),
      });
    });

    it.each`
      totpExists | name                           | to
      ${true}    | ${'resetPassword.confirmTotp'} | ${'/confirm_totp_reset_password'}
      ${false}   | ${'resetPassword.newPassword'} | ${'/complete_reset_password'}
    `(
      'confirmRecoveryKey: RECOVERY_KEY_LOST, totpExists=$totpExists -> $name',
      ({ totpExists, name, to }) => {
        const keyContext = { ...context, totpExists };
        expect(
          reduce(
            'resetPassword.confirmRecoveryKey',
            { type: 'RECOVERY_KEY_LOST' },
            keyContext
          )
        ).toEqual({
          state: { name, context },
          effects: navigate(to, context),
        });
      }
    );

    it('a second RECOVERY_KEY_LOST after 2FA does not ask for 2FA again', () => {
      const events: AuthMachineEvent[] = [
        { type: 'RECOVERY_KEY_LOST' },
        { type: 'RESET_2FA_OK' },
        { type: 'USE_RECOVERY_KEY' },
        { type: 'RECOVERY_KEY_LOST' },
      ];
      const end = events.reduce<AuthMachineState>(
        (state, event) => resetSlice.reduce(state, event, {})!.state,
        {
          name: 'resetPassword.confirmRecoveryKey',
          context: { ...context, totpExists: true },
        }
      );
      expect(end.name).toBe('resetPassword.newPassword');
    });

    it('newPassword: USE_RECOVERY_KEY -> confirmRecoveryKey', () => {
      expect(
        reduce('resetPassword.newPassword', { type: 'USE_RECOVERY_KEY' })
      ).toEqual({
        state: { name: 'resetPassword.confirmRecoveryKey', context },
        effects: navigate('/account_recovery_confirm_key', context),
      });
    });

    describe('PASSWORD_RESET_OK', () => {
      const ok = (sessionVerified: boolean) => ({
        type: 'PASSWORD_RESET_OK',
        sessionVerified,
      });

      it('newPassword, unverified session -> /signin', () => {
        expect(reduce('resetPassword.newPassword', ok(false))).toEqual({
          state: { name: RESET_DONE },
          effects: [
            {
              type: 'NAVIGATE',
              to: '/signin',
              state: { email },
              replace: true,
              withQuery: true,
            },
          ],
        });
      });

      it('newPassword, verified web session -> success alert and /settings', () => {
        expect(reduce('resetPassword.newPassword', ok(true))?.effects).toEqual([
          {
            type: 'ALERT_SUCCESS',
            ftlId: 'reset-password-complete-header',
            fallback: 'Your password has been reset',
          },
          { type: 'NAVIGATE', to: '/settings', replace: true, withQuery: true },
        ]);
      });

      it('newPassword, verified OAuth session -> /reset_password_verified', () => {
        expect(
          reduce('resetPassword.newPassword', ok(true), context, {
            isOAuth: true,
          })?.effects
        ).toEqual([
          {
            type: 'NAVIGATE',
            to: '/reset_password_verified',
            replace: true,
            withQuery: true,
          },
        ]);
      });

      it('newPasswordWithKey, verified -> /reset_password_with_recovery_key_verified', () => {
        expect(
          reduce('resetPassword.newPasswordWithKey', ok(true))?.effects
        ).toEqual([
          {
            type: 'NAVIGATE',
            to: '/reset_password_with_recovery_key_verified',
            state: { email },
            withQuery: true,
          },
        ]);
      });

      it('newPasswordWithKey, verified, sends the original email', () => {
        expect(
          reduce('resetPassword.newPasswordWithKey', ok(true), {
            email,
            emailToHashWith: 'original@example.com',
          })?.effects[0]
        ).toMatchObject({ state: { email: 'original@example.com' } });
      });

      it('newPasswordWithKey, unverified session -> /signin', () => {
        expect(
          reduce('resetPassword.newPasswordWithKey', ok(false))?.effects[0]
        ).toMatchObject({ to: '/signin', state: { email }, replace: true });
      });

      it('newPasswordWithKey on mobile -> no navigation', () => {
        expect(
          reduce('resetPassword.newPasswordWithKey', ok(true), context, {
            isFirefoxMobileClient: true,
          })
        ).toEqual({ state: { name: RESET_DONE }, effects: [] });
      });

      it('reads the integration facts from the event', () => {
        expect(
          reduce('resetPassword.newPasswordWithKey', {
            ...ok(true),
            isFirefoxMobileClient: true,
          })
        ).toEqual({ state: { name: RESET_DONE }, effects: [] });
      });

      it('passes the success banner to /signin', () => {
        const successBanner = { localizedSuccessBannerHeading: 'Done' };
        expect(
          reduce('resetPassword.newPassword', { ...ok(false), successBanner })
            ?.effects[0]
        ).toMatchObject({ state: { email, successBanner } });
      });

      const newPassword = 'resetPassword.newPassword';
      const newPasswordWithKey = 'resetPassword.newPasswordWithKey';
      const sync = { isSync: true };
      const syncOAuth = { isOAuth: true, isSync: true };
      const nonSyncOAuth = { isOAuth: true, isFirefoxNonSync: true };
      const mobileOAuth = { ...syncOAuth, isFirefoxMobileClient: true };
      const toSettings = [
        {
          type: 'ALERT_SUCCESS',
          ftlId: 'reset-password-complete-header',
          fallback: 'Your password has been reset',
        },
        { type: 'NAVIGATE', to: '/settings', replace: true, withQuery: true },
      ];
      const toConfirmedWithKey = [
        {
          type: 'NAVIGATE',
          to: '/reset_password_with_recovery_key_verified',
          state: { email },
          withQuery: true,
        },
      ];
      const fxaOAuthLogin = { type: 'FXA_OAUTH_LOGIN', action: 'signin' };

      it('Sync without OAuth -> FXA_LOGIN before the navigation', () => {
        expect(reduce(newPassword, ok(true), context, sync)).toEqual({
          state: { name: RESET_DONE },
          effects: [{ type: 'FXA_LOGIN' }, ...toSettings],
        });
      });

      describe.each<
        [string, ResetStateName, Record<string, boolean>, unknown[]]
      >([
        ['Sync OAuth', newPassword, syncOAuth, toSettings],
        [
          'Sync OAuth with key',
          newPasswordWithKey,
          syncOAuth,
          toConfirmedWithKey,
        ],
        ['Firefox non-Sync OAuth', newPassword, nonSyncOAuth, toSettings],
        ['Firefox mobile with key', newPasswordWithKey, mobileOAuth, []],
      ])('%s', (_label, name, integrationFacts, navigation) => {
        const event = { ...ok(true), ...integrationFacts };
        const resolving = {
          name,
          context: { ...context, sessionVerified: true, ...integrationFacts },
        };

        it('PASSWORD_RESET_OK -> FXA_LOGIN and RESOLVE_OAUTH, and keeps the facts', () => {
          expect(reduce(name, event)).toEqual({
            state: resolving,
            effects: [{ type: 'FXA_LOGIN' }, { type: 'RESOLVE_OAUTH' }],
          });
        });

        it('OAUTH_RESOLVED -> FXA_OAUTH_LOGIN before the navigation', () => {
          expect(
            reduce(name, { type: 'OAUTH_RESOLVED' }, resolving.context)
          ).toEqual({
            state: { name: RESET_DONE },
            effects: [fxaOAuthLogin, ...navigation],
          });
        });

        it('OAUTH_FAILED -> the navigation without FXA_OAUTH_LOGIN', () => {
          expect(
            reduce(name, { type: 'OAUTH_FAILED', errno: 1 }, resolving.context)
          ).toEqual({ state: { name: RESET_DONE }, effects: navigation });
        });

        it('unverified session -> no completion effects', () => {
          const types = reduce(name, {
            ...event,
            sessionVerified: false,
          })?.effects.map(({ type }) => type);
          expect(types).toEqual(navigation.length ? ['NAVIGATE'] : []);
        });
      });
    });

    describe('confirmed', () => {
      const name = 'resetPassword.confirmed';
      const account = { email, uid: 'abc123', verified: true };
      const toSettings = [
        { type: 'NAVIGATE', to: '/settings', withQuery: true },
      ];

      it('CONTINUE without OAuth -> /settings', () => {
        expect(
          reduce(name, { type: 'CONTINUE', isOAuth: false, ...account }, {})
        ).toEqual({ state: { name: RESET_DONE }, effects: toSettings });
      });

      it('CONTINUE with OAuth -> stay and resolve, without tokens in state', () => {
        expect(
          reduce(
            name,
            {
              type: 'CONTINUE',
              isOAuth: true,
              ...account,
              sessionToken: 'sessionToken',
            },
            {}
          )
        ).toEqual({
          state: { name, context: account },
          effects: [{ type: 'RESOLVE_OAUTH' }],
        });
      });

      it('OAUTH_RESOLVED with a redirect -> stay and leave for the RP', () => {
        const redirect = 'https://rp.example.com/';
        expect(
          reduce(name, { type: 'OAUTH_RESOLVED', redirect }, account)
        ).toEqual({
          state: { name, context: account },
          effects: [{ type: 'HARD_NAVIGATE', to: redirect }],
        });
      });

      it('OAUTH_RESOLVED without a redirect -> /settings', () => {
        expect(reduce(name, { type: 'OAUTH_RESOLVED' }, account)).toEqual({
          state: { name: RESET_DONE },
          effects: toSettings,
        });
      });

      it.each([
        AuthUiErrors.TOTP_REQUIRED.errno,
        AuthUiErrors.INSUFFICIENT_ACR_VALUES.errno,
      ])('OAUTH_FAILED with errno %s -> /inline_totp_setup', (errno) => {
        expect(reduce(name, { type: 'OAUTH_FAILED', errno }, account)).toEqual({
          state: { name: RESET_DONE },
          effects: [
            {
              type: 'NAVIGATE',
              to: '/inline_totp_setup',
              state: account,
              withQuery: true,
            },
          ],
        });
      });

      it('OAUTH_FAILED with another errno -> stay and log', () => {
        expect(
          reduce(name, { type: 'OAUTH_FAILED', errno: 999 }, account)
        ).toEqual({
          state: { name, context: account },
          effects: [{ type: 'LOG_LOGIN_ERROR' }],
        });
      });
    });

    describe('confirmedWithKey', () => {
      const name = 'resetPassword.confirmedWithKey';
      const replaceTo = (to: string) => ({
        type: 'NAVIGATE',
        to,
        replace: true,
        withQuery: true,
      });

      it.each([
        [true, RESET_DONE, '/settings'],
        [false, 'resetPassword.confirmed', '/reset_password_verified'],
      ])(
        'NEW_KEY_MISSING, isSync=%s -> %s, then the alert',
        (isSync, next, to) => {
          expect(reduce(name, { type: 'NEW_KEY_MISSING', isSync })).toEqual({
            state: { name: next },
            effects: [
              replaceTo(to),
              {
                type: 'ALERT_SUCCESS',
                ftlId: 'reset-password-complete-header',
                fallback: 'Your password has been reset',
              },
            ],
          });
        }
      );

      it.each`
        isOAuth  | isSync   | hasSession | to
        ${false} | ${false} | ${true}    | ${'/settings'}
        ${true}  | ${true}  | ${true}    | ${'/settings'}
        ${true}  | ${true}  | ${false}   | ${'/settings'}
        ${true}  | ${false} | ${false}   | ${'/signin'}
      `(
        'CONTINUE, isOAuth=$isOAuth isSync=$isSync hasSession=$hasSession -> $to',
        ({ to, ...facts }) => {
          expect(reduce(name, { type: 'CONTINUE', ...facts })).toEqual({
            state: { name: RESET_DONE },
            effects: [replaceTo(to)],
          });
        }
      );

      it.each<[string, AuthMachineEvent, Transition['effects']]>([
        [
          'CONTINUE for OAuth non-Sync resolves OAuth',
          { type: 'CONTINUE', isOAuth: true, isSync: false, hasSession: true },
          [{ type: 'RESOLVE_OAUTH' }],
        ],
        [
          'OAUTH_RESOLVED leaves for the RP',
          { type: 'OAUTH_RESOLVED', redirect: 'https://rp.example.com/' },
          [{ type: 'HARD_NAVIGATE', to: 'https://rp.example.com/' }],
        ],
        [
          'OAUTH_FAILED has no effect, also for TOTP_REQUIRED',
          {
            type: 'OAUTH_FAILED',
            errno: AuthUiErrors.TOTP_REQUIRED.errno,
          },
          [],
        ],
      ])('%s and stays', (_, event, effects) => {
        expect(reduce(name, event)).toEqual({
          state: { name, context },
          effects,
        });
      });
    });

    it('returns null for an event the state does not handle', () => {
      expect(
        reduce('resetPassword.enterEmail', { type: 'RESET_2FA_OK' })
      ).toBeNull();
    });
  });

  describe('execute', () => {
    it('writes the token secrets into history state for reset routes only', async () => {
      const navigateWithQuery = jest.fn();
      const env = { navigateWithQuery } as unknown as EffectEnv;
      const transition: Transition = {
        state: { name: 'resetPassword.newPassword', context },
        effects: [
          {
            type: 'NAVIGATE',
            to: '/complete_reset_password',
            state: context,
            replace: true,
            withQuery: true,
          },
          {
            type: 'NAVIGATE',
            to: '/',
            state: { prefillEmail: email },
            withQuery: true,
          },
        ],
      };

      await resetSlice.execute!(
        transition,
        { type: 'RESET_2FA_OK' },
        { ...tokens, kB: 'kB' },
        env
      );

      expect(navigateWithQuery.mock.calls).toEqual([
        [
          '/complete_reset_password',
          { state: { ...context, ...tokens }, replace: true },
        ],
        ['/', { state: { prefillEmail: email }, replace: undefined }],
      ]);
      expect(transition.state.context).toEqual(context);
    });

    it('leaves NAVIGATE state unchanged when the page passes no secrets', async () => {
      const navigateWithQuery = jest.fn();
      const env = { navigateWithQuery } as unknown as EffectEnv;
      const transition: Transition = {
        state: { name: 'resetPassword.newPassword', context },
        effects: [
          {
            type: 'NAVIGATE',
            to: '/complete_reset_password',
            state: context,
            withQuery: true,
          },
        ],
      };

      await resetSlice.execute!(transition, { type: 'RESET_2FA_OK' }, {}, env);

      expect(navigateWithQuery).toHaveBeenCalledWith(
        '/complete_reset_password',
        { state: context, replace: undefined }
      );
    });

    it('does not write tokens into history state for /confirm_reset_password', async () => {
      const navigateWithQuery = jest.fn();
      const env = { navigateWithQuery } as unknown as EffectEnv;
      const otpState = { email, metricsContext: {} };
      const transition: Transition = {
        state: { name: 'resetPassword.confirmOtp', context: otpState },
        effects: [
          {
            type: 'NAVIGATE',
            to: '/confirm_reset_password',
            state: otpState,
            withQuery: true,
          },
        ],
      };

      await resetSlice.execute!(
        transition,
        { type: 'RESET_OTP_SENT' },
        tokens,
        env
      );

      expect(navigateWithQuery).toHaveBeenCalledWith(
        '/confirm_reset_password',
        {
          state: otpState,
          replace: undefined,
        }
      );
    });
  });
});
