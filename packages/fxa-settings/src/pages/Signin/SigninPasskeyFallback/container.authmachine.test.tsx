/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { MemoryRouter } from 'react-router';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import * as utils from 'fxa-react/lib/utils';
import { AuthMachineProvider } from '../../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../../lib/auth-machine/effects';
import { entrySlice } from '../../../lib/auth-machine/entry-slice';
import { signinSlice } from '../../../lib/auth-machine/signin-slice';
import firefox from '../../../lib/channels/firefox';
import { Integration } from '../../../models';
import { SensitiveDataClient } from '../../../lib/sensitive-data-client';
import { MOCK_EMAIL, MOCK_SESSION_TOKEN, MOCK_UID } from '../../mocks';
import { createMockSigninOAuthNativeSyncIntegration } from '../mocks';
import * as SigninUtils from '../utils';
import SigninPasskeyFallbackContainer from './container';

let mockFlows: string[] = [];
const mockSensitiveDataClient = new SensitiveDataClient();
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => ({
    accountEmails: jest.fn().mockResolvedValue({ primary: MOCK_EMAIL }),
    sessionReauth: jest.fn().mockResolvedValue({
      keyFetchToken: 'keyfetchtoken',
      unwrapBKey: 'unwrapbkey',
    }),
  }),
  useFtlMsgResolver: () => ({ getMsg: (_id: string, text: string) => text }),
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
  useSensitiveDataClient: () => mockSensitiveDataClient,
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    passkeyEnterPassword: {
      view: jest.fn(),
      engage: jest.fn(),
      submit: jest.fn(),
      submitFrontendError: jest.fn(),
      success: jest.fn(),
    },
    passkey: { authSuccess: jest.fn() },
  },
}));

jest.mock('../../../lib/oauth/hooks', () => ({
  useFinishOAuthFlowHandler: () => ({
    finishOAuthFlowHandler: () =>
      Promise.resolve({ redirect: 'https://example.com/redirect' }),
    oAuthDataError: null,
  }),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

let reduceSpy: jest.SpyInstance;
let hardNavigateSpy: jest.SpyInstance;
let fxaLoginSpy: jest.SpyInstance;
let handleNavigationSpy: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  reduceSpy = jest.spyOn(signinSlice, 'reduce');
  hardNavigateSpy = jest.spyOn(utils, 'hardNavigate').mockImplementation();
  fxaLoginSpy = jest.spyOn(firefox, 'fxaLogin').mockImplementation();
  handleNavigationSpy = jest.spyOn(SigninUtils, 'handleNavigation');
});

afterEach(() => {
  jest.restoreAllMocks();
});

const signinOkCount = () =>
  reduceSpy.mock.calls.filter(([, event]) => event.type === 'SIGNIN_OK').length;

// Returns the navigation and web-channel calls of one password submit.
async function continueWith(
  flows: string[],
  isMobile: boolean,
  isSync: boolean,
  slice = signinSlice
) {
  mockFlows = flows;
  const before = {
    navigate: mockNavigate.mock.calls.length,
    hardNavigate: hardNavigateSpy.mock.calls.length,
    fxaLogin: fxaLoginSpy.mock.calls.length,
  };
  const { unmount } = renderWithLocalizationProvider(
    <MemoryRouter
      initialEntries={[
        {
          pathname: '/signin_passkey_fallback',
          state: {
            email: MOCK_EMAIL,
            uid: MOCK_UID,
            sessionToken: MOCK_SESSION_TOKEN,
          },
        },
      ]}
    >
      <AuthMachineProvider
        slices={[slice]}
        env={{} as EffectEnv}
        facts={{ queryParams: '' }}
      >
        <SigninPasskeyFallbackContainer
          integration={
            createMockSigninOAuthNativeSyncIntegration({
              isMobile,
              isSync,
            }) as unknown as Integration
          }
          flowQueryParams={{}}
        />
      </AuthMachineProvider>
    </MemoryRouter>
  );
  await userEvent.type(await screen.findByLabelText('Password'), 'pa55word');
  await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
  await waitFor(() =>
    expect(fxaLoginSpy.mock.calls.length).toBeGreaterThan(before.fxaLogin)
  );
  unmount();
  return {
    navigate: mockNavigate.mock.calls.slice(before.navigate),
    hardNavigate: hardNavigateSpy.mock.calls.slice(before.hardNavigate),
    fxaLogin: fxaLoginSpy.mock.calls.slice(before.fxaLogin),
  };
}

describe('SigninPasskeyFallback container with the auth machine', () => {
  it.each([
    ['Sync desktop', false, true],
    ['Sync mobile', true, true],
    ['Relay desktop', false, false],
  ])(
    'sends SIGNIN_OK once and navigates as the legacy call on %s',
    async (_, isMobile, isSync) => {
      const off = await continueWith([], isMobile, isSync);
      expect(signinOkCount()).toBe(0);
      expect(handleNavigationSpy).toHaveBeenCalledTimes(1);

      const on = await continueWith(
        [isSync ? 'signinSync' : 'signinOAuth'],
        isMobile,
        isSync
      );
      expect(signinOkCount()).toBe(1);
      expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
      expect(on).toEqual(off);
    }
  );

  it('sends no entry event and navigates as the legacy call with the entry flow on', async () => {
    const entryReduceSpy = jest.spyOn(entrySlice, 'reduce');
    const off = await continueWith([], false, true, entrySlice);
    const on = await continueWith(['entry'], false, true, entrySlice);
    expect(entryReduceSpy).not.toHaveBeenCalled();
    expect(handleNavigationSpy).toHaveBeenCalledTimes(2);
    expect(on).toEqual(off);
  });

  it.each([{ flows: [] }, { flows: ['entry'] }])(
    'goes to / without a session with the flows $flows',
    async ({ flows }) => {
      mockFlows = flows;
      localStorage.clear();
      renderWithLocalizationProvider(
        <MemoryRouter initialEntries={['/signin_passkey_fallback']}>
          <AuthMachineProvider
            slices={[entrySlice]}
            env={{} as EffectEnv}
            facts={{ queryParams: '' }}
          >
            <SigninPasskeyFallbackContainer
              integration={
                createMockSigninOAuthNativeSyncIntegration() as unknown as Integration
              }
              flowQueryParams={{}}
            />
          </AuthMachineProvider>
        </MemoryRouter>
      );
      await waitFor(() => expect(mockNavigate.mock.calls).toEqual([['/']]));
    }
  );
});
