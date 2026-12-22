/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import '../src/styles/tailwind.out.css';
import './design-guide/design-guide.css';
import { ReactNode, useContext, useEffect } from 'react';
import type { Decorator } from '@storybook/react';
import { ThemeProvider, useTheme } from '../src/models/contexts/ThemeContext';
import { AppContext } from '../src/models/contexts/AppContext';
import { getDefault } from '../src/lib/config';
import {
  storybookNovaFooter,
  withStorybookNovaFooter,
} from '../src/models/mocks';

const ThemeSync = ({
  theme,
  children,
}: {
  theme: string;
  children: ReactNode;
}) => {
  const { setThemePreference } = useTheme();
  useEffect(() => {
    setThemePreference(theme || 'light');
  }, [theme, setThemePreference]);
  return children;
};

export const globalTypes = {
  theme: {
    name: 'Theme',
    description: 'Theme for components',
    defaultValue: 'light',
    toolbar: {
      title: 'Set theme',
      items: [
        { value: 'light', icon: 'sun', title: 'Light' },
        { value: 'dark', icon: 'moon', title: 'Dark' },
        { value: 'system', icon: 'browser', title: 'System' },
      ],
      showName: true,
      dynamicTitle: true,
    },
  },
  direction: {
    name: 'Direction',
    description: 'Text direction',
    defaultValue: 'ltr',
    toolbar: {
      icon: 'transfer',
      items: [
        { value: 'ltr', title: 'LTR' },
        { value: 'rtl', title: 'RTL' },
      ],
    },
  },
  nova: {
    name: 'Nova',
    description: 'Nova design-system refresh (sets data-theme="nova")',
    defaultValue: 'off',
    toolbar: {
      icon: 'star',
      title: 'Nova',
      items: [
        { value: 'off', title: 'Off' },
        { value: 'on', title: 'Nova' },
      ],
      dynamicTitle: true,
    },
  },
  footer: {
    name: 'Footer',
    description:
      'Footer shown by AppLayout and SettingsLayout; Nova needs Nova on',
    defaultValue: 'legacy',
    toolbar: {
      icon: 'component',
      title: 'Footer',
      items: [
        { value: 'legacy', title: 'Footer: Legacy' },
        { value: 'nova', title: 'Footer: Nova (Settings only)' },
        { value: 'nova-auth', title: 'Footer: Nova (Settings and auth)' },
      ],
      dynamicTitle: true,
    },
  },
};

// Covers stories with no AppContext; mockAppContext() covers the rest.
const NovaFooterOn = ({ children }: { children: ReactNode }) => {
  const context = useContext(AppContext);
  return (
    <AppContext.Provider
      value={{
        ...context,
        config: withStorybookNovaFooter(context.config ?? getDefault()),
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const decorators: Decorator[] = [
  (Story, context) => (
    <ThemeProvider>
      <ThemeSync theme={context.globals['theme']}>
        <Story />
      </ThemeSync>
    </ThemeProvider>
  ),
  (Story, context) => {
    const direction = (context.globals['direction'] as string) || 'ltr';
    useEffect(() => {
      document.documentElement.setAttribute('dir', direction);
    }, [direction]);
    return <Story />;
  },
  (Story, context) => {
    // Set during render, before the story renders, so components that read
    // the theme at render time (withNova) pick up a toolbar toggle at once.
    document.documentElement.dataset.theme =
      context.globals['nova'] === 'on' ? 'nova' : '';
    return <Story />;
  },
  (Story, context) => {
    // Set during render, before stories call mockAppContext().
    const footer = context.globals['footer'];
    storybookNovaFooter.auth = footer === 'nova-auth';
    storybookNovaFooter.on = footer === 'nova' || storybookNovaFooter.auth;
    if (!storybookNovaFooter.on) return <Story />;
    return (
      <NovaFooterOn>
        <Story />
      </NovaFooterOn>
    );
  },
];

export const parameters = {
  options: {
    storySort: (a, b) =>
      a.title.localeCompare(b.title, undefined, {
        numeric: true,
        sensitivity: 'base',
      }),
  },
};
