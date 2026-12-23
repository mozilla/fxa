/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { SigninViewFacts } from '../../pages/Signin/components/SigninDecider/decide';
import type { EmailFirstFacts } from '../../pages/Index/routing';
import { AuthUiErrors } from '../auth-errors/auth-errors';
import { ENTRY_DONE, EntryStateName, entrySlice } from './entry-slice';
import { signinSlice } from './signin-slice';
import { AUTH_MACHINE_SLICES } from './slices';
import type { AuthMachineFlow } from './flag';
import type { AuthMachineEvent, Transition } from './types';

const EMAIL = 'user@example.com';

const view = (overrides: Partial<SigninViewFacts> = {}): SigninViewFacts => ({
  hasCachedSession: false,
  hasPassword: true,
  hasLinkedAccount: false,
  passwordlessSupported: false,
  skipPasswordlessRedirect: false,
  supportsKeysOptionalLogin: false,
  isSignedIntoFirefox: false,
  isFirefoxMobileClient: false,
  wantsKeysIfPasswordEntered: false,
  requiresKeys: false,
  redirectRpRequiresKeys: false,
  oauthWantsLogin: false,
  ...overrides,
});

const accountStatus = {
  email: EMAIL,
  status: { exists: true },
  isValidEmail: true,
  passwordlessFlagEnabled: false,
  isFirefoxNonSync: false,
};

function reduce(
  name: EntryStateName,
  event: AuthMachineEvent,
  context: Record<string, unknown> = {},
  facts: Record<string, unknown> = { queryParams: '' }
): Transition | null {
  return entrySlice.reduce({ name, context }, event, facts);
}

function summary(t: Transition | null) {
  return t && { name: t.state.name, effects: t.effects, errno: t.error?.errno };
}

const nav = (to: string, state?: unknown, replace?: boolean) => ({
  type: 'NAVIGATE',
  to,
  state,
  withQuery: true,
  ...(replace ? { replace } : {}),
});

