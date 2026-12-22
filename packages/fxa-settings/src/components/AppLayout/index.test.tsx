/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, within } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import AppLayout, { FooterHiddenContext, PromoQrAnchorContext } from '.';
import {
  MOCK_CMS_INFO_VALID_LINEAR_BG,
  MOCK_CMS_INFO_VALID_RADIAL_BG,
  MOCK_CMS_INFO_NO_BG,
  MOCK_CMS_INFO_WITH_PAGE_TITLE,
  MOCK_CMS_INFO_HEADER_LOGO,
  MOCK_CMS_INFO_HEADER_LOGO_NO_ALT,
  MOCK_CMS_INFO_DEFAULT_LOGO,
  MOCK_CMS_INFO_HEADER_LOGO_WITH_OTHER_PROPS,
  MOCK_CMS_INFO_SPLIT_LAYOUT_BG,
} from './mocks';
import { MOCK_CMS_INFO } from '../../pages/mocks';

// Mock the useConfig hook
jest.mock('../../models/hooks', () => ({
  useConfig: jest.fn(() => ({
    featureFlags: {
      showLocaleToggle: false,
    },
  })),
  useFtlMsgResolver: () => ({
    getMsg: (id: string, fallback: string) => fallback,
  }),
}));

describe('<AppLayout />', () => {
  it('renders as expected with children', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title">
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(screen.getByTestId('app')).toBeInTheDocument();
    screen.getByText('Hello, world!');
    screen.getByRole('main');

    const mozLink = screen.getByRole('link');
    expect(mozLink).toHaveAttribute('rel', 'author');
    expect(mozLink).toHaveAttribute(
      'href',
      'https://www.mozilla.org/about/?utm_source=firefox-accounts&utm_medium=Referral'
    );
    screen.getByAltText('Mozilla logo');
  });

  it('renders with title prop', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Test Page Title">
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(screen.getByTestId('app')).toBeInTheDocument();
    expect(document.title).toBe('Test Page Title – Mozilla accounts');
    screen.getByText('Hello, world!');
  });

  it('renders with widthClass prop', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" widthClass="card-xl">
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(screen.getByTestId('app')).toBeInTheDocument();
    screen.getByText('Hello, world!');
  });

  it('renders the page background white with the whiteBackground prop', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" whiteBackground>
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(screen.getByTestId('app')).toHaveClass('bg-white');
  });

  it('leaves the page background at the default without the whiteBackground prop', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title">
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(screen.getByTestId('app')).not.toHaveClass('bg-white');
  });

  it('leaves out the header and its Mozilla logo link on mobile pairing screens', async () => {
    window.history.replaceState({}, '', '/pair/supplicant/connect_this_device');
    try {
      renderWithLocalizationProvider(
        <AppLayout title="Page title">
          <p>Hello, world!</p>
        </AppLayout>
      );
    } finally {
      window.history.replaceState({}, '', '/');
    }

    screen.getByText('Hello, world!');
    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    expect(screen.queryByAltText('Mozilla logo')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('renders with integration prop and valid background image', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" cmsInfo={MOCK_CMS_INFO_VALID_LINEAR_BG}>
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(screen.getByTestId('app')).toBeInTheDocument();
    screen.getByText('Hello, world!');

    // Check that the CSS custom property is set
    expect(screen.getByTestId('app')).toHaveStyle({
      '--cms-bg': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    });
  });

  it('renders with integration prop and radial gradient background', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" cmsInfo={MOCK_CMS_INFO_VALID_RADIAL_BG}>
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(screen.getByTestId('app')).toBeInTheDocument();
    screen.getByText('Hello, world!');

    // Check that the CSS custom property is set
    expect(screen.getByTestId('app')).toHaveStyle({
      '--cms-bg': 'radial-gradient(circle, #ff6b6b, #4ecdc4)',
    });
  });

  it('renders with integration prop but no background image when background is missing', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" cmsInfo={MOCK_CMS_INFO_NO_BG}>
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(screen.getByTestId('app')).toBeInTheDocument();
    screen.getByText('Hello, world!');

    // Check that no CSS custom property is set
    expect(screen.getByTestId('app')).not.toHaveStyle({
      '--cms-bg': expect.any(String),
    });
  });

  it('renders with integration prop but no background image when getCmsInfo returns undefined', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" cmsInfo={undefined}>
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(screen.getByTestId('app')).toBeInTheDocument();
    screen.getByText('Hello, world!');

    // Check that no CSS custom property is set
    expect(screen.getByTestId('app')).not.toHaveStyle({
      '--cms-bg': expect.any(String),
    });
  });

  it('renders with integration prop but no background image when getCmsInfo is missing', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" cmsInfo={undefined}>
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(screen.getByTestId('app')).toBeInTheDocument();
    screen.getByText('Hello, world!');

    // Check that no CSS custom property is set
    expect(screen.getByTestId('app')).not.toHaveStyle({
      '--cms-bg': expect.any(String),
    });
  });

  it('uses the cms-shared-title over the title', async () => {
    renderWithLocalizationProvider(
      <AppLayout cmsInfo={MOCK_CMS_INFO_WITH_PAGE_TITLE} title="Custom Title">
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(document.title).toBe('CMS Custom Title – Mozilla accounts');
  });

  it('uses the cmsPageTitle over the cms-shared-title and the title', async () => {
    renderWithLocalizationProvider(
      <AppLayout
        cmsInfo={MOCK_CMS_INFO_WITH_PAGE_TITLE}
        cmsPageTitle="CMS Page Title"
        title="Custom Title"
      >
        <p>Hello, world!</p>
      </AppLayout>
    );

    expect(document.title).toBe('CMS Page Title – Mozilla accounts');
  });

  it('renders CMS header logo when headerLogoUrl is provided', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" cmsInfo={MOCK_CMS_INFO_HEADER_LOGO}>
        <p>Hello, world!</p>
      </AppLayout>
    );

    const cmsLogo = screen.getByAltText('CMS Custom Logo');
    expect(cmsLogo).toBeInTheDocument();
    expect(cmsLogo).toHaveAttribute('src', 'https://example.com/cms-logo.png');
    expect(cmsLogo).toHaveClass('h-auto', 'w-[140px]', 'mx-0');
  });

  it('renders CMS header logo with default alt text when headerLogoAltText is not provided', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" cmsInfo={MOCK_CMS_INFO_HEADER_LOGO_NO_ALT}>
        <p>Hello, world!</p>
      </AppLayout>
    );

    const cmsLogo = screen.getByAltText('logo');
    expect(cmsLogo).toBeInTheDocument();
    expect(cmsLogo).toHaveAttribute('src', 'https://example.com/cms-logo.png');
  });

  it('renders default Mozilla logo when headerLogoUrl is not provided', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" cmsInfo={MOCK_CMS_INFO_DEFAULT_LOGO}>
        <p>Hello, world!</p>
      </AppLayout>
    );

    const defaultLogo = screen.getByAltText('Mozilla logo');
    expect(defaultLogo).toBeInTheDocument();
    // The default logo should have the mozLogo src (this will be the imported SVG)
    expect(defaultLogo).toHaveAttribute('src');
  });

  it('renders default Mozilla logo when integration is not provided', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title">
        <p>Hello, world!</p>
      </AppLayout>
    );

    const defaultLogo = screen.getByAltText('Mozilla logo');
    expect(defaultLogo).toBeInTheDocument();
    expect(defaultLogo).toHaveAttribute('src');
  });

  it('renders default Mozilla logo when getCmsInfo returns undefined', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" cmsInfo={undefined}>
        <p>Hello, world!</p>
      </AppLayout>
    );

    const defaultLogo = screen.getByAltText('Mozilla logo');
    expect(defaultLogo).toBeInTheDocument();
    expect(defaultLogo).toHaveAttribute('src');
  });

  it('renders default Mozilla logo when getCmsInfo is missing', async () => {
    renderWithLocalizationProvider(
      <AppLayout title="Page title" cmsInfo={undefined}>
        <p>Hello, world!</p>
      </AppLayout>
    );

    const defaultLogo = screen.getByAltText('Mozilla logo');
    expect(defaultLogo).toBeInTheDocument();
    expect(defaultLogo).toHaveAttribute('src');
  });

  it('renders CMS header logo when both headerLogoUrl and other CMS properties are provided', async () => {
    renderWithLocalizationProvider(
      <AppLayout
        title="Page title"
        cmsInfo={MOCK_CMS_INFO_HEADER_LOGO_WITH_OTHER_PROPS}
      >
        <p>Hello, world!</p>
      </AppLayout>
    );

    const cmsLogo = screen.getByAltText('CMS Custom Logo');
    expect(cmsLogo).toBeInTheDocument();
    expect(cmsLogo).toHaveAttribute('src', 'https://example.com/cms-logo.png');

    // Verify that only one logo is rendered
    expect(screen.getAllByRole('img')).toHaveLength(1);
  });

  describe('LocaleToggle visibility', () => {
    it('shows LocaleToggle when feature flag enabled', () => {
      // Tried to not use require here but it was not working
      const { useConfig } = require('../../models/hooks');
      useConfig.mockReturnValue({
        featureFlags: {
          showLocaleToggle: true,
        },
      });

      renderWithLocalizationProvider(
        <AppLayout title="Page title">
          <p>Hello, world!</p>
        </AppLayout>
      );

      expect(screen.getByTestId('locale-select')).toBeInTheDocument();
    });
  });

  describe('loading functionality', () => {
    it('shows CardLoadingSpinner when loading is true', () => {
      renderWithLocalizationProvider(
        <AppLayout loading={true}>
          <p>This content should not be visible</p>
        </AppLayout>
      );

      // Should show the loading spinner instead of children
      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
      expect(
        screen.queryByText('This content should not be visible')
      ).not.toBeInTheDocument();
    });

    it('shows children when loading is false (default)', () => {
      renderWithLocalizationProvider(
        <AppLayout title="Page title">
          <p>This content should be visible</p>
        </AppLayout>
      );

      // Should show children instead of loading spinner
      expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument();
      expect(
        screen.getByText('This content should be visible')
      ).toBeInTheDocument();
    });
  });

  describe('snapshots', () => {
    it('renders correctly with CMS', () => {
      const { container } = renderWithLocalizationProvider(
        <AppLayout title="Page title" cmsInfo={MOCK_CMS_INFO}>
          <p>Hello, world!</p>
        </AppLayout>
      );

      // title should have override
      const title = document.title;
      // header logo image
      const headerLogo = screen.getByRole('img', {
        name: MOCK_CMS_INFO.shared.headerLogoAltText,
      });
      // div containing the background styling. We use cloneNode to remove
      // child content so the snap is only the background styles we want to ensure
      // are getting passed through
      const backgroundWrapper = container
        .querySelector('.flex-col')
        ?.cloneNode(false);
      // header containing the background styling
      const headerBackground = container
        .querySelector('header')
        ?.cloneNode(false);
      // split layout main content area
      const splitLayoutMain = container.querySelector('main')?.cloneNode(false);

      expect(title).toMatchSnapshot('title');
      expect(headerLogo).toMatchSnapshot('header logo');
      expect(backgroundWrapper).toMatchSnapshot('background wrapper');
      expect(headerBackground).toMatchSnapshot('header background');
      expect(splitLayoutMain).toMatchSnapshot('split layout main');
    });

    it('renders correctly without CMS', () => {
      const { container } = renderWithLocalizationProvider(
        <AppLayout title="Page title">
          <p>Hello, world!</p>
        </AppLayout>
      );

      const title = document.title;
      // should be default header logo image
      const headerLogo = screen.getByRole('img', { name: 'Mozilla logo' });
      // div containing the background styling
      const backgroundWrapper = container
        .querySelector('.flex-col')
        ?.cloneNode(false);
      // header without background styling
      const headerBackground = container
        .querySelector('header')
        ?.cloneNode(false);

      expect(title).toMatchSnapshot('title');
      expect(headerLogo).toMatchSnapshot('header logo');
      expect(backgroundWrapper).toMatchSnapshot('background wrapper');
      expect(headerBackground).toMatchSnapshot('header background');
    });
  });

  describe('splitLayout', () => {
    it('renders split layout when splitLayout is true', () => {
      renderWithLocalizationProvider(
        <AppLayout
          title="Page title"
          splitLayout={true}
          cmsInfo={MOCK_CMS_INFO_SPLIT_LAYOUT_BG}
        >
          <p>Split layout content</p>
        </AppLayout>
      );

      expect(
        screen.getByRole('img', {
          name: MOCK_CMS_INFO_SPLIT_LAYOUT_BG.shared.backgrounds
            ?.splitLayoutAltText as string,
        })
      ).toBeInTheDocument();

      screen.getByText('Split layout content');
    });
  });

  describe('footer', () => {
    beforeEach(() => {
      const { useConfig } = require('../../models/hooks');
      useConfig.mockReturnValue({ featureFlags: { showLocaleToggle: true } });
    });

    afterEach(() => {
      const { useConfig } = require('../../models/hooks');
      useConfig.mockReturnValue({ featureFlags: { showLocaleToggle: false } });
      window.history.replaceState({}, '', '/');
    });

    it('shows the footer outside the pairing pages', () => {
      window.history.replaceState({}, '', '/signin');
      renderWithLocalizationProvider(
        <AppLayout title="Page title">
          <p>Hello, world!</p>
        </AppLayout>
      );

      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    it.each(['/pair', '/pair/unsupported', '/pair/supplicant/ready_to_scan'])(
      'leaves out the footer on %s',
      (path) => {
        window.history.replaceState({}, '', path);
        renderWithLocalizationProvider(
          <AppLayout title="Page title">
            <p>Hello, world!</p>
          </AppLayout>
        );

        expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
      }
    );

    it('leaves out the footer in the split layout on a pairing page', () => {
      window.history.replaceState({}, '', '/pair/authority/scan_qr');
      renderWithLocalizationProvider(
        <AppLayout title="Page title" splitLayout>
          <p>Hello, world!</p>
        </AppLayout>
      );

      expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
    });
  });

  describe('nova footer', () => {
    beforeEach(() => {
      const { useConfig } = require('../../models/hooks');
      useConfig.mockReturnValue({
        featureFlags: { novaFooter: true, novaFooterAuth: true },
      });
      window.history.replaceState({}, '', '/signin');
      document.documentElement.dataset.theme = 'nova';
    });

    afterEach(() => {
      const { useConfig } = require('../../models/hooks');
      useConfig.mockReturnValue({ featureFlags: { showLocaleToggle: false } });
      window.history.replaceState({}, '', '/');
      delete document.documentElement.dataset.theme;
      jest.restoreAllMocks();
    });

    it('renders the footer links in the default layout with both toggle flags off', () => {
      renderWithLocalizationProvider(
        <AppLayout title="Page title">
          <p>Hello, world!</p>
        </AppLayout>
      );

      const footer = screen.getByRole('contentinfo');
      expect(footer).toHaveAttribute('data-testid', 'footer');
      const nav = within(footer).getByRole('navigation', {
        name: 'Help and feedback',
      });
      expect(
        within(nav)
          .getAllByRole('link')
          .map((link) => link.getAttribute('href'))
      ).toEqual([
        'https://support.mozilla.org/products/mozilla-account',
        'https://connect.mozilla.org/',
      ]);
    });

    it('renders Help and Feedback in the split layout too', () => {
      renderWithLocalizationProvider(
        <AppLayout title="Page title" splitLayout>
          <p>Hello, world!</p>
        </AppLayout>
      );

      expect(
        within(screen.getByRole('contentinfo')).getByRole('navigation', {
          name: 'Help and feedback',
        })
      ).toBeInTheDocument();
    });

    it('keeps the header and its Mozilla logo with the flag on', () => {
      renderWithLocalizationProvider(
        <AppLayout title="Page title">
          <p>Hello, world!</p>
        </AppLayout>
      );

      expect(
        within(screen.getByRole('banner')).getByAltText('Mozilla logo')
      ).toBeInTheDocument();
    });

    it.each([
      { layout: 'default', splitLayout: false },
      { layout: 'split', splitLayout: true },
    ])(
      'keeps the legacy footer on auth pages with novaFooterAuth off ($layout layout)',
      ({ splitLayout }) => {
        const { useConfig } = require('../../models/hooks');
        useConfig.mockReturnValue({
          featureFlags: { novaFooter: true, showLocaleToggle: true },
        });

        renderWithLocalizationProvider(
          <AppLayout title="Page title" splitLayout={splitLayout}>
            <p>Hello, world!</p>
          </AppLayout>
        );

        expect(
          within(screen.getByRole('contentinfo')).getByTestId('locale-select')
        ).toBeInTheDocument();
      }
    );

    it.each([
      { layout: 'default', splitLayout: false },
      { layout: 'split', splitLayout: true },
    ])(
      'offers no theme choice on auth pages with novaFooterAuth off ($layout layout)',
      ({ splitLayout }) => {
        const { useConfig } = require('../../models/hooks');
        useConfig.mockReturnValue({
          featureFlags: { novaFooter: true, showLocaleToggle: true },
          darkMode: { enabled: true },
        });

        renderWithLocalizationProvider(
          <AppLayout title="Page title" splitLayout={splitLayout}>
            <p>Hello, world!</p>
          </AppLayout>
        );

        expect(screen.getAllByRole('combobox')).toEqual([
          screen.getByTestId('locale-select'),
        ]);
      }
    );

    it('keeps the legacy footer on auth pages when the Nova theme is off', () => {
      delete document.documentElement.dataset.theme;
      const { useConfig } = require('../../models/hooks');
      useConfig.mockReturnValue({
        featureFlags: {
          novaFooter: true,
          novaFooterAuth: true,
          showLocaleToggle: true,
        },
      });

      renderWithLocalizationProvider(
        <AppLayout title="Page title">
          <p>Hello, world!</p>
        </AppLayout>
      );

      expect(
        within(screen.getByRole('contentinfo')).getByTestId('locale-select')
      ).toBeInTheDocument();
    });

    it('hides the footer when App marks it hidden', () => {
      renderWithLocalizationProvider(
        <FooterHiddenContext.Provider value={true}>
          <AppLayout title="Page title">
            <p>Hello, world!</p>
          </AppLayout>
        </FooterHiddenContext.Provider>
      );

      expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
    });

    it("shows the footer for a mobile user agent when the client isn't Firefox mobile", () => {
      jest
        .spyOn(navigator, 'userAgent', 'get')
        .mockReturnValue(
          'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
        );
      renderWithLocalizationProvider(
        <AppLayout title="Page title">
          <p>Hello, world!</p>
        </AppLayout>
      );

      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    it('renders the footer while loading', () => {
      renderWithLocalizationProvider(<AppLayout loading />);

      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    it('renders the footer over a CMS background', () => {
      renderWithLocalizationProvider(
        <AppLayout title="Page title" cmsInfo={MOCK_CMS_INFO_VALID_LINEAR_BG}>
          <p>Hello, world!</p>
        </AppLayout>
      );

      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    it('keeps the Mozilla logo in the footer when the CMS sets a header logo', () => {
      renderWithLocalizationProvider(
        <AppLayout title="Page title" cmsInfo={MOCK_CMS_INFO_HEADER_LOGO}>
          <p>Hello, world!</p>
        </AppLayout>
      );

      expect(
        within(screen.getByRole('contentinfo')).getByRole('link', {
          name: /^Mozilla/,
        })
      ).toHaveAttribute('data-testid', 'link-mozilla');
    });

    it.each(['/pair', '/pair/unsupported', '/pair/supplicant/ready_to_scan'])(
      'leaves out the footer on %s',
      (path) => {
        window.history.replaceState({}, '', path);
        renderWithLocalizationProvider(
          <AppLayout title="Page title">
            <p>Hello, world!</p>
          </AppLayout>
        );

        expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
      }
    );

    it('leaves out the footer in the split layout on a pairing page', () => {
      window.history.replaceState({}, '', '/pair/authority/scan_qr');
      renderWithLocalizationProvider(
        <AppLayout title="Page title" splitLayout>
          <p>Hello, world!</p>
        </AppLayout>
      );

      expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
    });

    it.each([false, true])(
      'gives the promo an anchor just before the footer (splitLayout: %s)',
      (splitLayout) => {
        const setAnchor = jest.fn();
        renderWithLocalizationProvider(
          <PromoQrAnchorContext.Provider value={setAnchor}>
            <AppLayout title="Page title" splitLayout={splitLayout}>
              <p>Hello, world!</p>
            </AppLayout>
          </PromoQrAnchorContext.Provider>
        );

        const anchor = setAnchor.mock.calls[0][0];
        expect(anchor).toHaveClass('sticky', 'bottom-0');
        expect(anchor.nextElementSibling).toBe(screen.getByRole('contentinfo'));
      }
    );
  });

  it('gives the promo no anchor when the Nova footer is off', () => {
    const setAnchor = jest.fn();
    renderWithLocalizationProvider(
      <PromoQrAnchorContext.Provider value={setAnchor}>
        <AppLayout title="Page title">
          <p>Hello, world!</p>
        </AppLayout>
      </PromoQrAnchorContext.Provider>
    );

    expect(setAnchor).not.toHaveBeenCalled();
  });
});
