/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as Sentry from '@sentry/browser';
import { act, cleanup, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import InlineTotpSetupContainer from './container';
import { MOCK_ENTRY_STATES, MOCK_QUERY_PARAMS } from './mocks';
import { AuthMachineTestRoot } from '../Signup/mocks';
import { MOCK_FLOW_ID, MOCK_STORED_ACCOUNT } from '../mocks';
import {
  distinctNavigateCalls,
  LeavablePage,
  leavePage,
} from '../../lib/auth-machine/mocks';
import { signupSlice } from '../../lib/auth-machine/signup-slice';
import { setCurrentAccount, storeAccountData } from '../../lib/storage-utils';
import { JwtTokenCache } from '../../lib/cache';
import { MfaContext, MfaSessionTokenContext } from '../../lib/hooks';
import { MozServices } from '../../lib/types';
import { Integration, IntegrationType } from '../../models';

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const mockSession = {
  isSessionVerified: jest.fn(),
  sendVerificationCode: jest.fn(),
};
const mockAuthClient = {
  checkTotpTokenExists: jest.fn(),
  createTotpTokenWithJwt: jest.fn(),
};
jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useSession: () => mockSession,
  useAuthClient: () => mockAuthClient,
}));

jest.mock('@sentry/browser', () => ({
  ...jest.requireActual('@sentry/browser'),
  captureException: jest.fn(),
}));

// The guard has its own tests; these buttons fire its exit callbacks.
jest.mock('../../components/Settings/MfaGuard', () => ({
  MfaGuardCore: (props: {
    children: React.ReactNode;
    onSessionInvalid: () => void;
    onFatalError: () => void;
  }) => (
    <>
      <button onClick={props.onSessionInvalid}>session invalid</button>
      <button onClick={props.onFatalError}>fatal error</button>
      {props.children}
    </>
  ),
}));

const SEARCH = `?${new URLSearchParams(MOCK_QUERY_PARAMS)}`;
const SESSION_TOKEN = MOCK_ENTRY_STATES.signin.sessionToken;
const PENDING = new Promise(() => {});
const TOTP_NONE = { exists: false, verified: false };
const TOTP_VERIFIED = { exists: true, verified: true };
const ENTRIES = Object.entries(MOCK_ENTRY_STATES);

type Options = {
  state?: unknown;
  isSignedIn?: boolean;
  interact?: () => Promise<void>;
};

const flush = () => act(() => new Promise((resolve) => setTimeout(resolve, 0)));

async function visit(machineOn: boolean, options: Options) {
  mockNavigate.mockClear();
  renderWithLocalizationProvider(
    <AuthMachineTestRoot
      path={`/inline_totp_setup${SEARCH}`}
      flow="inlineSetup"
      state={options.state}
      machineOn={machineOn}
    >
      <LeavablePage pathname="/inline_totp_setup">
        <MfaContext.Provider value="2fa">
          <MfaSessionTokenContext.Provider value={SESSION_TOKEN}>
            <InlineTotpSetupContainer
              isSignedIn={options.isSignedIn ?? true}
              integration={
                {
                  type: IntegrationType.OAuthWeb,
                  getCmsInfo: () => undefined,
                } as Integration
              }
              serviceName={MozServices.Default}
              flowQueryParams={{ flowId: MOCK_FLOW_ID }}
            />
          </MfaSessionTokenContext.Provider>
        </MfaContext.Provider>
      </LeavablePage>
    </AuthMachineTestRoot>
  );
  await flush();
  await options.interact?.();
  await flush();
  const calls = distinctNavigateCalls(mockNavigate);
  const machineState = document.documentElement.dataset.authMachineState;
  const introShown = !!screen.queryByRole('button', { name: 'Continue' });
  cleanup();
  return { calls, machineState, introShown };
}

/** Runs the same visit with the flow off and on, and expects the same single navigation. */
async function expectSameNavigation(
  options: Options,
  path: string,
  state?: unknown
) {
  const off = await visit(false, options);
  const on = await visit(true, options);
  expect(off.calls).toEqual([[`${path}${SEARCH}`, { state, replace: false }]]);
  expect(off.machineState).toBeUndefined();
  expect(on.calls).toEqual(off.calls);
  expect(on.machineState).toBe('signup.done');
}

