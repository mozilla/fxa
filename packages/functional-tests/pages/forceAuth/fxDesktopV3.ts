/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { ForceAuthPage } from '.';

/**
 * Legacy non-OAuth Sync sign-in (`fx_desktop_v3`), which Firefox removed in 147
 * (bug 1997102). New tests should use the OAuth params (`oauth_webchannel_v1`).
 */
export class FxDesktopV3ForceAuthPage extends ForceAuthPage {
  context = 'fx_desktop_v3';
  service = 'sync';
}
