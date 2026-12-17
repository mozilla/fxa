/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { TemplateData as AutomatedEmailSignInTemplateData } from '../../partials/automatedEmailSignIn';
import { TemplateData as UserInfoTemplateData } from '../../partials/userInfo';

export type TemplateData = AutomatedEmailSignInTemplateData &
  UserInfoTemplateData & {
    link: string;
  };

export const template = 'postAddPassword';
export const version = 1;
export const layout = 'fxa';
export const includes = {
  subject: {
    id: 'postAddPassword-subject',
    message: 'Password created',
  },
  action: {
    id: 'postAddPassword-action',
    message: 'Manage account',
  },
  preview: {
    id: 'postAddPassword-preview',
    message: 'You can now sign in with your password',
  },
};