describe('InlineTotpSetupContainer with the inlineSetup auth-machine flow', () => {
  beforeEach(() => {
    localStorage.clear();
    mockSession.isSessionVerified.mockReset().mockResolvedValue(true);
    mockSession.sendVerificationCode.mockReset().mockResolvedValue(undefined);
    mockAuthClient.checkTotpTokenExists
      .mockReset()
      .mockResolvedValue(TOTP_NONE);
    mockAuthClient.createTotpTokenWithJwt.mockReset().mockReturnValue(PENDING);
    JwtTokenCache.setToken(SESSION_TOKEN, '2fa', 'test-jwt');
  });

  it('T1: goes to / when there is no signin state', async () => {
    await expectSameNavigation({}, '/');
  });

  describe.each(ENTRIES)('entered from %s', (_entry, state) => {
    it('T1: goes to / when the user is not signed in', async () => {
      await expectSameNavigation({ state, isSignedIn: false }, '/');
    });

    it('T2: goes to /signin_totp_code when TOTP is verified', async () => {
      mockAuthClient.checkTotpTokenExists.mockResolvedValue(TOTP_VERIFIED);
      await expectSameNavigation({ state }, '/signin_totp_code', state);
    });

    it('T3: sends a code, then goes to /signin_token_code when the session is not verified', async () => {
      mockSession.isSessionVerified.mockResolvedValue(false);
      await expectSameNavigation({ state }, '/signin_token_code', state);
      expect(mockSession.sendVerificationCode).toHaveBeenLastCalledWith(
        state.sessionToken
      );
    });

    it.each(['session invalid', 'fatal error'])(
      'T5: goes to /signin on the guard callback for %s',
      async (name) => {
        const user = userEvent.setup();
        const interact = async () => {
          await user.click(screen.getByRole('button', { name: 'Continue' }));
          await user.click(screen.getByRole('button', { name }));
        };
        await expectSameNavigation({ state, interact }, '/signin');
      }
    );

    it('T6: goes to / when the enrolment cannot create the TOTP token', async () => {
      mockAuthClient.createTotpTokenWithJwt.mockRejectedValue(
        new Error('create failed')
      );
      const user = userEvent.setup();
      const interact = () =>
        user.click(screen.getByRole('button', { name: 'Continue' }));
      await expectSameNavigation({ state, interact }, '/');
    });
  });

  it('T6: goes to / when the TOTP token is not created and the user left the page', async () => {
    const state = MOCK_ENTRY_STATES.signin;
    const user = userEvent.setup();
    const visitAndLeave = async (machineOn: boolean) => {
      const createTotp = Promise.withResolvers();
      mockAuthClient.createTotpTokenWithJwt.mockReturnValue(createTotp.promise);
      const { calls } = await visit(machineOn, {
        state,
        interact: async () => {
          await user.click(screen.getByRole('button', { name: 'Continue' }));
          await leavePage();
          createTotp.reject(new Error('create failed'));
        },
      });
      return calls;
    };
    const off = await visitAndLeave(false);
    const on = await visitAndLeave(true);
    expect(off).toEqual([[`/${SEARCH}`, { state: undefined, replace: false }]]);
    expect(on).toEqual(off);
  });

  it('T3: does not wait for the TOTP check', async () => {
    mockSession.isSessionVerified.mockResolvedValue(false);
    mockAuthClient.checkTotpTokenExists.mockReturnValue(PENDING);
    const state = MOCK_ENTRY_STATES.signin;
    await expectSameNavigation({ state }, '/signin_token_code', state);
  });

  it('T3: waits for the code before it navigates', async () => {
    mockSession.isSessionVerified.mockResolvedValue(false);
    mockSession.sendVerificationCode.mockReturnValue(PENDING);
    const { calls } = await visit(true, { state: MOCK_ENTRY_STATES.signin });
    expect(mockSession.sendVerificationCode).toHaveBeenCalled();
    expect(calls).toEqual([]);
  });

  describe('when TOTP is verified while the code send is pending', () => {
    const state = MOCK_ENTRY_STATES.signin;
    const SEND_ERROR = new Error('send failed');

    async function visitWithPendingSend(
      machineOn: boolean,
      settle: 'resolve' | 'reject',
      totpLast = false
    ) {
      const totpCheck = Promise.withResolvers();
      const codeSend = Promise.withResolvers();
      mockSession.isSessionVerified.mockResolvedValue(false);
      mockSession.sendVerificationCode
        .mockClear()
        .mockReturnValue(codeSend.promise);
      mockAuthClient.checkTotpTokenExists.mockReturnValue(totpCheck.promise);
      return visit(machineOn, {
        state,
        interact: async () => {
          const steps = [
            () => totpCheck.resolve(TOTP_VERIFIED),
            () => codeSend[settle](SEND_ERROR),
          ];
          if (totpLast) steps.reverse();
          steps[0]();
          await flush();
          steps[1]();
        },
      });
    }

    it('T3: ends on /signin_token_code after one code', async () => {
      const off = await visitWithPendingSend(false, 'resolve');
      const on = await visitWithPendingSend(true, 'resolve');
      const tokenCode = [
        `/signin_token_code${SEARCH}`,
        { state, replace: false },
      ];
      expect(off.calls.at(-1)).toEqual(tokenCode);
      expect(on.calls).toEqual([tokenCode]);
      expect(mockSession.sendVerificationCode).toHaveBeenCalledTimes(1);
    });

    it('T2: ends on /signin_totp_code when TOTP is verified after the code is sent', async () => {
      const off = await visitWithPendingSend(false, 'resolve', true);
      const on = await visitWithPendingSend(true, 'resolve', true);
      expect(off.calls.at(-1)).toEqual([
        `/signin_totp_code${SEARCH}`,
        { state, replace: false },
      ]);
      expect(on.calls).toEqual(off.calls);
      expect(on.machineState).toBe('signup.done');
    });

    it('T2: reports the error and goes to /signin_totp_code when the send fails', async () => {
      const on = await visitWithPendingSend(true, 'reject');
      expect(on.calls).toEqual([
        [`/signin_totp_code${SEARCH}`, { state, replace: false }],
      ]);
      expect(Sentry.captureException).toHaveBeenCalledWith(SEND_ERROR);
    });
  });

  describe('T4: stays on the page', () => {
    it.each([
      ['the TOTP check is pending', PENDING, true, false],
      ['the session check is pending', TOTP_NONE, PENDING, false],
      ['both checks pass', TOTP_NONE, true, true],
    ])('when %s', async (_name, totp, verified, introShown) => {
      mockAuthClient.checkTotpTokenExists.mockReturnValue(totp);
      mockSession.isSessionVerified.mockReturnValue(verified);
      const reduce = jest.spyOn(signupSlice, 'reduce').mockClear();
      const options = { state: MOCK_ENTRY_STATES.signin };
      const off = await visit(false, options);
      const on = await visit(true, options);
      expect(off).toEqual({ calls: [], machineState: undefined, introShown });
      expect(on).toEqual({ ...off, machineState: 'provisioning.inlineTotp' });
      // INLINE_TOTP_CHECKED can keep the state, so the state does not prove that no event was sent.
      expect(reduce).not.toHaveBeenCalled();
    });
  });

  describe('with the state from the stored account', () => {
    const { email, uid, sessionToken } = MOCK_STORED_ACCOUNT;
    const storedState = {
      email,
      uid,
      sessionToken,
      emailVerified: true,
      sessionVerified: true,
    };

    beforeEach(() => {
      storeAccountData({ ...MOCK_STORED_ACCOUNT, verified: true });
      setCurrentAccount(uid);
    });

    it('T2: goes to /signin_totp_code', async () => {
      mockAuthClient.checkTotpTokenExists.mockResolvedValue(TOTP_VERIFIED);
      await expectSameNavigation({}, '/signin_totp_code', storedState);
    });

    it('T3: goes to /signin_token_code', async () => {
      mockSession.isSessionVerified.mockResolvedValue(false);
      await expectSameNavigation({}, '/signin_token_code', storedState);
    });

    it('T2: takes every field from the current account when it changes during the check', async () => {
      const newAccount = {
        email: 'other@example.com',
        uid: 'f'.repeat(32),
        sessionToken: 'other-session-token',
      };
      const visitWithAccountChange = async (machineOn: boolean) => {
        setCurrentAccount(uid);
        const totpCheck = Promise.withResolvers();
        mockAuthClient.checkTotpTokenExists.mockReturnValue(totpCheck.promise);
        return visit(machineOn, {
          interact: async () => {
            storeAccountData({
              ...MOCK_STORED_ACCOUNT,
              ...newAccount,
              verified: true,
            });
            totpCheck.resolve(TOTP_VERIFIED);
          },
        });
      };
      const off = await visitWithAccountChange(false);
      const on = await visitWithAccountChange(true);
      expect(off.calls).toEqual([
        [
          `/signin_totp_code${SEARCH}`,
          { state: { ...storedState, ...newAccount }, replace: false },
        ],
      ]);
      expect(on.calls).toEqual(off.calls);
    });

    it('T4: shows the intro when both checks pass', async () => {
      const reduce = jest.spyOn(signupSlice, 'reduce').mockClear();
      const off = await visit(false, {});
      const on = await visit(true, {});
      expect(off).toEqual({
        calls: [],
        machineState: undefined,
        introShown: true,
      });
      expect(on).toEqual({ ...off, machineState: 'provisioning.inlineTotp' });
      expect(reduce).not.toHaveBeenCalled();
    });
  });
});
