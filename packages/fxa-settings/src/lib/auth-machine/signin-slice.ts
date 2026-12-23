/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { NavigationOptions } from '../../pages/Signin/interfaces';
import { needsPasswordAfterSecondFactor } from '../../pages/Signin/needsPasswordAfterSecondFactor';
import {
  getPromoOverrides,
  NavPlan,
  OAuthDecision,
  OAuthFinishResult,
  OAuthMode,
  routeOAuthResult,
  routeSignin,
  SigninDecision,
  SigninFacts,
  toSigninFacts,
} from '../../pages/Signin/routeSignin';
import { executeSigninDecision } from '../../pages/Signin/utils';
import { AuthUiErrorNos, AuthUiErrors } from '../auth-errors/auth-errors';
import { OAUTH_ERRORS } from '../oauth/oauth-errors';
import { runEffects } from './effects';
import {
  EntryStateName,
  SIGNIN_ROUTES,
  SIGNIN_VIEW_STATES,
} from './entry-slice';
import type {
  AuthEffect,
  AuthMachineSlice,
  AuthMachineState,
  Transition,
} from './types';

type Fields = Record<string, unknown>;

export type SigninStateName =
  | 'authenticating'
  | 'unblock'
  | 'verify.tokenCode'
  | 'verify.totp'
  | 'verify.recoveryChoice'
  | 'verify.recoveryCode'
  | 'verify.recoveryPhone'
  | 'resolving';

/** The state after a transition that leaves the sign-in routes. */
export const SIGNIN_DONE = 'signin.done';

/** The post-2FA set-password rule needs requiresPasswordForLogin, which SigninFacts lacks. */
export type SigninSliceFacts = SigninFacts & {
  requiresPasswordForLogin: boolean;
};

const ROUTES: Record<string, SigninStateName> = {
  '/signin': 'authenticating',
  '/oauth/signin': 'authenticating',
  '/force_auth': 'authenticating',
  '/oauth/force_auth': 'authenticating',
  // Pages that finish a sign-in started elsewhere also send SIGNIN_OK.
  '/signin_passkey_fallback': 'authenticating',
  '/post_verify/set_password': 'authenticating',
  '/post_verify/third_party_auth/set_password': 'authenticating',
  '/post_verify/password/force_password_change': 'authenticating',
  '/post_verify/third_party_auth/callback': 'authenticating',
  '/authorization': 'authenticating',
  '/signin_permissions': 'authenticating',
  '/signin_unblock': 'unblock',
  '/signin_token_code': 'verify.tokenCode',
  '/signin_totp_code': 'verify.totp',
  '/signin_recovery_choice': 'verify.recoveryChoice',
  '/signin_recovery_code': 'verify.recoveryCode',
  '/signin_recovery_phone': 'verify.recoveryPhone',
};

/** The entry slice owns these routes until the user signs in. */
const ENTRY_OWNED_ROUTES = [
  ...SIGNIN_ROUTES,
  '/post_verify/third_party_auth/callback',
  '/authorization',
];

/**
 * True on a page that starts a sign-in. With the entry flow on, the entry slice
 * owns some of these routes, so the state is one of its states.
 */
export function isSigninAuthenticating(
  state: AuthMachineState | null | undefined
): state is AuthMachineState & { name: 'authenticating' | EntryStateName } {
  if (!state) return false;
  return (
    state.name === 'authenticating' ||
    SIGNIN_VIEW_STATES.includes(state.name) ||
    state.name === 'authenticating.promptNone' ||
    state.name === 'authenticating.thirdPartyCallback' ||
    // Without a pathname this is the email-first page.
    (state.name === 'identifying.checkingAccount' && !!state.context?.pathname)
  );
}

/** The entry states need their pathname again after resolving. */
function pathnameOf(context: Fields | undefined): Fields {
  return context?.pathname ? { pathname: context.pathname } : {};
}

const SECOND_FACTOR_STATES: SigninStateName[] = [
  'verify.totp',
  'verify.recoveryChoice',
  'verify.recoveryCode',
  'verify.recoveryPhone',
];

function go(name: SigninStateName, context: Fields = {}): Transition {
  return { state: { name, context }, effects: [] };
}

function leave(context: Fields): Transition {
  return { state: { name: SIGNIN_DONE, context }, effects: [] };
}

function navigateTo(
  to: string,
  state?: unknown,
  replace?: boolean,
  withQuery = true
): AuthEffect {
  return { type: 'NAVIGATE', to, state, replace, withQuery };
}

function leaveTo(to: string, state?: unknown, replace?: boolean): Transition {
  return {
    state: { name: SIGNIN_DONE, context: { to, state } },
    effects: [navigateTo(to, state, replace)],
  };
}

