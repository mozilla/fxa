/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';

import SigninCached from '.';
import { AppContext } from '../../../../models';
import { mockAppContext } from '../../../../models/mocks';
import {
  createMockSigninWebIntegration,
  createMockSigninOAuthNativeIntegration,
} from '../../mocks';
import {
  cachedSignIn,
  ensureCanLinkAcountOrRedirect,
  handleNavigation,
} from '../../utils';
import {
  MOCK_AVATAR_NON_DEFAULT,
  MOCK_CMS_INFO,
  MOCK_EMAIL,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
  mockFinishOAuthFlowHandler,
} from '../../../mocks';
import { MozServices } from '../../../../lib/types';
import { OAuthNativeServices } from '@fxa/accounts/oauth';
import VerificationMethods from '../../../../constants/verification-methods';
import VerificationReasons from '../../../../constants/verification-reasons';
import firefox from '../../../../lib/channels/firefox';
import {
  accounts,
  currentAccount,
  getAccountByUid,
} from '../../../../lib/cache';
import { setCurrentAccount } from '../../../../lib/storage-utils';

jest.mock('../../utils', () => ({
  __esModule: true,
  ...jest.requireActual('../../utils'),
  handleNavigation: jest.fn().mockResolvedValue({ error: undefined }),
  ensureCanLinkAcountOrRedirect: jest.fn().mockResolvedValue(true),
}));

const mockCachedSigninSuccess = (overrides = {}) =>
  jest.fn().mockResolvedValue({
    data: {
      uid: MOCK_UID,
      emailVerified: true,
      sessionVerified: true,
      verificationMethod: VerificationMethods.EMAIL,
      verificationReason: VerificationReasons.SIGN_IN,
      totpIsActive: false,
      ...overrides,
    },
  });

const renderSigninCached = (
  props: Partial<React.ComponentProps<typeof SigninCached>> = {}
) =>
  renderWithLocalizationProvider(
    <MemoryRouter>
      <AppContext.Provider value={mockAppContext()}>
        <SigninCached
          integration={createMockSigninWebIntegration()}
          email={MOCK_EMAIL}
          sessionToken={MOCK_SESSION_TOKEN}
          serviceName={MozServices.Default}
          hasLinkedAccount={false}
          hasPassword={true}
          avatarData={{ account: { avatar: MOCK_AVATAR_NON_DEFAULT } }}
          avatarLoading={false}
          cachedSigninHandler={jest.fn()}
          finishOAuthFlowHandler={mockFinishOAuthFlowHandler}
          onSessionExpired={jest.fn()}
          {...props}
        />
      </AppContext.Provider>
    </MemoryRouter>
  );

