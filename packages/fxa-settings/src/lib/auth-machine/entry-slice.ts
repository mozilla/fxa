/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  PromptNoneErrorFacts,
  routePromptNoneError,
} from '../../pages/Authorization/routing';
import {
  decideEmailFirstDestination,
  EmailFirstFacts,
} from '../../pages/Index/routing';
import {
  decideSigninView,
  passwordlessSigninPath,
  SigninView,
  SigninViewFacts,
} from '../../pages/Signin/components/SigninDecider/decide';
import {
  AccountStatusRouteFacts,
  routeAccountStatus,
} from '../../pages/Signin/entry-routing';
import {
  PasskeyAssertionFacts,
  passkeyPasswordRoute,
} from '../passkeys/signin-routing';
import type { PasskeyFallbackCause } from '../passkeys/signin-flow';
import type {
  AuthEffect,
  AuthMachineSlice,
  AuthMachineState,
  Transition,
} from './types';

type Fields = Record<string, unknown>;

export type EntryStateName =
  | 'identifying.emailFirst'
  | 'identifying.checkingAccount'
  | 'identifying.unsupportedContext'
  | 'authenticating.cached'
  | 'authenticating.password'
  | 'authenticating.alternativeAuth'
  | 'authenticating.passwordlessCode'
  | 'authenticating.passkeyFallback'
  | 'authenticating.thirdPartyCallback'
  | 'authenticating.promptNone';

/** The state after a transition that leaves the entry routes. */
export const ENTRY_DONE = 'entry.done';

const ROUTES: Record<string, EntryStateName> = {
  '': 'identifying.emailFirst',
  '/oauth': 'identifying.emailFirst',
  '/signin_passwordless_code': 'authenticating.passwordlessCode',
  '/oauth/signin_passwordless_code': 'authenticating.passwordlessCode',
  '/signin_passkey_fallback': 'authenticating.passkeyFallback',
  '/post_verify/third_party_auth/callback': 'authenticating.thirdPartyCallback',
  '/authorization': 'authenticating.promptNone',
};

export const SIGNIN_ROUTES = [
  '/signin',
  '/oauth/signin',
  '/force_auth',
  '/oauth/force_auth',
];

export const VIEW_STATES: Record<
  Exclude<SigninView, 'redirect-passwordless'>,
  EntryStateName
> = {
  cached: 'authenticating.cached',
  'alternative-auth': 'authenticating.alternativeAuth',
  password: 'authenticating.password',
};

export const SIGNIN_VIEW_STATES: string[] = [
  'authenticating.cached',
  'authenticating.password',
  'authenticating.alternativeAuth',
];

/** The states that handle PASSKEY_ASSERTED: one for each page with a passkey button. */
export const PASSKEY_ASSERTED_STATES: string[] = [
  'identifying.emailFirst',
  'authenticating.password',
  'authenticating.alternativeAuth',
  'authenticating.passwordlessCode',
];

function entryStateFromRoute(
  pathname: string,
  locationState: unknown
): AuthMachineState | null {
  // Strip the query that a NAVIGATE target can carry.
  const path = pathname.split('?')[0].replace(/\/$/, '');
  if (SIGNIN_ROUTES.includes(path)) {
    const viewFacts = (locationState as Fields | null | undefined)
      ?.signinViewFacts as SigninViewFacts | undefined;
    const view = viewFacts && decideSigninView(viewFacts);
    // Route init runs no effects; ACCOUNT_STATUS sends the redirect.
    const name =
      view && view !== 'redirect-passwordless'
        ? VIEW_STATES[view]
        : 'identifying.checkingAccount';
    return { name, context: { pathname: path } };
  }
  const name = ROUTES[path];
  return name ? { name, context: {} } : null;
}

function go(name: EntryStateName, context: Fields = {}): Transition {
  return { state: { name, context }, effects: [] };
}

// The next state is the one the target route gives.
function navigate(
  to: string,
  state?: unknown,
  extra: Partial<Extract<AuthEffect, { type: 'NAVIGATE' }>> = {}
): Transition {
  return {
    state: entryStateFromRoute(to, state) ?? { name: ENTRY_DONE, context: {} },
    effects: [{ type: 'NAVIGATE', to, state, withQuery: true, ...extra }],
  };
}

function toSigninView(pathname: string, facts: Fields): Transition {
  const view = decideSigninView(facts as unknown as SigninViewFacts);
  if (view === 'redirect-passwordless') {
    return navigate(passwordlessSigninPath(pathname), {
      email: facts.email,
      clientId: facts.clientId,
      hasPasskey: facts.hasPasskey,
    });
  }
  return go(VIEW_STATES[view], { pathname });
}

