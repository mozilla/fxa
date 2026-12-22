/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { SigninLocationState } from '../../pages/Signin/interfaces';
import { getSyncNavigate } from '../../pages/Signin/routeSignin';
import { getSigninState } from '../../pages/Signin/utils';
import {
  AuthUiError,
  AuthUiErrorNos,
  AuthUiErrors,
} from '../auth-errors/auth-errors';
import { runEffects } from './effects';
import type { AuthMachineFlow } from './flag';
import { routeInlineTotpSetupGuard } from './inline';
import {
  routeSignupCategory,
  routeSignupOAuthResolved,
  SignupCategoryFacts,
  SignupOAuthResolvedFacts,
} from './signup';
import type {
  AuthEffect,
  AuthMachineSlice,
  AuthMachineState,
  Transition,
} from './types';

type Fields = Record<string, unknown>;

export type SignupStateName =
  | 'provisioning.signupPassword'
  | 'verifying.signupCode'
  | 'provisioning.inlineTotp'
  | 'provisioning.inlineRecovery'
  | 'finalizing.resolvingOAuth'
  | 'finalizing.signupConfirmedSync'
  | 'finalizing.serviceWelcome'
  | 'finalizing.pair'
  | 'finalizing.handoff'
  | 'finalizing.rpRedirect';

/** The state after a transition that leaves the signup routes. */
export const SIGNUP_DONE = 'signup.done';

/** Integration facts the provider passes to reduce. `origin` comes from route state. */
export type SignupFacts = SignupCategoryFacts &
  Omit<SignupOAuthResolvedFacts, 'origin'> & {
    redirectTo?: string;
    queryParams?: string;
  };

// Pages pass these as secrets. The next page reads them from location.state, so execute puts them there.
const TOKEN_KEYS = ['sessionToken', 'keyFetchToken', 'unwrapBKey', 'totp'];
const TOKEN_ROUTES = [
  '/inline_totp_setup',
  '/inline_recovery_setup',
  '/signin_totp_code',
  '/signin_token_code',
];

const CONFIRM_FIELDS = [
  'selectedNewsletterSlugs',
  'offeredSyncEngines',
  'declinedSyncEngines',
];

const ROUTES: Record<string, { name: SignupStateName; flow: AuthMachineFlow }> =
  {
    '/signup': { name: 'provisioning.signupPassword', flow: 'signup' },
    '/oauth/signup': { name: 'provisioning.signupPassword', flow: 'signup' },
    '/confirm_signup_code': { name: 'verifying.signupCode', flow: 'signup' },
    '/inline_totp_setup': {
      name: 'provisioning.inlineTotp',
      flow: 'inlineSetup',
    },
    '/inline_recovery_setup': {
      name: 'provisioning.inlineRecovery',
      flow: 'inlineSetup',
    },
    '/signup_confirmed_sync': {
      name: 'finalizing.signupConfirmedSync',
      flow: 'signup',
    },
    '/post_verify/service_welcome': {
      name: 'finalizing.serviceWelcome',
      flow: 'signup',
    },
    '/pair': { name: 'finalizing.pair', flow: 'signup' },
    '/settings': { name: 'finalizing.handoff', flow: 'signup' },
  };

function pick(fields: Fields, keys: string[]): Fields {
  return Object.fromEntries(
    Object.entries(fields).filter(([key]) => keys.includes(key))
  );
}

/** The fields a page can put in an event or the context. */
export function withoutTokens(fields: object): Fields {
  return Object.fromEntries(
    Object.entries(fields).filter(([key]) => !TOKEN_KEYS.includes(key))
  );
}

function navigate(to: string, state?: unknown, replace = false): AuthEffect {
  return { type: 'NAVIGATE', to, state, replace, withQuery: true };
}

function go(
  name: SignupStateName,
  effects: AuthEffect[] = [],
  context: Fields = {}
): Transition {
  return { state: { name, context }, effects };
}

function leave(...effects: AuthEffect[]): Transition {
  return { state: { name: SIGNUP_DONE }, effects };
}

const toSettings: AuthEffect[] = [
  {
    type: 'ALERT_SUCCESS',
    ftlId: 'confirm-signup-code-success-alert',
    fallback: 'Account confirmed successfully',
  },
  navigate('/settings', undefined, true),
];

// The URL already carries the query, so this is a plain navigate.
function syncNavigate(
  facts: SignupFacts,
  options: { showSignupConfirmedSync?: boolean; signupSuccess?: boolean }
): AuthEffect {
  const { to, locationState } = getSyncNavigate(facts.queryParams ?? '', {
    ...options,
    origin: 'signup',
  });
  return { type: 'NAVIGATE', to, state: locationState };
}

function resolveOAuth(returnTo: SignupStateName, context: Fields): Transition {
  return go('finalizing.resolvingOAuth', [{ type: 'RESOLVE_OAUTH' }], {
    ...context,
    returnTo,
  });
}