describe('SigninCached', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('renders the cached signin UI without password input or third-party auth', () => {
    renderSigninCached();

    screen.getByRole('heading', { name: 'Sign in' });
    screen.getByAltText('Your avatar');
    screen.getByText(MOCK_EMAIL);
    screen.getByRole('button', { name: 'Sign in' });
    expect(screen.getByTestId('cached-signin-submit')).toHaveAttribute(
      'type',
      'submit'
    );
    screen.getByRole('link', { name: 'Use a different account' });
    expect(screen.queryByLabelText('Password')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Continue with Google/ })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'Forgot password?' })
    ).not.toBeInTheDocument();
  });

  it('renders the CMS headline and primary button text when provided', () => {
    // Local fixture: MOCK_CMS_INFO deliberately omits SigninCachedPage so the
    // Signin suite can cover the fallback path.
    const cachedPageCms = {
      headline: 'CMS: Sign in to continue',
      description: 'CMS: with your saved account',
      primaryButtonText: 'CMS: Continue',
      pageTitle: 'CMS: Sign in to continue',
    };
    renderSigninCached({
      integration: createMockSigninWebIntegration({
        cmsInfo: { ...MOCK_CMS_INFO, SigninCachedPage: cachedPageCms },
      }),
    });

    expect(
      screen.getByRole('heading', { level: 1, name: cachedPageCms.headline })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: cachedPageCms.primaryButtonText })
    ).toBeInTheDocument();
  });

  it('renders the same cached UI for passwordless users (hasPassword=false)', () => {
    renderSigninCached({ hasPassword: false, hasLinkedAccount: true });

    screen.getByRole('heading', { name: 'Sign in' });
    screen.getByRole('button', { name: 'Sign in' });
    expect(screen.queryByLabelText('Password')).not.toBeInTheDocument();
  });

  it('hides "Use a different account" link when signed into Firefox with a service', () => {
    const integration = createMockSigninWebIntegration();
    integration.isFirefoxClient = () => true;
    integration.getService = () => MozServices.FirefoxSync;
    renderSigninCached({ integration, hasBrowserAccount: true });

    expect(
      screen.queryByRole('link', { name: 'Use a different account' })
    ).not.toBeInTheDocument();
  });

  describe('on submit with another account as the current one', () => {
    const OTHER_UID = 'f'.repeat(32);
    const OTHER_ACCOUNT = {
      uid: OTHER_UID,
      email: 'other@example.com',
      sessionToken: 'b'.repeat(64),
    };

    const storeAccounts = (shownAccountToken?: string) => {
      accounts({
        [MOCK_UID]: {
          uid: MOCK_UID,
          email: MOCK_EMAIL,
          sessionToken: shownAccountToken,
        },
        [OTHER_UID]: OTHER_ACCOUNT,
      });
      setCurrentAccount(OTHER_UID);
    };

    const submit = async (
      props: Partial<React.ComponentProps<typeof SigninCached>> = {}
    ) => {
      renderSigninCached({
        cachedSigninHandler: mockCachedSigninSuccess(),
        ...props,
      });
      await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    };

    it('makes the shown account current before it navigates', async () => {
      storeAccounts(MOCK_SESSION_TOKEN);
      let uidAtNavigation: string | undefined;
      (handleNavigation as jest.Mock).mockImplementationOnce(async () => {
        uidAtNavigation = currentAccount()?.uid;
        return { error: undefined };
      });

      await submit();

      await waitFor(() => expect(uidAtNavigation).toBe(MOCK_UID));
    });

    it('stores the session again when another tab removed the account', async () => {
      accounts({ [OTHER_UID]: OTHER_ACCOUNT });
      setCurrentAccount(OTHER_UID);

      await submit();

      await waitFor(() =>
        expect(currentAccount()).toEqual(
          expect.objectContaining({
            uid: MOCK_UID,
            email: MOCK_EMAIL,
            sessionToken: MOCK_SESSION_TOKEN,
          })
        )
      );
    });

    it('stores the metrics opt-out when another tab removed the account', async () => {
      accounts({ [OTHER_UID]: OTHER_ACCOUNT });
      setCurrentAccount(OTHER_UID);

      await submit({
        cachedSigninHandler: mockCachedSigninSuccess({ metricsEnabled: false }),
      });

      await waitFor(() =>
        expect(getAccountByUid(MOCK_UID)?.metricsEnabled).toBe(false)
      );
    });

    it('keeps a stored metrics opt-out when the server sends no value', async () => {
      accounts({
        [MOCK_UID]: { uid: MOCK_UID, email: MOCK_EMAIL, metricsEnabled: false },
        [OTHER_UID]: OTHER_ACCOUNT,
      });
      setCurrentAccount(OTHER_UID);

      await submit();

      await waitFor(() => expect(currentAccount()?.uid).toBe(MOCK_UID));
      expect(currentAccount()?.metricsEnabled).toBe(false);
    });

    it('keeps a token that another tab stored for the shown account', async () => {
      const replacementToken = 'c'.repeat(64);
      storeAccounts(replacementToken);

      await submit();

      await waitFor(() => expect(currentAccount()?.uid).toBe(MOCK_UID));
      expect(getAccountByUid(MOCK_UID)?.sessionToken).toBe(replacementToken);
    });

    it('keeps the current account when the user cancels the merge', async () => {
      storeAccounts(MOCK_SESSION_TOKEN);
      (ensureCanLinkAcountOrRedirect as jest.Mock).mockResolvedValueOnce(false);

      await submit({
        integration: createMockSigninOAuthNativeIntegration({
          service: OAuthNativeServices.Relay,
          isSync: false,
        }),
        hasPassword: false,
      });

      await waitFor(() =>
        expect(ensureCanLinkAcountOrRedirect).toHaveBeenCalled()
      );
      expect(currentAccount()?.uid).toBe(OTHER_UID);
    });

    it('sends fxaccounts:login with the email and uid of the shown account', async () => {
      storeAccounts(MOCK_SESSION_TOKEN);
      const fxaLogin = jest.spyOn(firefox, 'fxaLogin').mockImplementation();
      (handleNavigation as jest.Mock).mockImplementationOnce(
        jest.requireActual('../../utils').handleNavigation
      );
      const authClient = {
        accountProfile: jest
          .fn()
          .mockResolvedValue({ authenticationMethods: ['pwd'] }),
        sessionStatus: jest.fn().mockResolvedValue({
          uid: MOCK_UID,
          details: { accountEmailVerified: true, sessionVerified: true },
        }),
      } as unknown as Parameters<typeof cachedSignIn>[1];

      await submit({
        integration: createMockSigninOAuthNativeIntegration({
          service: OAuthNativeServices.Relay,
          isSync: false,
        }),
        cachedSigninHandler: (token) => cachedSignIn(token, authClient),
      });

      await waitFor(() =>
        expect(fxaLogin).toHaveBeenCalledWith(
          expect.objectContaining({
            email: MOCK_EMAIL,
            uid: MOCK_UID,
            sessionToken: MOCK_SESSION_TOKEN,
          })
        )
      );
      fxaLogin.mockRestore();
    });
  });

  describe('on submit', () => {
    it('defers web channel messages and routes a passwordless VPN sign-in to set_password when the request includes the Sync scope', async () => {
      const user = userEvent.setup();
      renderSigninCached({
        integration: createMockSigninOAuthNativeIntegration({
          service: OAuthNativeServices.Vpn,
          isSync: false,
        }),
        hasPassword: false,
        hasLinkedAccount: true,
        cachedSigninHandler: mockCachedSigninSuccess(),
      });

      await user.click(screen.getByRole('button', { name: 'Sign in' }));

      await waitFor(() => {
        expect(handleNavigation).toHaveBeenCalledWith(
          expect.objectContaining({
            isSignInWithThirdPartyAuth: true,
            handleFxaLogin: false,
            handleFxaOAuthLogin: false,
          })
        );
      });
    });

    it('signs in immediately for a passwordless VPN sign-in that does not require keys', async () => {
      const user = userEvent.setup();
      const integration = createMockSigninOAuthNativeIntegration({
        service: OAuthNativeServices.Vpn,
        isSync: false,
      });
      integration.wantsKeys = () => false;
      renderSigninCached({
        integration,
        hasPassword: false,
        hasLinkedAccount: true,
        cachedSigninHandler: mockCachedSigninSuccess(),
      });

      await user.click(screen.getByRole('button', { name: 'Sign in' }));

      await waitFor(() => {
        expect(handleNavigation).toHaveBeenCalledWith(
          expect.objectContaining({
            isSignInWithThirdPartyAuth: false,
            handleFxaLogin: true,
            handleFxaOAuthLogin: true,
          })
        );
      });
    });

    it('sends the browser messages when fxa_status drops the Sync scope during submit', async () => {
      const user = userEvent.setup();
      const integration = createMockSigninOAuthNativeIntegration({
        service: OAuthNativeServices.Relay,
        isSync: false,
      });
      const cachedSigninHandler = mockCachedSigninSuccess();
      cachedSigninHandler.mockImplementationOnce(async () => {
        integration.wantsKeys = () => false;
        return mockCachedSigninSuccess()();
      });
      renderSigninCached({
        integration,
        hasPassword: false,
        hasLinkedAccount: true,
        cachedSigninHandler,
      });

      await user.click(screen.getByRole('button', { name: 'Sign in' }));

      await waitFor(() => {
        expect(handleNavigation).toHaveBeenCalledWith(
          expect.objectContaining({
            isSignInWithThirdPartyAuth: false,
            handleFxaLogin: true,
            handleFxaOAuthLogin: true,
          })
        );
      });
    });

    it('signs in immediately for a VPN authorization when the user already has a password (does not defer to set_password)', async () => {
      const user = userEvent.setup();
      renderSigninCached({
        integration: createMockSigninOAuthNativeIntegration({
          service: OAuthNativeServices.Vpn,
          isSync: false,
        }),
        hasPassword: true,
        hasBrowserAccount: true,
        cachedSigninHandler: mockCachedSigninSuccess(),
      });

      await user.click(screen.getByRole('button', { name: 'Sign in' }));

      await waitFor(() => {
        expect(handleNavigation).toHaveBeenCalledWith(
          expect.objectContaining({
            isSignInWithThirdPartyAuth: false,
            handleFxaLogin: true,
            handleFxaOAuthLogin: true,
          })
        );
      });
    });
  });
});
