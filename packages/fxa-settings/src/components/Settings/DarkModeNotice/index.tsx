/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useContext, useEffect, useState } from 'react';
import Banner from '../../Banner';
import { ThemeContext } from '../../../models/contexts/ThemeContext';
import { useFtlMsgResolver } from '../../../models/hooks';
import {
  hasSeenDarkModeNotice,
  markDarkModeNoticeSeen,
} from '../../../lib/theme-storage';

export const DarkModeNotice = () => {
  const theme = useContext(ThemeContext);
  const ftlMsgResolver = useFtlMsgResolver();
  const systemDark =
    theme?.themePreference === 'system' && theme.effectiveTheme === 'dark';
  const [visible, setVisible] = useState(
    () => systemDark && !hasSeenDarkModeNotice()
  );

  useEffect(() => {
    if (visible) markDarkModeNoticeSeen();
  }, [visible]);

  if (!visible || !systemDark) return null;

  return (
    <Banner
      type="info"
      content={{
        localizedDescription: ftlMsgResolver.getMsg(
          'dark-mode-notice-description',
          'Mozilla account pages now follow your device’s theme preference. You can change the theme at the bottom of the page.'
        ),
      }}
      gleanId="dark_mode_notice"
      dismissButton={{
        action: () => setVisible(false),
        gleanId: 'dark_mode_notice_dismiss',
      }}
    />
  );
};

export default DarkModeNotice;
