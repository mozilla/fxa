/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { Meta } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { withLocalization } from 'fxa-react/lib/storybooks';
import PagePasskeySyncOffer, { PagePasskeySyncOfferProps } from '.';

export default {
  title: 'Pages/Settings/PasskeySyncOffer',
  component: PagePasskeySyncOffer,
  decorators: [withLocalization],
} as Meta;

const Subject = (props: Partial<PagePasskeySyncOfferProps>) => (
  <PagePasskeySyncOffer
    onSubmit={action('onSubmit')}
    onNotNow={action('onNotNow')}
    isSubmitting={false}
    needsPassword
    banner={{ type: 'success', heading: 'Passkey created' }}
    graphic="offer"
    {...props}
  />
);

const dismissed = {
  type: 'warning' as const,
  heading: 'Passkey confirmation didn’t finish',
};

export const Default = () => <Subject />;

export const Submitting = () => <Subject isSubmitting graphic="confirm" />;

export const WrongPassword = () => (
  <Subject passwordError="Incorrect password" />
);

export const PromptDismissed = () => (
  <Subject
    graphic="retry"
    banner={{
      ...dismissed,
      description:
        'Enter your password and confirm with your passkey to try again.',
    }}
  />
);

export const RetryWithoutPassword = () => (
  <Subject needsPassword={false} graphic="retry" banner={dismissed} />
);
