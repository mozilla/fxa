/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import 'mutationobserver-shim';
import {
  screen,
  fireEvent,
  act,
  waitFor,
  within,
} from '@testing-library/react';
import { getFtlBundle, testL10n } from 'fxa-react/lib/test-utils';
import {
  renderWithRouter,
  mockEmail,
  mockAppContext,
  mockSettingsContext,
} from '../../../models/mocks';
import { createMockAccount } from './mocks';
import { UnitRowSecondaryEmail } from '.';
import { Account, AppContext } from '../../../models';
import { SettingsContext } from '../../../models/contexts/SettingsContext';
import { JwtTokenCache } from '../../../lib/cache';
import AuthClient from 'fxa-auth-client/lib/client';
import userEvent, { UserEvent } from '@testing-library/user-event';

const mockSessionToken = 'you-get-a-session-token';
const mockJwt = 'and-you-get-a-jwt';

jest.mock('../../../lib/cache', () => ({
  __esModule: true,
  ...jest.requireActual('../../../lib/cache'),
  sessionToken: () => mockSessionToken,
}));

const account = {
  emails: [mockEmail(), mockEmail('johndope2@example.com', false, false)],
  resendSecondaryEmailCode: jest.fn().mockResolvedValue(true),
  makeEmailPrimaryWithJwt: jest.fn().mockResolvedValue(true),
  deleteSecondaryEmail: jest.fn().mockResolvedValue(true),
  refresh: jest.fn(),
} as unknown as Account;

jest.mock('../../../models/AlertBarInfo');
window.console.error = jest.fn();

afterAll(() => {
  (window.console.error as jest.Mock).mockReset();
});

