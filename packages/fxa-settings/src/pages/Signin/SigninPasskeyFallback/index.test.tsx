/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithRouter } from '../../../models/mocks';
import SigninPasskeyFallback from '.';
import GleanMetrics from '../../../lib/glean';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { MOCK_CMS_INFO } from '../../mocks';

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    passkeyEnterPassword: {
      view: jest.fn(),
      engage: jest.fn(),
      submit: jest.fn(),
      submitFrontendError: jest.fn(),
      success: jest.fn(),
      wrapUnusableBannerView: jest.fn(),
    },
  },
}));

describe('SigninPasskeyFallback', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders email, heading, password field, and continue button', () => {
    renderWithRouter(<SigninPasskeyFallback email="user@example.com" />);
    expect(screen.getByText('Enter your password to sync')).toBeInTheDocument();
    expect(screen.getByTestId('passkey-fallback-email')).toHaveTextContent(
      'user@example.com'
    );
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Continue' })
    ).toBeInTheDocument();
  });

  it('calls onContinue with the entered password', async () => {
    const user = userEvent.setup();
    const onContinue = jest.fn().mockResolvedValue(undefined);
    renderWithRouter(
      <SigninPasskeyFallback email="user@example.com" onContinue={onContinue} />
    );
    await user.type(screen.getByLabelText('Password'), 'hunter2-the-sequel');
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    expect(onContinue).toHaveBeenCalledWith('hunter2-the-sequel');
  });

  it('renders Continue with the default style without CMS info', () => {
    renderWithRouter(<SigninPasskeyFallback email="user@example.com" />);
    const button = screen.getByRole('button', { name: 'Continue' });
    expect(button).toHaveClass('cta-primary', 'cta-xl');
    expect(button).not.toHaveClass('cta-primary-cms');
  });

  it('renders Continue with the CMS style when CMS info has a button color', () => {
    renderWithRouter(
      <SigninPasskeyFallback email="user@example.com" cmsInfo={MOCK_CMS_INFO} />
    );
    const button = screen.getByRole('button', { name: 'Continue' });
    expect(button).toHaveClass('cta-primary-cms', 'cta-xl');
    expect(button).not.toHaveClass('cta-primary');
  });

  describe('password error handling', () => {
    const incorrectPassword = {
      errno: AuthUiErrors.INCORRECT_PASSWORD.errno,
      localizedErrorMessage: 'Incorrect password',
    };
    const passwordField = () =>
      screen.getByTestId('signin-passkey-fallback-password-input-field');
    const continueButton = () =>
      screen.getByRole('button', { name: 'Continue' });

    it('shows a validation error and does not call onContinue when submitted empty', async () => {
      const user = userEvent.setup();
      const onContinue = jest.fn().mockResolvedValue(undefined);
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          onContinue={onContinue}
        />
      );
      await user.click(continueButton());
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Valid password required'
      );
      expect(onContinue).not.toHaveBeenCalled();
    });

    it.each([
      {
        name: 'INCORRECT_PASSWORD',
        errno: AuthUiErrors.INCORRECT_PASSWORD.errno,
      },
      {
        name: 'INCORRECT_EMAIL_CASE',
        errno: AuthUiErrors.INCORRECT_EMAIL_CASE.errno,
      },
    ])(
      'shows an incorrect-password error in a banner and marks the field invalid for $name',
      async ({ errno }) => {
        const user = userEvent.setup();
        const onContinue = jest
          .fn()
          .mockResolvedValue({ ...incorrectPassword, errno });
        renderWithRouter(
          <SigninPasskeyFallback
            email="user@example.com"
            onContinue={onContinue}
          />
        );
        await user.type(passwordField(), 'wrong-password');
        await user.click(continueButton());
        expect(await screen.findByRole('alert')).toHaveTextContent(
          'Incorrect password'
        );
        expect(passwordField()).toHaveAttribute('aria-invalid', 'true');
      }
    );

    it('disables Continue after an incorrect password until the field is edited', async () => {
      const user = userEvent.setup();
      const onContinue = jest.fn().mockResolvedValue(incorrectPassword);
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          onContinue={onContinue}
        />
      );
      await user.type(passwordField(), 'wrong-password');
      await user.click(continueButton());
      await screen.findByRole('alert');
      expect(continueButton()).toBeDisabled();

      await user.type(passwordField(), '!');
      expect(continueButton()).toBeEnabled();
    });

    it('clears the error banner when the password is edited', async () => {
      const user = userEvent.setup();
      const onContinue = jest.fn().mockResolvedValue(incorrectPassword);
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          onContinue={onContinue}
        />
      );
      await user.type(passwordField(), 'wrong-password');
      await user.click(continueButton());
      expect(await screen.findByRole('alert')).toBeInTheDocument();

      await user.type(passwordField(), '!');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('does not resubmit the same password until it is edited', async () => {
      const user = userEvent.setup();
      const onContinue = jest.fn().mockResolvedValue(incorrectPassword);
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          onContinue={onContinue}
        />
      );
      await user.type(passwordField(), 'wrong-password');
      await user.click(continueButton());
      await screen.findByRole('alert');

      await user.click(continueButton());
      expect(onContinue).toHaveBeenCalledTimes(1);
    });

    it('shows a non-password error in the banner and keeps Continue enabled', async () => {
      const user = userEvent.setup();
      const onContinue = jest.fn().mockResolvedValue({
        errno: AuthUiErrors.UNEXPECTED_ERROR.errno,
        localizedErrorMessage: 'Something went wrong',
      });
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          onContinue={onContinue}
        />
      );
      await user.type(passwordField(), 'some-password');
      await user.click(continueButton());
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Something went wrong'
      );
      expect(passwordField()).not.toHaveAttribute('aria-invalid');
      expect(continueButton()).toBeEnabled();
    });

    it('replaces an earlier submit error with the empty-password error', async () => {
      const user = userEvent.setup();
      const onContinue = jest.fn().mockResolvedValue({
        errno: AuthUiErrors.UNEXPECTED_ERROR.errno,
        localizedErrorMessage: 'Something went wrong',
      });
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          onContinue={onContinue}
        />
      );
      await user.type(passwordField(), 'some-password');
      await user.click(continueButton());
      await screen.findByText('Something went wrong');

      await user.clear(passwordField());
      await user.click(continueButton());
      await waitFor(() => {
        expect(screen.getByRole('alert')).toHaveTextContent(
          'Valid password required'
        );
      });
      expect(passwordField()).toHaveAccessibleDescription(
        /Valid password required/
      );
    });
  });

  describe('forgot password link (after exhausting attempts)', () => {
    const passwordField = () =>
      screen.getByTestId('signin-passkey-fallback-password-input-field');
    const continueButton = () =>
      screen.getByRole('button', { name: 'Continue' });
    const forgotLink = () =>
      screen.queryByRole('link', { name: 'Forgot password?' });

    it('is hidden until a throttling error occurs', () => {
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          onContinue={jest.fn().mockResolvedValue(undefined)}
        />
      );
      expect(forgotLink()).not.toBeInTheDocument();
    });

    it('appears after a throttling error and links to the reset flow', async () => {
      const user = userEvent.setup();
      const onContinue = jest.fn().mockResolvedValue({
        errno: AuthUiErrors.THROTTLED.errno,
        localizedErrorMessage: 'Too many attempts',
      });
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          onContinue={onContinue}
        />
      );

      await user.type(passwordField(), 'some-password');
      await user.click(continueButton());

      const link = await screen.findByRole('link', {
        name: 'Forgot password?',
      });
      expect(link).toHaveAttribute(
        'href',
        expect.stringContaining('/reset_password')
      );
    });

    it('does not appear for a non-throttling error', async () => {
      const user = userEvent.setup();
      const onContinue = jest.fn().mockResolvedValue({
        errno: AuthUiErrors.UNEXPECTED_ERROR.errno,
        localizedErrorMessage: 'Something went wrong',
      });
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          onContinue={onContinue}
        />
      );

      await user.type(passwordField(), 'some-password');
      await user.click(continueButton());
      await screen.findByRole('alert');

      expect(forgotLink()).not.toBeInTheDocument();
    });
  });

  describe('Glean events', () => {
    it('fires view with the default surface reason on mount', () => {
      renderWithRouter(<SigninPasskeyFallback email="user@example.com" />);
      expect(GleanMetrics.passkeyEnterPassword.view).toHaveBeenCalledWith({
        event: { reason: 'emailfirst' },
      });
    });

    it('fires view with the provided surface reason', () => {
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          passkeySurface="signin"
        />
      );
      expect(GleanMetrics.passkeyEnterPassword.view).toHaveBeenCalledWith({
        event: { reason: 'signin' },
      });
    });

    it('fires engage on the first keystroke and not again', async () => {
      const user = userEvent.setup();
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          passkeySurface="signin"
        />
      );
      await user.type(screen.getByLabelText('Password'), 'a');
      await waitFor(() => {
        expect(GleanMetrics.passkeyEnterPassword.engage).toHaveBeenCalledWith({
          event: { reason: 'signin' },
        });
      });
      const callsBefore = (
        GleanMetrics.passkeyEnterPassword.engage as jest.Mock
      ).mock.calls.length;
      await user.type(screen.getByLabelText('Password'), 'b');
      expect(
        (GleanMetrics.passkeyEnterPassword.engage as jest.Mock).mock.calls
          .length
      ).toBe(callsBefore);
    });

    it('fires submit with the surface reason on form submission', async () => {
      const user = userEvent.setup();
      const onContinue = jest.fn().mockResolvedValue(undefined);
      renderWithRouter(
        <SigninPasskeyFallback
          email="user@example.com"
          onContinue={onContinue}
          passkeySurface="emailfirst"
        />
      );
      await user.type(screen.getByLabelText('Password'), 'shhh');
      await user.click(screen.getByRole('button', { name: 'Continue' }));
      expect(GleanMetrics.passkeyEnterPassword.submit).toHaveBeenCalledWith({
        event: { reason: 'emailfirst' },
      });
    });
  });

  describe('unusable-wrap banner', () => {
    it.each([
      ['no_prf', 'Password needed on this device'],
      ['unwrap_failed', 'Your passkey couldn’t unlock sync'],
    ] as const)(
      'explains a %s fallback and links to troubleshooting',
      (cause, heading) => {
        renderWithRouter(
          <SigninPasskeyFallback
            email="user@example.com"
            passkeyFallbackCause={cause}
          />
        );
        expect(screen.getByText(heading)).toBeInTheDocument();
        expect(
          screen.getByRole('link', { name: /Learn more/ })
        ).toHaveAttribute(
          'href',
          'https://support.mozilla.org/kb/troubleshoot-passkey-mozilla-account'
        );
      }
    );

    it.each(['no_prf', 'unwrap_failed'] as const)(
      'records one banner view for a %s fallback',
      (cause) => {
        renderWithRouter(
          <SigninPasskeyFallback
            email="user@example.com"
            passkeyFallbackCause={cause}
          />
        );
        expect(
          GleanMetrics.passkeyEnterPassword.wrapUnusableBannerView
        ).toHaveBeenCalledTimes(1);
        expect(
          GleanMetrics.passkeyEnterPassword.wrapUnusableBannerView
        ).toHaveBeenCalledWith({ event: { reason: cause } });
      }
    );

    it.each(['no_wrap', 'stale', 'fetch_failed', undefined] as const)(
      'shows no banner and records no banner view for cause %s',
      (cause) => {
        renderWithRouter(
          <SigninPasskeyFallback
            email="user@example.com"
            passkeyFallbackCause={cause}
          />
        );
        expect(
          screen.queryByRole('link', { name: /Learn more/ })
        ).not.toBeInTheDocument();
        expect(
          GleanMetrics.passkeyEnterPassword.wrapUnusableBannerView
        ).not.toHaveBeenCalled();
      }
    );
  });
});
