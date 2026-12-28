/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, cleanup, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import * as ReactUtils from 'fxa-react/lib/utils';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import InlineRecoverySetupContainer from './container';
import { InlineRecoverySetupProps } from './interfaces';
import {
  MOCK_ENTRY_STATES,
  MOCK_QUERY_PARAMS,
  MOCK_TOTP_TOKEN,
} from '../InlineTotpSetup/mocks';
import { AuthMachineTestRoot } from '../Signup/mocks';
import { MOCK_KEY_FETCH_TOKEN, MOCK_UNWRAP_BKEY } from '../mocks';
import { MOCK_OAUTH_FLOW_HANDLER_RESPONSE } from '../Signin/mocks';
import { distinctNavigateCalls } from '../../lib/auth-machine/mocks';
import { OAuthError } from '../../lib/oauth/oauth-errors';
import { MozServices } from '../../lib/types';
import { Integration, IntegrationType } from '../../models';
import { mockSensitiveDataClient } from '../../models/mocks';

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const mockFinishOAuthFlowHandler = jest.fn();
jest.mock('../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: () => ({
    finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
    oAuthDataError: null,
  }),
  useOAuthKeysCheck: () => ({ oAuthKeysCheckError: null }),
}));

const mockAuthClient = { checkTotpTokenExists: jest.fn() };
const mockAccount = {
  refresh: jest.fn().mockResolvedValue(undefined),
  recoveryPhone: { available: true },
};
const mockSensitiveData = mockSensitiveDataClient();
jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useAuthClient: () => mockAuthClient,
  useAccount: () => mockAccount,
  useSensitiveDataClient: () => mockSensitiveData,
}));

jest.mock('../../lib/totp-utils', () => ({
  totpUtils: { generateRecoveryCodes: async () => ['code1', 'code2'] },
}));

// The guard has its own tests; these buttons fire its exit callbacks.
jest.mock('../../components/Settings/MfaGuard/MfaGuardCore', () => ({
  MfaGuardCore: (props: {
    children: React.ReactNode;
    onDismiss: () => void;
    onSessionInvalid: () => void;
    onFatalError: () => void;
  }) => (
    <>
      <button onClick={props.onDismiss}>dismiss</button>
      <button onClick={props.onSessionInvalid}>session invalid</button>
      <button onClick={props.onFatalError}>fatal error</button>
      {props.children}
    </>
  ),
}));

jest.mock('./index', () => ({
  __esModule: true,
  default: (props: InlineRecoverySetupProps) => (
    <>
      <button onClick={props.navigateBackward}>back</button>
      <button onClick={props.successfulSetupHandler}>finish</button>
    </>
  ),
}));

const SEARCH = `?${new URLSearchParams(MOCK_QUERY_PARAMS)}`;
const ENTRIES = Object.entries(MOCK_ENTRY_STATES);
const user = userEvent.setup();

type Options = {
  state?: unknown;
  isSignedIn?: boolean;
  click?: string;
};

async function visit(machineOn: boolean, options: Options) {
  mockNavigate.mockClear();
  mockFinishOAuthFlowHandler.mockClear();
  const hardNavigate = jest
    .spyOn(ReactUtils, 'hardNavigate')
    .mockReset()
    .mockImplementation(() => {});
  renderWithLocalizationProvider(
    <AuthMachineTestRoot
      path={`/inline_recovery_setup${SEARCH}`}
      flow="inlineSetup"
      state={options.state}
      machineOn={machineOn}
      env={{
        hardNavigate: ReactUtils.hardNavigate,
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
      }}
    >
      <InlineRecoverySetupContainer
        isSignedIn={options.isSignedIn ?? true}
        integration={
          {
            type: IntegrationType.OAuthWeb,
            getCmsInfo: () => undefined,
          } as Integration
        }
        serviceName={MozServices.Default}
      />
    </AuthMachineTestRoot>
  );
  if (options.click) {
    await user.click(
      await screen.findByRole('button', { name: options.click })
    );
  }
  await act(() => new Promise((resolve) => setTimeout(resolve, 0)));
  const result = {
    calls: distinctNavigateCalls(mockNavigate),
    hardTargets: hardNavigate.mock.calls.map(([href, params]) => [
      href,
      params,
    ]),
    // The executor passes a fifth argument, kB, which this page never has.
    oauthArgs: mockFinishOAuthFlowHandler.mock.calls.map((args) =>
      args.slice(0, 4)
    ),
    machineState: document.documentElement.dataset.authMachineState,
  };
  cleanup();
  return result;
}

