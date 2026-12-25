/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Please refer to fxa-react/configs/tailwind for the main config file

import { resolve } from 'path';
import extractImportedComponents from 'fxa-react/extract-imported-components';
import textshadow from 'tailwindcss-textshadow';
import config from 'fxa-react/configs/tailwind';

if (process.env.NODE_ENV === 'production') {
  const matches = extractImportedComponents(
    resolve(__dirname, 'src', 'components')
  );

  config.content.push(...matches);
} else {
  config.content.push('../fxa-react/components/**/*.tsx');
}

config.plugins.push(textshadow);

export default config;
