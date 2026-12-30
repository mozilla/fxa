/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, cleanup } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { IntegrationType } from '../../models';
import {
  LeavablePage,
  leavePage,
  moveMachine,
} from '../../lib/auth-machine/mocks';
import { signupSlice } from '../../lib/auth-machine/signup-slice';
import { AuthMachineTestRoot } from './mocks';
import * as SignupModule from './index';
import * as ModelsModule from '../../models';
import * as UseValidateModule from '../../lib/hooks/useValidate';
import SignupContainer from './container';
import { MozServices } from '../../lib/types';
import { ModelDataProvider } from '../../lib/model-data';
import { SignupIntegration } from './interfaces';
import { MOCK_FLOW_ID, mockGetWebChannelServices } from '../mocks';
import { mockUseFxAStatus } from '../../lib/hooks/useFxAStatus/mocks';

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useAuthClient: jest.fn(),
}));

jest.mock('../../components/AppLayout', () => ({
  __esModule: true,
  default: () => <div>loading spinner mock</div>,
}));

const EMAIL = 'user@example.com';
const mockAuthClient = { accountStatusByEmail: jest.fn() };

function createIntegration(
  overrides: Partial<SignupIntegration>
): SignupIntegration {
  return {
    type: IntegrationType.Web,
    getService: () => MozServices.Default,
    getClientId: () => undefined,
    isSync: () => false,
    wantsKeys: () => false,
    isFirefoxClientServiceRelay: () => false,
    isFirefoxClientServiceSmartWindow: () => false,
    isFirefoxClientServiceVpn: () => false,
    isFirefoxNonSync: () => false,
    getWebChannelServices: mockGetWebChannelServices({ isSync: false }),
    getCmsInfo: () => undefined,
    getLegalTerms: () => undefined,
    ...overrides,
  };
}

const INTEGRATIONS: [string, string, SignupIntegration][] = [
  ['web', '/signup', createIntegration({})],
  [
    'OAuth web',
    '/oauth/signup',
    createIntegration({
      type: IntegrationType.OAuthWeb,
      getClientId: () => 'abc123',
    }),
  ],
  [
    'Sync',
    '/signup',
    createIntegration({
      type: IntegrationType.SyncDesktopV3,
      isSync: () => true,
      wantsKeys: () => true,
      getWebChannelServices: mockGetWebChannelServices({ isSync: true }),
    }),
  ],
];

function mockQueryParams(email?: string, validationError?: Error) {
  jest.spyOn(UseValidateModule, 'useValidatedQueryParams').mockReturnValue({
    queryParamModel: {
      email,
      isV2: () => false,
    } as unknown as ModelDataProvider,
    validationError,
  } as ReturnType<typeof UseValidateModule.useValidatedQueryParams>);
}

// Renders the container with the signup flow on or off and returns its navigate calls.
async function navigateCalls(
  integration: SignupIntegration,
  path: string,
  machineOn: boolean,
  interact?: () => Promise<void>
) {
  mockNavigate.mockClear();
  renderWithLocalizationProvider(
    <AuthMachineTestRoot path={path} machineOn={machineOn}>
      <LeavablePage pathname={path}>
        <SignupContainer
          integration={integration}
          flowQueryParams={{ flowId: MOCK_FLOW_ID }}
          useFxAStatusResult={mockUseFxAStatus()}
        />
      </LeavablePage>
    </AuthMachineTestRoot>
  );
  await interact?.();
  await act(() => new Promise((resolve) => setTimeout(resolve, 0)));
  const calls = [...mockNavigate.mock.calls];
  const machineState = document.documentElement.dataset.authMachineState;
  cleanup();
  return { calls, machineState };
}

