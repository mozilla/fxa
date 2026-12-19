/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export type AuthorizationEntry =
  | 'prompt-none'
  | 'oauth-index'
  | { hardNavigate: string };

export interface AuthorizationEntryFacts {
  /** An OAuth web integration that asks for prompt=none. */
  wantsPromptNone: boolean;
  action: string | undefined;
  allowedActions: readonly string[];
}

/** Picks where /authorization sends the user on entry. */
export function decideAuthorizationEntry(
  f: AuthorizationEntryFacts
): AuthorizationEntry {
  if (f.wantsPromptNone) {
    return 'prompt-none';
  }
  if (f.action && f.allowedActions.includes(f.action) && f.action !== 'email') {
    return { hardNavigate: f.action };
  }
  return 'oauth-index';
}

export type PromptNoneErrorRoute =
  | 'redirect-to-rp'
  | 'oauth-index'
  | 'show-error';

export interface PromptNoneErrorFacts {
  returnOnError: boolean;
  isNotSignedInError: boolean;
}

/** Picks what to do when a prompt=none request fails. */
export function routePromptNoneError(
  f: PromptNoneErrorFacts
): PromptNoneErrorRoute {
  if (f.returnOnError) {
    return 'redirect-to-rp';
  }
  if (f.isNotSignedInError) {
    return 'oauth-index';
  }
  return 'show-error';
}
