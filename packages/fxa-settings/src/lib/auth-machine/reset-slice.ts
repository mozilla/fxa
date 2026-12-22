/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AuthUiErrors, type AuthUiError } from '../auth-errors/auth-errors';
import { runEffects } from './effects';
import {
  decideRecoveryChoice,
  routeAfterResetComplete,
  routeAfterResetOtp,
} from './reset';
import type {
  AuthEffect,
  AuthMachineSlice,
  AuthMachineState,
  Transition,
} from './types';

type Fields = Record<string, unknown>;

export type ResetStateName =
  | 'resetPassword.enterEmail'
  | 'resetPassword.confirmOtp'
  | 'resetPassword.confirmTotp'
  | 'resetPassword.recoveryChoice'
  | 'resetPassword.recoveryPhone'
  | 'resetPassword.confirmBackupCode'
  | 'resetPassword.confirmRecoveryKey'
  | 'resetPassword.newPassword'
  | 'resetPassword.newPasswordWithKey'
  | 'resetPassword.confirmed'
  | 'resetPassword.confirmedWithKey';

/** The state after a transition that leaves the reset routes. */
export const RESET_DONE = 'resetPassword.done';

/** Integration facts the provider passes to reduce. */
interface ResetFacts {
  isOAuth?: boolean;
  isSync?: boolean;
  isFirefoxNonSync?: boolean;
  isFirefoxMobileClient?: boolean;
}

// Pages pass these as secrets; the executor writes them into history state.
// The key hint is user text, so it stays out of state too.
const RESET_TOKEN_KEYS = [
  'code',
  'token',
  'accountResetToken',
  'recoveryKeyHint',
];
// kB stays in sensitiveDataClient, so it is never copied into state either.
const SECRET_KEYS = [...RESET_TOKEN_KEYS, 'kB'];
// /inline_totp_setup reads these from history state.
const SESSION_TOKEN_KEYS = ['sessionToken', 'keyFetchToken', 'unwrapBKey'];

// The fields each page hands on. A stale totpExists would ask for 2FA twice.
const KEY_RESET_FIELDS = [
  'email',
  'emailToHashWith',
  'estimatedSyncDeviceCount',
  'hasPasskey',
  'hasPasskeyWraps',
];
const RESET_FIELDS = [...KEY_RESET_FIELDS, 'recoveryKeyExists', 'uid'];

const RESET_RESULT_KEYS = [
  'sessionVerified',
  'isOAuth',
  'isSync',
  'isFirefoxNonSync',
  'isFirefoxMobileClient',
];

const TOKEN_FREE_ROUTES = [
  '/reset_password',
  '/confirm_reset_password',
  '/reset_password_verified',
  '/reset_password_with_recovery_key_verified',
];

const hasCodeAndToken = (s: Fields) => !!(s.code && s.token);

const ROUTES: Record<
  string,
  { name: ResetStateName; isValid: (s: Fields) => boolean }
> = {
  '/reset_password': { name: 'resetPassword.enterEmail', isValid: () => true },
  '/confirm_reset_password': {
    name: 'resetPassword.confirmOtp',
    isValid: (s) => !!(s.email && s.metricsContext),
  },
  '/confirm_totp_reset_password': {
    name: 'resetPassword.confirmTotp',
    isValid: hasCodeAndToken,
  },
  '/reset_password_totp_recovery_choice': {
    name: 'resetPassword.recoveryChoice',
    isValid: hasCodeAndToken,
  },
  '/reset_password_recovery_phone': {
    name: 'resetPassword.recoveryPhone',
    isValid: hasCodeAndToken,
  },
  '/confirm_backup_code_reset_password': {
    name: 'resetPassword.confirmBackupCode',
    isValid: hasCodeAndToken,
  },
  '/account_recovery_confirm_key': {
    name: 'resetPassword.confirmRecoveryKey',
    isValid: (s) => hasCodeAndToken(s) || !!s.accountResetToken,
  },
  '/complete_reset_password': {
    name: 'resetPassword.newPassword',
    isValid: hasCodeAndToken,
  },
  '/account_recovery_reset_password': {
    name: 'resetPassword.newPasswordWithKey',
    isValid: (s) => !!(s.accountResetToken && s.email && s.recoveryKeyId),
  },
  // These two pages read the stored account, not history state.
  '/reset_password_verified': {
    name: 'resetPassword.confirmed',
    isValid: () => true,
  },
  '/reset_password_with_recovery_key_verified': {
    name: 'resetPassword.confirmedWithKey',
    isValid: () => true,
  },
};