function stayWithError(
  state: AuthMachineState,
  decision: SigninDecision | OAuthDecision,
  error: Transition['error']
): Transition {
  return {
    state: { ...state, context: { ...state.context, decision } },
    effects: [],
    error,
  };
}

function errorForErrno(errno: unknown): Transition['error'] {
  return (AuthUiErrorNos[errno as number] ??
    Object.values(OAUTH_ERRORS).find((e) => e.errno === errno) ??
    AuthUiErrors.UNEXPECTED_ERROR) as Transition['error'];
}

function toNavTarget(
  decision: SigninDecision | OAuthDecision,
  nav: NavPlan
): Transition {
  switch (nav.category) {
    case 'verify-token-code':
      return go('verify.tokenCode', { decision });
    case 'verify-totp':
      return go('verify.totp', { decision });
    default:
      return leave({ decision, nav });
  }
}

function afterSignin(state: AuthMachineState, facts: SigninFacts): Transition {
  const decision = routeSignin(facts);
  switch (decision.kind) {
    case 'error':
      return stayWithError(
        state,
        decision,
        OAUTH_ERRORS[decision.error] as Transition['error']
      );
    case 'oauth-resolve':
      return go('resolving', {
        decision,
        returnTo: state.name,
        mode: decision.mode,
        ...pathnameOf(state.context),
      });
    case 'navigate':
      return toNavTarget(decision, decision.nav);
  }
}

// Same order as the second-factor pages: set-password first, then routeSignin.
function afterSecondFactor(
  state: AuthMachineState,
  facts: SigninSliceFacts
): Transition {
  const passwordCreationReason = needsPasswordAfterSecondFactor({
    isPasswordlessOtpSignin: facts.isPasswordlessOtpSignin,
    isSignInWithThirdPartyAuth: facts.isSignInWithThirdPartyAuth,
    requiresPasswordForLogin: facts.requiresPasswordForLogin,
  });
  if (passwordCreationReason) {
    return leaveTo(
      '/post_verify/set_password',
      { passwordCreationReason },
      true
    );
  }
  // The second-factor pages leave this flag out of their legacy routing call.
  return afterCodeVerified(state, {
    ...facts,
    isSignInWithThirdPartyAuth: false,
  });
}

function afterCodeVerified(
  state: AuthMachineState,
  facts: SigninFacts
): Transition {
  return afterSignin(state, {
    ...facts,
    emailVerified: true,
    sessionVerified: true,
    isSessionAALUpgrade:
      facts.isSessionAALUpgrade || !!state.context?.aalUpgrade,
  });
}

function afterOAuthResolved(
  state: AuthMachineState,
  result: OAuthFinishResult,
  facts: SigninFacts
): Transition {
  const decision = routeOAuthResult(
    facts,
    state.context?.mode as OAuthMode,
    result
  );
  if (decision.kind === 'navigate') {
    return toNavTarget(decision, decision.nav);
  }
  return {
    ...go(state.context?.returnTo as SigninStateName, {
      decision,
      ...pathnameOf(state.context),
    }),
    error:
      decision.error === 'passthrough'
        ? errorForErrno(result.ok ? undefined : result.errno)
        : (OAUTH_ERRORS[decision.error] as Transition['error']),
  };
}

