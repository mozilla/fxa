/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { act, renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import * as utils from 'fxa-react/lib/utils';
import type { FtlMsgResolver } from 'fxa-react/lib/utils';
import { AuthMachineProvider } from '../../auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../auth-machine/effects';
import { entrySlice } from '../../auth-machine/entry-slice';
import { navigateCalls } from '../../auth-machine/mocks';
import { signinSlice } from '../../auth-machine/signin-slice';
import { useAuthMachine } from '../../auth-machine/useAuthMachine';
import { bytesToBase64url } from '../../base64url';
import firefox from '../../channels/firefox';
import { getDefault } from '../../config';
import { getCredential, isWebAuthnSupported } from '../../passkeys/webauthn';
import type {
  PasskeySignInAuthClient,
  PasskeySignInSurface,
} from '../../passkeys/signin-flow';
import { unwrapPasskeyKb } from '../../passkeys/wrap/consumption';
import { SensitiveDataClient } from '../../sensitive-data-client';
import { AppContext, AppContextValue } from '../../../models';
import { mockAppContext } from '../../../models/mocks';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
} from '../../../pages/Signin/mocks';
import * as SigninUtils from '../../../pages/Signin/utils';
import { usePasskeySignIn } from '.';

jest.mock('../../passkeys/wrap/consumption', () => ({
  __esModule: true,
  unwrapPasskeyKb: jest.fn(),
}));

jest.mock('../../passkeys/webauthn', () => ({
  __esModule: true,
  ...jest.requireActual('../../passkeys/webauthn'),
  isWebAuthnSupported: jest.fn(),
  getCredential: jest.fn(),
}));

