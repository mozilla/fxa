/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { create } from '@storybook/theming/create';

export default create({
  base: 'light',

  brandTitle: 'Mozilla Accounts Storybook',
  brandUrl: 'https://github.com/mozilla/fxa',
  brandImage: 'assets/moz-logo-bw-rgb.svg',

  colorPrimary: '#F3A03F',
  colorSecondary: '#0060DF',

  fontBase:
    'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
  fontCode: 'menlo',

  appBg: '#FAFAFB',
  appContentBg: '#fff',
  appBorderRadius: 12,

  inputBg: 'white',
  inputBorder: 'silver',
  inputTextColor: 'black',
  inputBorderRadius: 4,
});
