/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createMockIndexOAuthNativeIntegration, Subject } from './mocks';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { MozServices } from '../../lib/types';
import GleanMetrics from '../../lib/glean';
import { MOCK_CMS_INFO, MOCK_EMAIL } from '../mocks';
import * as utils from 'fxa-react/lib/utils';

const syncText =
  'Sync your passwords, tabs, and bookmarks everywhere you use Firefox.';
const syncTextSecondary =
  'A Mozilla account also unlocks access to more privacy-protecting products from Mozilla.';

function thirdPartyAuthWithSeparatorRendered() {
  screen.getByText('or');
  screen.getByRole('button', {
    name: /Continue with Google/,
  });
  screen.getByRole('button', {
    name: /Continue with Apple/,
  });
}
function thirdPartyAuthNotRendered() {
  expect(
    screen.queryByRole('button', { name: /Continue with Google/ })
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole('button', { name: /Continue with Apple/ })
  ).not.toBeInTheDocument();
}

describe('Index page', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders as expected with web integration', () => {
    renderWithLocalizationProvider(<Subject />);

    screen.getByRole('heading', { name: 'Enter your email' });
    screen.getByText('Continue to account settings');
    screen.getByLabelText('Enter your email');
    screen.getByRole('button', { name: 'Sign up or sign in' });

    expect(screen.queryByText(syncText)).not.toBeInTheDocument();
    expect(screen.queryByText(syncTextSecondary)).not.toBeInTheDocument();

    thirdPartyAuthWithSeparatorRendered();

    expect(
      screen.getByRole('link', {
        name: /Terms of Service/,
      })
    ).toHaveAttribute(
      'href',
      'https://www.mozilla.org/about/legal/terms/services/'
    );
  });

  it('renders a warning success banner when asked to', () => {
    renderWithLocalizationProvider(
      <Subject
        initialSuccessBanner="Data will sync back wherever you’re still signed in."
        initialSuccessBannerType="warning"
      />
    );
    const banner = screen.getByRole('status');
    expect(banner).toHaveTextContent(
      'Data will sync back wherever you’re still signed in.'
    );
    // Banner types share a role and hide their icons, so the style is the signal.
    expect(banner).toHaveClass('bg-warning');
  });

  it('renders as expected when sync', () => {
    renderWithLocalizationProvider(
      <Subject
        integration={createMockIndexOAuthNativeIntegration()}
        serviceName={MozServices.FirefoxSync}
      />
    );

    screen.getByRole('heading', { name: 'Continue to your Mozilla account' });
    screen.getByText(syncText);
    screen.getByText(syncTextSecondary);
    thirdPartyAuthNotRendered();

    expect(
      screen.getByRole('link', {
        name: /Terms of Service/,
      })
    ).toHaveAttribute(
      'href',
      'https://www.mozilla.org/about/legal/terms/services/'
    );
  });

  it('renders as expected with service=relay', () => {
    renderWithLocalizationProvider(
      <Subject
        integration={createMockIndexOAuthNativeIntegration({
          isSync: false,
          isFirefoxClientServiceRelay: true,
        })}
      />
    );

    screen.getByRole('heading', { name: 'Create an email mask' });
    screen.getByText(
      'Please provide the email address where you’d like to forward emails from your masked email.'
    );
    screen.getByRole('button', { name: 'Sign up or sign in' });

    expect(screen.queryByText(syncText)).not.toBeInTheDocument();
    expect(screen.queryByText(syncTextSecondary)).not.toBeInTheDocument();

    thirdPartyAuthNotRendered();
  });

  it('renders third party auth with service=relay when supportsKeysOptionalLogin is true', () => {
    renderWithLocalizationProvider(
      <Subject
        integration={createMockIndexOAuthNativeIntegration({
          isSync: false,
          isFirefoxClientServiceRelay: true,
        })}
        supportsKeysOptionalLogin={true}
      />
    );

    screen.getByRole('heading', { name: 'Create an email mask' });
    thirdPartyAuthWithSeparatorRendered();
  });

  it('renders third party auth with service=smartwindow when supportsKeysOptionalLogin is true', () => {
    renderWithLocalizationProvider(
      <Subject
        integration={createMockIndexOAuthNativeIntegration({
          isSync: false,
          isFirefoxClientServiceSmartWindow: true,
        })}
        supportsKeysOptionalLogin={true}
      />
    );

    thirdPartyAuthWithSeparatorRendered();
  });

  it('renders as expected with cms info', () => {
    renderWithLocalizationProvider(
      <Subject
        integration={createMockIndexOAuthNativeIntegration({
          isSync: false,
          isFirefoxClientServiceRelay: true,
          cmsInfo: MOCK_CMS_INFO,
        })}
      />
    );

    expect(
      screen.queryByAltText(MOCK_CMS_INFO.EmailFirstPage.logoAltText)
    ).toBeInTheDocument();

    screen.getByRole('heading', {
      name: MOCK_CMS_INFO.EmailFirstPage.headline,
    });
    screen.getByText(MOCK_CMS_INFO.EmailFirstPage.description);
    screen.getByRole('button', {
      name: MOCK_CMS_INFO.EmailFirstPage.primaryButtonText,
    });
  });

  it('renders as expected with cms info on mobile', () => {
    renderWithLocalizationProvider(
      <Subject
        integration={createMockIndexOAuthNativeIntegration({
          isSync: false,
          isFirefoxClientServiceRelay: true,
          cmsInfo: MOCK_CMS_INFO,
        })}
        isMobile={true}
      />
    );

    expect(
      screen.queryByAltText(MOCK_CMS_INFO.EmailFirstPage.logoAltText)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByAltText(MOCK_CMS_INFO.shared.logoAltText)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByAltText(MOCK_CMS_INFO.EmailFirstPage.headline)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByAltText(MOCK_CMS_INFO.EmailFirstPage.logoAltText)
    ).not.toBeInTheDocument();
  });

  it('renders as expected with cms info and fallsback to shared logo', () => {
    renderWithLocalizationProvider(
      <Subject
        integration={createMockIndexOAuthNativeIntegration({
          isSync: false,
          isFirefoxClientServiceRelay: true,
          cmsInfo: {
            ...MOCK_CMS_INFO,
            EmailFirstPage: {
              ...MOCK_CMS_INFO.EmailFirstPage,
              logoUrl: undefined,
              logoAltText: undefined,
            },
          },
        })}
      />
    );

    expect(
      screen.queryByAltText(MOCK_CMS_INFO.shared.logoAltText)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(MOCK_CMS_INFO.EmailFirstPage.headline)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(MOCK_CMS_INFO.EmailFirstPage.description)
    ).toBeInTheDocument();

    expect(
      screen.queryByAltText(MOCK_CMS_INFO.EmailFirstPage.logoAltText)
    ).not.toBeInTheDocument();
  });

  describe('glean metrics', () => {
    it('emits emailFirst.view on initial render', () => {
      const viewSpy = jest.spyOn(GleanMetrics.emailFirst, 'view');

      renderWithLocalizationProvider(<Subject />);

      expect(viewSpy).toHaveBeenCalledTimes(1);
    });

    it('emits emailFirst.engage on first input change only once', async () => {
      const user = userEvent.setup();
      const engageSpy = jest.spyOn(GleanMetrics.emailFirst, 'engage');

      renderWithLocalizationProvider(<Subject />);

      const input = screen.getByRole('textbox');

      // First change should trigger the engage metric.
      user.type(input, 't');
      await waitFor(() => {
        expect(input).toHaveValue('t');
      });
      expect(engageSpy).toHaveBeenCalledTimes(1);

      // Subsequent changes should not trigger the metric again.
      user.type(input, 'est@example.com');
      await waitFor(() => {
        expect(input).toHaveValue('test@example.com');
      });
      expect(engageSpy).toHaveBeenCalledTimes(1);
    });

    it('has glean data attribute on the submit button', () => {
      renderWithLocalizationProvider(<Subject />);

      expect(
        screen.getByRole('button', { name: 'Sign up or sign in' })
      ).toHaveAttribute('data-glean-id', 'email_first_submit');
    });
  });

  describe('email input auto-focus', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('does not focus the email input until the defer timeout elapses', () => {
      renderWithLocalizationProvider(<Subject />);

      expect(screen.getByLabelText('Enter your email')).not.toHaveFocus();
    });

    it('focuses the email input after the defer timeout elapses', () => {
      renderWithLocalizationProvider(<Subject />);

      act(() => {
        jest.advanceTimersByTime(10);
      });

      expect(screen.getByLabelText('Enter your email')).toHaveFocus();
    });
  });

  describe('error message collisions', () => {
    // jsdom has no WebAuthn, so a passkey click always ends in the hook's
    // "not supported" error banner.
    const passkeyError = 'Your browser or device doesn’t support passkeys.';
    const bannerError = 'Banner error';
    const tooltipError = 'Tooltip error';
    const successMessage = 'Account deleted successfully';

    let user: ReturnType<typeof userEvent.setup>;

    const clickPasskey = () =>
      user.click(screen.getByRole('button', { name: 'Sign in with passkey' }));

    beforeEach(() => {
      user = userEvent.setup();
      jest.spyOn(utils, 'hardNavigate').mockImplementation(() => {});
    });

    it('shows the email field error in its own banner and describes the input with it', async () => {
      renderWithLocalizationProvider(
        <Subject
          initialErrorBanner={bannerError}
          initialTooltipMessage={tooltipError}
        />
      );

      await waitFor(() => {
        expect(screen.getAllByRole('alert')).toHaveLength(2);
      });
      expect(screen.getByText(bannerError)).toBeInTheDocument();
      expect(
        screen.getByLabelText('Enter your email')
      ).toHaveAccessibleDescription(new RegExp(tooltipError));
    });

    it('keeps the success banner while the user types an email', async () => {
      renderWithLocalizationProvider(
        <Subject initialSuccessBanner={successMessage} />
      );

      await user.type(screen.getByLabelText('Enter your email'), MOCK_EMAIL);

      expect(screen.getAllByText(successMessage)).toHaveLength(1);
    });

    it('clears the error banner when the user types an email', async () => {
      renderWithLocalizationProvider(
        <Subject initialErrorBanner={bannerError} />
      );

      await user.type(screen.getByLabelText('Enter your email'), 'a');

      expect(screen.queryByText(bannerError)).not.toBeInTheDocument();
    });

    it('clears the success banner when a passkey error shows', async () => {
      renderWithLocalizationProvider(
        <Subject passkeyEnabled initialSuccessBanner={successMessage} />
      );

      await clickPasskey();
      await screen.findByText(passkeyError);

      expect(screen.queryByText(successMessage)).not.toBeInTheDocument();
    });

    it('clears the passkey error when the email form is submitted', async () => {
      renderWithLocalizationProvider(<Subject passkeyEnabled />);

      await clickPasskey();
      await screen.findByText(passkeyError);

      await user.type(screen.getByLabelText('Enter your email'), MOCK_EMAIL);
      await user.click(
        screen.getByRole('button', { name: 'Sign up or sign in' })
      );

      await waitFor(() =>
        expect(screen.queryByText(passkeyError)).not.toBeInTheDocument()
      );
    });

    it('clears the passkey error when Google sign-in is clicked', async () => {
      renderWithLocalizationProvider(<Subject passkeyEnabled />);

      await clickPasskey();
      await screen.findByText(passkeyError);

      await user.click(
        screen.getByRole('button', { name: /Continue with Google/ })
      );

      await waitFor(() =>
        expect(screen.queryByText(passkeyError)).not.toBeInTheDocument()
      );
    });

    it('clears banner and tooltip errors when the passkey button is clicked', async () => {
      renderWithLocalizationProvider(
        <Subject
          passkeyEnabled
          initialErrorBanner={bannerError}
          initialTooltipMessage={tooltipError}
        />
      );

      await clickPasskey();

      await waitFor(() =>
        expect(screen.queryByText(bannerError)).not.toBeInTheDocument()
      );
      expect(screen.queryByText(tooltipError)).not.toBeInTheDocument();
    });

    it('clears banner and tooltip errors when Apple sign-in is clicked', async () => {
      renderWithLocalizationProvider(
        <Subject
          passkeyEnabled
          initialErrorBanner={bannerError}
          initialTooltipMessage={tooltipError}
        />
      );

      await user.click(
        screen.getByRole('button', { name: /Continue with Apple/ })
      );

      await waitFor(() =>
        expect(screen.queryByText(bannerError)).not.toBeInTheDocument()
      );
      expect(screen.queryByText(tooltipError)).not.toBeInTheDocument();
    });
  });
});
