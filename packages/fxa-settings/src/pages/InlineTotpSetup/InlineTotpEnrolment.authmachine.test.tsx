/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as Sentry from '@sentry/browser';
import { act, cleanup, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import InlineTotpEnrolment from './InlineTotpEnrolment';
import { NavTo } from './interfaces';
import { MOCK_ENTRY_STATES, MOCK_QUERY_PARAMS, MOCK_TOTP_TOKEN } from './mocks';
import { SigninLocationState } from '../Signin/interfaces';
import { AuthMachineTestRoot } from '../Signup/mocks';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import {
  LeavablePage,
  leavePage,
  moveMachine,
  navigateCalls,
} from '../../lib/auth-machine/mocks';
import { signupSlice } from '../../lib/auth-machine/signup-slice';
import { useMachineSend } from '../../lib/auth-machine/useMachineSend';
import { JwtTokenCache } from '../../lib/cache';
import GleanMetrics from '../../lib/glean';
import {
  MfaContext,
  MfaSessionTokenContext,
  useNavigateWithQuery,
} from '../../lib/hooks';
import { queryParamsToMetricsContext } from '../../lib/metrics';

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const mockAuthClient = {
  createTotpTokenWithJwt: jest.fn(),
  verifyTotpSetupCodeWithJwt: jest.fn(),
};
jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useAuthClient: () => mockAuthClient,
}));

jest.mock('@sentry/browser', () => ({
  ...jest.requireActual('@sentry/browser'),
  captureException: jest.fn(),
}));

const SEARCH = `?${new URLSearchParams(MOCK_QUERY_PARAMS)}`;
const SESSION_TOKEN = MOCK_ENTRY_STATES.signin.sessionToken;
const ENTRIES = Object.entries(MOCK_ENTRY_STATES);
const INVALID_JWT_ERROR = { errno: AuthUiErrors.INVALID_MFA_TOKEN.errno };
const metricsContext = queryParamsToMetricsContext(MOCK_QUERY_PARAMS);
const user = userEvent.setup();

// Passes the props that the container passes.
const Enrolment = ({
  machineOn,
  state,
}: {
  machineOn: boolean;
  state: unknown;
}) => {
  const machineSend = useMachineSend(machineOn);
  const navigateWithQuery = useNavigateWithQuery();
  const navTo: NavTo = (uri, state) => navigateWithQuery(uri, { state });
  return (
    <InlineTotpEnrolment
      sessionToken={SESSION_TOKEN}
      signinState={state as SigninLocationState}
      metricsContext={metricsContext}
      navTo={navTo}
      machineSend={machineSend}
      currentStep={1}
      onBackButtonClick={jest.fn()}
    />
  );
};

async function visit(
  machineOn: boolean,
  state: unknown,
  interact?: () => Promise<void>,
  entryState = state
) {
  mockNavigate.mockClear();
  jest.mocked(Sentry.captureException).mockClear();
  const gleanSuccess = jest
    .spyOn(GleanMetrics.accountPref, 'twoStepAuthQrCodeSuccess')
    .mockReset();
  JwtTokenCache.setToken(SESSION_TOKEN, '2fa', 'test-jwt');
  renderWithLocalizationProvider(
    <AuthMachineTestRoot
      path={`/inline_totp_setup${SEARCH}`}
      flow="inlineSetup"
      state={entryState}
      machineOn={machineOn}
    >
      <LeavablePage pathname="/inline_totp_setup">
        <MfaContext.Provider value="2fa">
          <MfaSessionTokenContext.Provider value={SESSION_TOKEN}>
            <Enrolment machineOn={machineOn} state={state} />
          </MfaSessionTokenContext.Provider>
        </MfaContext.Provider>
      </LeavablePage>
    </AuthMachineTestRoot>
  );
  await act(() => new Promise((resolve) => setTimeout(resolve, 0)));
  await interact?.();
  const result = {
    calls: navigateCalls(mockNavigate),
    sentry: [...jest.mocked(Sentry.captureException).mock.calls],
    glean: gleanSuccess.mock.calls.length,
    // The metric must go out before the page leaves.
    gleanFirst:
      gleanSuccess.mock.invocationCallOrder[0] <
      mockNavigate.mock.invocationCallOrder[0],
    machineState: document.documentElement.dataset.authMachineState,
  };
  cleanup();
  return result;
}

async function submitCode() {
  await user.type(await screen.findByLabelText('Enter 6-digit code'), '123456');
  await user.click(screen.getByRole('button', { name: 'Continue' }));
  await waitFor(() =>
    expect(mockAuthClient.verifyTotpSetupCodeWithJwt).toHaveBeenCalled()
  );
}