function afterSignupCode(
  context: Fields,
  payload: Fields,
  facts: SignupFacts
): Transition {
  switch (routeSignupCategory(facts)) {
    case 'sync-desktop-v3':
      return go('finalizing.signupConfirmedSync', [
        syncNavigate(facts, { showSignupConfirmedSync: true }),
      ]);
    case 'oauth-totp-setup': {
      const next = {
        email: payload.email,
        uid: payload.uid,
        verificationReason: 'signup',
        verified: true,
      };
      return go(
        'provisioning.inlineTotp',
        [navigate('/inline_totp_setup', next)],
        next
      );
    }
    case 'oauth-resolve':
      return resolveOAuth('verifying.signupCode', context);
    case 'web-redirect':
      return go('finalizing.rpRedirect', [
        { type: 'HARD_NAVIGATE', to: facts.redirectTo! },
      ]);
    case 'web-settings':
      return go('finalizing.handoff', toSettings);
    // The page shows the invalid redirect banner.
    case 'web-redirect-invalid':
    case 'none':
      return go('verifying.signupCode', [], context);
  }
}

function afterNativeSync(
  nav: 'signup-confirmed-sync' | 'pair' | 'none',
  facts: SignupFacts
): Transition {
  const login: AuthEffect = {
    type: 'FXA_OAUTH_LOGIN',
    action: 'signup',
    withSyncEngines: true,
  };
  switch (nav) {
    case 'none':
      return leave(login);
    case 'pair':
      return go('finalizing.pair', [
        login,
        syncNavigate(facts, { signupSuccess: true }),
      ]);
    case 'signup-confirmed-sync':
      return go('finalizing.signupConfirmedSync', [
        login,
        syncNavigate(facts, { showSignupConfirmedSync: true }),
      ]);
  }
}

function afterNativeService(
  nav: 'service-welcome' | 'settings' | 'none'
): Transition {
  const login: AuthEffect = { type: 'FXA_OAUTH_LOGIN', action: 'signup' };
  switch (nav) {
    case 'none':
      return leave(login);
    case 'settings':
      return go('finalizing.handoff', [login, ...toSettings]);
    case 'service-welcome':
      return go('finalizing.serviceWelcome', [
        login,
        {
          type: 'NAVIGATE',
          to: '/post_verify/service_welcome',
          state: { origin: 'signup' },
        },
      ]);
  }
}

function afterInlineTotpCheck(context: Fields, payload: Fields): Transition {
  const route = routeInlineTotpSetupGuard({
    isSignedIn: !!payload.isSignedIn,
    hasSigninState: !!payload.hasSigninState,
    totpVerified: payload.totpVerified as boolean | undefined,
    sessionVerified: payload.sessionVerified as boolean | undefined,
  });
  switch (route) {
    case null:
      return go('provisioning.inlineTotp', [], context);
    case '/':
      return leave(navigate(route));
    case '/signin_totp_code':
      return leave(navigate(route, context));
    // The page sends the code before it sends the event.
    case '/signin_token_code':
      return leave(navigate(route, context));
  }
}

function afterOAuthResolved(
  context: Fields,
  payload: Fields,
  facts: SignupFacts
): Transition {
  const redirect = payload.redirect as string;
  // Inline recovery always ends at the RP, as the legacy page does.
  if (context.returnTo === 'provisioning.inlineRecovery') {
    return go('finalizing.rpRedirect', [
      { type: 'HARD_NAVIGATE', to: redirect },
    ]);
  }
  const resolved = routeSignupOAuthResolved({
    ...facts,
    origin: context.origin as string | undefined,
  });
  switch (resolved.kind) {
    case 'native-sync':
      return afterNativeSync(resolved.nav, facts);
    case 'native-service':
      return afterNativeService(resolved.nav);
    case 'rp-redirect':
      return go('finalizing.rpRedirect', [
        {
          type: 'HARD_NAVIGATE',
          to: redirect,
          params: { [resolved.param]: 'true' },
        },
      ]);
  }
}

