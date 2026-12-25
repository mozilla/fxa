/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import config = require('../../config');

const FXA_URL_TEMPLATE = config.get('img.url');

function fxaUrl(id: string) {
  return FXA_URL_TEMPLATE.replace('{id}', id);
}

export = {
  fxaUrl: fxaUrl,
  DEFAULT_AVATAR: {
    avatar: fxaUrl(config.get('img.defaultAvatarId')),
    avatarDefault: true,
    id: config.get('img.defaultAvatarId'),
  },
};
