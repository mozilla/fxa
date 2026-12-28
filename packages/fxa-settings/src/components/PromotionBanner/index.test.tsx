/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, fireEvent, screen } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import PromotionBanner, {
  AccountRecoveryKeyPromoBanner,
  RecoveryPhonePromoBanner,
} from '.';
import { ReactComponent as KeyImage } from './key.svg';
import GleanMetrics from '../../lib/glean';
import { MemoryRouter } from 'react-router';

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useLocation: () => {
    return {
      pathname: '/settings',
    };
  },
}));

describe('PromotionBanner component', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders as expected', () => {
    const notificationProps = {
      Image: KeyImage,
      ctaText: 'Create',
      heading: 'Don’t lose your data if you forget your password',
      description:
        'Create an Account Recovery Key to restore your sync browsing data if you ever forget your password.',
      route: '/settings/account_recovery',
      dismissKey: 'account-recovery-dismissed',
      metricsKey: 'create_recovery_key',
    };
    renderWithLocalizationProvider(
      <MemoryRouter>
        <PromotionBanner {...notificationProps} />
      </MemoryRouter>
    );
    screen.getByText('Create');
    screen.getByText('Don’t lose your data if you forget your password');
    screen.getByText(
      'Create an Account Recovery Key to restore your sync browsing data if you ever forget your password.'
    );
  });

  it('can be dismissed', () => {
    jest.useFakeTimers();
    const notificationProps = {
      Image: KeyImage,
      ctaText: 'Create',
      heading: 'Don’t lose your data if you forget your password',
      description:
        'Create an Account Recovery Key to restore your sync browsing data if you ever forget your password.',
      route: '/settings/account_recovery',
      dismissKey: 'account-recovery-dismissed',
      metricsKey: 'create_recovery_key',
    };
    renderWithLocalizationProvider(
      <MemoryRouter>
        <PromotionBanner {...notificationProps} />
      </MemoryRouter>
    );

    const cta = screen.queryByRole('link', { name: 'Create' });

    let key = localStorage.getItem(
      '__fxa_storage.fxa_disable_notification_banner.account-recovery-dismissed'
    );
    expect(key).toBeNull();
    expect(cta).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('close-account-recovery-dismissed'));

    key = localStorage.getItem(
      '__fxa_storage.fxa_disable_notification_banner.account-recovery-dismissed'
    );
    expect(key).toBe('true');
    expect(cta).toBeInTheDocument();
    act(() => {
      jest.advanceTimersByTime(300);
    });
    expect(cta).not.toBeInTheDocument();
  });

  // The jest SVG stub renders the file name as the element's text.
  describe.each([
    {
      name: 'recovery key',
      Banner: AccountRecoveryKeyPromoBanner,
      legacy: 'key.svg',
      nova: 'recovery-key-promo.min.svg',
    },
    {
      name: 'recovery phone',
      Banner: RecoveryPhonePromoBanner,
      legacy: 'phone-star-icon.svg',
      nova: 'recovery-phone-promo.min.svg',
    },
  ])('$name promotion banner artwork', ({ Banner, legacy, nova }) => {
    afterEach(() => {
      delete document.documentElement.dataset.theme;
    });

    it('shows the Nova artwork under Nova, hidden from screen readers', () => {
      document.documentElement.dataset.theme = 'nova';
      renderWithLocalizationProvider(
        <MemoryRouter>
          <Banner />
        </MemoryRouter>
      );

      expect(screen.getByText(nova)).toHaveAttribute('aria-hidden', 'true');
      expect(screen.queryByText(legacy)).not.toBeInTheDocument();
    });

    it('shows the legacy artwork otherwise, hidden from screen readers', () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <Banner />
        </MemoryRouter>
      );

      expect(screen.getByText(legacy)).toHaveAttribute('aria-hidden', 'true');
      expect(screen.queryByText(nova)).not.toBeInTheDocument();
    });
  });

  describe('recovery key promotion banner', () => {
    it('renders as expected', () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <AccountRecoveryKeyPromoBanner />
        </MemoryRouter>
      );
      expect(
        screen.getByText('Don’t lose your data if you forget your password')
      ).toBeVisible();
      expect(
        screen.getByText(
          'Create an account recovery key to restore your sync browsing data if you ever forget your password.'
        )
      ).toBeVisible();
      expect(screen.getAllByRole('link')).toHaveLength(1);
      const cta = screen.getByRole('link', { name: 'Create' });
      expect(cta).toBeVisible();
      expect(cta).toHaveAttribute('href', '/settings/account_recovery');
      expect(cta).toHaveAttribute(
        'data-glean-id',
        'account_banner_create_recovery_key_submit'
      );
    });

    it('submits the expected view metric on render', async () => {
      const viewSpy = jest.spyOn(
        GleanMetrics.accountBanner,
        'createRecoveryKeyView'
      );
      renderWithLocalizationProvider(
        <MemoryRouter>
          <AccountRecoveryKeyPromoBanner />
        </MemoryRouter>
      );

      expect(viewSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('recovery phone promotion banner', () => {
    it('renders as expected', () => {
      renderWithLocalizationProvider(
        <MemoryRouter>
          <RecoveryPhonePromoBanner />
        </MemoryRouter>
      );
      expect(
        screen.getByText(
          'Add extra protection to your account with a recovery phone'
        )
      ).toBeVisible();
      expect(
        screen.getByText(
          'Now you can sign in with a one-time-password via SMS if you can’t use your two-step authenticator app.'
        )
      ).toBeVisible();
      const moreInfoLink = screen.getByRole('link', {
        name: /Learn more about recovery and SIM swap risk/,
      });
      expect(screen.getAllByRole('link')).toHaveLength(2);
      expect(moreInfoLink).toBeVisible();
      expect(moreInfoLink).toHaveAttribute(
        'href',
        'https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication'
      );
      const cta = screen.getByRole('link', { name: 'Add recovery phone' });
      expect(cta).toBeVisible();
      expect(cta).toHaveAttribute('href', '/settings/recovery_phone/setup');
      expect(cta).toHaveAttribute(
        'data-glean-id',
        'account_banner_add_recovery_phone_submit'
      );
    });

    it('submits the expected view metric on render', async () => {
      const viewSpy = jest.spyOn(
        GleanMetrics.accountBanner,
        'addRecoveryPhoneView'
      );
      renderWithLocalizationProvider(
        <MemoryRouter>
          <RecoveryPhonePromoBanner />
        </MemoryRouter>
      );

      expect(viewSpy).toHaveBeenCalledTimes(1);
    });
  });
});
