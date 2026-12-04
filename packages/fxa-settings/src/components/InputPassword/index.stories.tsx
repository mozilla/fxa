/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Meta } from '@storybook/react';
import { withLocalization } from 'fxa-react/lib/storybooks';
import InputPassword from '.';
import Banner from '../Banner';
import { SubjectWithPairedInputs } from './mocks';

export default {
  title: 'Components/InputPassword',
  component: InputPassword,
  decorators: [
    withLocalization,
    (Story) => (
      <div className="flex flex-col gap-4 p-10 max-w-lg">
        <Story />
      </div>
    ),
  ],
} as Meta;

export const Default = () => (
  <>
    <InputPassword label="You think you know how to password? Enter it here." />
    <InputPassword
      label="With a (bad password) placeholder"
      placeholder="password1234"
    />
    <InputPassword label="This is disabled - you can’t type here" disabled />
    <p className="text-sm italic mt-10">
      <strong>Tip:</strong> Type in the password field to see/use the visibility
      toggle
    </p>
  </>
);

export const WithErrorBanner = () => (
  <>
    <Banner type="error" content={{ localizedHeading: 'Incorrect password' }} />
    <InputPassword
      label="Looks like you don’t know how to password"
      errorText="Incorrect password"
    />
    <p className="text-sm italic mt-10">
      <strong>Tip:</strong> Type in the password field to see/use the visibility
      toggle.
    </p>
  </>
);

export const WithVisibilityPaired = () => <SubjectWithPairedInputs />;