export function reduceSignin(
  state: AuthMachineState,
  event: Fields & { type: string },
  facts: SigninSliceFacts
): Transition | null {
  const context = state.context ?? {};
  const aalUpgrade = context.aalUpgrade ? { aalUpgrade: true } : {};
  const { type } = event;

  if (
    type === 'STATE_LOST' &&
    state.name.startsWith('verify.') &&
    (event.to === '/' || event.to === '/signin')
  ) {
    return leaveTo(event.to, event.state, event.replace as boolean | undefined);
  }

  const name = isSigninAuthenticating(state) ? 'authenticating' : state.name;
  switch (`${name} ${type}`) {
    case 'authenticating SIGNIN_OK':
    case 'authenticating CACHED_SIGNIN_OK':
    case 'unblock UNBLOCK_OK':
      return afterSignin(state, facts);
    case 'authenticating SIGNIN_BLOCKED':
      return {
        ...go('unblock'),
        effects: [navigateTo('/signin_unblock', event.state)],
      };
    case 'unblock UNBLOCK_REJECTED':
      return {
        ...go('authenticating'),
        effects: [navigateTo('/signin', event.state)],
      };

    case 'verify.tokenCode CODE_VERIFIED':
      return afterCodeVerified(state, facts);
    case 'verify.tokenCode TOTP_DETECTED':
      return {
        ...go('verify.totp'),
        effects: [navigateTo('/signin_totp_code')],
      };

    case 'verify.totp CODE_VERIFIED':
    case 'verify.recoveryCode CODE_VERIFIED':
    case 'verify.recoveryPhone CODE_VERIFIED':
      return afterSecondFactor(state, facts);
    case 'verify.totp TROUBLE':
      return {
        ...go('verify.recoveryChoice', aalUpgrade),
        effects: [navigateTo('/signin_recovery_choice')],
      };
    case 'verify.totp USE_DIFFERENT_ACCOUNT':
      return leaveTo('/', { prefillEmail: event.email });
    case 'verify.totp SIGNED_OUT':
      return leaveTo('/');

    case 'verify.recoveryChoice CHOOSE_RECOVERY_CODE':
      return {
        ...go('verify.recoveryCode', aalUpgrade),
        effects: [navigateTo('/signin_recovery_code')],
      };
    case 'verify.recoveryPhone USE_RECOVERY_CODE':
      return {
        ...go('verify.recoveryCode', aalUpgrade),
        // The legacy banner link has no query.
        effects: [
          navigateTo('/signin_recovery_code', undefined, undefined, false),
        ],
      };
    case 'verify.recoveryChoice CHOOSE_RECOVERY_PHONE':
    case 'verify.recoveryCode USE_RECOVERY_PHONE':
      return {
        ...go('verify.recoveryPhone', aalUpgrade),
        effects: [navigateTo('/signin_recovery_phone')],
      };
    case 'verify.recoveryChoice BACK':
      return { ...go('authenticating'), effects: [navigateTo('/signin')] };

    case 'resolving OAUTH_RESOLVED':
      return afterOAuthResolved(
        state,
        event.result as OAuthFinishResult,
        facts
      );
    case 'resolving OAUTH_FAILED':
      return {
        ...go(context.returnTo as SigninStateName, pathnameOf(context)),
        error: errorForErrno(event.errno),
      };
  }
  return null;
}

export const signinSlice: AuthMachineSlice = {
  name: 'signin',
  flows: ['signin', 'signinSync', 'signinOAuth'],
  stateFromRoute(pathname, locationState, enabledFlows) {
    const path = pathname.replace(/\/$/, '');
    const name = ROUTES[path];
    if (!name) return null;
    if (enabledFlows.includes('entry') && ENTRY_OWNED_ROUTES.includes(path)) {
      return null;
    }
    const ls = locationState as
      | (Fields & { signinState?: Fields })
      | null
      | undefined;
    const isAALUpgrade =
      SECOND_FACTOR_STATES.includes(name) &&
      (ls?.isSessionAALUpgrade === true ||
        ls?.signinState?.isSessionAALUpgrade === true);
    // Location state holds tokens, so only the AAL flag is copied.
    return { name, context: isAALUpgrade ? { aalUpgrade: true } : {} };
  },
  reduce(state, event, facts) {
    // App passes only queryParams, so pages send the sign-in facts with the event.
    return reduceSignin(state, event, {
      ...(facts as SigninSliceFacts),
      ...(event.facts as SigninFacts),
    });
  },
  async execute(transition, event, secrets, env) {
    if (transition.effects.length) {
      // History state holds tokens, so a verify route gets it from the secrets.
      // The recovery code and phone pages read a nested shape: locationState.
      const effects = transition.effects.map((effect) =>
        effect.type === 'NAVIGATE' && ROUTES[effect.to]?.startsWith('verify.')
          ? { ...effect, state: secrets.locationState ?? secrets.signinState }
          : effect
      );
      return runEffects(effects, secrets, env);
    }
    // The OAuth follow-up only moves the state; the first event already ran its effects.
    if (event.type === 'OAUTH_RESOLVED' || event.type === 'OAUTH_FAILED') {
      return { error: event.error as Transition['error'] };
    }
    const options = secrets as unknown as NavigationOptions;
    const facts = toSigninFacts(options);
    const decision = transition.state.context?.decision as SigninDecision;
    let finish: OAuthFinishResult = { ok: false };
    const { error } = await executeSigninDecision(
      {
        ...options,
        ...getPromoOverrides(facts),
        finishOAuthFlowHandler: async (...args) => {
          const result = await options.finishOAuthFlowHandler(...args);
          finish = result.error
            ? { ok: false, errno: result.error.errno }
            : { ok: true, redirect: result.redirect };
          return result;
        },
      },
      facts,
      decision
    );
    if (decision.kind !== 'oauth-resolve') {
      return { error: error as Transition['error'] };
    }
    // Leave resolving, so a retry after an error starts from authenticating.
    return {
      followUp: error
        ? { type: 'OAUTH_FAILED', errno: error.errno, error }
        : { type: 'OAUTH_RESOLVED', result: finish, facts },
    };
  },
};
