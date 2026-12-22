/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import {
  renderInSigninMachine,
  runSigninFlowsOffAndOn,
  spyOnSigninCalls,
} from '../../lib/auth-machine/mocks';
import { OAUTH_ERRORS, OAuthError } from '../../lib/oauth/oauth-errors';
import { useFinishOAuthFlowHandler } from '../../lib/oauth/hooks';
import { recordSeenPermissions } from '../../lib/oauth/permissions';
import { Integration } from '../../models';
import {
  MOCK_CLIENT_ID,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
} from '../mocks';
import {
  createMockSigninOAuthIntegration,
  mockSigninLocationState,
} from '../Signin/mocks';
import PermissionsContainer from './container';

let mockFlows: string[] = [];
jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useAuthClient: () => ({}),
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
}));

jest.mock('../../lib/metrics', () => ({ usePageViewEvent: jest.fn() }));

jest.mock('../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: jest.fn(),
}));

jest.mock('../../lib/oauth/permissions', () => ({
  ...jest.requireActual('../../lib/oauth/permissions'),
  recordSeenPermissions: jest.fn(),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const finish = jest.fn();
let spies: ReturnType<typeof spyOnSigninCalls>;

beforeEach(() => {
  jest.clearAllMocks();
  spies = spyOnSigninCalls({
    navigate: mockNavigate,
    finish,
    recordSeen: recordSeenPermissions as jest.Mock,
  });
  finish.mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
  (useFinishOAuthFlowHandler as jest.Mock).mockReturnValue({
    finishOAuthFlowHandler: finish,
    oAuthDataError: null,
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

function render() {
  const integration = {
    ...createMockSigninOAuthIntegration(),
    getPermissions: () => ['profile:email'],
    getServiceName: () => '321Done',
  } as unknown as Integration;
  renderInSigninMachine(<PermissionsContainer {...{ integration }} />, {
    navigate: mockNavigate,
    entry: { pathname: '/signin_permissions', state: mockSigninLocationState },
  });
}

const clickContinue = () =>
  userEvent.click(screen.getByRole('button', { name: 'Continue' }));

const FINISH_CALL = [
  'finish',
  mockSigninLocationState.uid,
  mockSigninLocationState.sessionToken,
];
const RECORD_CALL = ['recordSeen', MOCK_UID, MOCK_CLIENT_ID, ['profile:email']];

async function expectParity(calls: unknown[], done?: () => void) {
  const { off, on } = await runSigninFlowsOffAndOn({
    setFlows: (flows) => (mockFlows = flows),
    render,
    act: clickContinue,
    done:
      done ?? (() => expect(spies.outcome().calls).toHaveLength(calls.length)),
    calls: () => spies.outcome(),
  });
  expect(off).toEqual({ legacy: 1, sent: 0, calls });
  expect(on).toEqual({ legacy: 0, sent: 1, calls });
  expect(spies.reducerData()).not.toContain(MOCK_SESSION_TOKEN);
}

describe('Permissions container with the sign-in machine', () => {
  it('redirects to the RP, then records the permissions', async () => {
    await expectParity([
      FINISH_CALL,
      ['hardNavigate', MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect, true],
      RECORD_CALL,
    ]);
    expect(useFinishOAuthFlowHandler).toHaveBeenCalledWith(
      expect.anything(),
      expect.anything(),
      { skipPermissions: true }
    );
  });

  it.each([
    ['UNVERIFIED_SESSION', '/signin_token_code'],
    ['TOTP_REQUIRED', '/inline_totp_setup'],
  ] as const)('goes from %s to %s', async (name, to) => {
    const error = AuthUiErrors[name];
    finish.mockResolvedValue({ error });
    await expectParity([
      FINISH_CALL,
      ['loginError', { event: { reason: error.message } }],
      ['navigate', to, expect.objectContaining({ replace: true })],
      RECORD_CALL,
    ]);
  });

  it('shows a finish error in the banner and records nothing', async () => {
    finish.mockResolvedValue({ error: new OAuthError('TRY_AGAIN') });
    await expectParity([FINISH_CALL], () =>
      screen.getByText(OAUTH_ERRORS.TRY_AGAIN.message)
    );
  });

  it('sends the event again on a retry after an error', async () => {
    finish.mockResolvedValueOnce({ error: new OAuthError('TRY_AGAIN') });
    mockFlows = ['signinOAuth'];
    render();
    await clickContinue();
    await screen.findByText(OAUTH_ERRORS.TRY_AGAIN.message);
    await clickContinue();
    await waitFor(() => expect(recordSeenPermissions).toHaveBeenCalled());
    expect(spies.outcome()).toMatchObject({ legacy: 0, sent: 2 });
  });

  it('takes the legacy branch when only the signin flow is on', async () => {
    mockFlows = ['signin'];
    render();
    await clickContinue();
    await waitFor(() => expect(recordSeenPermissions).toHaveBeenCalled());
    expect(spies.outcome()).toMatchObject({ legacy: 1, sent: 0 });
  });
});
