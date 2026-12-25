/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Jest transformer for non-JS assets.
// http://facebook.github.io/jest/docs/en/webpack.html
//
// SVGs become React components (see ./svg-transform); every other asset
// resolves to its basename.

import path from 'path';
import svgTransform from './svg-transform.ts';

export default {
  process(src: string, filename: string) {
    if (filename.match(/\.svg$/)) {
      return svgTransform.process(src, filename);
    }

    return {
      code: `module.exports = ${JSON.stringify(path.basename(filename))};`,
    };
  },
};