/** Runs the same visit with the flow off and on, and expects the same single navigation. */
async function expectSameNavigation(
  options: Options,
  path: string,
  state: unknown,
  machineState: string | undefined
) {
  const off = await visit(false, options);
  const on = await visit(true, options);
  expect(off.calls).toEqual([[`${path}${SEARCH}`, { state, replace: false }]]);
  expect(off.machineState).toBeUndefined();
  expect(on).toEqual({ ...off, machineState });
}

describe('InlineRecoverySetupContainer with the inlineSetup auth-machine flow', () => {
  beforeEach(() => {
    mockAuthClient.checkTotpTokenExists
      .mockReset()
      .mockResolvedValue({ exists: true, verified: false });
    mockFinishOAuthFlowHandler
      .mockReset()
      .mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
    mockSensitiveData.AuthData = {
      keyFetchToken: MOCK_KEY_FETCH_TOKEN,
      unwrapBKey: MOCK_UNWRAP_BKEY,
    };
  });

  it('R2: goes to /signup when there is no state', async () => {
    await expectSameNavigation(
      {},
      '/signup',
      undefined,
      'provisioning.signupPassword'
    );
  });

  describe.each(ENTRIES)('entered from %s', (_entry, signinState) => {
    const state = { ...signinState, totp: MOCK_TOTP_TOKEN };

    it('R1: goes back to /inline_totp_setup without the TOTP secret', async () => {
      await expectSameNavigation(
        { state, click: 'back' },
        '/inline_totp_setup',
        signinState,
        'provisioning.inlineTotp'
      );
    });

    it.each([
      ['the user is not signed in', { state, isSignedIn: false }],
      ['there is no email', { state: { ...state, email: undefined } }],
      ['there is no TOTP secret', { state: signinState }],
    ])('R2: goes to /signup when %s', async (_name, options) => {
      await expectSameNavigation(
        options,
        '/signup',
        undefined,
        'provisioning.signupPassword'
      );
    });

    it('R3: goes to /signin_totp_code without the TOTP secret when TOTP is verified', async () => {
      mockAuthClient.checkTotpTokenExists.mockResolvedValue({
        exists: true,
        verified: true,
      });
      await expectSameNavigation(
        { state },
        '/signin_totp_code',
        signinState,
        'signup.done'
      );
    });

    it('R4: stays on the page when TOTP is not verified', async () => {
      const off = await visit(false, { state });
      const on = await visit(true, { state });
      expect(off.calls).toEqual([]);
      expect(on).toEqual({
        ...off,
        machineState: 'provisioning.inlineRecovery',
      });
    });

    it.each(['dismiss', 'session invalid', 'fatal error'])(
      'R5: goes to /signin on the guard callback for %s, with no event',
      async (click) => {
        await expectSameNavigation(
          { state, click },
          '/signin',
          undefined,
          'provisioning.inlineRecovery'
        );
      }
    );

    it('R6: finishes OAuth and hard navigates to the relying party', async () => {
      const off = await visit(false, { state, click: 'finish' });
      const on = await visit(true, { state, click: 'finish' });
      expect(off.oauthArgs).toEqual([
        [
          signinState.uid,
          signinState.sessionToken,
          MOCK_KEY_FETCH_TOKEN,
          MOCK_UNWRAP_BKEY,
        ],
      ]);
      expect(off.hardTargets).toEqual([
        [MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect, undefined],
      ]);
      expect(on).toEqual({ ...off, machineState: 'finalizing.rpRedirect' });
    });

    it('R6: ignores an OAuth error and hard navigates without a redirect', async () => {
      mockFinishOAuthFlowHandler.mockResolvedValue({
        error: new OAuthError('TRY_AGAIN'),
      });
      const off = await visit(false, { state, click: 'finish' });
      const on = await visit(true, { state, click: 'finish' });
      expect(off.hardTargets).toEqual([[undefined, undefined]]);
      expect(on).toEqual({ ...off, machineState: 'finalizing.rpRedirect' });
    });
  });
});
