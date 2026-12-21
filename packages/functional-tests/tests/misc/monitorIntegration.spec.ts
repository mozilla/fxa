/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FirefoxCommand } from '../../lib/channels';
import { test } from '../../lib/fixtures/standard';
import { monitorDesktopOAuthQueryParams } from '../../lib/query-params';

test.describe('monitor integration', () => {
  test('signin with Monitor desktop', async ({
    syncOAuthBrowserPages: { page, signin },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUp();

    await signin.goto('/authorization', monitorDesktopOAuthQueryParams);
    await signin.fillOutEmailFirstForm(email);
    await signin.fillOutPasswordForm(password);

    await page.waitForURL(/settings/);

    await signin.checkWebChannelMessage(FirefoxCommand.OAuthLogin);
    await signin.checkWebChannelMessageServices(FirefoxCommand.Login, {
      monitor: {},
    });
  });
});
