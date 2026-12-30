/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { MemoryRouter } from 'react-router';
import { act } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import * as utils from 'fxa-react/lib/utils';
import { AuthMachineProvider } from '../../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../../lib/auth-machine/effects';
import {
  leavePage,
  moveMachine,
  renderInSigninMachine,
} from '../../../lib/auth-machine/mocks';
import { signinSlice } from '../../../lib/auth-machine/signin-slice';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import * as CacheModule from '../../../lib/cache';
import firefox from '../../../lib/channels/firefox';
import { mockUseFxAStatus } from '../../../lib/hooks/useFxAStatus/mocks';
import * as StorageUtils from '../../../lib/storage-utils';
import { Integration } from '../../../models';
import {
  MOCK_EMAIL,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
} from '../../mocks';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
} from '../../Signin/mocks';
import * as SigninUtils from '../../Signin/utils';
import * as ForcePasswordChangeModule from '.';
import ForcePasswordChangeContainer from './container';
import { ForcePasswordChangeProps } from './interfaces';

let mockFlows: string[] = [];
let mockSessionVerified = true;
const mockAccountEmails = jest.fn();
const mockFinishOAuthFlow = jest.fn();
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => ({
    accountEmails: mockAccountEmails,
    passwordChange: () =>
      Promise.resolve({
        uid: MOCK_UID,
        sessionToken: 'newSessionToken',
        verified: mockSessionVerified,
        keyFetchToken: MOCK_KEY_FETCH_TOKEN,
        unwrapBKey: MOCK_UNWRAP_BKEY,
      }),
    sessionResendVerifyCode: () => Promise.resolve({}),
  }),
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
}));

jest.mock('../../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: () => ({
    finishOAuthFlowHandler: mockFinishOAuthFlow,
    oAuthDataError: null,
  }),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

let pageProps: ForcePasswordChangeProps | undefined;
let reduceSpy: jest.SpyInstance;
let hardNavigateSpy: jest.SpyInstance;
let fxaLoginSpy: jest.SpyInstance;
let handleNavigationSpy: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  mockSessionVerified = true;
  mockAccountEmails.mockResolvedValue({ primary: MOCK_EMAIL });
  mockFinishOAuthFlow.mockResolvedValue({
    redirect: 'https://example.com/redirect',
  });
  reduceSpy = jest.spyOn(signinSlice, 'reduce');
  hardNavigateSpy = jest.spyOn(utils, 'hardNavigate').mockImplementation();
  fxaLoginSpy = jest.spyOn(firefox, 'fxaLogin').mockImplementation();
  handleNavigationSpy = jest.spyOn(SigninUtils, 'handleNavigation');
  jest.spyOn(firefox, 'passwordChanged').mockImplementation();
  jest.spyOn(StorageUtils, 'storeAccountData').mockImplementation();
  jest.spyOn(CacheModule, 'currentAccount').mockReturnValue({
    uid: MOCK_UID,
    email: MOCK_EMAIL,
    sessionToken: MOCK_SESSION_TOKEN,
  });
  jest
    .spyOn(ForcePasswordChangeModule, 'default')
    .mockImplementation((props) => {
      pageProps = props;
      return <div>force password change mock</div>;
    });
});

afterEach(() => {
  jest.restoreAllMocks();
});

const signinOkCount = () =>
  reduceSpy.mock.calls.filter(([, event]) => event.type === 'SIGNIN_OK').length;

// Returns the result and the navigation and web-channel calls of one password change.
async function changePasswordWith(flows: string[], integration: () => unknown) {
  mockFlows = flows;
  const before = {
    navigate: mockNavigate.mock.calls.length,
    hardNavigate: hardNavigateSpy.mock.calls.length,
    fxaLogin: fxaLoginSpy.mock.calls.length,
  };
  const { unmount } = renderWithLocalizationProvider(
    <MemoryRouter
      initialEntries={['/post_verify/password/force_password_change']}
    >
      <AuthMachineProvider
        slices={[signinSlice]}
        env={{} as EffectEnv}
        facts={{ queryParams: '' }}
      >
        <ForcePasswordChangeContainer
          integration={integration() as Integration}
          useFxAStatusResult={mockUseFxAStatus()}
        />
      </AuthMachineProvider>
    </MemoryRouter>
  );
  let result:
    | Awaited<ReturnType<ForcePasswordChangeProps['changePasswordHandler']>>
    | undefined;
  await act(async () => {
    result = await pageProps!.changePasswordHandler('old', 'new');
  });
  unmount();
  return {
    result,
    navigate: mockNavigate.mock.calls.slice(before.navigate),
    hardNavigate: hardNavigateSpy.mock.calls.slice(before.hardNavigate),
    fxaLogin: fxaLoginSpy.mock.calls.slice(before.fxaLogin),
  };
}

