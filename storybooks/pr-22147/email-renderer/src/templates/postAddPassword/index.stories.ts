/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Meta } from '@storybook/html';
import { storyWithProps } from '../../storybook-email';
import { MOCK_USER_INFO } from '../../partials/userInfo/mocks';
import { includes, TemplateData } from './index';

export default {
  title: 'FxA Emails/Templates/postAddPassword',
} as Meta;

const createStory = storyWithProps<TemplateData>(
  'postAddPassword',
  'Sent when a user creates the first password on an account',
  {
    ...MOCK_USER_INFO,
    link: 'http://localhost:3030/settings',
    securitySettingsLink: 'http://localhost:3030/settings#security',
    reviewActivitySupportUrl:
      'https://support.mozilla.org/kb/review-mozilla-account-activity-and-protect-data',
  },
  includes
);

export const PostAddPassword = createStory();
