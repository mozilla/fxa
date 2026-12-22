/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, waitFor, within } from '@testing-library/react';
import { mockAppContext, renderWithRouter } from '../../../models/mocks';
import { getDefault } from '../../../lib/config';
import { SETTINGS_PATH } from '../../../constants';
import SettingsLayout from '.';
import { ThemeContext } from '../../../models/contexts/ThemeContext';

afterEach(() => {
  delete document.documentElement.dataset.theme;
});

it('renders the app with children', async () => {
  const { router } = renderWithRouter(
    <SettingsLayout>
      <p data-testid="test-child">Hello, world!</p>
    </SettingsLayout>
  );

  await waitFor(() => {
    router.navigate(SETTINGS_PATH);
  });

  expect(screen.getByTestId('app')).toBeInTheDocument();
  expect(screen.getByTestId('content-skip')).toBeInTheDocument();
  expect(screen.getByTestId('header')).toBeInTheDocument();
  expect(screen.getByTestId('footer')).toBeInTheDocument();
  expect(screen.getByTestId('main')).toBeInTheDocument();
  expect(screen.getByTestId('main')).toContainElement(
    screen.getByTestId('test-child')
  );
});

it('renders the Nova footer with the Settings links when the flag is on', () => {
  document.documentElement.dataset.theme = 'nova';
  const config = getDefault();
  renderWithRouter(
    <SettingsLayout>
      <p>Hello, world!</p>
    </SettingsLayout>,
    {},
    mockAppContext({
      config: {
        ...config,
        featureFlags: { ...config.featureFlags, novaFooter: true },
      },
    })
  );

  const nav = within(screen.getByRole('contentinfo')).getByRole('navigation', {
    name: 'Footer',
  });
  expect(
    within(nav)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'))
  ).toEqual([
    'https://www.mozilla.org/about/legal/terms/services/',
    'https://www.mozilla.org/privacy/websites/',
  ]);
});

it('gives the Nova footer a top margin when the flag is on', () => {
  document.documentElement.dataset.theme = 'nova';
  const config = getDefault();
  renderWithRouter(
    <SettingsLayout>
      <p>Hello, world!</p>
    </SettingsLayout>,
    {},
    mockAppContext({
      config: {
        ...config,
        featureFlags: { ...config.featureFlags, novaFooter: true },
      },
    })
  );

  expect(screen.getByRole('contentinfo')).toHaveClass('mt-16');
});

it('keeps the legacy footer when the Nova theme is off', () => {
  const config = getDefault();
  renderWithRouter(
    <SettingsLayout>
      <p>Hello, world!</p>
    </SettingsLayout>,
    {},
    mockAppContext({
      config: {
        ...config,
        featureFlags: { ...config.featureFlags, novaFooter: true },
      },
    })
  );

  expect(
    within(screen.getByRole('contentinfo')).queryByRole('navigation')
  ).not.toBeInTheDocument();
});

it('shows the dark mode notice inside the main content', async () => {
  localStorage.clear();
  renderWithRouter(
    <ThemeContext.Provider
      value={{
        themePreference: 'system',
        effectiveTheme: 'dark',
        setThemePreference: jest.fn(),
      }}
    >
      <SettingsLayout>
        <p>Hello, world!</p>
      </SettingsLayout>
    </ThemeContext.Provider>
  );

  expect(screen.getByTestId('main')).toContainElement(
    await screen.findByText(
      'Mozilla account pages now follow your device’s theme preference. You can change the theme at the bottom of the page.'
    )
  );
});