jest.mock('../../glean', () => ({
  __esModule: true,
  default: {
    emailFirst: { passkeySubmit: jest.fn(), passkeySubmitSuccess: jest.fn() },
    login: {
      passkeySubmit: jest.fn(),
      passkeySubmitSuccess: jest.fn(),
      alternativeAuthPasskeySubmit: jest.fn(),
      alternativeAuthPasskeySubmitSuccess: jest.fn(),
    },
    passwordlessLogin: {
      passkeySubmit: jest.fn(),
      passkeySubmitSuccess: jest.fn(),
    },
    passkey: {
      buttonView: jest.fn(),
      authSuccess: jest.fn(),
      signinPrfSupport: jest.fn(),
    },
  },
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const SESSION_TOKEN = 'session-token';
const UID = '11111111222222223333333344444444';
const EMAIL = 'user@example.com';
// The wrap path reads the account from this proof, so it has to parse.
const MFA_TOKEN = [
  'header',
  bytesToBase64url(new TextEncoder().encode(JSON.stringify({ sub: UID }))),
  'signature',
].join('.');

let reduceSpy: jest.SpyInstance;
let hardNavigateSpy: jest.SpyInstance;
let handleNavigationSpy: jest.SpyInstance;
let fxaOAuthLoginSpy: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  reduceSpy = jest.spyOn(signinSlice, 'reduce');
  hardNavigateSpy = jest.spyOn(utils, 'hardNavigate').mockImplementation();
  handleNavigationSpy = jest.spyOn(SigninUtils, 'handleNavigation');
  fxaOAuthLoginSpy = jest.spyOn(firefox, 'fxaOAuthLogin').mockImplementation();
  jest.spyOn(firefox, 'fxaLogin').mockImplementation();
  jest.spyOn(firefox, 'fxaCanLinkAccount').mockResolvedValue({ ok: true });
  (isWebAuthnSupported as jest.Mock).mockReturnValue(true);
  (getCredential as jest.Mock).mockResolvedValue({
    id: 'cred-id',
    rawId: 'cred-raw-id',
    type: 'public-key',
    response: {},
    clientExtensionResults: {},
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

const signinOkCount = () =>
  reduceSpy.mock.calls.filter(([, event]) => event.type === 'SIGNIN_OK').length;

// Returns the navigation, OAuth and web-channel calls of one passkey sign-in on `pathname`.
async function signInWith(
  flows: string[],
  surface: PasskeySignInSurface,
  pathname: string,
  verified: boolean,
  integration = createMockSigninWebIntegration()
) {
  const before = {
    navigate: mockNavigate.mock.calls.length,
    hardNavigate: hardNavigateSpy.mock.calls.length,
    fxaOAuthLogin: fxaOAuthLoginSpy.mock.calls.length,
  };
  const finishOAuthFlowHandler = jest.fn().mockResolvedValue({
    redirect: 'https://example.com/redirect',
    code: 'oauth-code',
    state: 'oauth-state',
    scope: 'oauth-scope',
  });
  const authClient = {
    beginPasskeyAuthentication: () =>
      Promise.resolve({
        challenge: 'challenge',
        userVerification: 'required',
        extensions: { prf: { eval: { first: 'c2FsdA' } } },
      }),
    completePasskeyAuthentication: () =>
      Promise.resolve({
        uid: UID,
        sessionToken: SESSION_TOKEN,
        verified,
        hasPassword: true,
        mfaToken: MFA_TOKEN,
      }),
    account: () =>
      Promise.resolve({
        emails: [{ email: EMAIL, isPrimary: true, verified: true }],
        totp: { exists: false, verified: false },
      }),
    sessionResendVerifyCode: () => Promise.resolve({}),
  } as unknown as PasskeySignInAuthClient;
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <AppContext.Provider
      value={mockAppContext({
        sensitiveDataClient: new SensitiveDataClient(),
        config: {
          ...getDefault(),
          featureFlags: {
            passkeysEnabled: true,
            passkeyAuthenticationEnabled: true,
            passkeyPasswordlessSyncEnabled: true,
            authStateMachineFlows: flows,
          },
        },
      } as AppContextValue)}
    >
      <MemoryRouter initialEntries={[pathname]}>
        <AuthMachineProvider
          slices={[signinSlice]}
          env={{} as EffectEnv}
          facts={{ queryParams: '' }}
        >
          {children}
        </AuthMachineProvider>
      </MemoryRouter>
    </AppContext.Provider>
  );
  const { result, unmount } = renderHook(
    () =>
      usePasskeySignIn({
        integration,
        authClient,
        finishOAuthFlowHandler,
        ftlMsgResolver: {
          getMsg: (_id: string, text: string) => text,
        } as unknown as FtlMsgResolver,
        navigateWithQuery: jest.fn(),
        queryParams: '',
        surface,
      }),
    { wrapper }
  );
  await act(async () => {
    await result.current.onClick();
  });
  unmount();
  return {
    navigate: mockNavigate.mock.calls.slice(before.navigate),
    hardNavigate: hardNavigateSpy.mock.calls.slice(before.hardNavigate),
    finishOAuthFlow: finishOAuthFlowHandler.mock.calls,
    fxaOAuthLogin: fxaOAuthLoginSpy.mock.calls.slice(before.fxaOAuthLogin),
  };
}

describe('usePasskeySignIn with the auth machine', () => {
  describe.each([
    { verified: true, to: '/settings' },
    { verified: false, to: '/signin_token_code' },
  ])('with verified $verified', ({ verified, to }) => {
    it.each<[PasskeySignInSurface, string]>([
      ['login', '/signin'],
      ['alternative_auth', '/signin'],
    ])(
      'sends SIGNIN_OK once on the %s surface and navigates as the legacy call',
      async (surface, pathname) => {
        const off = await signInWith([], surface, pathname, verified);
        expect(signinOkCount()).toBe(0);
        expect(handleNavigationSpy).toHaveBeenCalledTimes(1);

        const on = await signInWith(['signin'], surface, pathname, verified);
        expect(signinOkCount()).toBe(1);
        expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
        expect(on).toEqual(off);
        expect(on.navigate[0][0]).toBe(to);
      }
    );

    // The signin slice has no state for these routes, so the machine cannot take SIGNIN_OK there.
    it.each<[PasskeySignInSurface, string]>([
      ['emailfirst', '/'],
      ['login_otp', '/signin_passwordless_code'],
    ])(
      'uses handleNavigation on the %s surface with the flag on',
      async (surface, pathname) => {
        const { navigate } = await signInWith(
          ['signin'],
          surface,
          pathname,
          verified
        );
        expect(signinOkCount()).toBe(0);
        expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
        expect(navigate[0][0]).toBe(to);
      }
    );
  });

  it('redirects an OAuth sign-in to the RP as the legacy call', async () => {
    const signInToRp = (flows: string[]) =>
      signInWith(
        flows,
        'login',
        '/signin',
        true,
        createMockSigninOAuthIntegration()
      );
    const off = await signInToRp([]);
    const on = await signInToRp(['signinOAuth']);
    expect(signinOkCount()).toBe(1);
    expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
    expect(on).toEqual(off);
    expect(on.hardNavigate[0][0]).toBe('https://example.com/redirect');
  });

  it.each([
    { device: 'desktop', isMobile: false },
    { device: 'mobile', isMobile: true },
  ])(
    'hands the recovered kB to the OAuth flow as the legacy call on Sync $device',
    async ({ isMobile }) => {
      (getCredential as jest.Mock).mockImplementation(async () => ({
        id: 'cred-id',
        rawId: 'cred-raw-id',
        type: 'public-key',
        response: {},
        clientExtensionResults: {
          prf: { results: { first: new Uint8Array(32).fill(3).buffer } },
        },
      }));
      // The hook zeroes the recovered bytes, so each run needs its own copy.
      jest
        .mocked(unwrapPasskeyKb)
        .mockImplementation(async (_client, { prfOut }) =>
          prfOut
            ? { ok: true, kB: new Uint8Array(32).fill(0xab) }
            : { ok: false, reason: 'no_prf' }
        );
      const signInToSync = (flows: string[]) =>
        signInWith(
          flows,
          'login',
          '/signin',
          true,
          createMockSigninOAuthNativeSyncIntegration({ isMobile })
        );

      const off = await signInToSync([]);
      expect(signinOkCount()).toBe(0);
      expect(handleNavigationSpy).toHaveBeenCalledTimes(1);

      const on = await signInToSync(['signinSync']);
      expect(signinOkCount()).toBe(1);
      expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
      expect(on).toEqual(off);
      expect(on.finishOAuthFlow).toEqual([
        [UID, SESSION_TOKEN, undefined, undefined, 'ab'.repeat(32)],
      ]);
      expect(on.fxaOAuthLogin).toEqual([
        [
          expect.objectContaining({
            action: 'signin',
            code: 'oauth-code',
            state: 'oauth-state',
          }),
        ],
      ]);
      expect([...on.navigate, ...on.hardNavigate]).toHaveLength(
        isMobile ? 0 : 1
      );
    }
  );
});

type WrapResult = Awaited<ReturnType<typeof unwrapPasskeyKb>>;

const VIEW_FACTS = {
  password: { hasPassword: true, hasLinkedAccount: false },
  alternativeAuth: { hasPassword: false, hasLinkedAccount: true },
};

const SURFACES: {
  surface: PasskeySignInSurface;
  entry: { pathname: string; state?: unknown };
  stateName: string;
}[] = [
  {
    surface: 'emailfirst',
    entry: { pathname: '/' },
    stateName: 'identifying.emailFirst',
  },
  {
    surface: 'login',
    entry: {
      pathname: '/signin',
      state: { signinViewFacts: VIEW_FACTS.password },
    },
    stateName: 'authenticating.password',
  },
  {
    surface: 'alternative_auth',
    entry: {
      pathname: '/signin',
      state: { signinViewFacts: VIEW_FACTS.alternativeAuth },
    },
    stateName: 'authenticating.alternativeAuth',
  },
  {
    surface: 'login_otp',
    entry: { pathname: '/signin_passwordless_code' },
    stateName: 'authenticating.passwordlessCode',
  },
];

/** Renders the hook in the entry slice. The ceremony waits until `finishCeremony` runs. */
function renderEntryHook({
  flows,
  surface,
  entry,
  hasPassword = true,
  integration = createMockSigninOAuthNativeSyncIntegration(),
  withProvider = true,
}: {
  flows: string[];
  surface: PasskeySignInSurface;
  entry: { pathname: string; state?: unknown };
  hasPassword?: boolean;
  integration?: ReturnType<typeof createMockSigninWebIntegration>;
  withProvider?: boolean;
}) {
  const legacyNavigate = jest.fn();
  const machineNavigate = jest.fn();
  const finishOAuthFlowHandler = jest.fn().mockResolvedValue({
    redirect: 'https://example.com/redirect',
    code: 'oauth-code',
    state: 'oauth-state',
  });
  let finishCeremony = () => {};
  const authClient = {
    beginPasskeyAuthentication: async () => ({
      challenge: 'challenge',
      userVerification: 'required',
      extensions: { prf: { eval: { first: 'c2FsdA' } } },
    }),
    completePasskeyAuthentication: () =>
      new Promise((resolve) => {
        finishCeremony = () =>
          resolve({
            uid: UID,
            sessionToken: SESSION_TOKEN,
            verified: true,
            hasPassword,
            mfaToken: MFA_TOKEN,
          });
      }),
    account: async () => ({
      emails: [{ email: EMAIL, isPrimary: true, verified: true }],
      totp: { exists: false, verified: false },
    }),
  } as unknown as PasskeySignInAuthClient;

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <AppContext.Provider
      value={mockAppContext({
        sensitiveDataClient: new SensitiveDataClient(),
        config: {
          ...getDefault(),
          featureFlags: {
            passkeysEnabled: true,
            passkeyAuthenticationEnabled: true,
            passkeyPasswordlessSyncEnabled: true,
            authStateMachineFlows: flows,
          },
        },
      } as AppContextValue)}
    >
      <MemoryRouter initialEntries={[entry]}>
        {withProvider ? (
          <AuthMachineProvider
            slices={[entrySlice]}
            env={{ navigateWithQuery: machineNavigate } as unknown as EffectEnv}
            facts={{ queryParams: '' }}
          >
            {children}
          </AuthMachineProvider>
        ) : (
          children
        )}
      </MemoryRouter>
    </AppContext.Provider>
  );
  const { result, unmount } = renderHook(
    () => ({
      machine: useAuthMachine(),
      passkey: usePasskeySignIn({
        integration,
        authClient,
        finishOAuthFlowHandler,
        ftlMsgResolver: {
          getMsg: (_id: string, text: string) => text,
        } as unknown as FtlMsgResolver,
        navigateWithQuery: legacyNavigate,
        queryParams: '',
        surface,
      }),
    }),
    { wrapper }
  );
  return {
    result,
    unmount,
    legacyNavigate,
    machineNavigate,
    finishOAuthFlowHandler,
    click: async () => {
      let done: Promise<void>;
      await act(async () => {
        done = result.current.passkey.onClick();
      });
      return () =>
        act(async () => {
          finishCeremony();
          await done;
        });
    },
  };
}

async function runEntryHook(args: Parameters<typeof renderEntryHook>[0]) {
  mockNavigate.mockClear();
  hardNavigateSpy.mockClear();
  fxaOAuthLoginSpy.mockClear();
  const hook = renderEntryHook(args);
  const finish = await hook.click();
  await finish();
  const run = {
    ...hook,
    stateName: hook.result.current.machine?.state?.name,
    isNavigating: hook.result.current.passkey.isNavigating,
    signInCalls: {
      navigate: [...mockNavigate.mock.calls],
      hardNavigate: [...hardNavigateSpy.mock.calls],
      finishOAuthFlow: hook.finishOAuthFlowHandler.mock.calls,
      fxaOAuthLogin: [...fxaOAuthLoginSpy.mock.calls],
    },
  };
  hook.unmount();
  return run;
}

describe('usePasskeySignIn with the entry flow', () => {
  let entryReduceSpy: jest.SpyInstance;
  beforeEach(() => {
    entryReduceSpy = jest.spyOn(entrySlice, 'reduce');
    mockWrap({ ok: false, reason: 'no_wrap' });
  });

  // The hook zeroes the recovered bytes, so each call needs its own copy.
  const mockWrap = (wrap: WrapResult) =>
    jest
      .mocked(unwrapPasskeyKb)
      .mockImplementation(async () =>
        wrap.ok ? { ok: true, kB: new Uint8Array(32).fill(0xab) } : wrap
      );

  describe.each(SURFACES)(
    'on the $surface surface',
    ({ surface, entry, stateName }) => {
      it.each([
        {
          step: 'the fallback page with the wrap cause',
          hasPassword: true,
          to: '/signin_passkey_fallback',
          cause: { passkeyFallbackCause: 'no_wrap' },
        },
        {
          step: 'the set password page',
          hasPassword: false,
          to: '/post_verify/set_password',
          cause: { passwordCreationReason: 'passkey' },
        },
      ])(
        'sends PASSKEY_ASSERTED for $step and navigates as the legacy call',
        async ({ hasPassword, to, cause }) => {
          const off = await runEntryHook({
            flows: [],
            surface,
            entry,
            hasPassword,
          });
          expect(entryReduceSpy).not.toHaveBeenCalled();

          const on = await runEntryHook({
            flows: ['entry'],
            surface,
            entry,
            hasPassword,
          });
          expect(entryReduceSpy.mock.calls.map(([, e]) => e.type)).toEqual([
            'PASSKEY_ASSERTED',
          ]);
          expect(entryReduceSpy.mock.calls[0][0].name).toBe(stateName);
          expect(on.legacyNavigate).not.toHaveBeenCalled();
          expect(navigateCalls(on.machineNavigate)).toEqual(
            navigateCalls(off.legacyNavigate)
          );
          expect(navigateCalls(on.machineNavigate)).toEqual([
            [to, { state: expect.objectContaining(cause), replace: false }],
          ]);
          expect(on.isNavigating).toBe(true);
        }
      );

      it.each([
        {
          name: 'a web sign-in',
          createIntegration: createMockSigninWebIntegration,
        },
        {
          name: 'a recovered wrap',
          createIntegration: createMockSigninOAuthNativeSyncIntegration,
        },
      ])('sends no entry event for $name', async ({ createIntegration }) => {
        mockWrap({ ok: true, kB: new Uint8Array(32) });
        const off = await runEntryHook({
          flows: [],
          surface,
          entry,
          integration: createIntegration(),
        });
        const on = await runEntryHook({
          flows: ['entry'],
          surface,
          entry,
          integration: createIntegration(),
        });
        expect(entryReduceSpy).not.toHaveBeenCalled();
        expect(on.stateName).toBe(stateName);
        expect(handleNavigationSpy).toHaveBeenCalledTimes(2);
        expect(on.signInCalls).toEqual(off.signInCalls);
        expect(on.legacyNavigate).not.toHaveBeenCalled();
        expect(on.machineNavigate).not.toHaveBeenCalled();
      });

      it('runs the legacy navigation with no provider', async () => {
        const { legacyNavigate } = await runEntryHook({
          flows: ['entry'],
          surface,
          entry,
          withProvider: false,
        });
        expect(legacyNavigate).toHaveBeenCalledTimes(1);
        expect(legacyNavigate.mock.calls[0][0]).toBe(
          '/signin_passkey_fallback'
        );
      });
    }
  );

  it('runs the legacy navigation from identifying.checkingAccount', async () => {
    const page = {
      surface: 'login' as const,
      entry: { pathname: '/signin' },
    };
    const off = await runEntryHook({ flows: [], ...page });
    const on = await runEntryHook({ flows: ['entry'], ...page });
    expect(on.stateName).toBe('identifying.checkingAccount');
    expect(entryReduceSpy).not.toHaveBeenCalled();
    expect(on.legacyNavigate.mock.calls).toEqual(off.legacyNavigate.mock.calls);
    expect(on.legacyNavigate).toHaveBeenCalledTimes(1);
  });

  it('runs the legacy navigation when the state changes during the ceremony', async () => {
    const hook = renderEntryHook({ flows: ['entry'], ...SURFACES[0] });
    const finish = await hook.click();
    await act(async () => {
      await hook.result.current.machine?.send({ type: 'EMAIL_SUBMITTED' });
    });
    await finish();
    expect(hook.machineNavigate).not.toHaveBeenCalled();
    expect(hook.legacyNavigate).toHaveBeenCalledTimes(1);
  });

  it('runs the legacy navigation when the page unmounts during the ceremony', async () => {
    const hook = renderEntryHook({
      flows: ['entry'],
      ...SURFACES[0],
      hasPassword: false,
    });
    const finish = await hook.click();
    hook.unmount();
    await finish();
    expect(hook.machineNavigate).not.toHaveBeenCalled();
    expect(hook.legacyNavigate).toHaveBeenCalledTimes(1);
  });
});
