/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import type { StorybookConfig } from '@storybook/html-webpack5';
import path from 'path';
import TsconfigPathsPlugin from 'tsconfig-paths-webpack-plugin';

const config: StorybookConfig = {
  stories: [
    '../lib/senders/emails/**/*.stories.tsx',
    '../lib/senders/emails/**/*.stories.ts',
  ],
  staticDirs: process.env.STORYBOOK_BUILD !== 'true' ? ['..'] : undefined,
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/html-webpack5',
    options: {},
  },
  // Added to resolve path aliases set in <projectRoot>/tsconfig.base.json
  // tsconfig.storybook.json is necessary to replace the *.ts extension in tsconfig.base.json
  // with a *.js extension. Other than that it should remain the same.
  async webpackFinal(config) {
    config.resolve ??= {};
    config.resolve.plugins = [
      new TsconfigPathsPlugin({
        configFile: path.resolve(__dirname, './tsconfig.storybook.json'),
        baseUrl: './dist',
      }),
    ];

    config.resolve.fallback = { fs: false, path: false };
    return config;
  },
};

export default config;