const PATHS = Object.fromEntries(
  Object.entries(ROUTES).map(([path, { name }]) => [name, path])
) as Record<ResetStateName, string>;

function withoutSecrets(fields: Fields): Fields {
  return Object.fromEntries(
    Object.entries(fields).filter(([key]) => !SECRET_KEYS.includes(key))
  );
}

function pick(fields: Fields, keys: string[]): Fields {
  return Object.fromEntries(
    Object.entries(fields).filter(([key]) => keys.includes(key))
  );
}

function go(
  name: ResetStateName,
  context: Fields,
  replace = false
): Transition {
  return {
    state: { name, context },
    effects: [
      {
        type: 'NAVIGATE',
        to: PATHS[name],
        state: context,
        replace,
        withQuery: true,
      },
    ],
  };
}

function stay(name: ResetStateName, context: Fields): Transition {
  return { state: { name, context }, effects: [] };
}

function leave(...effects: AuthEffect[]): Transition {
  return { state: { name: RESET_DONE }, effects };
}

// The page can stay open after a hard navigation, so its state must still accept CONTINUE.
function redirectToRp(
  name: ResetStateName,
  context: Fields,
  redirect: unknown
): Transition {
  return {
    state: { name, context },
    effects: [{ type: 'HARD_NAVIGATE', to: redirect as string }],
  };
}

const toEnterEmail: Transition = {
  state: { name: 'resetPassword.enterEmail', context: {} },
  effects: [{ type: 'NAVIGATE', to: '/reset_password', withQuery: true }],
};

const RESET_COMPLETE_ALERT: AuthEffect = {
  type: 'ALERT_SUCCESS',
  ftlId: 'reset-password-complete-header',
  fallback: 'Your password has been reset',
};

function afterResetComplete(
  state: AuthMachineState,
  event: Fields,
  facts: ResetFacts
): Transition {
  const context = state.context ?? {};
  // The page sends its own integration facts with the event, and they win.
  const f = { ...facts, ...event } as ResetFacts;
  const route = routeAfterResetComplete({
    usedRecoveryKey: state.name === 'resetPassword.newPasswordWithKey',
    sessionVerified: !!event.sessionVerified,
    isOAuth: !!f.isOAuth,
    isSync: !!f.isSync,
    isFirefoxNonSync: !!f.isFirefoxNonSync,
    isFirefoxMobileClient: !!f.isFirefoxMobileClient,
  });
  const email = context.email;
  switch (route) {
    case null:
      return leave();
    case '/signin':
      return leave({
        type: 'NAVIGATE',
        to: route,
        state: { email, successBanner: event.successBanner },
        replace: true,
        withQuery: true,
      });
    case '/reset_password_with_recovery_key_verified':
      return leave({
        type: 'NAVIGATE',
        to: route,
        state: { email: context.emailToHashWith || email },
        withQuery: true,
      });
    case '/reset_password_verified':
      return leave({
        type: 'NAVIGATE',
        to: route,
        replace: true,
        withQuery: true,
      });
    case '/settings':
      return leave(RESET_COMPLETE_ALERT, {
        type: 'NAVIGATE',
        to: route,
        replace: true,
        withQuery: true,
      });
  }
}

/** Adds the web channel and OAuth effects for a verified Firefox session. */
function completeReset(
  state: AuthMachineState,
  event: Fields,
  facts: ResetFacts
): Transition {
  const f = { ...facts, ...event } as ResetFacts;
  const done = afterResetComplete(state, event, facts);
  if (!event.sessionVerified || !(f.isSync || f.isFirefoxNonSync)) {
    return done;
  }
  if (!f.isOAuth) {
    return { ...done, effects: [{ type: 'FXA_LOGIN' }, ...done.effects] };
  }
  return {
    // The OAuth follow-up event needs these fields to pick the route.
    state: {
      ...state,
      context: { ...state.context, ...pick(event, RESET_RESULT_KEYS) },
    },
    effects: [{ type: 'FXA_LOGIN' }, { type: 'RESOLVE_OAUTH' }],
  };
}

function reduceRecoveryMethods(context: Fields, event: Fields): Transition {
  const loaded = event.type === 'RECOVERY_METHODS_LOADED';
  const numBackupCodes = loaded ? Number(event.numBackupCodes ?? 0) : 0;
  const next = loaded
    ? {
        ...context,
        lastFourPhoneDigits: event.lastFourPhoneDigits,
        numBackupCodes,
      }
    : context;
  switch (
    decideRecoveryChoice({
      // The adapter returns this state only when location.state has the token.
      hasToken: true,
      dataFetchErrno: loaded ? undefined : (event.errno as number),
      loading: false,
      hasPhone: loaded && !!event.hasPhone,
      autoSendAttempted: !!context.autoSendAttempted,
      numBackupCodes,
    })
  ) {
    case 'redirect-reset':
      return toEnterEmail;
    case 'backup-codes':
      return go('resetPassword.confirmBackupCode', context, true);
    case 'auto-send-phone':
      return stay('resetPassword.recoveryChoice', {
        ...next,
        autoSendAttempted: true,
      });
    case 'none':
      return stay('resetPassword.recoveryChoice', next);
  }
}

