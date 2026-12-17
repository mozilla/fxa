/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const mockRecordExploreProductEngage = jest.fn();

jest.mock('../../hooks/useGleanMetrics', () => ({
  __esModule: true,
  useGleanMetrics: () => ({
    recordExploreProductEngage: mockRecordExploreProductEngage,
  }),
}));

jest.mock('@fluent/react', () => ({
  __esModule: true,
  Localized: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

import { ExploreProductLink } from './index';

describe('ExploreProductLink', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('records the clicked product and subscription status', async () => {
    const user = userEvent.setup();
    render(
      <ExploreProductLink
        hasActiveSubscription={false}
        href="https://relay.firefox.com/"
        metricsEnabled={true}
        product="relay"
      >
        Explore Firefox Relay
      </ExploreProductLink>
    );

    const link = screen.getByRole('link', { name: /Explore Firefox Relay/ });
    await user.click(link);

    expect(mockRecordExploreProductEngage).toHaveBeenCalledWith({
      product: 'relay',
      hasActiveSubscription: false,
    });
  });
});
