/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

'use strict';

function configFilesToLoad(configFiles, nodeEnv, devConfigPath, exists) {
  if (configFiles && configFiles.trim() !== '') {
    return configFiles.split(',').filter(exists);
  }
  // The dev config ships in the production image, so only dev and test may fall back to it.
  if (['development', 'test'].includes(nodeEnv) && exists(devConfigPath)) {
    return [devConfigPath];
  }
  return [];
}

module.exports = { configFilesToLoad };