export function reduceReset(
  state: AuthMachineState,
  event: Fields & { type: string },
  facts: ResetFacts = {}
): Transition | null {
  const context = state.context ?? {};
  const { type, ...payload } = event;
  switch (`${state.name} ${type}`) {
    case 'resetPassword.enterEmail RESET_OTP_SENT':
      return go('resetPassword.confirmOtp', {
        email: payload.email,
        metricsContext: payload.metricsContext,
      });

    case 'resetPassword.confirmOtp RESET_OTP_VERIFIED': {
      const route = routeAfterResetOtp({
        totpExists: payload.totpExists as boolean | undefined,
        recoveryKeyExists: payload.recoveryKeyExists as boolean | undefined,
      });
      const next = pick({ ...payload, email: context.email }, RESET_FIELDS);
      if (route === '/account_recovery_confirm_key') {
        next.totpExists = payload.totpExists;
      }
      return go(ROUTES[route].name, next, true);
    }
    case 'resetPassword.confirmOtp USE_DIFFERENT_ACCOUNT':
      return leave({
        type: 'NAVIGATE',
        to: '/',
        state: { prefillEmail: context.email },
        withQuery: true,
      });

    case 'resetPassword.confirmTotp RESET_2FA_OK':
    case 'resetPassword.confirmBackupCode RESET_2FA_OK':
      return go('resetPassword.newPassword', pick(context, RESET_FIELDS), true);
    case 'resetPassword.recoveryPhone RESET_2FA_OK':
      return go('resetPassword.newPassword', context, true);
    case 'resetPassword.confirmTotp TROUBLE_WITH_CODE':
      return go('resetPassword.recoveryChoice', pick(context, RESET_FIELDS));
    case 'resetPassword.confirmTotp USE_DIFFERENT_ACCOUNT':
      return leave({ type: 'NAVIGATE', to: '/', withQuery: true });

    case 'resetPassword.recoveryChoice RECOVERY_METHODS_LOADED':
    case 'resetPassword.recoveryChoice RECOVERY_METHODS_FAILED':
      return reduceRecoveryMethods(context, event);
    case 'resetPassword.recoveryChoice PHONE_CODE_SENT': {
      const { autoSendAttempted, ...rest } = context;
      // The auto-send replaces the choice page so Back does not send again.
      return go(
        'resetPassword.recoveryPhone',
        { ...rest, sendError: payload.sendError },
        !!autoSendAttempted
      );
    }
    case 'resetPassword.recoveryChoice CHOOSE_BACKUP_CODE':
      return go('resetPassword.confirmBackupCode', pick(context, RESET_FIELDS));

    case 'resetPassword.recoveryPhone USE_BACKUP_CODE':
      return go('resetPassword.confirmBackupCode', context);

    case 'resetPassword.confirmRecoveryKey RECOVERY_KEY_OK':
      return go(
        'resetPassword.newPasswordWithKey',
        {
          ...pick(context, KEY_RESET_FIELDS),
          recoveryKeyId: payload.recoveryKeyId,
        },
        true
      );
    case 'resetPassword.confirmRecoveryKey RECOVERY_KEY_LOST':
      return go(
        context.totpExists
          ? 'resetPassword.confirmTotp'
          : 'resetPassword.newPassword',
        pick(context, RESET_FIELDS)
      );

    case 'resetPassword.newPassword USE_RECOVERY_KEY':
      return go('resetPassword.confirmRecoveryKey', context);
    case 'resetPassword.newPassword PASSWORD_RESET_OK':
    case 'resetPassword.newPasswordWithKey PASSWORD_RESET_OK':
      return completeReset(state, event, facts);
    case 'resetPassword.newPassword OAUTH_RESOLVED':
    case 'resetPassword.newPasswordWithKey OAUTH_RESOLVED': {
      const done = afterResetComplete(state, context, facts);
      return {
        ...done,
        effects: [
          { type: 'FXA_OAUTH_LOGIN', action: 'signin' },
          ...done.effects,
        ],
      };
    }
    // The password is already reset, so a failed OAuth finish still moves on.
    case 'resetPassword.newPassword OAUTH_FAILED':
    case 'resetPassword.newPasswordWithKey OAUTH_FAILED':
      return afterResetComplete(state, context, facts);

    case 'resetPassword.confirmed CONTINUE':
      if (!payload.isOAuth) {
        return leave({ type: 'NAVIGATE', to: '/settings', withQuery: true });
      }
      return {
        state: {
          name: 'resetPassword.confirmed',
          context: pick(payload, ['email', 'uid', 'verified']),
        },
        effects: [{ type: 'RESOLVE_OAUTH' }],
      };
    case 'resetPassword.confirmed OAUTH_RESOLVED':
      return payload.redirect
        ? redirectToRp('resetPassword.confirmed', context, payload.redirect)
        : leave({ type: 'NAVIGATE', to: '/settings', withQuery: true });
    case 'resetPassword.confirmed OAUTH_FAILED':
      if (
        payload.errno === AuthUiErrors.TOTP_REQUIRED.errno ||
        payload.errno === AuthUiErrors.INSUFFICIENT_ACR_VALUES.errno
      ) {
        return leave({
          type: 'NAVIGATE',
          to: '/inline_totp_setup',
          state: context,
          withQuery: true,
        });
      }
      return {
        state: { name: 'resetPassword.confirmed', context },
        effects: [{ type: 'LOG_LOGIN_ERROR' }],
      };

    case 'resetPassword.confirmedWithKey NEW_KEY_MISSING':
      return {
        state: {
          name: payload.isSync ? RESET_DONE : 'resetPassword.confirmed',
        },
        effects: [
          {
            type: 'NAVIGATE',
            to: payload.isSync ? '/settings' : '/reset_password_verified',
            replace: true,
            withQuery: true,
          },
          RESET_COMPLETE_ALERT,
        ],
      };
    case 'resetPassword.confirmedWithKey CONTINUE':
      if (!payload.isOAuth || payload.isSync) {
        return leave({
          type: 'NAVIGATE',
          to: '/settings',
          replace: true,
          withQuery: true,
        });
      }
      if (!payload.hasSession) {
        return leave({
          type: 'NAVIGATE',
          to: '/signin',
          replace: true,
          withQuery: true,
        });
      }
      return {
        state: { name: 'resetPassword.confirmedWithKey', context },
        effects: [{ type: 'RESOLVE_OAUTH' }],
      };
    case 'resetPassword.confirmedWithKey OAUTH_RESOLVED':
      return redirectToRp(
        'resetPassword.confirmedWithKey',
        context,
        payload.redirect
      );
    case 'resetPassword.confirmedWithKey OAUTH_FAILED':
      return stay('resetPassword.confirmedWithKey', context);
  }
  return null;
}

