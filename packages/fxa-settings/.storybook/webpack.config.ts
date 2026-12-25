/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { customizeWebpackConfig } from 'fxa-react/configs/storybooks';
import type { Configuration, RuleSetRule } from 'webpack';

export default (options: { config: Configuration }) => {
  const config = customizeWebpackConfig(options);
  // Inline jpg/jpeg as base64 data URLs so they resolve correctly when used
  // in CSS custom properties (relative URLs resolve against the stylesheet,
  // not the document, causing 404s in hosted Storybook).
  (config.module?.rules?.[0] as RuleSetRule).oneOf?.unshift({
    test: /\.(jpg|jpeg)$/,
    type: 'asset/inline',
  });
  return config;
};