describe('InlineTotpEnrolment with the inlineSetup auth-machine flow', () => {
  beforeEach(() => {
    mockAuthClient.createTotpTokenWithJwt
      .mockReset()
      .mockResolvedValue(MOCK_TOTP_TOKEN);
    mockAuthClient.verifyTotpSetupCodeWithJwt
      .mockReset()
      .mockResolvedValue({ success: true });
  });

  describe.each(ENTRIES)('entered from %s', (_entry, state) => {
    it('T6: reports the error and goes to / when the TOTP token is not created', async () => {
      const error = new Error('create failed');
      mockAuthClient.createTotpTokenWithJwt.mockRejectedValue(error);

      const off = await visit(false, state);
      const on = await visit(true, state);

      expect(off.calls).toEqual([
        [`/${SEARCH}`, { state: undefined, replace: false }],
      ]);
      expect(off.sentry).toEqual([[error]]);
      expect(on).toEqual({ ...off, machineState: 'signup.done' });
    });

    it('T7: records the metric and goes to /inline_recovery_setup with the TOTP secret', async () => {
      const off = await visit(false, state, submitCode);
      const on = await visit(true, state, submitCode);

      expect(off.calls).toEqual([
        [
          `/inline_recovery_setup${SEARCH}`,
          { state: { ...state, totp: MOCK_TOTP_TOKEN }, replace: false },
        ],
      ]);
      expect(off.glean).toBe(1);
      expect(off.gleanFirst).toBe(true);
      expect(on).toEqual({
        ...off,
        machineState: 'provisioning.inlineRecovery',
      });
    });
  });

  it('T7: takes every field from the current account, not from the page entry', async () => {
    const state = MOCK_ENTRY_STATES.signin;
    const entryState = { ...state, email: 'other@example.com', uid: 'other' };
    const on = await visit(true, state, submitCode, entryState);
    expect(on.calls).toEqual([
      [
        `/inline_recovery_setup${SEARCH}`,
        { state: { ...state, totp: MOCK_TOTP_TOKEN }, replace: false },
      ],
    ]);
  });

  describe.each([
    { when: 'the user leaves the page', drop: leavePage, sent: false },
    {
      when: 'the state changes',
      drop: () => moveMachine({ type: 'MFA_SESSION_INVALID' }),
      sent: true,
    },
  ])('when $when while a request is pending', ({ drop, sent }) => {
    const state = MOCK_ENTRY_STATES.signin;

    // Returns only the calls after `drop`, and the events of both runs.
    async function runWithDrop(
      request: jest.Mock,
      settle: (pending: PromiseWithResolvers<unknown>) => void,
      submit?: () => Promise<void>
    ) {
      const reduce = jest.spyOn(signupSlice, 'reduce').mockClear();
      const run = async (machineOn: boolean) => {
        const pending = Promise.withResolvers<unknown>();
        request.mockReturnValue(pending.promise);
        const { calls } = await visit(machineOn, state, async () => {
          await submit?.();
          await drop();
          mockNavigate.mockClear();
          await act(async () => settle(pending));
        });
        return calls;
      };
      const off = await run(false);
      const on = await run(true);
      return { off, on, events: reduce.mock.calls.map(([, { type }]) => type) };
    }

    it('T6: goes to / once as with the flow off', async () => {
      const { off, on, events } = await runWithDrop(
        mockAuthClient.createTotpTokenWithJwt,
        ({ reject }) => reject(new Error('create failed'))
      );
      expect(off).toEqual([
        [`/${SEARCH}`, { state: undefined, replace: false }],
      ]);
      expect(on).toEqual(off);
      expect(events).toEqual(
        sent ? ['MFA_SESSION_INVALID', 'TOTP_CREATE_FAILED'] : []
      );
    });

    it('T7: goes to /inline_recovery_setup once as with the flow off', async () => {
      const { off, on, events } = await runWithDrop(
        mockAuthClient.verifyTotpSetupCodeWithJwt,
        ({ resolve }) => resolve({ success: true }),
        submitCode
      );
      expect(off).toEqual([
        [
          `/inline_recovery_setup${SEARCH}`,
          { state: { ...state, totp: MOCK_TOTP_TOKEN }, replace: false },
        ],
      ]);
      expect(on).toEqual(off);
      expect(events).toEqual(
        sent ? ['MFA_SESSION_INVALID', 'TOTP_ENROLLED'] : []
      );
    });
  });

  describe('sends no event for a stale JWT', () => {
    const state = MOCK_ENTRY_STATES.signin;

    it('when it creates the TOTP token', async () => {
      mockAuthClient.createTotpTokenWithJwt.mockRejectedValue(
        INVALID_JWT_ERROR
      );
      const on = await visit(true, state);
      expect(on.calls).toEqual([]);
      expect(on.sentry).toEqual([]);
      // The route state: a sent event changes it.
      expect(on.machineState).toBe('provisioning.inlineTotp');
    });

    it('when it verifies the code', async () => {
      mockAuthClient.verifyTotpSetupCodeWithJwt.mockRejectedValue(
        INVALID_JWT_ERROR
      );
      const on = await visit(true, state, submitCode);
      expect(on.calls).toEqual([]);
      expect(on.glean).toBe(0);
      // The route state: a sent event changes it.
      expect(on.machineState).toBe('provisioning.inlineTotp');
    });
  });
});