describe('UnitRowSecondaryEmail', () => {
  let user: UserEvent;
  const mockAuthClient = new AuthClient('http://localhost:9000');

  const setupMockAuthClient = () => {
    mockAuthClient.mfaRequestOtp = jest
      .fn()
      .mockResolvedValue({ code: 200, errno: 0 });
    mockAuthClient.mfaOtpVerify = jest
      .fn()
      .mockResolvedValue({ accessToken: mockJwt });
  };

  const resetJwtCache = () => {
    if (JwtTokenCache.hasToken(mockSessionToken, 'email')) {
      JwtTokenCache.removeToken(mockSessionToken, 'email');
    }
  };

  describe('no secondary email set', () => {
    it('renders as expected', () => {
      const account = {
        emails: [mockEmail()],
      } as unknown as Account;
      renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <UnitRowSecondaryEmail />
        </AppContext.Provider>
      );

      expect(
        screen.getByTestId('secondary-email-unit-row-header-value').textContent
      ).toContain('None');
      expect(
        screen.getByTestId('secondary-email-unit-row-route')
      ).toHaveAttribute('href', '/settings/emails');

      screen.getByText(
        'Access your account if you can’t log in to your primary email',
        { exact: false }
      );
      screen.getByText(
        'Note: a secondary email won’t restore your information',
        { exact: false }
      );
      expect(
        screen.getByTestId('secondary-email-link-recovery-key')
      ).toHaveAttribute('href', '#recovery-key');
    });
  });

  describe('one secondary email set', () => {
    it('renders as expected when unverified', () => {
      renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <UnitRowSecondaryEmail />
        </AppContext.Provider>
      );

      expect(
        screen.getByTestId('secondary-email-unit-row-header-value').textContent
      ).toContain('johndope2@example.com');
      expect(
        screen.getByTestId('secondary-email-resend-code-button')
      ).toBeInTheDocument();
      expect(
        screen.getByTestId('secondary-email-unverified-text')
      ).toHaveTextContent('Unconfirmed');
      expect(screen.getByTestId('secondary-email-delete')).toBeInTheDocument();
    });

    it('localizes the unconfirmed badge label', async () => {
      const bundle = await getFtlBundle('settings');
      renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <UnitRowSecondaryEmail />
        </AppContext.Provider>
      );

      const label = within(
        screen.getByTestId('secondary-email-unverified-text')
      ).getByTestId('ftlmsg-mock');
      expect(label).toHaveAttribute('id', 'se-unverified-3');
      testL10n(label, bundle);
    });

    it('renders as expected when verified', () => {
      const account = {
        emails: [mockEmail(), mockEmail('johndope2@example.com', false)],
      } as unknown as Account;
      renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <UnitRowSecondaryEmail />
        </AppContext.Provider>
      );

      expect(
        screen.queryByTestId('secondary-email-resend-code-button')
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId('secondary-email-unverified-text')
      ).not.toBeInTheDocument();
      expect(
        screen.getByTestId('secondary-email-default-content')
      ).toBeInTheDocument();
      expect(
        screen.getByTestId('secondary-email-make-primary')
      ).toBeInTheDocument();
      expect(screen.getByTestId('secondary-email-delete')).toBeInTheDocument();
    });

    it('can refresh', async () => {
      renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <UnitRowSecondaryEmail />
        </AppContext.Provider>
      );

      expect(
        screen.getByTestId('secondary-email-unverified-text')
      ).toBeInTheDocument();
      await act(async () => {
        fireEvent.click(screen.getByTestId('secondary-email-refresh'));
      });
      expect(account.refresh).toHaveBeenCalledWith('account');
    });
  });

  describe('multiple secondary emails set', () => {
    it('renders as expected and with verified email text only present on the last verified', () => {
      const emails = [
        mockEmail(),
        mockEmail('johndope2@example.com', false),
        mockEmail('johndope3@example.com', false),
        mockEmail('johndope4@example.com', false),
      ];
      const account = {
        emails,
      } as unknown as Account;
      renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <UnitRowSecondaryEmail />
        </AppContext.Provider>
      );

      const unitRowHeaderValues = screen.getAllByTestId(
        'secondary-email-unit-row-header-value'
      );
      const secondaryEmails = emails.filter((email) => !email.isPrimary);

      expect(
        screen.getAllByTestId('secondary-email-make-primary')
      ).toHaveLength(3);
      expect(
        screen.getAllByTestId('secondary-email-default-content')
      ).toHaveLength(1);

      expect(
        screen.getByTestId('secondary-email-default-content')
      ).toBeInTheDocument();

      expect(unitRowHeaderValues).toHaveLength(3);
      secondaryEmails.forEach((email, index) => {
        expect(unitRowHeaderValues[index].textContent).toContain(email.email);
      });
    });

    it('renders multiple unverified as expected', () => {
      const emails = [
        mockEmail(),
        mockEmail('johndope2@example.com', false, false),
        mockEmail('johndope3@example.com', false),
        mockEmail('johndope4@example.com', false, false),
      ];
      const account = {
        emails,
      } as unknown as Account;
      renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <UnitRowSecondaryEmail />
        </AppContext.Provider>
      );

      expect(
        screen.getAllByTestId('secondary-email-make-primary')
      ).toHaveLength(1);
      expect(
        screen.getAllByTestId('secondary-email-default-content')
      ).toHaveLength(1);
      expect(
        screen.getAllByTestId('secondary-email-resend-code-button')
      ).toHaveLength(2);
      expect(
        screen.getAllByTestId('secondary-email-unverified-text')
      ).toHaveLength(2);
      expect(screen.getAllByTestId('secondary-email-delete')).toHaveLength(3);
    });
  });

  describe('resendSecondaryEmailCode', () => {
    it('navigates to the emails/verify route on success', async () => {
      const primaryEmail = mockEmail('somethingdifferent@example.com');

      const emails = [
        { ...primaryEmail },
        mockEmail('johndope2@example.com', false, false),
      ];
      const account = {
        emails,
        resendSecondaryEmailCode: jest.fn().mockResolvedValue(true),
      } as unknown as Account;

      const { router } = renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <UnitRowSecondaryEmail />
        </AppContext.Provider>
      );

      await act(async () => {
        fireEvent.click(
          screen.getByTestId('secondary-email-resend-code-button')
        );
      });

      expect(router.state.location.pathname).toEqual('/settings/emails/verify');
    });

    it('displays an error message in the AlertBar', async () => {
      const emails = [
        mockEmail(),
        mockEmail('johndope2@example.com', false, false),
      ];
      const account = {
        emails,
        resendSecondaryEmailCode: jest.fn().mockRejectedValue(new Error()),
      } as unknown as Account;
      const context = mockAppContext({ account });
      const settingsContext = mockSettingsContext();
      renderWithRouter(
        <AppContext.Provider value={context}>
          <SettingsContext.Provider value={settingsContext}>
            <UnitRowSecondaryEmail />
          </SettingsContext.Provider>
        </AppContext.Provider>
      );

      await act(async () => {
        fireEvent.click(
          screen.getByTestId('secondary-email-resend-code-button')
        );
      });
      expect(settingsContext.alertBarInfo?.error).toHaveBeenCalledTimes(1);
    });
  });

  describe('updatePrimaryEmail', () => {
    const emails = [
      mockEmail('somethingdifferent@example.com'),
      mockEmail('johndope2@example.com', false, true),
    ];

    beforeEach(() => {
      jest.clearAllMocks();
      resetJwtCache();
      setupMockAuthClient();
      user = userEvent.setup();
    });

    it('displays a success message in the AlertBar', async () => {
      JwtTokenCache.setToken(mockSessionToken, 'email', mockJwt);

      const account = {
        emails,
        makeEmailPrimaryWithJwt: jest.fn().mockResolvedValue(true),
      } as unknown as Account;
      const context = mockAppContext({
        authClient: mockAuthClient as any,
        account,
      });
      const settingsContext = mockSettingsContext();
      renderWithRouter(
        <AppContext.Provider value={context}>
          <SettingsContext.Provider value={settingsContext}>
            <UnitRowSecondaryEmail />
          </SettingsContext.Provider>
        </AppContext.Provider>
      );

      await user.click(screen.getByTestId('secondary-email-make-primary'));
      await waitFor(() => {
        expect(settingsContext.alertBarInfo?.success).toHaveBeenCalledTimes(1);
        expect(settingsContext.alertBarInfo?.success).toHaveBeenCalledWith(
          'johndope2@example.com is now your primary email'
        );
      });
    });

    it('displays an error message in the AlertBar', async () => {
      JwtTokenCache.setToken(mockSessionToken, 'email', mockJwt);

      const account = createMockAccount({
        emails,
        makeEmailPrimaryWithJwt: jest.fn().mockRejectedValue(new Error()),
      });
      const context = mockAppContext({
        authClient: mockAuthClient as any,
        account,
      });
      const settingsContext = mockSettingsContext();
      renderWithRouter(
        <AppContext.Provider value={context}>
          <SettingsContext.Provider value={settingsContext}>
            <UnitRowSecondaryEmail />
          </SettingsContext.Provider>
        </AppContext.Provider>
      );

      await user.click(screen.getByTestId('secondary-email-make-primary'));
      await waitFor(() => {
        expect(settingsContext.alertBarInfo?.error).toHaveBeenCalledTimes(1);
      });
    });

    it('displays the MFA guard if the JWT is invalid', async () => {
      JwtTokenCache.setToken(mockSessionToken, 'email', 'invalid-jwt');

      const account = createMockAccount({
        makeEmailPrimaryWithJwt: jest.fn().mockRejectedValue({
          code: 401,
          errno: 223,
          message: 'Invalid or expired MFA token',
        }),
        emails,
      });

      const context = mockAppContext({
        authClient: mockAuthClient as any,
        account,
      });
      const settingsContext = mockSettingsContext();
      renderWithRouter(
        <AppContext.Provider value={context}>
          <SettingsContext.Provider value={settingsContext}>
            <UnitRowSecondaryEmail />
          </SettingsContext.Provider>
        </AppContext.Provider>
      );

      await user.click(screen.getByTestId('secondary-email-make-primary'));

      expect(
        await screen.findByText('Enter confirmation code')
      ).toBeInTheDocument();
    });
  });

  describe('deleteSecondaryEmail', () => {
    beforeEach(() => {
      jest.clearAllMocks();
      resetJwtCache();
      setupMockAuthClient();
      user = userEvent.setup();
    });

    /**
     * This test case also implicitly covers that the MfaGuard is not displayed
     * on success, so no need for a separate test for that specific case.
     */
    it('displays a success message in the AlertBar', async () => {
      JwtTokenCache.setToken(mockSessionToken, 'email', mockJwt);

      const emails = [
        mockEmail('somethingdifferent@example.com'),
        mockEmail('johndope2@example.com', false, false),
      ];
      const account = createMockAccount({
        deleteSecondaryEmailWithJwt: jest.fn().mockResolvedValue(true),
        emails,
      });

      const appCtx = mockAppContext({
        authClient: mockAuthClient as any,
        account,
      });
      const settingsContext = mockSettingsContext();
      renderWithRouter(
        <AppContext.Provider value={appCtx}>
          <SettingsContext.Provider value={settingsContext}>
            <UnitRowSecondaryEmail />
          </SettingsContext.Provider>
        </AppContext.Provider>
      );

      await user.click(screen.getByTestId('secondary-email-delete'));

      await waitFor(() =>
        expect(settingsContext.alertBarInfo?.success).toHaveBeenCalledTimes(1)
      );
      await waitFor(() =>
        expect(settingsContext.alertBarInfo?.success).toHaveBeenCalledWith(
          'johndope2@example.com successfully deleted'
        )
      );
    });

    it('displays an error message in the AlertBar', async () => {
      JwtTokenCache.setToken(mockSessionToken, 'email', mockJwt);

      const account = createMockAccount({
        deleteSecondaryEmailWithJwt: jest.fn().mockRejectedValue(new Error()),
      });
      const context = mockAppContext({
        authClient: mockAuthClient as any,
        account,
      });
      const settingsContext = mockSettingsContext();
      renderWithRouter(
        <AppContext.Provider value={context}>
          <SettingsContext.Provider value={settingsContext}>
            <UnitRowSecondaryEmail />
          </SettingsContext.Provider>
        </AppContext.Provider>
      );

      await user.click(screen.getByTestId('secondary-email-delete'));
      expect(settingsContext.alertBarInfo?.error).toHaveBeenCalledTimes(1);
    });

    it('displays the MFA guard if the JWT is invalid', async () => {
      JwtTokenCache.setToken(mockSessionToken, 'email', 'invalid-jwt');

      const account = createMockAccount({
        deleteSecondaryEmailWithJwt: jest.fn().mockRejectedValue({
          code: 401,
          errno: 223,
          message: 'Invalid or expired MFA token',
        }),
      });

      const context = mockAppContext({
        authClient: mockAuthClient as any,
        account,
      });
      const settingsContext = mockSettingsContext();
      renderWithRouter(
        <AppContext.Provider value={context}>
          <SettingsContext.Provider value={settingsContext}>
            <UnitRowSecondaryEmail />
          </SettingsContext.Provider>
        </AppContext.Provider>
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId('secondary-email-delete'));
      });

      expect(
        await screen.findByText('Enter confirmation code')
      ).toBeInTheDocument();
    });

    it('shows only one MFA modal when deleting with multiple secondary emails and invalid jwt', async () => {
      JwtTokenCache.setToken(mockSessionToken, 'email', 'invalid-jwt');

      const emails = [
        mockEmail('primary@example.com'),
        mockEmail('sec1@example.com', false, true),
        mockEmail('sec2@example.com', false, true),
      ];
      const account = createMockAccount({
        emails,
        deleteSecondaryEmailWithJwt: jest.fn().mockRejectedValue({
          code: 401,
          errno: 223,
          message: 'Invalid or expired MFA token',
        }),
      });

      const context = mockAppContext({
        authClient: mockAuthClient as any,
        account,
      });
      const settingsContext = mockSettingsContext();
      renderWithRouter(
        <AppContext.Provider value={context}>
          <SettingsContext.Provider value={settingsContext}>
            <UnitRowSecondaryEmail />
          </SettingsContext.Provider>
        </AppContext.Provider>
      );

      const deleteButtons = screen.getAllByTestId('secondary-email-delete');
      await user.click(deleteButtons[0]);

      const modals = await screen.findAllByText('Enter confirmation code');
      expect(modals).toHaveLength(1);
    });
  });
});
