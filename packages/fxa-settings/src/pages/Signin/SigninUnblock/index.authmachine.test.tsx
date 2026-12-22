/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as ReactUtils from 'fxa-react/lib/utils';
import SigninUnblock from '.';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import {
  leavePage,
  navigateCalls,
  renderInSigninMachine,
  runSigninFlowsOffAndOn,
} from '../../../lib/auth-machine/mocks';
import { signinSlice } from '../../../lib/auth-machine/signin-slice';
import firefox from '../../../lib/channels/firefox';
import { OAUTH_ERRORS } from '../../../lib/oauth';
import { tryAgainError } from '../../../lib/oauth/hooks';
import { storeAccountData } from '../../../lib/storage-utils';
import {
  MOCK_EMAIL,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_SESSION_TOKEN,
  MOCK_UNWRAP_BKEY,
} from '../../mocks';
import {
  createBeginSigninResponse,
  createBeginSigninResponseError,
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
} from '../mocks';

let mockFlows: string[] = [];
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useConfig: () => ({
    redirectAllowlist: ['localhost'],
    featureFlags: { authStateMachineFlows: mockFlows },
  }),
  useAuthClient: () => ({}),
}));

jest.mock('../../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
  logViewEvent: jest.fn(),
}));

jest.mock('../../../lib/storage-utils', () => ({
  ...jest.requireActual('../../../lib/storage-utils'),
  storeAccountData: jest.fn(),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

type Props = React.ComponentProps<typeof SigninUnblock>;

function render(props: Partial<Props>) {
  renderInSigninMachine(
    <SigninUnblock
      email={MOCK_EMAIL}
      hasLinkedAccount={false}
      hasPassword={true}
      integration={createMockSigninWebIntegration()}
      signinWithUnblockCode={async () => createBeginSigninResponse()}
      resendUnblockCodeHandler={jest.fn()}
      finishOAuthFlowHandler={async () => MOCK_OAUTH_FLOW_HANDLER_RESPONSE}
      {...props}
    />,
    {
      navigate: mockNavigate,
      entry: { pathname: '/signin_unblock', state: null },
    }
  );
}

let reduce: jest.SpyInstance;
let fxaLogin: jest.SpyInstance;
let fxaOAuthLogin: jest.SpyInstance;
let hardNavigate: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  reduce = jest.spyOn(signinSlice, 'reduce');
  fxaLogin = jest.spyOn(firefox, 'fxaLogin').mockImplementation();
  fxaOAuthLogin = jest.spyOn(firefox, 'fxaOAuthLogin').mockImplementation();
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
});

async function submit() {
  await userEvent.type(screen.getByRole('textbox'), 'A1B2C3D4');
  await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
}

const navigated = () => expect(mockNavigate).toHaveBeenCalled();

const runBoth = (props: () => Partial<Props>, done: () => void = navigated) =>
  runSigninFlowsOffAndOn({
    setFlows: (flows) => (mockFlows = flows),
    render: () => render(props()),
    act: submit,
    done,
    calls,
  });

const rejectWith = (errno?: number) => () => ({
  signinWithUnblockCode: async () => createBeginSigninResponseError({ errno }),
});

describe('SigninUnblock with the sign-in machine', () => {
  it('UNBLOCK_OK navigates as the legacy call, after the account is stored', async () => {
    const { off, on, machineState } = await runBoth(() => ({}));
    expect(off.navigate).toEqual([
      ['/settings', { state: undefined, replace: false }],
    ]);
    expect(on).toEqual(off);
    expect(machineState).toBe('signin.done');
    expect(events()).toEqual([expect.objectContaining({ type: 'UNBLOCK_OK' })]);
    expect(
      (storeAccountData as jest.Mock).mock.invocationCallOrder[0]
    ).toBeLessThan(reduce.mock.invocationCallOrder[0]);
  });

  it('UNBLOCK_OK sends the legacy web channel calls for Sync, with no secret in the event', async () => {
    const { off, on } = await runBoth(
      () => ({
        integration: createMockSigninOAuthNativeSyncIntegration({
          isMobile: true,
        }),
        signinWithUnblockCode: async () =>
          createBeginSigninResponse({
            keyFetchToken: MOCK_KEY_FETCH_TOKEN,
            unwrapBKey: MOCK_UNWRAP_BKEY,
          }),
      }),
      () => expect(fxaOAuthLogin).toHaveBeenCalled()
    );
    expect(off.navigate).toEqual([]);
    expect(on).toEqual(off);
    expect(events()[0].type).toBe('UNBLOCK_OK');
    const seen = reducerData();
    for (const secret of [
      MOCK_SESSION_TOKEN,
      MOCK_KEY_FETCH_TOKEN,
      MOCK_UNWRAP_BKEY,
    ]) {
      expect(seen).not.toContain(secret);
    }
  });

  it('UNBLOCK_OK redirects to the RP as the legacy call for OAuth', async () => {
    const { off, on } = await runBoth(
      () => ({ integration: createMockSigninOAuthIntegration() }),
      () => expect(hardNavigate).toHaveBeenCalled()
    );
    expect(off.hardNavigate[0][0]).toBe(
      MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect
    );
    expect(on).toEqual(off);
    expect(events()[0].type).toBe('UNBLOCK_OK');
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
    expect(events()[0].type).toBe('UNBLOCK_OK');
  });

  it.each(['INCORRECT_PASSWORD', 'INCORRECT_EMAIL_CASE'] as const)(
    'UNBLOCK_REJECTED goes back to /signin as the legacy call for %s',
    async (name) => {
      const { off, on, machineState } = await runBoth(
        rejectWith(AuthUiErrors[name].errno)
      );
      expect(off.navigate).toEqual([
        [
          '/signin',
          {
            state: {
              email: MOCK_EMAIL,
              hasLinkedAccount: false,
              hasPassword: true,
              localizedErrorMessage: 'Incorrect password',
            },
            replace: false,
          },
        ],
      ]);
      expect(on).toEqual(off);
      expect(machineState).toBe('authenticating');
      expect(events().map(({ type }) => type)).toEqual(['UNBLOCK_REJECTED']);
    }
  );

  it.each(['INVALID_UNBLOCK_CODE', 'UNEXPECTED_ERROR'] as const)(
    'stays on the page and sends no event for %s',
    async (name) => {
      const { on } = await runBoth(rejectWith(AuthUiErrors[name].errno), () =>
        screen.getByText(AuthUiErrors[name].message)
      );
      expect(on.navigate).toEqual([]);
      expect(events()).toEqual([]);
    }
  );

  it('uses the legacy call when the user leaves before the sign-in ends', async () => {
    const signin =
      Promise.withResolvers<ReturnType<typeof createBeginSigninResponse>>();
    mockFlows = ['signin'];
    render({ signinWithUnblockCode: () => signin.promise });
    await submit();
    await leavePage();
    mockNavigate.mockClear();
    signin.resolve(createBeginSigninResponse());
    await waitFor(navigated);
    expect(mockNavigate.mock.calls[0][0]).toBe('/settings');
    expect(events()).toEqual([]);
  });
});
