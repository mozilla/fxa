/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { join } from 'path';

export default {
  plugins: {
    'postcss-import': {},
    'tailwindcss/nesting': {},
    tailwindcss: {
      // Turbopack bundles this file, so __dirname is not the source folder.
      config: join(process.cwd(), 'tailwind.config.ts'),
    },
    autoprefixer: {},
  },
};