function afterAccountStatus(
  state: AuthMachineState,
  event: Fields,
  facts: Fields
): Transition {
  const pathname = state.context?.pathname as string | undefined;
  if (!pathname) {
    const destination = decideEmailFirstDestination(
      facts as unknown as EmailFirstFacts
    );
    return navigate(
      destination.to,
      destination.kind === 'passwordless-code'
        ? { ...destination.state, codeSent: event.codeSent }
        : destination.state
    );
  }
  const route = routeAccountStatus({
    ...(facts as unknown as AccountStatusRouteFacts),
    pathname,
  });
  return route
    ? navigate(route.to, route.state)
    : toSigninView(pathname, facts);
}

function toDifferentAccount(queryParams: unknown, email: unknown): Transition {
  // An RP can put the email in the query; the user is changing it.
  const params = new URLSearchParams(queryParams as string | undefined);
  params.delete('email');
  return navigate(`/?${params}`, { prefillEmail: email });
}

export function reduceEntry(
  state: AuthMachineState,
  event: Fields & { type: string },
  facts: Fields
): Transition | null {
  const { name } = state;
  const { type } = event;

  if (type === 'USE_DIFFERENT_ACCOUNT' && name.startsWith('authenticating.')) {
    return toDifferentAccount(facts.queryParams, event.email);
  }
  if (type === 'FXA_STATUS_CHANGED' && SIGNIN_VIEW_STATES.includes(name)) {
    return toSigninView(state.context?.pathname as string, facts);
  }
  if (type === 'PASSKEY_ASSERTED' && PASSKEY_ASSERTED_STATES.includes(name)) {
    const route = passkeyPasswordRoute(
      facts as unknown as PasskeyAssertionFacts,
      event.fallbackCause as PasskeyFallbackCause | undefined
    );
    return navigate(route.to, route.state);
  }

  switch (`${name} ${type}`) {
    case 'identifying.emailFirst EMAIL_SUBMITTED':
      return go('identifying.checkingAccount');
    case 'identifying.emailFirst ACCOUNT_STATUS':
    case 'identifying.checkingAccount ACCOUNT_STATUS':
      return afterAccountStatus(state, event, facts);
    case 'identifying.emailFirst ACCOUNT_STATUS_FAILED':
    case 'identifying.checkingAccount ACCOUNT_STATUS_FAILED':
      if (state.context?.pathname) {
        const route = routeAccountStatus({
          email: event.email as string,
          status: 'error',
        });
        return navigate(route.to, route.state);
      }
      return {
        ...go('identifying.emailFirst'),
        error: event.error as Transition['error'],
      };

    case 'identifying.emailFirst FXA_STATUS_CHANGED':
      return facts.isUnsupportedContext
        ? {
            ...go('identifying.unsupportedContext'),
            effects: [
              {
                type: 'HARD_NAVIGATE',
                to: `/update_firefox${facts.queryParams ?? ''}`,
              },
            ],
          }
        : null;
    case 'identifying.unsupportedContext FXA_STATUS_CHANGED':
      return facts.isUnsupportedContext ? null : go('identifying.emailFirst');

    case 'authenticating.cached CACHED_SESSION_EXPIRED':
      return toSigninView(state.context?.pathname as string, {
        ...facts,
        hasCachedSession: false,
      });
    case 'authenticating.cached MERGE_CANCELLED':
      return navigate(
        '/',
        {
          localizedErrorFromLocationState: event.localizedError,
          prefillEmail: event.email,
        },
        { replace: true }
      );

    case 'authenticating.passwordlessCode PASSWORDLESS_CODE_SENT':
      return go('authenticating.passwordlessCode', { codeSent: true });

    case 'authenticating.thirdPartyCallback THIRD_PARTY_VERIFIED':
      return { state: { name: ENTRY_DONE, context: {} }, effects: [] };

    case 'authenticating.promptNone PROMPT_NONE_FAILED':
      switch (routePromptNoneError(facts as unknown as PromptNoneErrorFacts)) {
        case 'redirect-to-rp':
          return {
            state: { name: ENTRY_DONE, context: {} },
            effects: [
              { type: 'HARD_NAVIGATE', to: event.redirectTo as string },
            ],
          };
        case 'oauth-index':
          return navigate('/oauth');
        case 'show-error':
          return {
            ...go('authenticating.promptNone'),
            error: event.error as Transition['error'],
          };
      }
  }
  return null;
}

export const entrySlice: AuthMachineSlice = {
  name: 'entry',
  flows: ['entry'],
  stateFromRoute: entryStateFromRoute,
  reduce(state, event, facts) {
    // App passes only the signup facts, so pages send the entry facts with the event.
    return reduceEntry(state, event, {
      ...(facts as Fields),
      ...(event.facts as Fields),
    });
  },
};
