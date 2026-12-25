/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export default {
  plugins: {
    'postcss-import': {},
    'postcss-assets': {},
    'tailwindcss/nesting': {},
    tailwindcss: {},
    // Plain-color fallback for browsers without light-dark() (Acorn's tokens use it).
    '@csstools/postcss-light-dark-function': {},
    autoprefixer: {},
  },
};
