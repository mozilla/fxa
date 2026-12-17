/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import GleanMetrics from '../../lib/glean';
import { Footer } from './index';

jest.mock('../../lib/glean', () => ({
  __esModule: true,
  default: { footer: { languageChange: jest.fn(), themeChange: jest.fn() } },
}));

const mockSwitchLocale = jest.fn();
const mockClearLocalePreference = jest.fn();

jest.mock('../../lib/hooks/useLocaleManager', () => ({
  useLocaleManager: () => ({
    currentLocale: 'es',
    availableLocales: [
      { code: 'en', name: 'English', nativeName: 'English', rtl: false },
      { code: 'es', name: 'Spanish', nativeName: 'Español', rtl: false },
      { code: 'he', name: 'Hebrew', nativeName: 'עברית', rtl: true },
    ],
    switchLocale: mockSwitchLocale,
    clearLocalePreference: mockClearLocalePreference,
    isUsingBrowserDefault: false,
    isLoading: false,
  }),
}));

const mockSetThemePreference = jest.fn();
const mockUseConfig = jest.fn();
let mockTheme: { themePreference: string; effectiveTheme: string };

jest.mock('../../models', () => ({
  useConfig: () => mockUseConfig(),
  useTheme: () => ({
    ...mockTheme,
    setThemePreference: mockSetThemePreference,
  }),
  useFtlMsgResolver: () => ({
    getMsg: (
      _id: string,
      fallback: string,
      args?: { currentTheme?: string }
    ) =>
      args?.currentTheme
        ? `System default (${args.currentTheme === 'dark' ? 'Dark' : 'Light'})`
        : fallback,
  }),
}));

const setFlags = (showLocaleToggle: boolean, darkMode: boolean) =>
  mockUseConfig.mockReturnValue({
    featureFlags: { showLocaleToggle },
    darkMode: { enabled: darkMode },
  });

const hrefs = (nav: HTMLElement) =>
  within(nav)
    .getAllByRole('link')
    .map((link) => link.getAttribute('href'));