export function reduceSignup(
  state: AuthMachineState,
  event: Fields & { type: string },
  facts: SignupFacts
): Transition | null {
  const { type, signinFields, ...payload } = event;
  // The stored account can change after page entry, so the page's current fields win.
  const context = (signinFields ?? state.context ?? {}) as Fields;
  switch (`${state.name} ${type}`) {
    case 'provisioning.signupPassword SIGNUP_ENTRY_INVALID':
      return leave(navigate('/'));
    case 'provisioning.signupPassword SIGNUP_ACCOUNT_EXISTS':
      return leave(
        navigate(
          (context.signinPath as string | undefined) ?? '/signin',
          pick(payload, ['email', 'hasLinkedAccount', 'hasPassword']),
          true
        )
      );
    case 'provisioning.signupPassword SIGNUP_PASSWORDLESS_ELIGIBLE':
      return leave(
        navigate(
          '/signin_passwordless_code',
          { ...pick(payload, ['email', 'clientId']), isSignup: true },
          true
        )
      );
    case 'provisioning.signupPassword SIGNUP_OK': {
      const next = { origin: 'signup', ...pick(payload, CONFIRM_FIELDS) };
      return go(
        'verifying.signupCode',
        [navigate('/confirm_signup_code', next, true)],
        next
      );
    }
    case 'provisioning.signupPassword CHANGE_EMAIL': {
      const params = new URLSearchParams(facts.queryParams);
      params.delete('email');
      return leave(navigate(`/?${params}`, { prefillEmail: payload.email }));
    }

    case 'verifying.signupCode ACCOUNT_MISSING':
      return leave(navigate('/'));
    case 'verifying.signupCode EMAIL_BOUNCED':
      return leave(
        context.origin === 'signup'
          ? navigate('/', { hasBounced: true, prefillEmail: payload.email })
          : navigate('/signin_bounced')
      );
    case 'verifying.signupCode KEYS_LOST':
    case 'verifying.signupCode OAUTH_RECOVERY_FAILED':
      return leave(
        navigate('/signin', pick(payload, ['localizedErrorMessage']))
      );
    case 'verifying.signupCode SIGNUP_CODE_OK':
      return afterSignupCode(context, payload, facts);
    case 'verifying.signupCode REDIRECT_INVALID':
      return go('verifying.signupCode', [], context);

    case 'finalizing.resolvingOAuth OAUTH_RESOLVED':
      return afterOAuthResolved(context, payload, facts);
    case 'finalizing.resolvingOAuth OAUTH_FAILED': {
      // The legacy recovery page ignores the error and navigates without a redirect.
      if (context.returnTo === 'provisioning.inlineRecovery') {
        return afterOAuthResolved(context, payload, facts);
      }
      const { returnTo, ...rest } = context;
      return {
        ...go(returnTo as SignupStateName, [], rest),
        error:
          AuthUiErrorNos[payload.errno as number] ??
          AuthUiErrors.UNEXPECTED_ERROR,
      };
    }

    case 'provisioning.inlineTotp INLINE_TOTP_CHECKED':
      return afterInlineTotpCheck(context, payload);
    case 'provisioning.inlineTotp TOTP_ENROLLED':
      return go(
        'provisioning.inlineRecovery',
        [navigate('/inline_recovery_setup', context)],
        context
      );
    case 'provisioning.inlineTotp TOTP_CREATE_FAILED':
      return leave(navigate('/'));
    case 'provisioning.inlineTotp MFA_SESSION_INVALID':
      return leave(navigate('/signin'));

    case 'provisioning.inlineRecovery BACK_TO_TOTP':
      return go(
        'provisioning.inlineTotp',
        [navigate('/inline_totp_setup', context)],
        context
      );
    case 'provisioning.inlineRecovery RECOVERY_STATE_MISSING':
      return go('provisioning.signupPassword', [navigate('/signup')]);
    case 'provisioning.inlineRecovery TOTP_ALREADY_VERIFIED':
      return leave(navigate('/signin_totp_code', context));
    case 'provisioning.inlineRecovery RECOVERY_SETUP_DONE':
      return resolveOAuth('provisioning.inlineRecovery', context);
  }
  return null;
}

export const signupSlice: AuthMachineSlice = {
  name: 'signup',
  flows: ['signup', 'inlineSetup'],
  stateFromRoute(pathname, locationState, flows) {
    const path = pathname.replace(/\/$/, '');
    const route = ROUTES[path];
    if (!route || !flows.includes(route.flow)) return null;
    // A reload or direct hit has no route state, so use the stored account, as the page does.
    const fields = ((path === '/inline_totp_setup'
      ? getSigninState(locationState as SigninLocationState)
      : locationState) ?? {}) as Fields;
    const context = withoutTokens(fields);
    if (path === '/oauth/signup') context.signinPath = '/oauth/signin';
    return { name: route.name, context };
  },
  reduce(state, event, facts) {
    return reduceSignup(state, event, (facts ?? {}) as SignupFacts);
  },
  async execute(transition, event, secrets, env) {
    // An errno lookup loses OAuth errors, so return the original.
    if (event.type === 'OAUTH_FAILED' && transition.error) {
      const oauth = secrets.oauth as { error?: AuthUiError } | undefined;
      return { error: oauth?.error };
    }
    const { totp, ...tokens } = pick(secrets, TOKEN_KEYS);
    const effects = transition.effects.map((effect) =>
      effect.type === 'NAVIGATE' &&
      effect.state &&
      TOKEN_ROUTES.includes(effect.to)
        ? {
            ...effect,
            state: {
              ...(effect.state as Fields),
              ...tokens,
              // Only recovery setup needs the TOTP secret.
              ...(effect.to === '/inline_recovery_setup' && { totp }),
            },
          }
        : effect
    );
    return runEffects(effects, secrets, env);
  },
};
