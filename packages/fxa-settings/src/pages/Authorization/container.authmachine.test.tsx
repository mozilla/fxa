/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, screen, waitFor } from '@testing-library/react';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import {
  leavePage,
  navigateCalls,
  renderInSigninMachine,
  runSigninFlowsOffAndOn,
  spyOnSigninCalls,
} from '../../lib/auth-machine/mocks';
import { ENTRY_DONE, entrySlice } from '../../lib/auth-machine/entry-slice';
import { AUTH_MACHINE_SLICES } from '../../lib/auth-machine/slices';
import * as CacheModule from '../../lib/cache';
import { OAUTH_ERRORS, OAuthError } from '../../lib/oauth/oauth-errors';
import { Integration } from '../../models';
import VerificationMethods from '../../constants/verification-methods';
import {
  MOCK_EMAIL,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
} from '../mocks';
import { createMockSigninOAuthIntegration } from '../Signin/mocks';
import * as SigninUtils from '../Signin/utils';
import AuthorizationContainer from './container';

let mockFlows: string[] = [];
const mockResend = jest.fn();
jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useAuthClient: () => ({ sessionResendVerifyCode: mockResend }),
  useConfig: () => ({
    servicesWithEmailVerification: [],
    featureFlags: { authStateMachineFlows: mockFlows },
  }),
}));

const mockFinish = jest.fn();
jest.mock('../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: () => ({
    finishOAuthFlowHandler: mockFinish,
    oAuthDataError: null,
  }),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const RP_ERROR_URL = 'https://rp.example.com/cb?error=1';
const getRedirectWithErrorUrl = jest.fn();
let cachedSignIn: jest.SpyInstance;
let spies: ReturnType<typeof spyOnSigninCalls>;

const session = (overrides = {}) => ({
  data: {
    uid: MOCK_UID,
    emailVerified: true,
    sessionVerified: true,
    verificationMethod: VerificationMethods.EMAIL_OTP,
    ...overrides,
  },
});

