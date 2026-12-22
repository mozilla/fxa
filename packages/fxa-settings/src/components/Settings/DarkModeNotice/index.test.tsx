/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  renderWithLocalizationProvider,
  withLocalizationProvider,
} from 'fxa-react/lib/test-utils/localizationProvider';
import { DarkModeNotice } from '.';
import { ThemeContext } from '../../../models/contexts/ThemeContext';
import { ThemePreference } from '../../../lib/theme-storage';
import GleanMetrics from '../../../lib/glean';

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: { banner: { view: jest.fn() } },
}));

const NOTICE_TEXT =
  'Mozilla account pages now follow your device’s theme preference. You can change the theme at the bottom of the page.';

function noticeWithTheme(
  themePreference: ThemePreference,
  effectiveTheme: 'light' | 'dark'
) {
  return (
    <ThemeContext.Provider
      value={{ themePreference, effectiveTheme, setThemePreference: jest.fn() }}
    >
      <DarkModeNotice />
    </ThemeContext.Provider>
  );
}

function renderNotice(
  themePreference: ThemePreference,
  effectiveTheme: 'light' | 'dark'
) {
  return renderWithLocalizationProvider(
    noticeWithTheme(themePreference, effectiveTheme)
  );
}

describe('DarkModeNotice', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  it('shows the notice when the system theme makes the page dark', async () => {
    renderNotice('system', 'dark');

    expect(await screen.findByText(NOTICE_TEXT)).toBeInTheDocument();
  });

  it('shows no notice when the system theme is light', () => {
    renderNotice('system', 'light');

    expect(screen.queryByText(NOTICE_TEXT)).not.toBeInTheDocument();
  });

  it('shows no notice when the user picked Dark', () => {
    renderNotice('dark', 'dark');

    expect(screen.queryByText(NOTICE_TEXT)).not.toBeInTheDocument();
  });

  it('shows no notice outside a ThemeProvider', () => {
    renderWithLocalizationProvider(<DarkModeNotice />);

    expect(screen.queryByText(NOTICE_TEXT)).not.toBeInTheDocument();
  });

  it('shows the notice on the first load only', async () => {
    const { unmount } = renderNotice('system', 'dark');
    await screen.findByText(NOTICE_TEXT);
    unmount();

    renderNotice('system', 'dark');

    expect(screen.queryByText(NOTICE_TEXT)).not.toBeInTheDocument();
  });

  it('hides the notice when the user picks Light while it shows', async () => {
    const { rerender } = renderNotice('system', 'dark');
    await screen.findByText(NOTICE_TEXT);

    rerender(withLocalizationProvider(noticeWithTheme('light', 'light')));

    expect(screen.queryByText(NOTICE_TEXT)).not.toBeInTheDocument();
  });

  it('records a banner view for the notice', () => {
    renderNotice('system', 'dark');

    expect(GleanMetrics.banner.view).toHaveBeenCalledWith({
      event: { reason: 'dark_mode_notice' },
    });
  });

  it('tags the close button for click tracking', () => {
    renderNotice('system', 'dark');

    expect(
      screen.getByRole('button', { name: 'Close banner' })
    ).toHaveAttribute('data-glean-id', 'dark_mode_notice_dismiss');
  });

  it('hides the notice when dismissed', async () => {
    const user = userEvent.setup();
    renderNotice('system', 'dark');
    await screen.findByText(NOTICE_TEXT);

    await user.click(screen.getByRole('button', { name: 'Close banner' }));

    expect(screen.queryByText(NOTICE_TEXT)).not.toBeInTheDocument();
  });
});
