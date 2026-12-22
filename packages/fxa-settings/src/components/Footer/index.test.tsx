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
  default: { footer: { themeChange: jest.fn() } },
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

const setDarkMode = (enabled: boolean) =>
  mockUseConfig.mockReturnValue({ darkMode: { enabled } });

const hrefs = (nav: HTMLElement) =>
  within(nav)
    .getAllByRole('link')
    .map((link) => link.getAttribute('href'));

describe('Footer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockTheme = { themePreference: 'system', effectiveTheme: 'light' };
    setDarkMode(true);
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

  it('offers the theme menu only', () => {
    renderWithLocalizationProvider(<Footer page="settings" />);

    expect(screen.getAllByRole('combobox')).toEqual([
      screen.getByRole('combobox', { name: 'Theme' }),
    ]);
  });

  it('hides the theme menu when dark mode is off', () => {
    setDarkMode(false);
    renderWithLocalizationProvider(<Footer page="settings" />);

    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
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
      renderWithLocalizationProvider(<Footer page="settings" />);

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
    renderWithLocalizationProvider(<Footer page="settings" />);

    const select = screen.getByRole('combobox', { name: 'Theme' });
    expect(select).toHaveValue('dark');
    expect(select.nextElementSibling).toHaveTextContent('Dark');
  });

  it('system option names the OS theme, not a picked one', () => {
    // jsdom has no matchMedia, so the OS theme resolves to light.
    mockTheme = { themePreference: 'dark', effectiveTheme: 'dark' };
    renderWithLocalizationProvider(<Footer page="settings" />);

    const select = screen.getByRole('combobox', { name: 'Theme' });
    expect(within(select).getAllByRole('option')[0]).toHaveTextContent(
      'System default (Light)'
    );
  });

  it('applies the picked theme', async () => {
    renderWithLocalizationProvider(<Footer page="settings" />);

    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Theme' }),
      'dark'
    );

    expect(mockSetThemePreference).toHaveBeenCalledWith('dark');
  });

  describe('metrics', () => {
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
          ['footer_logo', ...links, 'footer_theme_menu'].map((id) => [id, page])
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
      renderWithLocalizationProvider(<Footer page="settings" />);

      expect(screen.getByTestId('footer-row')).not.toHaveAttribute(
        'data-stacked'
      );
    });

    it('stacks when the row overflows', () => {
      setWidths(375, 300, 88);
      renderWithLocalizationProvider(<Footer page="settings" />);

      expect(screen.getByTestId('footer-row')).toHaveAttribute(
        'data-stacked',
        'true'
      );
    });

    it('never stacks without the theme menu', () => {
      setDarkMode(false);
      setWidths(100, 300, 0);
      renderWithLocalizationProvider(<Footer page="settings" />);

      expect(screen.getByTestId('footer-row')).not.toHaveAttribute(
        'data-stacked'
      );
    });
  });
});