beforeEach(() => {
  jest.clearAllMocks();
  spies = spyOnSigninCalls({
    navigate: mockNavigate,
    finish: mockFinish,
    resend: mockResend,
  });
  mockFinish.mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
  getRedirectWithErrorUrl.mockReturnValue(RP_ERROR_URL);
  cachedSignIn = jest
    .spyOn(SigninUtils, 'cachedSignIn')
    .mockResolvedValue(session() as any);
  jest.spyOn(CacheModule, 'currentAccount').mockReturnValue({
    uid: MOCK_UID,
    email: MOCK_EMAIL,
    sessionToken: MOCK_SESSION_TOKEN,
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

function render(returnOnError = true) {
  const integration = {
    ...createMockSigninOAuthIntegration(),
    wantsPromptNone: () => true,
    returnOnError: () => returnOnError,
    validatePromptNoneRequest: async () => {},
    getRedirectWithErrorUrl,
  } as unknown as Integration;
  renderInSigninMachine(<AuthorizationContainer {...{ integration }} />, {
    navigate: mockNavigate,
    entry: { pathname: '/authorization', search: '?a=b', state: null },
    slices: AUTH_MACHINE_SLICES,
  });
}

const FINISH_CALL = ['finish', MOCK_UID, MOCK_SESSION_TOKEN];

async function expectParity(
  calls: unknown[],
  { done, returnOnError }: { done?: () => void; returnOnError?: boolean } = {}
) {
  const { off, on } = await runSigninFlowsOffAndOn({
    setFlows: (flows) => (mockFlows = flows),
    render: () => render(returnOnError),
    act: () => act(async () => {}),
    done:
      done ?? (() => expect(spies.outcome().calls).toHaveLength(calls.length)),
    calls: () => spies.outcome(),
  });
  expect(off).toEqual({ legacy: 1, sent: 0, calls });
  expect(on).toEqual({ legacy: 0, sent: 1, calls });
  expect(spies.reducerData()).not.toContain(MOCK_SESSION_TOKEN);
}

describe('Authorization container with the sign-in machine', () => {
  it('redirects to the RP once for a verified prompt=none session', async () => {
    await expectParity([
      FINISH_CALL,
      ['hardNavigate', MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect, true],
    ]);
  });

  it('lets the server decide for an unverified session', async () => {
    cachedSignIn.mockResolvedValue(session({ sessionVerified: false }));
    await expectParity([
      FINISH_CALL,
      ['hardNavigate', MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect, true],
    ]);
  });

  it('refuses prompt=none for a session that needs TOTP', async () => {
    cachedSignIn.mockResolvedValue(
      session({
        sessionVerified: false,
        verificationMethod: VerificationMethods.TOTP_2FA,
      })
    );
    await expectParity([['hardNavigate', RP_ERROR_URL]]);
    expect(getRedirectWithErrorUrl).toHaveBeenCalledWith(
      new OAuthError('PROMPT_NONE_UNVERIFIED')
    );
  });

  it('goes to TOTP setup when the RP requires TOTP', async () => {
    const error = AuthUiErrors.TOTP_REQUIRED;
    mockFinish.mockResolvedValue({ error });
    await expectParity([
      FINISH_CALL,
      ['loginError', { event: { reason: error.message } }],
      ['navigate', '/inline_totp_setup?a=b', expect.anything()],
    ]);
  });

  it('relays unmet requirements when the grant needs a higher ACR', async () => {
    const error = AuthUiErrors.INSUFFICIENT_ACR_VALUES;
    mockFinish.mockResolvedValue({ error });
    await expectParity([
      FINISH_CALL,
      ['loginError', { event: { reason: error.message } }],
      ['hardNavigate', RP_ERROR_URL],
    ]);
    expect(getRedirectWithErrorUrl).toHaveBeenCalledWith(
      new OAuthError('UNMET_AUTHENTICATION_REQUIREMENTS')
    );
  });

  it('throws the original finish error into its catch', async () => {
    const error = new OAuthError('TRY_AGAIN');
    mockFinish.mockResolvedValue({ error });
    await expectParity([FINISH_CALL, ['hardNavigate', RP_ERROR_URL]]);
    expect(getRedirectWithErrorUrl.mock.calls[0][0]).toBe(error);
  });

  it('shows the finish error on the page when the RP takes no error redirect', async () => {
    mockFinish.mockResolvedValue({ error: new OAuthError('TRY_AGAIN') });
    await expectParity([FINISH_CALL], {
      returnOnError: false,
      done: () => screen.getByText(OAUTH_ERRORS.TRY_AGAIN.message),
    });
  });

  it('takes the legacy branch when only the signin flow is on', async () => {
    mockFlows = ['signin'];
    render();
    await waitFor(() => expect(spies.outcome().calls).toHaveLength(2));
    expect(spies.outcome()).toMatchObject({ legacy: 1, sent: 0 });
  });

  it('takes the legacy branch when the user leaves before the session check ends', async () => {
    const check = Promise.withResolvers<ReturnType<typeof session>>();
    cachedSignIn.mockReturnValue(check.promise);
    mockFlows = ['signinOAuth'];
    render();
    await waitFor(() => expect(cachedSignIn).toHaveBeenCalled());
    await leavePage();
    check.resolve(session());
    await waitFor(() => expect(mockFinish).toHaveBeenCalled());
    expect(spies.outcome()).toMatchObject({ legacy: 1, sent: 0 });
  });
});

describe('Authorization container with the entry flow on', () => {
  const NOT_SIGNED_IN = OAUTH_ERRORS.PROMPT_NONE_NOT_SIGNED_IN.message;
  const UNVERIFIED = OAUTH_ERRORS.PROMPT_NONE_UNVERIFIED.message;
  const TRY_AGAIN = OAUTH_ERRORS.TRY_AGAIN.message;
  const TO_RP = {
    hardNavigate: [[RP_ERROR_URL]],
    navigate: [],
    page: '',
  };
  const TO_OAUTH = {
    hardNavigate: [],
    navigate: [['/oauth?a=b', { state: undefined, replace: false }]],
    page: '',
  };
  const showError = (message: string) => ({
    hardNavigate: [],
    navigate: [],
    page: expect.stringContaining(message),
  });

  /** What the user gets, and the error that goes to the RP. */
  const result = () => ({
    hardNavigate: spies
      .outcome()
      .calls.filter(([name]) => name === 'hardNavigate')
      .map(([, ...args]) => args),
    navigate: navigateCalls(mockNavigate),
    page: screen.queryByRole('alert')?.textContent ?? '',
    rpError: getRedirectWithErrorUrl.mock.calls.map(([err]) => err.message),
    checks: cachedSignIn.mock.calls.length,
  });

  const failSessionCheck = (message: string) =>
    cachedSignIn.mockResolvedValue(
      message === NOT_SIGNED_IN
        ? { error: AuthUiErrors.SESSION_EXPIRED }
        : session({ emailVerified: false })
    );

  async function runBoth(returnOnError: boolean, onFlows: string[]) {
    const { off, on, machineState } = await runSigninFlowsOffAndOn({
      onFlows,
      setFlows: (flows) => (mockFlows = flows),
      render: () => render(returnOnError),
      act: () => act(async () => {}),
      done: () => {
        const { hardNavigate, navigate, page } = result();
        expect(hardNavigate.length + navigate.length + page.length).not.toBe(0);
      },
      calls: () => ({
        result: result(),
        events: spies.events(),
        legacy: spies.outcome().legacy,
      }),
    });
    expect(off.events).toEqual([]);
    expect(on.result).toEqual(off.result);
    expect(on.result.checks).toBe(1);
    return { ...on, machineState };
  }

  const SESSION_FAILURES = [
    ['redirects to the RP', true, NOT_SIGNED_IN, TO_RP],
    ['goes to /oauth', false, NOT_SIGNED_IN, TO_OAUTH],
    ['shows the error', false, UNVERIFIED, showError(UNVERIFIED)],
  ] as const;

  it.each(SESSION_FAILURES)(
    '%s through the machine when the session check fails',
    async (_name, returnOnError, message, expected) => {
      failSessionCheck(message);
      const on = await runBoth(returnOnError, ['entry', 'signinOAuth']);
      expect(on.result).toMatchObject(expected);
      expect(on.result.rpError).toEqual(returnOnError ? [message] : []);
      expect(on.events).toEqual([
        'authenticating.promptNone PROMPT_NONE_FAILED',
      ]);
    }
  );

  it.each(SESSION_FAILURES)(
    '%s with the legacy switch when PROMPT_NONE_FAILED rejects',
    async (_name, returnOnError, message, expected) => {
      failSessionCheck(message);
      jest.spyOn(entrySlice, 'reduce').mockImplementation(() => {
        throw new Error('reducer bug');
      });
      const on = await runBoth(returnOnError, ['entry', 'signinOAuth']);
      expect(on.result).toMatchObject(expected);
      expect(entrySlice.reduce).toHaveBeenCalledTimes(1);
    }
  );

  it.each([
    ['redirects to the RP', true, 'TRY_AGAIN', TO_RP],
    ['goes to /oauth', false, 'PROMPT_NONE_NOT_SIGNED_IN', TO_OAUTH],
    ['shows the error', false, 'TRY_AGAIN', showError(TRY_AGAIN)],
  ] as const)(
    '%s with the legacy switch when the finish fails after SIGNIN_OK',
    async (_name, returnOnError, error, expected) => {
      mockFinish.mockResolvedValue({ error: new OAuthError(error) });
      const on = await runBoth(returnOnError, ['entry', 'signinOAuth']);
      expect(on.result).toMatchObject(expected);
      expect(on.legacy).toBe(0);
      expect(on.events).toEqual([
        'authenticating.promptNone SIGNIN_OK',
        expect.stringMatching(/^resolving OAUTH_/),
      ]);
    }
  );

  it('sends the user to the RP with SIGNIN_OK', async () => {
    const on = await runBoth(true, ['entry', 'signinOAuth']);
    expect(on.result.hardNavigate).toEqual([
      [MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect, true],
    ]);
    expect(on.legacy).toBe(0);
    expect(on.events[0]).toBe('authenticating.promptNone SIGNIN_OK');
  });

  it.each([[['entry']], [['entry', 'signin']]])(
    'finishes with the legacy call, then sends the failure, with only %j on',
    async (flows) => {
      mockFinish.mockResolvedValue({ error: new OAuthError('TRY_AGAIN') });
      const on = await runBoth(true, flows);
      expect(on.result).toMatchObject(TO_RP);
      expect(on.legacy).toBe(1);
      expect(on.result.rpError).toEqual([TRY_AGAIN]);
      expect(on.machineState).toBe(ENTRY_DONE);
    }
  );

  it('sends no event when the user leaves before the session check fails', async () => {
    const check = Promise.withResolvers<{ error: unknown }>();
    cachedSignIn.mockReturnValue(check.promise);
    mockFlows = ['entry', 'signinOAuth'];
    render();
    await waitFor(() => expect(cachedSignIn).toHaveBeenCalled());
    await leavePage();
    check.resolve({ error: AuthUiErrors.SESSION_EXPIRED });
    await waitFor(() => expect(result()).toMatchObject(TO_RP));
    expect(spies.events()).toEqual([]);
  });
});
