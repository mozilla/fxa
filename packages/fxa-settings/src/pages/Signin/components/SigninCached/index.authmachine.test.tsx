/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as ReactUtils from 'fxa-react/lib/utils';
import SigninCached from '.';
import VerificationMethods from '../../../../constants/verification-methods';
import { AuthUiErrors } from '../../../../lib/auth-errors/auth-errors';
import { entrySlice } from '../../../../lib/auth-machine/entry-slice';
import {
  leavePage,
  navigateCalls,
  renderInSigninMachine,
  runSigninFlowsOffAndOn,
} from '../../../../lib/auth-machine/mocks';
import { signinSlice } from '../../../../lib/auth-machine/signin-slice';
import firefox from '../../../../lib/channels/firefox';
import { tryAgainError } from '../../../../lib/oauth/hooks';
import { OAUTH_ERRORS } from '../../../../lib/oauth';
import { MozServices } from '../../../../lib/types';
import {
  MOCK_AVATAR_NON_DEFAULT,
  MOCK_EMAIL,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_SESSION_TOKEN,
} from '../../../mocks';
import {
  CACHED_SIGNIN_HANDLER_RESPONSE,
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
} from '../../mocks';

let mockFlows: string[] = [];
const mockSessionResendVerifyCode = jest.fn();
jest.mock('../../../../models', () => ({
  ...jest.requireActual('../../../../models'),
  useConfig: () => ({
    redirectAllowlist: ['localhost'],
    servicesWithEmailVerification: [],
    featureFlags: { authStateMachineFlows: mockFlows },
  }),
  useAuthClient: () => ({
    sessionResendVerifyCode: mockSessionResendVerifyCode,
  }),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

type Props = React.ComponentProps<typeof SigninCached>;

const cachedResponse = (
  overrides: Partial<(typeof CACHED_SIGNIN_HANDLER_RESPONSE)['data']> = {}
) => ({ data: { ...CACHED_SIGNIN_HANDLER_RESPONSE.data, ...overrides } });

function render(props: Partial<Props>) {
  renderInSigninMachine(
    <SigninCached
      integration={createMockSigninWebIntegration()}
      email={MOCK_EMAIL}
      sessionToken={MOCK_SESSION_TOKEN}
      serviceName={MozServices.Default}
      hasLinkedAccount={false}
      hasPassword={true}
      avatarData={{ account: { avatar: MOCK_AVATAR_NON_DEFAULT } }}
      avatarLoading={false}
      cachedSigninHandler={async () => cachedResponse()}
      finishOAuthFlowHandler={async () => MOCK_OAUTH_FLOW_HANDLER_RESPONSE}
      onSessionExpired={jest.fn()}
      {...props}
    />,
    {
      navigate: mockNavigate,
      slices: [signinSlice, entrySlice],
      // The leavePage link goes to /signin.
      entry: { pathname: '/oauth/signin', state: null },
    }
  );
}

let reduce: jest.SpyInstance;
let fxaLogin: jest.SpyInstance;
let fxaOAuthLogin: jest.SpyInstance;
let fxaCanLinkAccount: jest.SpyInstance;
let hardNavigate: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  mockSessionResendVerifyCode.mockResolvedValue({});
  reduce = jest.spyOn(signinSlice, 'reduce');
  fxaLogin = jest.spyOn(firefox, 'fxaLogin').mockImplementation();
  fxaOAuthLogin = jest.spyOn(firefox, 'fxaOAuthLogin').mockImplementation();
  fxaCanLinkAccount = jest
    .spyOn(firefox, 'fxaCanLinkAccount')
    .mockResolvedValue({ ok: true });
  hardNavigate = jest.spyOn(ReactUtils, 'hardNavigate').mockImplementation();
});

afterEach(() => {
  jest.restoreAllMocks();
});

const events = () => reduce.mock.calls.map(([, event]) => event);

/** Everything the reducer read and returned. */
const reducerData = () =>
  JSON.stringify([
    reduce.mock.calls.map(([state, event]) => [state, event]),
    reduce.mock.results.map(({ value }) => value),
  ]);

const calls = () => ({
  navigate: navigateCalls(mockNavigate),
  hardNavigate: hardNavigate.mock.calls,
  fxaLogin: fxaLogin.mock.calls,
  fxaOAuthLogin: fxaOAuthLogin.mock.calls,
  fxaCanLinkAccount: fxaCanLinkAccount.mock.calls,
  resendVerifyCode: mockSessionResendVerifyCode.mock.calls,
});

const submit = () =>
  userEvent.click(screen.getByRole('button', { name: 'Sign in' }));

const navigated = () => expect(mockNavigate).toHaveBeenCalled();

const runBoth = (
  props: () => Partial<Props>,
  done: () => void = navigated,
  onFlows?: string[]
) =>
  runSigninFlowsOffAndOn({
    onFlows,
    setFlows: (flows) => (mockFlows = flows),
    render: () => render(props()),
    act: submit,
    done,
    calls,
  });

describe('SigninCached with the sign-in machine', () => {
  it('CACHED_SIGNIN_OK navigates a verified session as the legacy call', async () => {
    const { off, on, machineState } = await runBoth(() => ({}));
    expect(off.navigate).toEqual([
      ['/settings', { state: undefined, replace: false }],
    ]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
    expect(events()).toEqual([
      expect.objectContaining({ type: 'CACHED_SIGNIN_OK' }),
    ]);
    expect(reducerData()).not.toContain(MOCK_SESSION_TOKEN);
  });

  it('CACHED_SIGNIN_OK goes through the machine when the entry flow is also on', async () => {
    const { off, on, machineState } = await runBoth(() => ({}), navigated, [
      'entry',
      'signin',
    ]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
    expect(events()).toEqual([
      expect.objectContaining({ type: 'CACHED_SIGNIN_OK' }),
    ]);
  });

  it('CACHED_SIGNIN_OK navigates an unverified session as the legacy call', async () => {
    const { off, on, machineState } = await runBoth(() => ({
      cachedSigninHandler: async () =>
        cachedResponse({
          sessionVerified: false,
          verificationMethod: VerificationMethods.EMAIL_OTP,
        }),
    }));
    expect(off.navigate[0][0]).toBe('/signin_token_code');
    expect(off.resendVerifyCode).toEqual([[MOCK_SESSION_TOKEN]]);
    expect(on).toEqual(off);
    expect(machineState).toBe('verify.tokenCode');
  });

  it('CACHED_SIGNIN_OK sends the legacy web channel calls for mobile Sync', async () => {
    const { off, on } = await runBoth(
      () => ({
        integration: createMockSigninOAuthNativeSyncIntegration({
          isMobile: true,
        }),
      }),
      () => expect(fxaOAuthLogin).toHaveBeenCalled()
    );
    expect(off.navigate).toEqual([]);
    expect(on).toEqual(off);
    expect(events()[0].type).toBe('CACHED_SIGNIN_OK');
  });

  it('CACHED_SIGNIN_OK defers the web channel calls when Sync needs a password', async () => {
    const { off, on } = await runBoth(() => ({
      integration: createMockSigninOAuthNativeSyncIntegration({
        isMobile: true,
      }),
      hasPassword: false,
    }));
    expect(off.navigate[0][0]).toMatch(/^\/post_verify\/set_password/);
    expect(off.fxaCanLinkAccount).toHaveLength(1);
    expect(off.fxaLogin).toEqual([]);
    expect(off.fxaOAuthLogin).toEqual([]);
    expect(on).toEqual(off);
    expect(events()[0].type).toBe('CACHED_SIGNIN_OK');
  });

  it('sends no event when the user cancels the can-link check', async () => {
    fxaCanLinkAccount.mockResolvedValue({ ok: false });
    const { off, on } = await runBoth(() => ({
      integration: createMockSigninOAuthNativeSyncIntegration(),
      hasPassword: false,
    }));
    expect(off.navigate[0][0]).toBe('/');
    expect(on).toEqual(off);
    expect(events()).toEqual([]);
  });

  it('CACHED_SIGNIN_OK redirects to the RP as the legacy call for OAuth', async () => {
    const { off, on } = await runBoth(
      () => ({ integration: createMockSigninOAuthIntegration() }),
      () => expect(hardNavigate).toHaveBeenCalled()
    );
    expect(off.hardNavigate[0][0]).toBe(
      MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect
    );
    expect(on).toEqual(off);
    expect(events()[0].type).toBe('CACHED_SIGNIN_OK');
  });

  it('shows a navigation error in the same banner', async () => {
    const { off, on } = await runBoth(
      () => ({
        integration: createMockSigninOAuthIntegration(),
        finishOAuthFlowHandler: jest.fn().mockResolvedValue(tryAgainError()),
      }),
      () => screen.getByText(OAUTH_ERRORS.TRY_AGAIN.message)
    );
    expect(off.navigate).toEqual([]);
    expect(on).toEqual(off);
    expect(events()[0].type).toBe('CACHED_SIGNIN_OK');
  });

  it('sends no event for a cached sign-in error', async () => {
    const { on } = await runBoth(
      () => ({
        cachedSigninHandler: async () => ({
          error: AuthUiErrors.UNEXPECTED_ERROR,
        }),
      }),
      () => screen.getByText(AuthUiErrors.UNEXPECTED_ERROR.message)
    );
    expect(on.navigate).toEqual([]);
    expect(events()).toEqual([]);
  });

  it('uses the legacy call when the user leaves before the session check ends', async () => {
    const check = Promise.withResolvers<ReturnType<typeof cachedResponse>>();
    mockFlows = ['signin'];
    render({ cachedSigninHandler: () => check.promise });
    await submit();
    await leavePage();
    mockNavigate.mockClear();
    check.resolve(cachedResponse());
    await waitFor(navigated);
    expect(mockNavigate.mock.calls[0][0]).toBe('/settings');
    expect(events()).toEqual([]);
  });
});
