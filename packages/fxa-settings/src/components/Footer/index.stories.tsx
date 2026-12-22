/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { Meta } from '@storybook/react';
import { withLocalization } from 'fxa-react/lib/storybooks';
import Footer from '.';
import AppLayout from '../AppLayout';
import { MOCK_CMS_INFO_VALID_LINEAR_BG } from '../AppLayout/mocks';
import { AppContext } from '../../models';
import { mockAppContext } from '../../models/mocks';
import { getDefault } from '../../lib/config';

// Set after mockAppContext(), which turns the theme menu on when the Footer toolbar picks Nova.
const withConfig = (darkMode: boolean) => {
  const context = mockAppContext();
  const config = context.config ?? getDefault();
  return {
    ...context,
    config: {
      ...config,
      featureFlags: {
        ...config.featureFlags,
        novaFooter: true,
        novaFooterAuth: true,
      },
      darkMode: { enabled: darkMode },
    },
  };
};

export default {
  title: 'Components/Footer',
  component: Footer,
  decorators: [withLocalization],
} as Meta;

const FooterStory = ({
  page,
  context = withConfig(true),
}: {
  page: 'auth' | 'settings';
  context?: ReturnType<typeof withConfig>;
}) => (
  <AppContext.Provider value={context}>
    <Footer {...{ page }} />
  </AppContext.Provider>
);

export const Settings = () => <FooterStory page="settings" />;

// Shown on auth pages only with the novaFooterAuth flag on.
export const Auth = () => <FooterStory page="auth" />;

export const NoThemeMenu = () => (
  <FooterStory page="settings" context={withConfig(false)} />
);

export const InAppLayoutWithCmsBackground = () => (
  <AppContext.Provider value={withConfig(true)}>
    <AppLayout title="Page title" cmsInfo={MOCK_CMS_INFO_VALID_LINEAR_BG}>
      <h1 className="card-header">Header content</h1>
      <p className="mt-2">Paragraph content here</p>
    </AppLayout>
  </AppContext.Provider>
);
