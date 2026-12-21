/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { MemoryRouter } from 'react-router';
import { act, waitFor } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import * as utils from 'fxa-react/lib/utils';
import { AuthMachineProvider } from '../../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../../lib/auth-machine/effects';
import { signinSlice } from '../../../lib/auth-machine/signin-slice';
import * as CacheModule from '../../../lib/cache';
import firefox from '../../../lib/channels/firefox';
import { mockUseFxAStatus } from '../../../lib/hooks/useFxAStatus/mocks';
import { Integration } from '../../../models';
import { mockSensitiveDataClient } from '../../../models/mocks';
import {
  MOCK_AUTH_PW,
  MOCK_EMAIL,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_PASSWORD,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
} from '../../mocks';
import { createMockSigninOAuthNativeSyncIntegration } from '../../Signin/mocks';
import * as SigninUtils from '../../Signin/utils';
import * as SetPasswordModule from '.';
import SetPasswordContainer from './container';
import { SetPasswordProps } from './interfaces';

let mockFlows: string[] = [];
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => ({
    accountEmails: () => Promise.resolve({ original: MOCK_EMAIL }),
    createPassword: () =>
      Promise.resolve({ authPW: MOCK_AUTH_PW, unwrapBKey: MOCK_UNWRAP_BKEY }),
    sessionReauthWithAuthPW: () =>
      Promise.resolve({ keyFetchToken: MOCK_KEY_FETCH_TOKEN }),
  }),
  useSensitiveDataClient: () => mockSensitiveDataClient,
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    postVerifySetPassword: { success: jest.fn() },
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

let pageProps: SetPasswordProps | undefined;
let reduceSpy: jest.SpyInstance;
let hardNavigateSpy: jest.SpyInstance;
let fxaLoginSpy: jest.SpyInstance;
let handleNavigationSpy: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  pageProps = undefined;
  reduceSpy = jest.spyOn(signinSlice, 'reduce');
  hardNavigateSpy = jest.spyOn(utils, 'hardNavigate').mockImplementation();
  fxaLoginSpy = jest.spyOn(firefox, 'fxaLogin').mockImplementation();
  handleNavigationSpy = jest.spyOn(SigninUtils, 'handleNavigation');
  jest.spyOn(SigninUtils, 'cachedSignIn').mockResolvedValue({
    data: { emailVerified: true, sessionVerified: true },
  } as Awaited<ReturnType<typeof SigninUtils.cachedSignIn>>);
  jest.spyOn(CacheModule, 'currentAccount').mockReturnValue({
    uid: MOCK_UID,
    email: MOCK_EMAIL,
    sessionToken: MOCK_SESSION_TOKEN,
    hasPassword: false,
  });
  jest.spyOn(SetPasswordModule, 'default').mockImplementation((props) => {
    pageProps = props;
    return <div>set password mock</div>;
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

const signinOkCount = () =>
  reduceSpy.mock.calls.filter(([, event]) => event.type === 'SIGNIN_OK').length;

// Returns the result and the navigation and web-channel calls of one password creation.
async function createPasswordWith(
  flows: string[],
  isMobile: boolean,
  passwordCreationReason: string
) {
  mockFlows = flows;
  pageProps = undefined;
  const before = {
    navigate: mockNavigate.mock.calls.length,
    hardNavigate: hardNavigateSpy.mock.calls.length,
    fxaLogin: fxaLoginSpy.mock.calls.length,
  };
  const { unmount } = renderWithLocalizationProvider(
    <MemoryRouter
      initialEntries={[
        {
          pathname: '/post_verify/set_password',
          state: { passwordCreationReason },
        },
      ]}
    >
      <AuthMachineProvider
        slices={[signinSlice]}
        env={{} as EffectEnv}
        facts={{ queryParams: '' }}
      >
        <SetPasswordContainer
          integration={
            createMockSigninOAuthNativeSyncIntegration({
              isMobile,
            }) as unknown as Integration
          }
          flowQueryParams={{}}
          useFxAStatusResult={mockUseFxAStatus()}
        />
      </AuthMachineProvider>
    </MemoryRouter>
  );
  await waitFor(() => expect(pageProps).toBeDefined());
  let result:
    | Awaited<ReturnType<SetPasswordProps['createPasswordHandler']>>
    | undefined;
  await act(async () => {
    result = await pageProps!.createPasswordHandler(MOCK_PASSWORD);
  });
  unmount();
  return {
    result,
    navigate: mockNavigate.mock.calls.slice(before.navigate),
    hardNavigate: hardNavigateSpy.mock.calls.slice(before.hardNavigate),
    fxaLogin: fxaLoginSpy.mock.calls.slice(before.fxaLogin),
  };
}

describe('SetPassword container with the auth machine', () => {
  it.each([
    { reason: 'third_party_auth', device: 'desktop', isMobile: false },
    { reason: 'third_party_auth', device: 'mobile', isMobile: true },
    { reason: 'otp', device: 'desktop', isMobile: false },
    { reason: 'otp', device: 'mobile', isMobile: true },
    { reason: 'passkey', device: 'desktop', isMobile: false },
    { reason: 'passkey', device: 'mobile', isMobile: true },
  ])(
    'sends SIGNIN_OK once and navigates as the legacy call after $reason sign-in on $device',
    async ({ reason, isMobile }) => {
      const off = await createPasswordWith([], isMobile, reason);
      expect(signinOkCount()).toBe(0);
      expect(handleNavigationSpy).toHaveBeenCalledTimes(1);

      const on = await createPasswordWith(['signinSync'], isMobile, reason);
      expect(signinOkCount()).toBe(1);
      expect(handleNavigationSpy).toHaveBeenCalledTimes(1);
      expect(on).toEqual(off);
      expect(on.fxaLogin).toHaveLength(1);
      expect(on.result).toEqual({ error: undefined });
    }
  );
});