describe('Footer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockTheme = { themePreference: 'system', effectiveTheme: 'light' };
    setFlags(true, true);
  });

  afterEach(() => {
    Reflect.deleteProperty(window, 'matchMedia');
  });

  it('renders Help then Feedback on auth pages', () => {
    renderWithLocalizationProvider(<Footer page="auth" />);

    const nav = screen.getByRole('navigation', { name: 'Help and feedback' });
    expect(hrefs(nav)).toEqual([
      'https://support.mozilla.org/products/mozilla-account',
      'https://connect.mozilla.org/',
    ]);
  });

  it('renders Terms of Service then Privacy Notice in Settings', () => {
    renderWithLocalizationProvider(<Footer page="settings" />);

    const nav = screen.getByRole('navigation', { name: 'Footer' });
    expect(hrefs(nav)).toEqual([
      'https://www.mozilla.org/about/legal/terms/services/',
      'https://www.mozilla.org/privacy/websites/',
    ]);
  });

  it('names the logo link Mozilla', () => {
    renderWithLocalizationProvider(<Footer page="auth" />);

    expect(screen.getByRole('link', { name: /^Mozilla/ })).toHaveAttribute(
      'data-testid',
      'link-mozilla'
    );
  });

  it('gives both logo SVGs a viewBox, so they scale down instead of cropping', () => {
    renderWithLocalizationProvider(<Footer page="auth" />);

    const logos = screen.getByTestId('link-mozilla').querySelectorAll('svg');
    expect(Array.from(logos).map((svg) => svg.getAttribute('viewBox'))).toEqual(
      ['0 0 140 34', '0 0 30 36']
    );
  });

  it('names the menus Language and Theme', () => {
    renderWithLocalizationProvider(<Footer page="auth" />);

    expect(
      screen.getByRole('combobox', { name: 'Language' })
    ).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Theme' })).toBeInTheDocument();
  });

  it.each([
    ['Language', false, true],
    ['Theme', true, false],
  ])(
    'hides the %s menu when its flag is off',
    (name, showLocaleToggle, darkMode) => {
      setFlags(showLocaleToggle, darkMode);
      renderWithLocalizationProvider(<Footer page="auth" />);

      expect(screen.queryByRole('combobox', { name })).not.toBeInTheDocument();
    }
  );

  it('lists Browser default first, then native names only', () => {
    renderWithLocalizationProvider(<Footer page="auth" />);

    const select = screen.getByRole('combobox', { name: 'Language' });
    expect(
      within(select)
        .getAllByRole('option')
        .map((option) => option.textContent)
    ).toEqual(['Browser default', 'English', 'Español', 'עברית']);
  });

  it.each([
    ['system', 'light', 'Light', 'System default (Light)'],
    ['system', 'dark', 'Dark', 'System default (Dark)'],
  ])(
    'theme face follows effectiveTheme (%s, %s)',
    (themePreference, effectiveTheme, face, systemOption) => {
      mockTheme = { themePreference, effectiveTheme };
      window.matchMedia = jest
        .fn()
        .mockReturnValue({ matches: effectiveTheme === 'dark' });
      renderWithLocalizationProvider(<Footer page="auth" />);

      const select = screen.getByRole('combobox', { name: 'Theme' });
      expect(select.nextElementSibling).toHaveTextContent(face, {
        normalizeWhitespace: true,
      });
      expect(within(select).getAllByRole('option')[0]).toHaveTextContent(
        systemOption
      );
    }
  );

  it('theme face shows Dark for a stored dark preference', () => {
    mockTheme = { themePreference: 'dark', effectiveTheme: 'dark' };
    renderWithLocalizationProvider(<Footer page="auth" />);

    const select = screen.getByRole('combobox', { name: 'Theme' });
    expect(select).toHaveValue('dark');
    expect(select.nextElementSibling).toHaveTextContent('Dark');
  });

  it('system option names the OS theme, not a picked one', () => {
    // jsdom has no matchMedia, so the OS theme resolves to light.
    mockTheme = { themePreference: 'dark', effectiveTheme: 'dark' };
    renderWithLocalizationProvider(<Footer page="auth" />);

    const select = screen.getByRole('combobox', { name: 'Theme' });
    expect(within(select).getAllByRole('option')[0]).toHaveTextContent(
      'System default (Light)'
    );
  });

  it('applies the picked theme', async () => {
    renderWithLocalizationProvider(<Footer page="auth" />);

    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Theme' }),
      'dark'
    );

    expect(mockSetThemePreference).toHaveBeenCalledWith('dark');
  });

  it('switches to the picked locale', async () => {
    renderWithLocalizationProvider(<Footer page="auth" />);

    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Language' }),
      'en'
    );

    expect(mockSwitchLocale).toHaveBeenCalledWith('en');
  });

  it('clears the locale preference for Browser default', async () => {
    renderWithLocalizationProvider(<Footer page="auth" />);

    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Language' }),
      'browser-default'
    );

    expect(mockClearLocalePreference).toHaveBeenCalledTimes(1);
  });

  it('refocuses the language select after a locale switch', async () => {
    const { unmount } = renderWithLocalizationProvider(<Footer page="auth" />);
    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Language' }),
      'en'
    );
    // The real switch remounts the app through a key change.
    unmount();
    renderWithLocalizationProvider(<Footer page="auth" />);

    expect(screen.getByRole('combobox', { name: 'Language' })).toHaveFocus();
  });
  describe('metrics', () => {
    it.each(['auth', 'settings'] as const)(
      'records the picked locale on the %s footer',
      async (page) => {
        renderWithLocalizationProvider(<Footer {...{ page }} />);

        await userEvent.selectOptions(
          screen.getByRole('combobox', { name: 'Language' }),
          'en'
        );

        expect(GleanMetrics.footer.languageChange).toHaveBeenCalledWith({
          event: { page, locale: 'en' },
        });
      }
    );

    it('records browser_default when Browser default is picked', async () => {
      renderWithLocalizationProvider(<Footer page="auth" />);

      await userEvent.selectOptions(
        screen.getByRole('combobox', { name: 'Language' }),
        'browser-default'
      );

      expect(GleanMetrics.footer.languageChange).toHaveBeenCalledWith({
        event: { page: 'auth', locale: 'browser_default' },
      });
    });

    it.each(['auth', 'settings'] as const)(
      'records the picked theme on the %s footer',
      async (page) => {
        renderWithLocalizationProvider(<Footer {...{ page }} />);

        await userEvent.selectOptions(
          screen.getByRole('combobox', { name: 'Theme' }),
          'dark'
        );

        expect(GleanMetrics.footer.themeChange).toHaveBeenCalledWith({
          event: { page, theme: 'dark' },
        });
      }
    );

    it.each([
      { page: 'auth' as const, links: ['footer_help', 'footer_feedback'] },
      { page: 'settings' as const, links: ['footer_terms', 'footer_privacy'] },
    ])(
      'tags the $page footer controls for click tracking',
      ({ page, links }) => {
        renderWithLocalizationProvider(<Footer {...{ page }} />);

        const tagged = Array.from(
          screen.getByTestId('footer').querySelectorAll('[data-glean-id]')
        ).map((el) => [
          el.getAttribute('data-glean-id'),
          el.getAttribute('data-glean-type'),
        ]);
        expect(tagged).toEqual(
          [
            'footer_logo',
            ...links,
            'footer_language_menu',
            'footer_theme_menu',
          ].map((id) => [id, page])
        );
      }
    );
  });

  describe('stacking', () => {
    const widths: Record<string, number> = {};
    const originalOffsetWidth = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      'offsetWidth'
    )!;
    const widthOf = function (this: HTMLElement) {
      return widths[this.dataset.testid ?? ''] ?? 0;
    };

    beforeEach(() => {
      window.ResizeObserver = class {
        constructor(private callback: ResizeObserverCallback) {}
        observe() {
          this.callback([], this as unknown as ResizeObserver);
        }
        unobserve() {}
        disconnect() {}
      };
      Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
        configurable: true,
        get: widthOf,
      });
      Object.defineProperty(HTMLElement.prototype, 'clientWidth', {
        configurable: true,
        get: widthOf,
      });
    });

    afterEach(() => {
      // @ts-expect-error jsdom has no ResizeObserver
      delete window.ResizeObserver;
      Object.defineProperty(
        HTMLElement.prototype,
        'offsetWidth',
        originalOffsetWidth
      );
      // Removes the override; clientWidth falls back to Element.prototype.
      Reflect.deleteProperty(HTMLElement.prototype, 'clientWidth');
    });

    const setWidths = (row: number, start: number, end: number) =>
      Object.assign(widths, {
        'footer-row': row,
        'footer-start': start,
        'footer-end': end,
      });

    it('stays on one row when both groups fit', () => {
      setWidths(375, 200, 88);
      renderWithLocalizationProvider(<Footer page="auth" />);

      expect(screen.getByTestId('footer-row')).not.toHaveAttribute(
        'data-stacked'
      );
    });

    it('stacks when the row overflows', () => {
      setWidths(375, 300, 88);
      renderWithLocalizationProvider(<Footer page="auth" />);

      expect(screen.getByTestId('footer-row')).toHaveAttribute(
        'data-stacked',
        'true'
      );
    });

    it('never stacks without menus', () => {
      setFlags(false, false);
      setWidths(100, 300, 0);
      renderWithLocalizationProvider(<Footer page="auth" />);

      expect(screen.getByTestId('footer-row')).not.toHaveAttribute(
        'data-stacked'
      );
    });
  });
});