describe('entrySlice', () => {
  it('is registered after the sign-in slice', () => {
    expect(entrySlice.name).toBe('entry');
    expect(entrySlice.flows).toEqual(['entry']);
    expect(AUTH_MACHINE_SLICES.indexOf(entrySlice)).toBe(
      AUTH_MACHINE_SLICES.indexOf(signinSlice) + 1
    );
  });

  describe('stateFromRoute', () => {
    it.each<[string, string | null]>([
      ['/', 'identifying.emailFirst'],
      ['/oauth', 'identifying.emailFirst'],
      ['/oauth/', 'identifying.emailFirst'],
      ['/signin', 'identifying.checkingAccount'],
      ['/oauth/signin', 'identifying.checkingAccount'],
      ['/force_auth', 'identifying.checkingAccount'],
      ['/oauth/force_auth', 'identifying.checkingAccount'],
      ['/signin_passwordless_code', 'authenticating.passwordlessCode'],
      ['/oauth/signin_passwordless_code', 'authenticating.passwordlessCode'],
      ['/signin_passkey_fallback', 'authenticating.passkeyFallback'],
      [
        '/post_verify/third_party_auth/callback',
        'authenticating.thirdPartyCallback',
      ],
      ['/authorization', 'authenticating.promptNone'],
      ['/signup', null],
      ['/signin_token_code', null],
      ['/settings', null],
    ])('%s gives %s and copies no location state', (path, name) => {
      const state = entrySlice.stateFromRoute(
        path,
        { email: EMAIL, sessionToken: 'sessionToken' },
        ['entry']
      );
      expect(state?.name ?? null).toBe(name);
      expect(JSON.stringify(state)).not.toContain('sessionToken');
    });

    it.each<[Partial<SigninViewFacts>, string]>([
      [{ hasCachedSession: true }, 'authenticating.cached'],
      [{}, 'authenticating.password'],
      [
        { hasPassword: false, hasLinkedAccount: true },
        'authenticating.alternativeAuth',
      ],
      [
        { hasPassword: false, passwordlessSupported: true },
        'identifying.checkingAccount',
      ],
    ])('/signin with view facts %j gives %s', (facts, name) => {
      expect(
        entrySlice.stateFromRoute('/signin', { signinViewFacts: view(facts) }, [
          'entry',
        ])
      ).toEqual({ name, context: { pathname: '/signin' } });
    });

    it('/signin with passwordless view facts navigates on ACCOUNT_STATUS', () => {
      const passwordless = view({
        hasPassword: false,
        passwordlessSupported: true,
      });
      const state = entrySlice.stateFromRoute(
        '/signin',
        { signinViewFacts: passwordless },
        ['entry']
      );
      const t = entrySlice.reduce(
        state!,
        { type: 'ACCOUNT_STATUS', email: EMAIL },
        { ...accountStatus, ...passwordless }
      );
      expect(summary(t)).toEqual({
        name: 'authenticating.passwordlessCode',
        effects: [
          nav('/signin_passwordless_code', {
            email: EMAIL,
            clientId: undefined,
            hasPasskey: undefined,
          }),
        ],
        errno: undefined,
      });
    });
  });

  describe('identifying.emailFirst', () => {
    const emailFirst = (
      overrides: Partial<EmailFirstFacts>
    ): EmailFirstFacts => ({
      exists: true,
      hasPassword: true,
      hasLinkedAccount: false,
      passwordlessSupported: false,
      hasCachedSession: false,
      isOAuthWeb: false,
      isSync: false,
      email: EMAIL,
      ...overrides,
    });
    const passwordless = { hasPassword: false, passwordlessSupported: true };
    const newPasswordless = {
      exists: false,
      passwordlessFlag: true,
      passwordlessSupported: true,
    };

    it('EMAIL_SUBMITTED goes to identifying.checkingAccount', () => {
      expect(
        summary(reduce('identifying.emailFirst', { type: 'EMAIL_SUBMITTED' }))
      ).toEqual({
        name: 'identifying.checkingAccount',
        effects: [],
        errno: undefined,
      });
    });

    const signinState = {
      email: EMAIL,
      hasLinkedAccount: false,
      hasPassword: true,
    };
    const rows: [
      string,
      boolean,
      Partial<EmailFirstFacts>,
      string,
      object,
      string,
    ][] = [
      [
        'X10 existing',
        false,
        {},
        '/signin',
        signinState,
        'identifying.checkingAccount',
      ],
      [
        'X10 existing',
        true,
        {},
        '/oauth/signin',
        signinState,
        'identifying.checkingAccount',
      ],
      [
        'X11 existing passwordless',
        false,
        passwordless,
        '/signin_passwordless_code',
        { email: EMAIL },
        'authenticating.passwordlessCode',
      ],
      [
        'X11 existing passwordless',
        true,
        passwordless,
        '/oauth/signin_passwordless_code',
        { email: EMAIL },
        'authenticating.passwordlessCode',
      ],
      [
        'X12 new',
        false,
        { exists: false },
        '/signup',
        { email: EMAIL, emailStatusChecked: true },
        ENTRY_DONE,
      ],
      [
        'X12 new',
        true,
        { exists: false },
        '/oauth/signup',
        { email: EMAIL, emailStatusChecked: true },
        ENTRY_DONE,
      ],
      [
        'X13 new passwordless',
        false,
        newPasswordless,
        '/signin_passwordless_code',
        { email: EMAIL, isSignup: true },
        'authenticating.passwordlessCode',
      ],
      [
        'X13 new passwordless',
        true,
        newPasswordless,
        '/oauth/signin_passwordless_code',
        { email: EMAIL, isSignup: true },
        'authenticating.passwordlessCode',
      ],
    ];

    it.each(
      (
        ['identifying.emailFirst', 'identifying.checkingAccount'] as const
      ).flatMap((from) => rows.map((row) => [from, ...row] as const))
    )(
      'ACCOUNT_STATUS in %s for %s account (OAuth web %s) navigates once to %s',
      (from, _, isOAuthWeb, overrides, to, navState, name) => {
        const t = reduce(from, {
          type: 'ACCOUNT_STATUS',
          facts: emailFirst({ isOAuthWeb, ...overrides }),
        });
        expect(t?.state.name).toBe(name);
        expect(t?.effects).toEqual([nav(to, navState)]);
      }
    );

    it.each([
      ['existing', true, passwordless],
      ['existing', false, passwordless],
      ['new', true, newPasswordless],
      ['new', false, newPasswordless],
    ])(
      'ACCOUNT_STATUS for %s passwordless account passes codeSent %s to the code page',
      (_, codeSent, overrides) => {
        const t = reduce('identifying.checkingAccount', {
          type: 'ACCOUNT_STATUS',
          facts: emailFirst(overrides),
          codeSent,
        });
        expect(t?.effects).toEqual([
          expect.objectContaining({
            to: '/signin_passwordless_code',
            state: expect.objectContaining({ codeSent }),
          }),
        ]);
      }
    );

    it.each([
      ['/signin', {}],
      ['/signup', { exists: false }],
    ])('ACCOUNT_STATUS adds no codeSent to the %s state', (to, overrides) => {
      const t = reduce('identifying.checkingAccount', {
        type: 'ACCOUNT_STATUS',
        facts: emailFirst(overrides),
        codeSent: true,
      });
      expect(t?.effects).toEqual([
        expect.objectContaining({
          to,
          state: expect.not.objectContaining({ codeSent: true }),
        }),
      ]);
    });

    it('ACCOUNT_STATUS_FAILED stays on email-first with the error', () => {
      expect(
        summary(
          reduce('identifying.checkingAccount', {
            type: 'ACCOUNT_STATUS_FAILED',
            error: AuthUiErrors.UNEXPECTED_ERROR,
          })
        )
      ).toEqual({
        name: 'identifying.emailFirst',
        effects: [],
        errno: AuthUiErrors.UNEXPECTED_ERROR.errno,
      });
    });

    it('FXA_STATUS_CHANGED with an unsupported context goes to identifying.unsupportedContext', () => {
      expect(
        summary(
          reduce('identifying.emailFirst', {
            type: 'FXA_STATUS_CHANGED',
            facts: {
              isUnsupportedContext: true,
              queryParams: '?context=fx_desktop_v1&service=sync',
            },
          })
        )
      ).toEqual({
        name: 'identifying.unsupportedContext',
        effects: [
          {
            type: 'HARD_NAVIGATE',
            to: '/update_firefox?context=fx_desktop_v1&service=sync',
          },
        ],
        errno: undefined,
      });
    });

    it('FXA_STATUS_CHANGED with a supported context leaves identifying.unsupportedContext', () => {
      expect(
        reduce('identifying.unsupportedContext', {
          type: 'FXA_STATUS_CHANGED',
          facts: { isUnsupportedContext: false },
        })?.state.name
      ).toBe('identifying.emailFirst');
    });
  });

  it('identifying.unsupportedContext ignores FXA_STATUS_CHANGED that is still unsupported', () => {
    expect(
      reduce('identifying.unsupportedContext', {
        type: 'FXA_STATUS_CHANGED',
        facts: { isUnsupportedContext: true },
      })
    ).toBeNull();
  });

  describe('sign-in routes', () => {
    const fromSigninRoute = (
      type: string,
      facts: Record<string, unknown>,
      name: EntryStateName = 'identifying.checkingAccount',
      pathname = '/signin'
    ) => reduce(name, { type, email: EMAIL, facts }, { pathname });

    const nativeService = { wantsKeysIfPasswordEntered: true };
    const cached = { hasCachedSession: true };
    const passwordless = {
      hasPassword: false,
      hasLinkedAccount: false,
      passwordlessSupported: true,
    };
    const toPasswordless = (to: string) =>
      nav(to, { email: EMAIL, clientId: undefined, hasPasskey: undefined });

    // The SigninDecider component cases, as ACCOUNT_STATUS rows.
    it.each<[string, Partial<SigninViewFacts>, string, string, object[]]>([
      [
        'relay, keys optional',
        { ...nativeService, ...cached, supportsKeysOptionalLogin: true },
        '/signin',
        'authenticating.cached',
        [],
      ],
      [
        'smartwindow, keys optional',
        { ...nativeService, ...cached, supportsKeysOptionalLogin: true },
        '/oauth/signin',
        'authenticating.cached',
        [],
      ],
      [
        'relay, keys not optional',
        { ...nativeService, ...cached },
        '/signin',
        'authenticating.password',
        [],
      ],
      [
        'Mobile signed into Firefox, vpn',
        {
          ...nativeService,
          ...cached,
          isSignedIntoFirefox: true,
          isFirefoxMobileClient: true,
        },
        '/oauth/signin',
        'authenticating.cached',
        [],
      ],
      [
        'Mobile signed into Firefox, relay',
        {
          ...nativeService,
          ...cached,
          isSignedIntoFirefox: true,
          isFirefoxMobileClient: true,
        },
        '/signin',
        'authenticating.cached',
        [],
      ],
      [
        'Mobile not signed into Firefox',
        { ...nativeService, ...cached, isFirefoxMobileClient: true },
        '/signin',
        'authenticating.password',
        [],
      ],
      [
        'Mobile with an unverified browser account',
        { ...nativeService, ...cached, isFirefoxMobileClient: true },
        '/oauth/signin',
        'authenticating.password',
        [],
      ],
      [
        'Desktop signed into Firefox, relay',
        { ...nativeService, ...cached, isSignedIntoFirefox: true },
        '/signin',
        'authenticating.password',
        [],
      ],
      [
        'wants keys, has a password',
        { ...cached, requiresKeys: true },
        '/signin',
        'authenticating.password',
        [],
      ],
      [
        'wants keys, no password',
        {
          ...cached,
          requiresKeys: true,
          hasPassword: false,
          hasLinkedAccount: true,
        },
        '/signin',
        'authenticating.cached',
        [],
      ],
      [
        'passwordless',
        passwordless,
        '/signin',
        'authenticating.passwordlessCode',
        [toPasswordless('/signin_passwordless_code')],
      ],
      [
        'passwordless',
        passwordless,
        '/oauth/signin',
        'authenticating.passwordlessCode',
        [toPasswordless('/oauth/signin_passwordless_code')],
      ],
      [
        'passwordless with a cached session',
        { ...passwordless, ...cached },
        '/signin',
        'authenticating.cached',
        [],
      ],
      [
        'passwordless with skipPasswordlessRedirect',
        { ...passwordless, skipPasswordlessRedirect: true },
        '/signin',
        'authenticating.password',
        [],
      ],
    ])(
      'ACCOUNT_STATUS for %j on %s goes to %s',
      (_, overrides, pathname, name, effects) => {
        const t = fromSigninRoute(
          'ACCOUNT_STATUS',
          { ...accountStatus, ...view(overrides) },
          'identifying.checkingAccount',
          pathname
        );
        expect(t?.state.name).toBe(name);
        expect(t?.effects).toEqual(effects);
      }
    );

    it.each<[string, Partial<SigninViewFacts>, string, object[]]>([
      ['Web', {}, 'authenticating.password', []],
      [
        'linked account, no password',
        { hasPassword: false, hasLinkedAccount: true },
        'authenticating.alternativeAuth',
        [],
      ],
      [
        'passwordless, no linked account',
        passwordless,
        'authenticating.passwordlessCode',
        [toPasswordless('/signin_passwordless_code')],
      ],
    ])(
      'CACHED_SESSION_EXPIRED for %s leaves authenticating.cached for %s',
      (_, overrides, name, effects) => {
        const t = fromSigninRoute(
          'CACHED_SESSION_EXPIRED',
          { email: EMAIL, ...view({ ...overrides, hasCachedSession: true }) },
          'authenticating.cached'
        );
        expect(t?.state.name).toBe(name);
        expect(t?.effects).toEqual(effects);
      }
    );

    it('ACCOUNT_STATUS for a missing account navigates to signup', () => {
      expect(
        summary(
          fromSigninRoute('ACCOUNT_STATUS', {
            ...accountStatus,
            status: { exists: false },
          })
        )
      ).toEqual({
        name: ENTRY_DONE,
        effects: [nav('/signup', { email: EMAIL, emailStatusChecked: true })],
        errno: undefined,
      });
    });

    it('ACCOUNT_STATUS_FAILED navigates to email-first with the email', () => {
      expect(summary(fromSigninRoute('ACCOUNT_STATUS_FAILED', {}))).toEqual({
        name: 'identifying.emailFirst',
        effects: [nav('/', { prefillEmail: EMAIL })],
        errno: undefined,
      });
    });

    it('FXA_STATUS_CHANGED moves authenticating.password to authenticating.cached when keys become optional', () => {
      expect(
        fromSigninRoute(
          'FXA_STATUS_CHANGED',
          {
            ...view({
              ...nativeService,
              ...cached,
              supportsKeysOptionalLogin: true,
            }),
          },
          'authenticating.password'
        )?.state
      ).toEqual({
        name: 'authenticating.cached',
        context: { pathname: '/signin' },
      });
    });

    it('MERGE_CANCELLED leaves authenticating.cached for email-first', () => {
      expect(
        summary(
          reduce('authenticating.cached', {
            type: 'MERGE_CANCELLED',
            email: EMAIL,
            localizedError: 'Login attempt cancelled',
          })
        )
      ).toEqual({
        name: 'identifying.emailFirst',
        effects: [
          nav(
            '/',
            {
              localizedErrorFromLocationState: 'Login attempt cancelled',
              prefillEmail: EMAIL,
            },
            true
          ),
        ],
        errno: undefined,
      });
    });

    it.each<[EntryStateName]>([
      ['authenticating.cached'],
      ['authenticating.password'],
      ['authenticating.alternativeAuth'],
      ['authenticating.passwordlessCode'],
      ['authenticating.passkeyFallback'],
      ['authenticating.thirdPartyCallback'],
      ['authenticating.promptNone'],
    ])(
      'USE_DIFFERENT_ACCOUNT leaves %s for email-first without the email param',
      (name) => {
        expect(
          summary(
            reduce(
              name,
              { type: 'USE_DIFFERENT_ACCOUNT', email: EMAIL },
              {},
              { queryParams: `?client_id=abc&email=${EMAIL}` }
            )
          )
        ).toEqual({
          name: 'identifying.emailFirst',
          effects: [nav('/?client_id=abc', { prefillEmail: EMAIL })],
          errno: undefined,
        });
      }
    );
  });

  describe('alternative auth', () => {
    const assertion = {
      keysRequired: true,
      wrapMaterialRequested: false,
      verified: true,
      hasPassword: true,
      surface: 'signin',
    };

    const rows: [string, Record<string, unknown>, string, object[]][] = [
      [
        'keys and a password',
        {},
        'authenticating.passkeyFallback',
        [
          nav('/signin_passkey_fallback', {
            passkeySurface: 'signin',
            passkeyFallbackCause: undefined,
          }),
        ],
      ],
      [
        'keys and no password',
        { hasPassword: false },
        ENTRY_DONE,
        [
          nav('/post_verify/set_password', {
            passkeySurface: 'signin',
            passwordCreationReason: 'passkey',
          }),
        ],
      ],
    ];

    it.each(
      (
        [
          'identifying.emailFirst',
          'authenticating.password',
          'authenticating.alternativeAuth',
          'authenticating.passwordlessCode',
        ] as const
      ).flatMap((from) => rows.map((row) => [from, ...row] as const))
    )(
      'PASSKEY_ASSERTED in %s with %s goes to %s',
      (from, _, overrides, name, effects) => {
        const t = reduce(from, {
          type: 'PASSKEY_ASSERTED',
          facts: { ...assertion, ...overrides },
        });
        expect(t?.state.name).toBe(name);
        expect(t?.effects).toEqual(effects);
      }
    );

    it('PASSKEY_ASSERTED after a failed wrap puts the cause in the state', () => {
      const t = reduce('authenticating.password', {
        type: 'PASSKEY_ASSERTED',
        facts: { ...assertion, wrapMaterialRequested: true },
        fallbackCause: 'no_wrap',
      });
      expect(t?.effects).toEqual([
        nav('/signin_passkey_fallback', {
          passkeySurface: 'signin',
          passkeyFallbackCause: 'no_wrap',
        }),
      ]);
    });

    it('PASSWORDLESS_CODE_SENT keeps authenticating.passwordlessCode with codeSent', () => {
      expect(
        reduce('authenticating.passwordlessCode', {
          type: 'PASSWORDLESS_CODE_SENT',
        })?.state
      ).toEqual({
        name: 'authenticating.passwordlessCode',
        context: { codeSent: true },
      });
    });

    it('THIRD_PARTY_VERIFIED leaves authenticating.thirdPartyCallback', () => {
      expect(
        summary(
          reduce('authenticating.thirdPartyCallback', {
            type: 'THIRD_PARTY_VERIFIED',
          })
        )
      ).toEqual({ name: ENTRY_DONE, effects: [], errno: undefined });
    });

    it.each<[string, Record<string, unknown>, object]>([
      [
        'returnOnError',
        { returnOnError: true, isNotSignedInError: true },
        {
          name: ENTRY_DONE,
          effects: [
            { type: 'HARD_NAVIGATE', to: 'https://rp.example/?error=x' },
          ],
          errno: undefined,
        },
      ],
      [
        'not signed in',
        { returnOnError: false, isNotSignedInError: true },
        {
          name: 'identifying.emailFirst',
          effects: [nav('/oauth')],
          errno: undefined,
        },
      ],
      [
        'another error',
        { returnOnError: false, isNotSignedInError: false },
        {
          name: 'authenticating.promptNone',
          effects: [],
          errno: AuthUiErrors.UNEXPECTED_ERROR.errno,
        },
      ],
    ])('PROMPT_NONE_FAILED with %s', (_, facts, expected) => {
      expect(
        summary(
          reduce('authenticating.promptNone', {
            type: 'PROMPT_NONE_FAILED',
            facts,
            redirectTo: 'https://rp.example/?error=x',
            error: AuthUiErrors.UNEXPECTED_ERROR,
          })
        )
      ).toEqual(expected);
    });
  });

  it.each<[EntryStateName, string]>([
    ['authenticating.password', 'SIGNIN_OK'],
    ['identifying.emailFirst', 'FXA_STATUS_CHANGED'],
    ['identifying.unsupportedContext', 'ACCOUNT_STATUS'],
    ['authenticating.password', 'CACHED_SESSION_EXPIRED'],
    ['identifying.checkingAccount', 'PASSKEY_ASSERTED'],
    ['authenticating.thirdPartyCallback', 'PASSKEY_ASSERTED'],
  ])('%s ignores %s', (name, type) => {
    expect(reduce(name, { type })).toBeNull();
  });

  describe.each([
    '/signin',
    '/oauth/signin',
    '/force_auth',
    '/oauth/force_auth',
  ])('%s with the entry flow and a sign-in flow on', (path) => {
    const firstSlice = (flows: AuthMachineFlow[]) =>
      [signinSlice, entrySlice]
        .map((slice) => slice.stateFromRoute(path, null, flows))
        .find(Boolean);

    it.each<AuthMachineFlow>(['signin', 'signinSync', 'signinOAuth'])(
      'starts in an entry state with %s',
      (flow) => {
        expect(firstSlice(['entry', flow])).toEqual({
          name: 'identifying.checkingAccount',
          context: { pathname: path },
        });
      }
    );

    it.each<[EntryStateName, string]>([
      ['identifying.checkingAccount', 'ACCOUNT_STATUS'],
      ['authenticating.cached', 'CACHED_SESSION_EXPIRED'],
      ['authenticating.password', 'FXA_STATUS_CHANGED'],
      ['authenticating.alternativeAuth', 'USE_DIFFERENT_ACCOUNT'],
    ])('%s takes %s, and the sign-in slice does not', (name, type) => {
      const state = { name, context: { pathname: path } };
      const event = { type, facts: { ...accountStatus, ...view() } };
      expect(signinSlice.reduce(state, event, {})).toBeNull();
      expect(entrySlice.reduce(state, event, {})).not.toBeNull();
    });
  });

  it.each<[string, EntryStateName, string]>([
    ['/authorization', 'authenticating.promptNone', 'PROMPT_NONE_FAILED'],
    [
      '/post_verify/third_party_auth/callback',
      'authenticating.thirdPartyCallback',
      'THIRD_PARTY_VERIFIED',
    ],
  ])(
    '%s starts in %s and takes %s with a sign-in flow on',
    (path, name, type) => {
      const [signinState, state] = [signinSlice, entrySlice].map((slice) =>
        slice.stateFromRoute(path, null, ['entry', 'signinOAuth'])
      );
      expect(signinState).toBeNull();
      expect(state).toEqual({ name, context: {} });
      const event = { type, facts: { returnOnError: false } };
      expect(signinSlice.reduce(state!, event, {})).toBeNull();
      expect(entrySlice.reduce(state!, event, {})).not.toBeNull();
    }
  );

  it('the sign-in slice passes entry events on', () => {
    expect(
      signinSlice.reduce(
        { name: 'authenticating.cached', context: {} },
        { type: 'CACHED_SESSION_EXPIRED' },
        {}
      )
    ).toBeNull();
  });
});
