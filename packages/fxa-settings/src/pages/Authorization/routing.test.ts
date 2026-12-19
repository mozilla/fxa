/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  AuthorizationEntryFacts,
  decideAuthorizationEntry,
  PromptNoneErrorFacts,
  routePromptNoneError,
} from './routing';
import { INTEGRATION_ACTIONS } from '../../models/integrations/data/data';

describe('decideAuthorizationEntry', () => {
  const base: AuthorizationEntryFacts = {
    wantsPromptNone: false,
    action: undefined,
    allowedActions: INTEGRATION_ACTIONS,
  };

  it.each<[string, Partial<AuthorizationEntryFacts>, unknown]>([
    ['A1 prompt=none', { wantsPromptNone: true }, 'prompt-none'],
    [
      'A1 prompt=none wins over an action',
      { wantsPromptNone: true, action: 'signin' },
      'prompt-none',
    ],
    ['A7 email action', { action: 'email' }, 'oauth-index'],
    ['A7 signin action', { action: 'signin' }, { hardNavigate: 'signin' }],
    ['A7 signup action', { action: 'signup' }, { hardNavigate: 'signup' }],
    [
      'A7 force_auth action',
      { action: 'force_auth' },
      { hardNavigate: 'force_auth' },
    ],
    ['A7 pairing action', { action: 'pairing' }, { hardNavigate: 'pairing' }],
    ['A7 non-allowlisted action', { action: 'evil' }, 'oauth-index'],
    ['A8 no action', {}, 'oauth-index'],
    ['A8 empty action', { action: '' }, 'oauth-index'],
  ])('%s', (_, facts, expected) => {
    expect(decideAuthorizationEntry({ ...base, ...facts })).toEqual(expected);
  });
});

describe('routePromptNoneError', () => {
  it.each<[string, PromptNoneErrorFacts, string]>([
    [
      'A4 returnOnError, not signed in',
      { returnOnError: true, isNotSignedInError: true },
      'redirect-to-rp',
    ],
    [
      'A4 returnOnError, other error',
      { returnOnError: true, isNotSignedInError: false },
      'redirect-to-rp',
    ],
    [
      'A5 no returnOnError, not signed in',
      { returnOnError: false, isNotSignedInError: true },
      'oauth-index',
    ],
    [
      'A6 no returnOnError, other error',
      { returnOnError: false, isNotSignedInError: false },
      'show-error',
    ],
  ])('%s', (_, facts, expected) => {
    expect(routePromptNoneError(facts)).toBe(expected);
  });
});
