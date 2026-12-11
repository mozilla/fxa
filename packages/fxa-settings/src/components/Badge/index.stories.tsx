/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { Meta } from '@storybook/react';
import { withLocalization } from 'fxa-react/lib/storybooks';
import Badge, { BadgeType } from '.';
import { ReactComponent as InformationFill } from '../Icons/nova/information-fill.min.svg';

export default {
  title: 'components/Badge',
  component: Badge,
  decorators: [withLocalization],
} as Meta;

const icon = <InformationFill className="w-3 h-3" />;

const storyWithType = (type: BadgeType, label?: string) => () => (
  <div className="flex gap-4 p-4">
    <Badge {...{ type, label }} />
    <Badge {...{ type, label, icon }} />
  </div>
);

export const Default = storyWithType('default', 'Easiest');
export const Beta = storyWithType('beta');
export const New = storyWithType('new');
export const Warning = storyWithType('warning', 'Unconfirmed');

export const AllTypes = () => (
  <div className="flex flex-col gap-2">
    <Default />
    <Beta />
    <New />
    <Warning />
  </div>
);
