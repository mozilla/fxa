/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { Decorator, Meta } from '@storybook/react';
import Footer from '.';
import AppLayout from '../AppLayout';
import { MOCK_CMS_INFO_VALID_LINEAR_BG } from '../AppLayout/mocks';
import { AppContext } from '../../models';
import { mockAppContext } from '../../models/mocks';
import { getDefault } from '../../lib/config';
import { DynamicLocalizationProvider } from '../../contexts/DynamicLocalizationContext';

// Set after mockAppContext(), which turns both menus on when the Footer toolbar picks Nova.
const withConfig = (showLocaleToggle: boolean, darkMode: boolean) => {
  const context = mockAppContext();
  const config = context.config ?? getDefault();
  return {
    ...context,
    config: {
      ...config,
      featureFlags: {
        ...config.featureFlags,
        showLocaleToggle,
        novaFooter: true,
      },
      darkMode: { enabled: darkMode },
    },
  };
};

// The provider saves the picked locale to localStorage, so it carries over to other stories.
const withDynamicLocalization: Decorator = (Story) => (
  <DynamicLocalizationProvider baseDir=".">
    <Story />
  </DynamicLocalizationProvider>
);

export default {
  title: 'Components/Footer',
  component: Footer,
  decorators: [withDynamicLocalization],
} as Meta;

const FooterStory = ({
  page,
  context = withConfig(true, true),
}: {
  page: 'auth' | 'settings';
  context?: ReturnType<typeof withConfig>;
}) => (
  <AppContext.Provider value={context}>
    <Footer {...{ page }} />
  </AppContext.Provider>
);

export const Auth = () => <FooterStory page="auth" />;

export const Settings = () => <FooterStory page="settings" />;

export const NoMenus = () => (
  <FooterStory page="auth" context={withConfig(false, false)} />
);

export const InAppLayoutWithCmsBackground = () => (
  <AppContext.Provider value={withConfig(true, true)}>
    <AppLayout title="Page title" cmsInfo={MOCK_CMS_INFO_VALID_LINEAR_BG}>
      <h1 className="card-header">Header content</h1>
      <p className="mt-2">Paragraph content here</p>
    </AppLayout>
  </AppContext.Provider>
);
