/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Decorator, Meta } from '@storybook/react';
import { withLocalization } from 'fxa-react/lib/storybooks';
import DarkModeNotice from '.';
import { ThemeContext } from '../../../models/contexts/ThemeContext';

// The notice shows once per browser, so forget the earlier view on each render.
const withNoticeUnseen: Decorator = (Story) => {
  localStorage.removeItem('__fxa_storage.dark_mode_notice_seen');
  return <Story />;
};

export default {
  title: 'Components/Settings/DarkModeNotice',
  component: DarkModeNotice,
  decorators: [withLocalization, withNoticeUnseen],
} as Meta;

// The notice needs a system preference that resolves to dark, whatever the toolbar theme is.
export const Default = () => (
  <ThemeContext.Provider
    value={{
      themePreference: 'system',
      effectiveTheme: 'dark',
      setThemePreference: () => {},
    }}
  >
    <DarkModeNotice />
  </ThemeContext.Provider>
);
