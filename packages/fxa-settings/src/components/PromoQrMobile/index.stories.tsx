/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useState } from 'react';
import { Meta } from '@storybook/react';
import { MemoryRouter } from 'react-router';
import { withLocalization } from 'fxa-react/lib/storybooks';
import { IntegrationType } from '../../models/integrations';
import { PromoQrMobile } from '.';
import AppLayout from '../AppLayout/storybook';
import { PromoQrAnchorContext } from '../AppLayout';
import { NimbusContext } from '../../models/contexts/NimbusContext';

export default {
  title: 'Components/PromoQrMobile',
  component: PromoQrMobile,
  decorators: [withLocalization],
} as Meta;

const webIntegration = {
  type: IntegrationType.Web,
  isDesktopSync: () => false,
};

// Storybook has no Nimbus fetch, so supply the branch directly.
const withBranch = (branch: string, children: React.ReactNode) => (
  <NimbusContext.Provider
    value={{
      experiments: {
        nimbusUserId: 'storybook',
        features: { 'promo-qr-mobile': { enabled: true, branch } },
      },
      loading: false,
    }}
  >
    {children}
  </NimbusContext.Provider>
);

const story = (branch: string) => () => (
  <MemoryRouter initialEntries={['/']}>
    {withBranch(branch, <PromoQrMobile integration={webIntegration} />)}
  </MemoryRouter>
);

// Outside the experiment, or when Nimbus fails to load.
export const NoExperiment = () => (
  <MemoryRouter initialEntries={['/']}>
    <PromoQrMobile integration={webIntegration} />
  </MemoryRouter>
);

// One line.
export const Control = story('control');

// Two lines.
export const TreatmentB = story('treatment-b');

// Three lines, the longest string in the experiment.
export const TreatmentA = story('treatment-a');

// Wires the promo anchor, so with the Footer toolbar on "Nova (Settings and auth)" the promo rides above the footer.
const AppLayoutStory = ({
  splitLayout,
  children,
}: {
  splitLayout?: boolean;
  children: React.ReactNode;
}) => {
  const [anchor, setAnchor] = useState<HTMLDivElement | null>(null);
  return (
    <MemoryRouter initialEntries={['/']}>
      <PromoQrAnchorContext.Provider value={setAnchor}>
        <AppLayout splitLayout={splitLayout}>{children}</AppLayout>
      </PromoQrAnchorContext.Provider>
      {withBranch(
        'treatment-a',
        <PromoQrMobile integration={webIntegration} anchor={anchor} />
      )}
    </MemoryRouter>
  );
};

export const WithCardAppLayout = () => (
  <AppLayoutStory>
    <h1 className="card-header">Sign in</h1>
    <p className="mt-2">Continue to account settings</p>
  </AppLayoutStory>
);

// Taller than the screen: with the Nova auth footer, the promo stays 2rem above the screen bottom, then rests 2rem above the footer.
export const WithCardAppLayoutLongContent = () => (
  <AppLayoutStory>
    <h1 className="card-header">Sign in</h1>
    {Array.from({ length: 30 }, (_, i) => (
      <p key={i} className="mt-2">
        Paragraph {i + 1} of page content.
      </p>
    ))}
  </AppLayoutStory>
);

export const WithSplitAppLayout = () => (
  <AppLayoutStory splitLayout>
    <h1 className="card-header">Sign in</h1>
    <p className="mt-2">Continue to account settings</p>
  </AppLayoutStory>
);

export const DesktopSync = () => (
  <MemoryRouter initialEntries={['/']}>
    <PromoQrMobile
      integration={{
        type: IntegrationType.OAuthNative,
        isDesktopSync: () => true,
      }}
    />
  </MemoryRouter>
);
