/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, cleanup, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import Signup from '.';
import {
  LeavablePage,
  leavePage,
  moveMachine,
} from '../../lib/auth-machine/mocks';
import { signupSlice } from '../../lib/auth-machine/signup-slice';
import firefox from '../../lib/channels/firefox';
import { useSensitiveDataClient } from '../../models';
import { mockSensitiveDataClient } from '../../models/mocks';
import { mockUseFxAStatus } from '../../lib/hooks/useFxAStatus/mocks';
import { MOCK_EMAIL, MOCK_PASSWORD } from '../mocks';
import { SignupIntegration } from './interfaces';
import {
  AuthMachineTestRoot,
  BEGIN_SIGNUP_HANDLER_RESPONSE,
  createMockSignupOAuthNativeIntegration,
  createMockSignupOAuthWebIntegration,
  createMockSignupSyncDesktopV3Integration,
  createMockSignupWebIntegration,
} from './mocks';

jest.mock('../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
  logViewEvent: jest.fn(),
  useMetrics: () => ({ logViewEventOnce: jest.fn() }),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

jest.mock('../../lib/glean', () => ({
  __esModule: true,
  default: {
    registration: {
      view: jest.fn(),
      engage: jest.fn(),
      submit: jest.fn(),
      submitSuccess: jest.fn(),
      changeEmail: jest.fn(),
    },
  },
}));

jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useSensitiveDataClient: jest.fn(),
}));

const QUERY = `?email=${encodeURIComponent(MOCK_EMAIL)}&service=sync`;

const INTEGRATIONS: [string, string, () => SignupIntegration][] = [
  ['web', '/signup', createMockSignupWebIntegration],
  ['OAuth web', '/oauth/signup', () => createMockSignupOAuthWebIntegration()],
  ['Sync desktop', '/signup', createMockSignupSyncDesktopV3Integration],
  [
    'OAuth Sync',
    '/oauth/signup',
    () => createMockSignupOAuthNativeIntegration(),
  ],
];

const user = userEvent.setup();

// Runs `interact` on the page with the signup flow on or off and returns its navigate calls.
async function navigateCalls(
  path: string,
  integration: SignupIntegration,
  machineOn: boolean,
  interact: () => Promise<void>,
  beginSignupHandler = jest
    .fn()
    .mockResolvedValue(BEGIN_SIGNUP_HANDLER_RESPONSE)
) {
  mockNavigate.mockClear();
  // The legacy change email link reads window.location, the machine reads the router.
  window.history.replaceState(null, '', `${path}${QUERY}`);
  renderWithLocalizationProvider(
    <AuthMachineTestRoot path={`${path}${QUERY}`} machineOn={machineOn}>
      <LeavablePage pathname={path}>
        <Signup
          integration={integration}
          email={MOCK_EMAIL}
          beginSignupHandler={beginSignupHandler}
          useFxAStatusResult={mockUseFxAStatus()}
          isMobile={false}
        />
      </LeavablePage>
    </AuthMachineTestRoot>
  );
  await interact();
  await waitFor(() => expect(mockNavigate).toHaveBeenCalledTimes(1));
  const calls = [...mockNavigate.mock.calls];
  const machineState = document.documentElement.dataset.authMachineState;
  cleanup();
  return { calls, machineState };
}

async function createAccount() {
  await user.type(screen.getByLabelText('Password'), MOCK_PASSWORD);
  const repeat = screen.queryByLabelText('Repeat password');
  if (repeat) await user.type(repeat, MOCK_PASSWORD);
  await user.click(screen.getByRole('button', { name: 'Create account' }));
}

async function changeEmail() {
  await user.click(screen.getByRole('link', { name: 'Change email' }));
}

describe('Signup page with the signup auth-machine flow', () => {
  beforeEach(() => {
    (useSensitiveDataClient as jest.Mock).mockReturnValue(
      mockSensitiveDataClient()
    );
    jest.spyOn(firefox, 'fxaLogin').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
    window.history.replaceState(null, '', '/');
  });

  describe.each(INTEGRATIONS)('%s', (_name, path, createIntegration) => {
    it('S4: sends SIGNUP_OK and navigates as with the flag off', async () => {
      const off = await navigateCalls(
        path,
        createIntegration(),
        false,
        createAccount
      );
      const fxaLoginOff = jest.mocked(firefox.fxaLogin).mock.calls.slice();
      jest.mocked(firefox.fxaLogin).mockClear();
      const on = await navigateCalls(
        path,
        createIntegration(),
        true,
        createAccount
      );

      expect(off.calls[0][0]).toBe(`/confirm_signup_code${QUERY}`);
      expect(on.calls).toEqual(off.calls);
      expect(on.machineState).toBe('verifying.signupCode');
      expect(jest.mocked(firefox.fxaLogin).mock.calls).toEqual(fxaLoginOff);
    });

    it.each([
      { when: 'the user leaves the page', drop: leavePage, events: [] },
      {
        when: 'the state changes',
        drop: () => moveMachine({ type: 'CHANGE_EMAIL' }),
        events: ['CHANGE_EMAIL', 'SIGNUP_OK'],
      },
    ])(
      'S4: navigates once as with the flag off when $when before the account is created',
      async ({ drop, events }) => {
        const reduce = jest.spyOn(signupSlice, 'reduce');
        const run = (machineOn: boolean) => {
          const signup =
            Promise.withResolvers<typeof BEGIN_SIGNUP_HANDLER_RESPONSE>();
          return navigateCalls(
            path,
            createIntegration(),
            machineOn,
            async () => {
              await createAccount();
              await drop();
              mockNavigate.mockClear();
              await act(async () =>
                signup.resolve(BEGIN_SIGNUP_HANDLER_RESPONSE)
              );
            },
            jest.fn().mockReturnValue(signup.promise)
          );
        };
        const off = await run(false);
        const on = await run(true);

        expect(off.calls[0][0]).toBe(`/confirm_signup_code${QUERY}`);
        expect(on.calls).toEqual(off.calls);
        expect(reduce.mock.calls.map(([, { type }]) => type)).toEqual(events);
      }
    );

    it('S5: sends CHANGE_EMAIL and navigates as with the flag off', async () => {
      const off = await navigateCalls(
        path,
        createIntegration(),
        false,
        changeEmail
      );
      const on = await navigateCalls(
        path,
        createIntegration(),
        true,
        changeEmail
      );

      expect(off.calls).toEqual([
        ['/?service=sync', { state: { prefillEmail: MOCK_EMAIL } }],
      ]);
      // The effect passes empty navigate options, which change nothing.
      expect(on.calls).toEqual([
        [
          '/?service=sync',
          { state: { prefillEmail: MOCK_EMAIL }, replace: false },
        ],
      ]);
      expect(on.machineState).toBe('signup.done');
    });
  });

  describe('on a /signup/* route with no machine state', () => {
    it('S4: navigates to /confirm_signup_code by the legacy path', async () => {
      const created = await navigateCalls(
        '/signup/extra',
        createMockSignupWebIntegration(),
        true,
        createAccount
      );
      expect(created.calls[0][0]).toBe(`/confirm_signup_code${QUERY}`);
      expect(created.machineState).toBeUndefined();
    });

    it('S5: navigates to / by the legacy path', async () => {
      const changed = await navigateCalls(
        '/signup/extra',
        createMockSignupWebIntegration(),
        true,
        changeEmail
      );
      expect(changed.calls).toEqual([
        ['/?service=sync', { state: { prefillEmail: MOCK_EMAIL } }],
      ]);
    });
  });
});
