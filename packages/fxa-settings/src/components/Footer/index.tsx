/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, {
  RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';
import { ReactComponent as MozillaWordmark } from '@fxa/shared/assets/images/moz-logo-bw-rgb.svg';
import { ReactComponent as MozillaMark } from '@fxa/shared/assets/images/moz-m-logo.svg';
import LinkExternal from 'fxa-react/components/LinkExternal';
import { FtlMsg } from 'fxa-react/lib/utils';
import { useConfig, useFtlMsgResolver, useTheme } from '../../models';
import { useLocaleManager } from '../../lib/hooks';
import { getBrowserDefaultLocaleInfo } from '../../lib/locales';
import { getSystemTheme, ThemePreference } from '../../lib/theme-storage';
import GleanMetrics from '../../lib/glean';
import { ReactComponent as GlobeIcon } from '../Icons/nova/globe.min.svg';
import { ReactComponent as SunIcon } from '../Icons/nova/sun.min.svg';
import { ReactComponent as NightModeIcon } from '../Icons/nova/night-mode.min.svg';

type FooterPage = 'auth' | 'settings';

const MOZILLA_URL =
  'https://www.mozilla.org/about/?utm_source=firefox-accounts&utm_medium=Referral';
const BROWSER_DEFAULT_VALUE = 'browser-default';
const LOCALE_SELECT_ID = 'footer-locale-select';
const THEME_SELECT_ID = 'footer-theme-select';

// A locale switch remounts the app, so the focus intent must outlive the component.
let refocusAfterLocaleSwitch = false;

const NAV: Record<
  FooterPage,
  {
    label: { id: string; fallback: string };
    links: {
      id: string;
      href: string;
      testid: string;
      gleanId: string;
      text: string;
    }[];
  }
> = {
  auth: {
    label: { id: 'footer-nav-label-auth', fallback: 'Help and feedback' },
    links: [
      {
        id: 'footer-help-link',
        href: 'https://support.mozilla.org/products/mozilla-account',
        testid: 'link-help',
        gleanId: 'footer_help',
        text: 'Help',
      },
      {
        id: 'footer-feedback-link',
        href: 'https://connect.mozilla.org/',
        testid: 'link-feedback',
        gleanId: 'footer_feedback',
        text: 'Feedback',
      },
    ],
  },
  settings: {
    label: { id: 'footer-nav-label', fallback: 'Footer' },
    links: [
      {
        id: 'app-footer-terms-of-service',
        href: 'https://www.mozilla.org/about/legal/terms/services/',
        testid: 'link-terms',
        gleanId: 'footer_terms',
        text: 'Terms of Service',
      },
      {
        id: 'footer-privacy-notice',
        href: 'https://www.mozilla.org/privacy/websites/',
        testid: 'link-privacy',
        gleanId: 'footer_privacy',
        text: 'Privacy Notice',
      },
    ],
  },
};

const ICON_CLASSES = 'w-4 h-4 shrink-0';
// The sun and moon glyphs sit inside a padded 20px viewBox, so they draw at 20px to match the globe.
const THEME_ICON_CLASSES = 'w-5 h-5 shrink-0';
const MENU_FACE_CLASSES =
  'flex items-center justify-center gap-2 h-10 min-w-10 tablet:h-8 tablet:min-w-0 tablet:px-3 rounded-full text-default text-[13px] font-semibold peer-hover:bg-hover-tint peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-blue-500 nova:peer-focus-visible:outline-focus';
const SELECT_CLASSES =
  'peer absolute inset-0 w-full h-full opacity-0 text-base cursor-pointer disabled:cursor-not-allowed';

export const Footer = ({
  page,
  className,
}: {
  page: FooterPage;
  className?: string;
}) => {
  const config = useConfig();
  const ftlMsgResolver = useFtlMsgResolver();
  const showLocale = !!config.featureFlags?.showLocaleToggle;
  const showTheme = !!config.darkMode?.enabled;
  const { label, links } = NAV[page];
  const rowRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const stacked = useStacked(rowRef, startRef, endRef);

  return (
    <footer
      data-testid="footer"
      className={classNames('w-full px-4 tablet:px-8 bg-canvas', className)}
    >
      <div
        ref={rowRef}
        data-testid="footer-row"
        data-stacked={stacked || undefined}
        className={classNames(
          'flex items-center gap-x-6 border-t border-default nova:border-divider text-deemphasized text-[13px]',
          stacked
            ? 'flex-col gap-y-3 py-3'
            : 'justify-between min-h-16 tablet:min-h-[72px] py-3 tablet:py-0'
        )}
      >
        <div
          ref={startRef}
          data-testid="footer-start"
          className={classNames(
            'flex flex-wrap items-center gap-x-6 gap-y-2 w-max max-w-full',
            stacked ? 'justify-center' : 'shrink-0'
          )}
        >
          <LinkExternal
            href={MOZILLA_URL}
            data-testid="link-mozilla"
            gleanDataAttrs={{ id: 'footer_logo', type: page }}
            className="flex text-default focus-visible-default rounded-sm outline-offset-2"
          >
            <FtlMsg id="footer-mozilla-link">
              <span className="sr-only">Mozilla</span>
            </FtlMsg>
            {/* The shared SVGs carry no viewBox, so without one they crop instead of scaling. */}
            <MozillaWordmark
              aria-hidden="true"
              viewBox="0 0 140 34"
              className="hidden tablet:block h-[18px] w-auto [&_path]:fill-current"
            />
            <MozillaMark
              aria-hidden="true"
              viewBox="0 0 30 36"
              className="tablet:hidden h-[18px] w-auto [&_path]:fill-current"
            />
          </LinkExternal>
          <nav aria-label={ftlMsgResolver.getMsg(label.id, label.fallback)}>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {links.map(({ id, href, testid, gleanId, text }) => (
                <li key={id}>
                  <FtlMsg id={id}>
                    <LinkExternal
                      href={href}
                      data-testid={testid}
                      gleanDataAttrs={{ id: gleanId, type: page }}
                      className="underline hover:text-default focus-visible-default rounded-sm"
                    >
                      {text}
                    </LinkExternal>
                  </FtlMsg>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {(showLocale || showTheme) && (
          <div
            ref={endRef}
            data-testid="footer-end"
            className="flex items-center gap-1 w-max shrink-0"
          >
            {showLocale && <LanguageMenu {...{ page }} />}
            {showTheme && <ThemeMenu {...{ page }} />}
          </div>
        )}
      </div>
    </footer>
  );
};

function useStacked(
  row: RefObject<HTMLElement | null>,
  start: RefObject<HTMLElement | null>,
  end: RefObject<HTMLElement | null>
): boolean {
  const [stacked, setStacked] = useState(false);

  useLayoutEffect(() => {
    const measure = () => {
      if (!row.current || !start.current || !end.current) {
        setStacked(false);
        return;
      }
      const columnGap =
        parseFloat(getComputedStyle(row.current).columnGap) || 0;
      setStacked(
        start.current.offsetWidth + columnGap + end.current.offsetWidth >
          row.current.clientWidth
      );
    };
    measure();
    if (!window.ResizeObserver) return;
    const observer = new ResizeObserver(measure);
    [row, start, end].forEach(
      ({ current }) => current && observer.observe(current)
    );
    return () => observer.disconnect();
  }, [row, start, end]);

  return stacked;
}

const Menu = ({
  id,
  label,
  face,
  children,
}: {
  id: string;
  label: string;
  face: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="relative">
    <label htmlFor={id} className="sr-only">
      {label}
    </label>
    {children}
    <div aria-hidden="true" className={MENU_FACE_CLASSES}>
      {face}
    </div>
  </div>
);

const LanguageMenu = ({ page }: { page: FooterPage }) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const selectRef = useRef<HTMLSelectElement>(null);
  const {
    currentLocale,
    availableLocales,
    switchLocale,
    clearLocalePreference,
    isUsingBrowserDefault,
    isLoading,
  } = useLocaleManager();

  useEffect(() => {
    if (refocusAfterLocaleSwitch) {
      refocusAfterLocaleSwitch = false;
      selectRef.current?.focus();
    }
  }, []);

  const handleChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocale = event.target.value;
    if (newLocale === BROWSER_DEFAULT_VALUE) {
      GleanMetrics.footer.languageChange({
        event: { page, locale: 'browser_default' },
      });
      refocusAfterLocaleSwitch = true;
      await clearLocalePreference();
    } else if (newLocale && newLocale !== currentLocale) {
      GleanMetrics.footer.languageChange({
        event: { page, locale: newLocale },
      });
      refocusAfterLocaleSwitch = true;
      await switchLocale(newLocale);
    }
  };

  // Same as LocaleToggle: with no stored choice, show the browser locale.
  const currentValue = isUsingBrowserDefault
    ? getBrowserDefaultLocaleInfo()?.code || currentLocale
    : currentLocale;
  const current = availableLocales.find(({ code }) => code === currentLocale);

  return (
    <Menu
      id={LOCALE_SELECT_ID}
      label={ftlMsgResolver.getMsg(
        'footer-preferences-button-language',
        'Language'
      )}
      face={
        <>
          <GlobeIcon className={ICON_CLASSES} />
          <span lang={currentLocale} className="hidden tablet:inline">
            {current?.nativeName || currentLocale}
          </span>
        </>
      }
    >
      <select
        ref={selectRef}
        id={LOCALE_SELECT_ID}
        data-testid={LOCALE_SELECT_ID}
        data-glean-id="footer_language_menu"
        data-glean-type={page}
        value={currentValue}
        onChange={handleChange}
        disabled={isLoading}
        className={SELECT_CLASSES}
      >
        <option value={BROWSER_DEFAULT_VALUE}>
          {ftlMsgResolver.getMsg(
            'locale-toggle-browser-default',
            'Browser default'
          )}
        </option>
        {availableLocales.map(({ code, nativeName }) => (
          <option key={code} value={code} lang={code}>
            {nativeName}
          </option>
        ))}
      </select>
    </Menu>
  );
};

const ThemeMenu = ({ page }: { page: FooterPage }) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const { themePreference, effectiveTheme, setThemePreference } = useTheme();
  const isDark = effectiveTheme === 'dark';
  const light = ftlMsgResolver.getMsg('dark-mode-toggle-light', 'Light');
  const dark = ftlMsgResolver.getMsg('dark-mode-toggle-dark', 'Dark');
  const FaceIcon = isDark ? NightModeIcon : SunIcon;
  const systemTheme = getSystemTheme();

  return (
    <Menu
      id={THEME_SELECT_ID}
      label={ftlMsgResolver.getMsg('footer-preferences-button-theme', 'Theme')}
      face={
        <>
          <FaceIcon className={THEME_ICON_CLASSES} />
          <span className="hidden tablet:inline">{isDark ? dark : light}</span>
        </>
      }
    >
      <select
        id={THEME_SELECT_ID}
        data-testid={THEME_SELECT_ID}
        data-glean-id="footer_theme_menu"
        data-glean-type={page}
        value={themePreference}
        onChange={(event) => {
          const theme = event.target.value as ThemePreference;
          GleanMetrics.footer.themeChange({ event: { page, theme } });
          setThemePreference(theme);
        }}
        className={SELECT_CLASSES}
      >
        <option value="system">
          {ftlMsgResolver.getMsg(
            'footer-theme-system-default',
            `System default (${systemTheme === 'dark' ? 'Dark' : 'Light'})`,
            { currentTheme: systemTheme }
          )}
        </option>
        <option value="light">{light}</option>
        <option value="dark">{dark}</option>
      </select>
    </Menu>
  );
};

export default Footer;
