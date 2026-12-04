/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { MemoryRouter } from 'react-router';
import { getDefault, Config } from '../../../lib/config';
import { Nav } from '.';
import { AppContext } from 'fxa-settings/src/models';
import { mockAppContext } from '../../../models/mocks';
import { Account } from '../../../models/Account';
import { MOCK_LINKED_ACCOUNTS } from '../LinkedAccounts/mocks';
import { Meta } from '@storybook/react';
import { withLocalization } from 'fxa-react/lib/storybooks';

export default {
  title: 'Components/Settings/Nav',
  component: Nav,
  decorators: [withLocalization],
} as Meta;

const account = {
  primaryEmail: {
    email: 'johndope@example.com',
  },
  linkedAccounts: [],
} as unknown as Account;

const accountWithLinkedAccounts = {
  ...account,
  linkedAccounts: MOCK_LINKED_ACCOUNTS,
};

const configWithoutNewsletterLink = {
  ...getDefault(),
  marketingEmailPreferencesUrl: '',
};

const storyWithContext = (
  account: Partial<Account>,
  storyName?: string,
  config?: Config,
  hash = ''
) => {
  const context = config
    ? { account: account as Account, config: config }
    : { account: account as Account };

  const story = () => {
    // Nav reads the selected item from the URL hash on mount.
    window.location.hash = hash;
    return (
      <MemoryRouter>
        <AppContext.Provider value={mockAppContext(context)}>
          <Nav />
        </AppContext.Provider>
      </MemoryRouter>
    );
  };
  if (storyName) story.storyName = storyName;
  return story;
};

export const Basic = storyWithContext(account);

export const WithLinkedAccounts = storyWithContext(
  accountWithLinkedAccounts,
  'with linked accounts'
);

export const WithSecuritySelected = storyWithContext(
  account,
  'with Security selected from the URL hash',
  undefined,
  '#security'
);

export const WithoutNewsletterLink = storyWithContext(
  account,
  'without link to Newsletters',
  configWithoutNewsletterLink
);
