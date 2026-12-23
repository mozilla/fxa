/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import HeaderLockup from '../HeaderLockup';
import ContentSkip from '../ContentSkip';
import Footer from 'fxa-react/components/Footer';
import NovaFooter from '../../Footer';
import { AlertBar } from '../AlertBar';
import { DarkModeNotice } from '../DarkModeNotice';
import { useConfig } from '../../../models/hooks';
import { isNovaTheme } from '../../../lib/nova';
import { LocaleToggle } from '../../LocaleToggle';
import { DarkModeToggle } from '../../DarkModeToggle';

type SettingsLayoutProps = {
  children: React.ReactNode;
};

export const SettingsLayout = ({ children }: SettingsLayoutProps) => {
  const config = useConfig();

  return (
    <div
      className="flex flex-col justify-between min-h-screen"
      data-testid="app"
    >
      <ContentSkip />
      <div id="body-top" className="hidden mobileLandscape:block" />
      <HeaderLockup />
      <div className="max-w-screen-desktopXl flex-1 w-full mx-auto tablet:px-20 desktop:px-12">
        <main id="main" data-testid="main" className="w-full">
          <AlertBar />
          <DarkModeNotice />
          {children}
        </main>
      </div>
      {config.featureFlags?.novaFooter && isNovaTheme() ? (
        <NovaFooter page="settings" className="mt-16" />
      ) : (
        <Footer
          showLocaleToggle={config.featureFlags?.showLocaleToggle}
          localeToggleComponent={LocaleToggle}
          showDarkModeToggle={config.darkMode?.enabled}
          darkModeToggleComponent={DarkModeToggle}
        />
      )}
      <div id="body-bottom" className="block mobileLandscape:hidden" />
    </div>
  );
};

export default SettingsLayout;
