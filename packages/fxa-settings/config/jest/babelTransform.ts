/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// This file was created by react-scripts' (create-react-app) eject script.

import { createTransformer } from 'babel-jest';
import { createRequire } from 'module';
import path from 'path';

// Jest workers load this file as an ES module, which has no require.
const appRequire = createRequire(path.resolve('package.json'));

const hasJsxRuntime = (() => {
  if (process.env.DISABLE_NEW_JSX_TRANSFORM === 'true') {
    return false;
  }

  try {
    appRequire.resolve('react/jsx-runtime');
    return true;
  } catch (e) {
    return false;
  }
})();

export default createTransformer({
  plugins: [
    ['@babel/plugin-transform-typescript', { allowDeclareFields: true }],
    'babel-plugin-transform-typescript-metadata',
    ['@babel/plugin-proposal-decorators', { version: 'legacy' }],
    ['@babel/plugin-proposal-class-properties', { loose: true }],
  ],
  presets: [
    [
      appRequire.resolve('babel-preset-react-app'),
      {
        runtime: hasJsxRuntime ? 'automatic' : 'classic',
      },
    ],
  ],
  babelrc: false,
  configFile: false,
});