describe('ForcePasswordChange container with the auth machine', () => {
  it.each([
    {
      name: 'a verified Web session',
      flow: 'signin',
      integration: createMockSigninWebIntegration,
      sessionVerified: true,
    },
    {
      name: 'an unverified Web session',
      flow: 'signin',
      integration: createMockSigninWebIntegration,
      sessionVerified: false,
    },
    {
      name: 'desktop Sync',
      flow: 'signinSync',
      integration: createMockSigninOAuthNativeSyncIntegration,
      sessionVerified: true,
    },
    {
      name: 'mobile Sync',
      flow: 'signinSync',
      integration: () =>
        createMockSigninOAuthNativeSyncIntegration({ isMobile: true }),
      sessionVerified: true,
    },
    {
      name: 'an OAuth web relier',
      flow: 'signinOAuth',
      integration: createMockSigninOAuthIntegration,
      sessionVerified: true,
    },
  ])(
    'sends SIGNIN_OK once and navigates as the legacy call for $name',
    async ({ flow, integration, sessionVerified }) => {
      mockSessionVerified = sessionVerified;
      const off = await changePasswordWith([], integration);
      expect(signinOkCount()).toBe(0);
      expect(handleNavigationSpy).toHaveBeenCalledTimes(1);

      const on = await changePasswordWith([flow], integration);
      expect(signinOkCount()).toBe(1);
      expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
      expect(on).toEqual(off);
      expect([...on.navigate, ...on.hardNavigate, ...on.fxaLogin]).not.toEqual(
        []
      );
      expect(on.result).toEqual({ error: null });
    }
  );

  it('returns the error of the machine and does not run the legacy call', async () => {
    const error = AuthUiErrors.INVALID_TOKEN;
    mockFinishOAuthFlow.mockResolvedValue({ error });
    const { result } = await changePasswordWith(
      ['signinOAuth'],
      createMockSigninOAuthIntegration
    );
    expect(result).toEqual({ error });
    expect(signinOkCount()).toBe(1);
    expect(handleNavigationSpy).not.toHaveBeenCalled();
  });

  describe.each([
    {
      name: 'web',
      flow: 'signin',
      integration: createMockSigninWebIntegration,
    },
    {
      name: 'OAuth',
      flow: 'signinOAuth',
      integration: createMockSigninOAuthIntegration,
    },
    {
      name: 'Sync',
      flow: 'signinSync',
      integration: createMockSigninOAuthNativeSyncIntegration,
    },
  ])('for $name', ({ flow, integration }) => {
    it.each([
      { when: 'the user leaves the page', drop: leavePage },
      {
        when: 'the state changes',
        drop: () => moveMachine({ type: 'SIGNIN_BLOCKED' }),
      },
    ])(
      'runs the legacy call once and sends no SIGNIN_OK when $when during the change',
      async ({ drop }) => {
        const runs = [];
        for (const flows of [[], [flow]]) {
          jest.clearAllMocks();
          mockFlows = flows;
          const emails = Promise.withResolvers<{ primary: string }>();
          mockAccountEmails.mockReturnValue(emails.promise);
          const { unmount } = renderInSigninMachine(
            <ForcePasswordChangeContainer
              integration={integration() as unknown as Integration}
              useFxAStatusResult={mockUseFxAStatus()}
            />,
            {
              navigate: mockNavigate,
              entry: {
                pathname: '/post_verify/password/force_password_change',
                state: null,
              },
            }
          );
          const change = pageProps!.changePasswordHandler('old', 'new');
          await drop();
          mockNavigate.mockClear();
          let result;
          await act(async () => {
            emails.resolve({ primary: MOCK_EMAIL });
            result = await change;
          });
          expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
          expect(signinOkCount()).toBe(0);
          runs.push({
            result,
            navigate: [...mockNavigate.mock.calls],
            hardNavigate: [...hardNavigateSpy.mock.calls],
            fxaLogin: [...fxaLoginSpy.mock.calls],
          });
          unmount();
        }
        const [off, on] = runs;
        expect([...off.navigate, ...off.hardNavigate]).toHaveLength(1);
        expect(on).toEqual(off);
      }
    );
  });
});
