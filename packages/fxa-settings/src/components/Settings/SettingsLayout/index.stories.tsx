/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import SettingsLayout from './index';
import { Meta } from '@storybook/react';
import { withLocalization, withLocation } from 'fxa-react/lib/storybooks';
import { AppContext } from '../../../models';
import { mockAppContext } from '../../../models/mocks';
import { getDefault } from '../../../lib/config';

export default {
  title: 'Components/Settings/SettingsLayout',
  component: SettingsLayout,
  decorators: [withLocalization, withLocation('/settings')],
} as Meta;

export const Basic = () => (
  <SettingsLayout>
    <p>App content goes here</p>
  </SettingsLayout>
);

export const WithUnifiedFooter = () => {
  const config = getDefault();
  return (
    <AppContext.Provider
      value={mockAppContext({
        config: {
          ...config,
          featureFlags: { ...config.featureFlags, unifiedFooter: true },
        },
      })}
    >
      <Basic />
    </AppContext.Provider>
  );
};
