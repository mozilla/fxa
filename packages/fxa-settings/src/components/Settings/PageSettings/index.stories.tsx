/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Account } from '../../../models/Account';

import { PageSettings } from '.';
import { Config, getDefault } from '../../../lib/config';

import { MemoryRouter } from 'react-router';
import { mockAppContext, mockSession } from '../../../models/mocks';
import { AppContext } from 'fxa-settings/src/models';
import { Meta } from '@storybook/react';
import { withLocalization } from 'fxa-react/lib/storybooks';
import SettingsLayout from '../SettingsLayout';
import {
  accountEligibleForRecoveryKey,
  accountEligibleForRecoveryPhoneOnly,
  coldStartAccount,
  completelyFilledOutAccount,
  partiallyFilledOutAccount,
  linkedAccountNoPassword,
} from './mocks';

export default {
  title: 'Pages/Settings',
  component: PageSettings,
  decorators: [withLocalization],
} as Meta;

const storyWithContext = (
  account: Partial<Account>,
  storyName?: string,
  config?: Config,
  session = mockSession(true)
) => {
  const context = config
    ? {
        account: account as Account,
        config: config,
        session: session,
      }
    : {
        account: account as Account,
        session: session,
      };

  const story = () => {
    return (
      <MemoryRouter>
        <AppContext.Provider value={mockAppContext(context)}>
          <SettingsLayout>
            <PageSettings />
          </SettingsLayout>
        </AppContext.Provider>
      </MemoryRouter>
    );
  };
  if (storyName) story.storyName = storyName;
  return story;
};

export const ColdStart = storyWithContext(coldStartAccount, 'cold start');

export const ColdStartUnverifiedSession = storyWithContext(
  coldStartAccount,
  'cold start with unverified session',
  undefined,
  mockSession(false)
);

export const PartiallyFilledOut = storyWithContext(
  partiallyFilledOutAccount,
  'partially filled out'
);

const defaultConfig = getDefault();

// The "Synced data" row's "Account and sync" link is active only once Firefox Desktop answers fxa_status, so it is plain text here.
export const CompletelyFilledOut = storyWithContext(
  completelyFilledOutAccount,
  'completely filled out',
  {
    ...defaultConfig,
    featureFlags: {
      ...defaultConfig.featureFlags,
      syncDataDeletionEnabled: true,
    },
  }
);

export const PartiallyFilledOutWithKeyPromo = storyWithContext(
  accountEligibleForRecoveryKey,
  'with recovery key promo'
);

export const PartiallyFilledOutWithPhonePromo = storyWithContext(
  accountEligibleForRecoveryPhoneOnly,
  'with recovery phone promo'
);

export const LinkedAccountNoPassword = storyWithContext(
  linkedAccountNoPassword,
  'linked account, no password'
);