describe('SignupContainer with the signup auth-machine flow', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    jest.spyOn(SignupModule, 'Signup').mockReturnValue(<div>signup mock</div>);
    (ModelsModule.useAuthClient as jest.Mock).mockReturnValue(mockAuthClient);
    mockAuthClient.accountStatusByEmail.mockReset();
    mockQueryParams(EMAIL);
  });

  describe.each(INTEGRATIONS)('%s', (_name, path, integration) => {
    it('S1: sends SIGNUP_ACCOUNT_EXISTS and navigates as with the flag off', async () => {
      mockAuthClient.accountStatusByEmail.mockResolvedValue({
        exists: true,
        hasLinkedAccount: false,
        hasPassword: true,
      });

      const off = await navigateCalls(integration, path, false);
      const on = await navigateCalls(integration, path, true);

      expect(off.calls).toEqual([
        [
          path === '/oauth/signup' ? '/oauth/signin' : '/signin',
          {
            replace: true,
            state: { email: EMAIL, hasLinkedAccount: false, hasPassword: true },
          },
        ],
      ]);
      expect(on.calls).toEqual(off.calls);
      expect(on.machineState).toBe('signup.done');
    });

    it('S2: sends SIGNUP_PASSWORDLESS_ELIGIBLE and navigates as with the flag off', async () => {
      mockAuthClient.accountStatusByEmail.mockResolvedValue({
        exists: false,
        passwordlessSupported: true,
      });

      const off = await navigateCalls(integration, path, false);
      const on = await navigateCalls(integration, path, true);

      // Sync requires keys, so it stays on the page.
      expect(off.calls).toEqual(
        integration.wantsKeys()
          ? []
          : [
              [
                '/signin_passwordless_code',
                {
                  replace: true,
                  state: {
                    email: EMAIL,
                    clientId: integration.getClientId(),
                    isSignup: true,
                  },
                },
              ],
            ]
      );
      expect(on.calls).toEqual(off.calls);
      expect(on.machineState).toBe(
        integration.wantsKeys() ? 'provisioning.signupPassword' : 'signup.done'
      );
    });

    it('S3: sends SIGNUP_ENTRY_INVALID and navigates to / as with the flag off', async () => {
      mockQueryParams(undefined, new Error('invalid'));

      const off = await navigateCalls(integration, path, false);
      const on = await navigateCalls(integration, path, true);

      expect(off.calls).toEqual([['/']]);
      // The effect passes empty navigate options, which change nothing.
      expect(on.calls).toEqual([['/', { state: undefined, replace: false }]]);
      expect(on.machineState).toBe('signup.done');
    });

    it('S3: navigates to / and sends no account status request without an email', async () => {
      mockQueryParams(undefined);
      mockAuthClient.accountStatusByEmail.mockResolvedValue({ exists: false });

      const off = await navigateCalls(integration, path, false);
      const on = await navigateCalls(integration, path, true);

      expect(off.calls).toEqual([['/']]);
      expect(on.calls).toEqual([['/', { state: undefined, replace: false }]]);
      expect(on.machineState).toBe('signup.done');
      expect(mockAuthClient.accountStatusByEmail).not.toHaveBeenCalled();
    });
  });

  describe.each([
    {
      event: 'SIGNUP_ACCOUNT_EXISTS',
      status: { exists: true, hasLinkedAccount: false, hasPassword: true },
      to: '/oauth/signin',
      state: { email: EMAIL, hasLinkedAccount: false, hasPassword: true },
    },
    {
      event: 'SIGNUP_PASSWORDLESS_ELIGIBLE',
      status: { exists: false, passwordlessSupported: true },
      to: '/signin_passwordless_code',
      state: { email: EMAIL, clientId: 'abc123', isSignup: true },
    },
  ])('when the machine drops $event', ({ event, status, to, state }) => {
    const [, path, integration] = INTEGRATIONS[1];

    it.each([
      { when: 'the user leaves the page', drop: leavePage, sent: false },
      {
        when: 'the state changes',
        drop: () => moveMachine({ type: 'CHANGE_EMAIL' }),
        sent: true,
      },
    ])(
      'navigates once as with the flag off when $when before the account status arrives',
      async ({ drop, sent }) => {
        const reduce = jest.spyOn(signupSlice, 'reduce');
        const run = (machineOn: boolean) => {
          const accountStatus = Promise.withResolvers<typeof status>();
          mockAuthClient.accountStatusByEmail.mockReturnValue(
            accountStatus.promise
          );
          return navigateCalls(integration, path, machineOn, async () => {
            await drop();
            mockNavigate.mockClear();
            accountStatus.resolve(status);
          });
        };
        const off = await run(false);
        const on = await run(true);

        expect(off.calls).toEqual([[to, { replace: true, state }]]);
        expect(on.calls).toEqual(off.calls);
        expect(reduce.mock.calls.map(([, { type }]) => type)).toEqual(
          sent ? ['CHANGE_EMAIL', event] : []
        );
      }
    );
  });

  describe('on a /signup/* route with no machine state', () => {
    const [, , integration] = INTEGRATIONS[0];

    it('S1: navigates to /signin by the legacy path', async () => {
      mockAuthClient.accountStatusByEmail.mockResolvedValue({
        exists: true,
        hasLinkedAccount: false,
        hasPassword: true,
      });
      const s1 = await navigateCalls(integration, '/signup/extra', true);
      expect(s1.calls).toEqual([
        [
          '/signin',
          {
            replace: true,
            state: { email: EMAIL, hasLinkedAccount: false, hasPassword: true },
          },
        ],
      ]);
      expect(s1.machineState).toBeUndefined();
    });

    it('S3: navigates to / by the legacy path', async () => {
      mockQueryParams(undefined, new Error('invalid'));
      const s3 = await navigateCalls(integration, '/signup/extra', true);
      expect(s3.calls).toEqual([['/']]);
    });
  });
});
