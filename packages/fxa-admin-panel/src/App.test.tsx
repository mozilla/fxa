/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { mockConfigBuilder } from './lib/config';
import { GuardEnv, AdminPanelGroup, AdminPanelGuard } from '@fxa/shared/guards';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';

jest.mock('./lib/api', () => ({ adminApi: {} }));

const renderApp = () => {
  const guard = new AdminPanelGuard(GuardEnv.Prod);
  const config = mockConfigBuilder({
    guard,
    user: {
      email: 'hello@mozilla.com',
      group: guard.getGroup(AdminPanelGroup.SupportAgentProd),
    },
  });
  return renderWithLocalizationProvider(<App {...{ config }} />);
};

it('renders without imploding', () => {
  const { queryByTestId } = renderApp();
  expect(queryByTestId('app')).toBeInTheDocument();
});

it('opens the account timeline from the nav link', async () => {
  const { getByRole } = renderApp();
  await userEvent.click(getByRole('link', { name: /Account Timeline/ }));
  expect(
    getByRole('heading', { name: 'Account Timeline (preview)' })
  ).toBeInTheDocument();
});
