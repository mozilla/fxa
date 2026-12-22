/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, screen, waitFor } from '@testing-library/react';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import {
  leavePage,
  renderInSigninMachine,
  runSigninFlowsOffAndOn,
  spyOnSigninCalls,
} from '../../lib/auth-machine/mocks';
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