export const resetSlice: AuthMachineSlice = {
  name: 'reset',
  flows: ['reset'],
  stateFromRoute(pathname, locationState) {
    const route = ROUTES[pathname.replace(/\/$/, '')];
    if (!route) return null;
    const fields = (locationState ?? {}) as Fields;
    if (!route.isValid(fields)) return null;
    return { name: route.name, context: withoutSecrets(fields) };
  },
  reduce(state, event, facts) {
    return reduceReset(state, event, (facts ?? {}) as ResetFacts);
  },
  async execute(transition, event, secrets, env) {
    const tokens = Object.fromEntries(
      RESET_TOKEN_KEYS.filter((key) => secrets[key] !== undefined).map(
        (key) => [key, secrets[key]]
      )
    );
    // Tokens ride in history state, as today, so a reload keeps working.
    // A page must pass them on each event that moves on, or the next route has no state.
    const effects = transition.effects.map((effect) => {
      if (effect.type !== 'NAVIGATE' || !effect.state) return effect;
      const state = effect.state as Fields;
      if (effect.to === '/inline_totp_setup') {
        return {
          ...effect,
          state: { ...state, ...pick(secrets, SESSION_TOKEN_KEYS) },
        };
      }
      return ROUTES[effect.to] && !TOKEN_FREE_ROUTES.includes(effect.to)
        ? { ...effect, state: { ...state, ...tokens } }
        : effect;
    });
    const result = await runEffects(effects, secrets, env);
    const movesToTotpSetup = effects.some(
      (effect) =>
        effect.type === 'NAVIGATE' && effect.to === '/inline_totp_setup'
    );
    // An errno lookup loses OAuth errors, so return the original for the page to show.
    if (event.type === 'OAUTH_FAILED' && !movesToTotpSetup) {
      return { error: (secrets.oauth as { error: AuthUiError }).error };
    }
    return result;
  },
};
